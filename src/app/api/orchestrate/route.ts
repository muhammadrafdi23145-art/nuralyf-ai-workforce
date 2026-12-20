import { NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { WORKFORCE_CATALOG } from "@/lib/workforce-catalog";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";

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

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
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
              description: "Kesimpulan gabungan dari seluruh departemen yang dipanggil",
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
                    description: "Hasil analisis/eksekusi konkret dari skill tersebut",
                  },
                },
                required: ["skillId", "department", "reason", "output"],
              },
            },
          },
          required: ["intent", "executiveSummary", "routes"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}");

    // Enrich dengan URL hub resmi agar user bisa langsung klik ke hub terkait
    const enrichedRoutes = (parsed.routes || []).map(
      (route: { skillId: string; department: string; reason: string; output: string }) => {
        const meta = WORKFORCE_CATALOG.find((s) => s.id === route.skillId);
        return {
          ...route,
          skillName: meta?.name ?? route.skillId,
          hubUrl: meta?.hubUrl ?? "https://nuralyf-ai-workforce.vercel.app/",
        };
      }
    );

    return NextResponse.json({
      intent: parsed.intent,
      executiveSummary: parsed.executiveSummary,
      routes: enrichedRoutes,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Orchestrate error:", err);
    return NextResponse.json(
      { error: "Gagal memproses perintah di AI Command Center." },
      { status: 500 }
    );
  }
}