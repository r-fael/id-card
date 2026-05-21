// ============================================================
// Landing Page — ID Card Digital
// CTA para solicitar orçamento apontando para o card do Dev
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ID Card Digital — Identificação Fácil e Segura",
  description:
    "Crie seu cartão de identificação digital em minutos. Para crianças, idosos, pets e profissionais. Seguro, acessível e sempre com você.",
};

const DEVELOPER_SLUG = process.env.NEXT_PUBLIC_DEVELOPER_SLUG ?? "rafael";

const profiles = [
  {
    emoji: "🧒",
    label: "Criança",
    description: "Segurança para os pequenos",
    color: "from-indigo-600/30 to-indigo-900/20",
    border: "border-indigo-500/20",
    badge: "text-indigo-300",
    badgeBg: "bg-indigo-500/10",
    glow: "group-hover:shadow-indigo-500/20",
  },
  {
    emoji: "🧓",
    label: "Idoso",
    description: "Saúde e emergência em destaque",
    color: "from-emerald-600/30 to-emerald-900/20",
    border: "border-emerald-500/20",
    badge: "text-emerald-300",
    badgeBg: "bg-emerald-500/10",
    glow: "group-hover:shadow-emerald-500/20",
  },
  {
    emoji: "🐾",
    label: "Pet",
    description: "Gato ou cachorro, sempre identificado",
    color: "from-purple-600/30 to-purple-900/20",
    border: "border-purple-500/20",
    badge: "text-purple-300",
    badgeBg: "bg-purple-500/10",
    glow: "group-hover:shadow-purple-500/20",
  },
  {
    emoji: "💻",
    label: "Profissional",
    description: "Sua identidade digital completa",
    color: "from-rose-600/30 to-rose-900/20",
    border: "border-rose-500/20",
    badge: "text-rose-300",
    badgeBg: "bg-rose-500/10",
    glow: "group-hover:shadow-rose-500/20",
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-dvh flex flex-col items-center justify-center overflow-hidden">
      {/* Background decorativo */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #f43f5e, transparent)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-5"
          style={{ background: "radial-gradient(circle, #a855f7, transparent)" }}
        />
        {/* Grid lines decorativas */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="w-full max-w-2xl mx-auto px-6 py-16 flex flex-col items-center gap-12">
        {/* Hero */}
        <header className="text-center flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-white/50 font-medium mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" aria-hidden="true" />
            Identificação Digital
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
            Seu ID Card,{" "}
            <span
              className="bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400 bg-clip-text text-transparent"
            >
              sempre com você
            </span>
          </h1>
          <p className="text-white/50 text-base sm:text-lg max-w-md leading-relaxed">
            Cartões de identificação digital para crianças, idosos, pets e
            profissionais. Seguro, acessível e fácil de compartilhar.
          </p>
        </header>

        {/* Cards de perfil */}
        <section aria-label="Tipos de perfil disponíveis">
          <h2 className="sr-only">Perfis disponíveis</h2>
          <div className="grid grid-cols-2 gap-3 w-full">
            {profiles.map((p) => (
              <div
                key={p.label}
                className={`group relative flex flex-col gap-2 p-4 rounded-2xl bg-gradient-to-br ${p.color} border ${p.border} transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${p.glow} cursor-default`}
              >
                <span className="text-2xl" aria-hidden="true">{p.emoji}</span>
                <div>
                  <span
                    className={`inline-block text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${p.badgeBg} ${p.badge} mb-1`}
                  >
                    {p.label}
                  </span>
                  <p className="text-sm text-white/55 leading-snug">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 w-full max-w-xs">
          <Link
            href={`/pessoa/${DEVELOPER_SLUG}`}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-semibold text-sm shadow-xl shadow-rose-900/40 transition-all duration-200 hover:scale-[1.02] group"
            aria-label="Solicitar orçamento para criar seu ID Card"
          >
            <span>✨ Solicitar meu ID Card</span>
            <span
              className="group-hover:translate-x-0.5 transition-transform duration-200"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
          <p className="text-xs text-white/30 text-center">
            Seus dados ficam apenas no seu cartão.{" "}
            <span className="text-white/50">LGPD compliant.</span>
          </p>
        </div>
      </div>
    </main>
  );
}
