import {
  Code2,
  Palette,
  TrendingUp,
  Clapperboard,
  Wallet,
  Settings,
  Scale,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import CommandCenter from "@/components/CommandCenter";
import Link from "next/link"

const departments = [
  {
    number: "01",
    name: "Developers",
    tagline: "Ship faster with AI engineering tools.",
    skills: "6 AI Skills",
    href: "https://nuralyf-dev-hub.vercel.app/",
    icon: Code2,
    badge: "bg-sky-400 text-slate-950",
    border: "hover:border-sky-400/70",
  },
  {
    number: "02",
    name: "Design",
    tagline: "Craft interfaces, systems, and visuals.",
    skills: "6 AI Skills",
    href: "https://nuralyf-design-hub-1vq7.vercel.app/",
    icon: Palette,
    badge: "bg-pink-400 text-slate-950",
    border: "hover:border-pink-400/70",
  },
  {
    number: "03",
    name: "Marketing",
    tagline: "Grow demand, campaigns, and conversions.",
    skills: "6 AI Skills",
    href: "https://nuralyf-marketing-hub.vercel.app/",
    icon: TrendingUp,
    badge: "bg-amber-400 text-slate-950",
    border: "hover:border-amber-400/70",
  },
  {
    number: "04",
    name: "Social & Content",
    tagline: "Plan, write, and repurpose content.",
    skills: "6 AI Skills",
    href: "https://nuralyf-social-content-hub.vercel.app/",
    icon: Clapperboard,
    badge: "bg-purple-400 text-slate-950",
    border: "hover:border-purple-400/70",
  },
  {
    number: "05",
    name: "Finance",
    tagline: "Track margins, budgets, and forecasts.",
    skills: "6 AI Skills",
    href: "https://nuralyf-finance-hub.vercel.app/",
    icon: Wallet,
    badge: "bg-emerald-400 text-slate-950",
    border: "hover:border-emerald-400/70",
  },
  {
    number: "06",
    name: "Operations",
    tagline: "Run the business like a machine.",
    skills: "6 AI Skills",
    href: "https://nuralyf-operations-hub.vercel.app/",
    icon: Settings,
    badge: "bg-lime-400 text-slate-950",
    border: "hover:border-lime-400/70",
  },
  {
    number: "07",
    name: "Legal",
    tagline: "Read the fine print for you.",
    skills: "6 AI Skills",
    href: "https://nuralyf-legal-hub.vercel.app/",
    icon: Scale,
    badge: "bg-slate-200 text-slate-950",
    border: "hover:border-slate-300/70",
  },
];

export default function NuralyfWorkspacePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#1a120b] via-[#2b180a] to-[#0f172a] text-amber-50 px-6 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <header className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-widest uppercase text-amber-200 mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Nuralyf Group · AI Workforce
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            42 AI skills. 7 departments.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-lime-300">
              1 workspace.
            </span>
          </h1>
          <p className="text-sm md:text-base text-amber-100/80 max-w-2xl mx-auto mt-4">
            Akses seluruh department hub Nuralyf Group dalam satu portal terpusat—dibangun dengan Next.js, FastAPI, dan Gemini AI di Vercel.
          </p>
        </header>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-amber-200 transition-all duration-200 mb-10"
        >
          Buka Dashboard & Riwayat →
        </Link>
        
        {/* Global AI Command Center */}
        <CommandCenter />

        {/* Department Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <a
                key={dept.number}
                href={dept.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 transition-all duration-200 hover:-translate-y-1 hover:bg-white/10 ${dept.border}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${dept.badge}`}
                  >
                    {dept.number} / 07
                  </span>
                </div>

                <h2 className="text-xl font-extrabold text-white mb-1 flex items-center justify-between">
                  {dept.name}
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                </h2>
                <p className="text-xs text-amber-100/75 mb-5">{dept.tagline}</p>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-amber-200/90">
                  <span>{dept.skills}</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    Buka Hub →
                  </span>
                </div>
              </a>
            );
          })}
        </section>

        {/* Footer */}
        <footer className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-amber-100/60">
          <span>Nuralyf Group · AI Workforce Portal</span>
          <span>Powered by Next.js · FastAPI · Gemini AI · Vercel</span>
        </footer>
      </div>
    </main>
  );
}