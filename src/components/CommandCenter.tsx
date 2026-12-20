"use client";

import { useState } from "react";
import {
  Sparkles,
  Send,
  Loader2,
  ArrowUpRight,
  Layers,
  CheckCircle2,
  FileDown,
} from "lucide-react";
import { exportReportToPdf } from "@/lib/export-pdf";
import { supabase } from "@/lib/supabase";

interface RouteResult {
  skillId: string;
  skillName: string;
  department: string;
  reason: string;
  output: string;
  hubUrl: string;
}

interface OrchestrateResponse {
  intent: string;
  executiveSummary: string;
  routes: RouteResult[];
  timestamp: string;
}

const EXAMPLE_PROMPTS = [
  "Cek risiko kontrak vendor SaaS & hitung estimasi ROI-nya",
  "Buatkan strategi SEO + draf copywriting landing page baru",
  "Susun SOP peluncuran produk & checklist DNS cutover",
];

export default function CommandCenter() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OrchestrateResponse | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/orchestrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Terjadi kesalahan.");
      }

      setResult(data);

      // Simpan otomatis ke Supabase jika user sudah login
      if (supabase) {
        const { data: sessionData } = await supabase.auth.getUser();
        if (sessionData.user) {
          await supabase.from("workforce_runs").insert({
            user_id: sessionData.user.id,
            prompt,
            intent: data.intent,
            executive_summary: data.executiveSummary,
            routes: data.routes,
            departments: data.routes.map((r: RouteResult) => r.department),
          });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghubungi server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mb-14 rounded-3xl bg-white/5 backdrop-blur-md border border-white/15 p-6 md:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-300 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            Global AI Command Center
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-white">
            Satu Perintah, Multi-Departemen
          </h2>
        </div>
        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 w-fit">
          Intent Router Aktif · 42 Skills
        </span>
      </div>

      {/* Form Input */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            placeholder="Contoh: Cek kontrak vendor & hitung ROI-nya..."
            className="w-full rounded-2xl bg-black/30 border border-white/15 px-4 py-3.5 pr-14 text-sm text-white placeholder:text-amber-100/40 focus:outline-none focus:border-amber-400/70 resize-none"
          />
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="absolute right-3 bottom-3 p-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 disabled:opacity-40 transition"
            aria-label="Jalankan perintah"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Prompt Contoh */}
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPrompt(item)}
              className="text-[11px] px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-amber-100/80 transition"
            >
              {item}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div className="mt-4 rounded-xl bg-red-500/15 border border-red-400/30 px-4 py-3 text-xs text-red-200">
          {error}
        </div>
      )}

      {/* Hasil Routing */}
      {result && (
        <div className="mt-6 space-y-5 border-t border-white/10 pt-6">
          <div className="rounded-2xl bg-amber-400/10 border border-amber-300/25 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <CheckCircle2 className="w-4 h-4" />
                Ringkasan Eksekutif — {result.intent}
              </div>
              <button
                type="button"
                onClick={() => exportReportToPdf({ prompt, ...result })}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full bg-amber-400 text-slate-950 hover:bg-amber-300 transition"
              >
                <FileDown className="w-3.5 h-3.5" />
                Export PDF
              </button>
            </div>
            <p className="text-sm text-amber-50/90 leading-relaxed whitespace-pre-line">
              {result.executiveSummary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.routes.map((route) => (
              <div
                key={route.skillId}
                className="rounded-2xl bg-black/25 border border-white/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-amber-200">
                      <Layers className="w-3 h-3" />
                      {route.department} · {route.skillName}
                    </span>
                    <a
                      href={route.hubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-amber-300 hover:underline inline-flex items-center gap-0.5"
                    >
                      Buka Hub
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-[11px] text-amber-100/60 italic mb-3">
                    {route.reason}
                  </p>
                  <p className="text-xs text-amber-50/90 leading-relaxed whitespace-pre-line">
                    {route.output}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}