export interface TracePayload {
  endpoint: string;
  prompt: string;
  response?: string | null;
  model_used: string;
  fallback_triggered?: boolean;
  latency_ms: number;
  prompt_tokens?: number;
  completion_tokens?: number;
  status_code: number;
  error_stack?: string | null;
}

export async function sendOpsTrace(payload: TracePayload) {
  const opsUrl = process.env.OPS_ENGINE_URL;
  const apiKey = process.env.OPS_ENGINE_API_KEY;

  if (!opsUrl || !apiKey) return;

  try {
    await fetch(`${opsUrl}/v1/ingest/trace`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        source_app: "nuralyf-ai-workforce",
        ...payload,
      }),
      // Timeout pendek agar tidak mengganggu proses utama
      signal: AbortSignal.timeout(5000),
    });
  } catch (err) {
    // Gagal kirim log tidak boleh merusak respons ke user
    console.warn("[OpsTelemetry] Gagal mengirim trace:", (err as Error).message);
  }
}