"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Clock,
  FileDown,
  LogOut,
  ShieldCheck,
  Sparkles,
  Loader2,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { exportReportToPdf, type ExportRoute } from "@/lib/export-pdf";

interface Profile {
  email: string;
  plan: string;
  monthly_quota: number;
  used_quota: number;
}

interface WorkforceRun {
  id: string;
  prompt: string;
  intent: string;
  executive_summary: string;
  routes: ExportRoute[];
  departments: string[];
  created_at: string;
}

export default function DashboardPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [runs, setRuns] = useState<WorkforceRun[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  async function loadDashboard() {
    if (!supabase) {
      setLoadingData(false);
      return;
    }

    const { data: sessionData } = await supabase.auth.getUser();
    const user = sessionData.user;

    if (!user) {
      setUserEmail(null);
      setProfile(null);
      setRuns([]);
      setLoadingData(false);
      return;
    }

    setUserEmail(user.email ?? "User");

    const [{ data: profileData }, { data: runsData }] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).single(),
      supabase
        .from("workforce_runs")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
    ]);

    if (profileData) setProfile(profileData as Profile);
    if (runsData) setRuns(runsData as WorkforceRun[]);
    setLoadingData(false);
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) {
      setAuthMessage("Supabase belum dikonfigurasi di .env.local.");
      return;
    }

    setAuthLoading(true);
    setAuthMessage(null);

    const { error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setAuthMessage(error.message);
    } else {
      setAuthMessage(
        isSignUp ? "Akun dibuat! Cek email untuk verifikasi." : null
      );
      await loadDashboard();
    }
    setAuthLoading(false);
  }

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    await loadDashboard();
  }

  const remainingQuota = profile
    ? Math.max(0, profile.monthly_quota - profile.used_quota)
    : 50;

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#1a120b] via-[#2b180a] to-[#0f172a] text-amber-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-amber-200 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Master Portal
          </Link>

          {userEmail && (
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar ({userEmail})
            </button>
          )}
        </div>

        <header className="mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
            <BarChart3 className="w-4 h-4" />
            Nuralyf Analytics & History
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Dashboard & Riwayat Eksekusi
          </h1>
        </header>

        {!supabase && (
          <div className="rounded-2xl bg-amber-400/10 border border-amber-300/30 p-5 text-sm text-amber-100 mb-8">
            <strong>Mode Lokal (Supabase belum terhubung):</strong> Tambahkan{" "}
            <code className="bg-black/40 px-1.5 py-0.5 rounded">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            dan{" "}
            <code className="bg-black/40 px-1.5 py-0.5 rounded">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            di <code>.env.local</code> untuk mengaktifkan login dan penyimpanan
            riwayat otomatis.
          </div>
        )}

        {loadingData ? (
          <div className="flex items-center gap-2 text-sm text-amber-200">
            <Loader2 className="w-4 h-4 animate-spin" />
            Memuat data dashboard...
          </div>
        ) : !userEmail ? (
          <section className="max-w-md rounded-3xl bg-white/5 backdrop-blur-md border border-white/15 p-7">
            <div className="flex items-center gap-2 text-sm font-bold text-white mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              {isSignUp ? "Daftar Akun Nuralyf" : "Masuk ke Dashboard"}
            </div>
            <p className="text-xs text-amber-100/70 mb-5">
              Simpan semua riwayat perintah AI Command Center dan pantau kuota
              bulananmu.
            </p>

            <form onSubmit={handleAuth} className="space-y-3">
              <input
                type="email"
                required
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-black/30 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-amber-100/40 focus:outline-none focus:border-amber-400"
              />
              <input
                type="password"
                required
                minLength={6}
                placeholder="Password (min. 6 karakter)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-black/30 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-amber-100/40 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                disabled={authLoading}
                className="w-full rounded-xl bg-amber-400 text-slate-950 font-bold text-sm py-2.5 hover:bg-amber-300 transition disabled:opacity-50"
              >
                {authLoading
                  ? "Memproses..."
                  : isSignUp
                  ? "Daftar Akun"
                  : "Masuk"}
              </button>
            </form>

            {authMessage && (
              <p className="mt-3 text-xs text-amber-200">{authMessage}</p>
            )}

            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="mt-4 text-xs text-amber-300 hover:underline"
            >
              {isSignUp
                ? "Sudah punya akun? Masuk di sini"
                : "Belum punya akun? Daftar gratis"}
            </button>
          </section>
        ) : (
          <div className="space-y-8">
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="text-xs text-amber-100/70 mb-1">
                  Total Eksekusi
                </div>
                <div className="text-3xl font-extrabold text-white">
                  {runs.length}
                </div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="text-xs text-amber-100/70 mb-1">
                  Sisa Kuota Bulan Ini
                </div>
                <div className="text-3xl font-extrabold text-emerald-300">
                  {remainingQuota}
                  <span className="text-sm font-medium text-amber-100/60">
                    {" "}
                    / {profile?.monthly_quota ?? 50}
                  </span>
                </div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <div className="text-xs text-amber-100/70 mb-1">
                  Paket Aktif
                </div>
                <div className="text-2xl font-extrabold uppercase text-amber-300 inline-flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  {profile?.plan ?? "Free"}
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-300" />
                Riwayat Command Center
              </h2>

              {runs.length === 0 ? (
                <div className="rounded-2xl bg-white/5 border border-white/10 p-6 text-sm text-amber-100/70">
                  Belum ada riwayat tersimpan. Coba jalankan perintah dari{" "}
                  <Link href="/" className="text-amber-300 underline">
                    Global AI Command Center
                  </Link>
                  .
                </div>
              ) : (
                runs.map((run) => (
                  <div
                    key={run.id}
                    className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-amber-100/60 mb-1">
                          {new Date(run.created_at).toLocaleString("id-ID")}
                        </div>
                        <div className="font-bold text-white text-sm">
                          {run.prompt}
                        </div>
                        <div className="text-xs text-amber-300 mt-0.5">
                          {run.intent}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          exportReportToPdf({
                            prompt: run.prompt,
                            intent: run.intent,
                            executiveSummary: run.executive_summary,
                            routes: run.routes,
                            timestamp: run.created_at,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full bg-amber-400 text-slate-950 hover:bg-amber-300 transition"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        Export PDF
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {run.departments.map((dept) => (
                        <span
                          key={dept}
                          className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-amber-200"
                        >
                          {dept}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}