import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { WORKFORCE_CATALOG } from "@/lib/workforce-catalog";
import { sendOpsTrace } from "@/lib/opsTelemetry";

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-2.5-flash",
];

async function generateWithFallback(
  ai: GoogleGenAI,
  contents: string,
  config: Parameters<GoogleGenAI["models"]["generateContent"]>[0]["config"]
) {
  let lastError: unknown;

  for (let i = 0; i < MODELS.length; i++) {
    const model = MODELS[i];
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config,
      });
      return {
        response,
        modelUsed: model,
        fallbackTriggered: i > 0,
      };
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? (err as { status?: number }).status
          : undefined;

      // Lanjut ke model cadangan jika 503 (padat), 429 (rate limit), atau 404 (tidak tersedia)
      if (status === 503 || status === 429 || status === 404) {
        console.warn(`Model ${model} gagal (${status}), mencoba fallback...`);
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

export async function POST(req: Request) {
  const startTime = Date.now();
  let prompt = "";
  let modelUsed = MODELS[0];
  let fallbackTriggered = false;

  try {
    const body = await req.json();
    prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt tidak boleh kosong." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY belum diset di environment variable." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const catalogText = WORKFORCE_CATALOG.map(
      (s) => `- [${s.department}] ${s.id}: ${s.description}`
    ).join("\n");

    const systemInstruction = `Kamu adalah Global AI Orchestrator untuk Nuralyf Group (42 AI skills, 7 departments).
Tugasmu:
1. Analisis permintaan user dan pilih 1 sampai 3 skill paling relevan dari katalog.
2. Untuk setiap skill terpilih, bertindaklah sebagai spesialis departemen tersebut dan berikan output yang konkret, tajam, dan siap pakai dalam bahasa yang sama dengan prompt user (default Bahasa Indonesia).
3. Susun executiveSummary yang menyatukan hasil dari semua skill terpilih.

Katalog Skill:
${catalogText}`;

    const result = await generateWithFallback(ai, prompt, {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          intent: {
            type: Type.STRING,
            description: "Ringkasan singkat tujuan utama permintaan user",
          },
          executiveSummary: {
            type: Type.STRING,
            description:
              "Kesimpulan gabungan dari seluruh departemen yang dipanggil",
          },
          routes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skillId: {
                  type: Type.STRING,
                  description: "ID persis dari katalog skill",
                },
                department: {
                  type: Type.STRING,
                  description: "Nama departemen",
                },
                reason: {
                  type: Type.STRING,
                  description: "Alasan singkat skill ini dipilih",
                },
                output: {
                  type: Type.STRING,
                  description:
                    "Hasil analisis/eksekusi konkret dari skill tersebut",
                },
              },
              required: ["skillId", "department", "reason", "output"],
            },
          },
        },
        required: ["intent", "executiveSummary", "routes"],
      },
    });

    modelUsed = result.modelUsed;
    fallbackTriggered = result.fallbackTriggered;

    const responseText = result.response.text || "{}";
    const parsed = JSON.parse(responseText);

    // Enrich dengan URL hub resmi agar user bisa langsung klik ke hub terkait
    const enrichedRoutes = (parsed.routes || []).map(
      (route: {
        skillId: string;
        department: string;
        reason: string;
        output: string;
      }) => {
        const meta = WORKFORCE_CATALOG.find((s) => s.id === route.skillId);
        return {
          ...route,
          skillName: meta?.name ?? route.skillId,
          hubUrl: meta?.hubUrl ?? "https://nuralyf-ai-workforce.vercel.app/",
        };
      }
    );

    // Gabungkan ringkasan eksekutif dengan output dari masing-masing departemen
    const routesSummary = enrichedRoutes
      .map(
        (r: { department: string; skillName: string; output: string }) =>
          `[${r.department} - ${r.skillName}]:\n${r.output}`
      )
      .join("\n\n");

    const fullResponseForEval = `
RINGKASAN EKSEKUTIF:
${parsed.executiveSummary || ""}

DETAIL DEPARTEMEN:
${routesSummary}
`.trim();

    // Kirim telemetri sukses ke Nuralyf Ops Engine (tunggu agar tidak diputus Vercel)
    await sendOpsTrace({
      endpoint: "/api/orchestrate",
      prompt,
      response: fullResponseForEval || responseText,
      model_used: modelUsed,
      fallback_triggered: fallbackTriggered,
      latency_ms: Date.now() - startTime,
      prompt_tokens: result.response.usageMetadata?.promptTokenCount ?? 0,
      completion_tokens:
        result.response.usageMetadata?.candidatesTokenCount ?? 0,
      status_code: 200,
    });

    return NextResponse.json({
      intent: parsed.intent,
      executiveSummary: parsed.executiveSummary,
      routes: enrichedRoutes,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Orchestrate error:", err);
    const status =
      typeof err === "object" && err !== null && "status" in err
        ? (err as { status?: number }).status
        : undefined;

    const finalStatus = status === 503 ? 503 : 500;

    // Kirim telemetri error ke Nuralyf Ops Engine untuk memicu Self-Healing Agent
    await sendOpsTrace({
      endpoint: "/api/orchestrate",
      prompt,
      response: null,
      model_used: modelUsed,
      fallback_triggered: true,
      latency_ms: Date.now() - startTime,
      status_code: finalStatus,
      error_stack:
        err instanceof Error ? err.stack || err.message : String(err),
    });

    return NextResponse.json(
      {
        error:
          status === 503
            ? "Server AI sedang padat sementara. Silakan coba lagi beberapa detik lagi."
            : "Gagal memproses perintah di AI Command Center.",
      },
      { status: finalStatus }
    );
  }
}