// ============================================================
// Card: Pet
// Tema dinâmico: Gato → lilás/roxo | Cachorro → âmbar/dourado
// Inclui orelhinhas SVG sobre a foto conforme espécie
// ============================================================

import { CardWrapper, CardSection } from "@/components/ui/CardWrapper";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { HealthBadge } from "@/components/ui/HealthBadge";
import { ContactItem } from "@/components/ui/ContactItem";
import { DeveloperFooter } from "@/components/ui/DeveloperFooter";
import { hasValue, filterEmpty } from "@/lib/utils/conditionalRender";
import { formatAge } from "@/lib/utils/calculateAge";
import type { PetDocument, EspeciePet } from "@/types/pet.types";

interface PetCardProps {
  document: PetDocument;
}

// ─── Configuração de tema por espécie ───────────────────────────────────────

interface PetTheme {
  gradient: string;
  orb: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  ageText: string;
  sectionAccent: string;
  emoji: string;
  label: string;
  ringClass: string;
  photoVariant: "pet-cat" | "pet-dog";
}

const petThemes: Record<EspeciePet, PetTheme> = {
  gato: {
    gradient: "linear-gradient(145deg, #3b0764 0%, #16161d 40%, #0f0f13 100%)",
    orb: "radial-gradient(circle, #a855f7, transparent)",
    badgeBg: "bg-purple-500/10",
    badgeBorder: "border-purple-500/20",
    badgeText: "text-purple-300",
    ageText: "text-purple-300",
    sectionAccent: "bg-purple-400",
    emoji: "🐱",
    label: "Gato",
    ringClass: "ring-purple-500/50",
    photoVariant: "pet-cat",
  },
  cachorro: {
    gradient: "linear-gradient(145deg, #451a03 0%, #16161d 40%, #0f0f13 100%)",
    orb: "radial-gradient(circle, #f59e0b, transparent)",
    badgeBg: "bg-amber-500/10",
    badgeBorder: "border-amber-500/20",
    badgeText: "text-amber-300",
    ageText: "text-amber-300",
    sectionAccent: "bg-amber-400",
    emoji: "🐶",
    label: "Cachorro",
    ringClass: "ring-amber-500/50",
    photoVariant: "pet-dog",
  },
};

// Fallback para espécie desconhecida ou nula
const fallbackTheme: PetTheme = petThemes.cachorro;

// ─── Componente ─────────────────────────────────────────────────────────────

export function PetCard({ document }: PetCardProps) {
  const d = document.data;
  const age = formatAge(d.data_nascimento, true); // exibe meses para < 2 anos
  const responsaveis = filterEmpty(d.responsaveis, "nome_responsavel");

  // Tema dinâmico por espécie
  const especie = d.especie as EspeciePet | null;
  const theme = especie ? (petThemes[especie] ?? fallbackTheme) : fallbackTheme;

  return (
    <CardWrapper
      className="relative w-full max-w-sm mx-auto rounded-3xl overflow-hidden noise"
      aria-label={`Cartão de identificação pet: ${d.nome_completo}`}
    >
      {/* Background gradient dinâmico */}
      <div
        className="absolute inset-0 -z-10"
        style={{ background: theme.gradient }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: theme.orb }}
        aria-hidden="true"
      />

      <div className="relative p-6 flex flex-col gap-5">
        {/* ── CABEÇALHO ── */}
        <CardSection className="flex flex-col items-center text-center gap-3 pt-4">
          {/* Badge de espécie */}
          <div
            className={`flex items-center gap-2 px-3 py-1 rounded-full border ${theme.badgeBg} ${theme.badgeBorder}`}
          >
            <span className="text-xs" aria-hidden="true">{theme.emoji}</span>
            <span
              className={`text-xs font-semibold uppercase tracking-widest ${theme.badgeText}`}
            >
              {theme.label}
            </span>
          </div>

          {/* Foto com orelhinhas (margem extra no topo para acomodar) */}
          <div className="mt-4">
            <ProfilePhoto
              image={d.foto}
              name={d.nome_completo ?? ""}
              variant={theme.photoVariant}
              size={108}
              ringClassName={theme.ringClass}
            />
          </div>

          <div>
            {hasValue(d.nome_completo) && (
              <h1 className="font-display text-xl font-bold text-white leading-tight">
                {d.nome_completo}
              </h1>
            )}
            {age && (
              <p className={`text-sm font-medium mt-1 ${theme.ageText}`}>
                {age}
              </p>
            )}

            {/* Detalhes: raça, cor */}
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {hasValue(d.raca) && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/8 text-white/60 border border-white/10">
                  {d.raca}
                </span>
              )}
              {hasValue(d.cor) && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/8 text-white/60 border border-white/10">
                  🎨 {d.cor}
                </span>
              )}
            </div>
          </div>
        </CardSection>

        {/* ── SAÚDE ── */}
        {(hasValue(d.alergias) || hasValue(d.castrado)) && (
          <CardSection>
            <div className="flex items-center gap-2 mb-3">
              <div
                className={`w-1 h-4 rounded-full ${theme.sectionAccent}`}
                aria-hidden="true"
              />
              <h2
                className={`text-xs font-bold uppercase tracking-widest ${theme.badgeText} opacity-80`}
              >
                Saúde
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {hasValue(d.alergias) && (
                <HealthBadge
                  type="allergy"
                  label="Alergias"
                  value={d.alergias ?? undefined}
                />
              )}
              {hasValue(d.castrado) && (
                <HealthBadge
                  type="condition"
                  label="Castrado"
                  value={d.castrado ?? undefined}
                  icon={d.castrado === "Sim" ? "✅" : "❌"}
                />
              )}
            </div>
          </CardSection>
        )}

        {/* ── RESPONSÁVEIS ── */}
        {responsaveis.length > 0 && (
          <CardSection>
            <div className="flex items-center gap-2 mb-3">
              <div
                className={`w-1 h-4 rounded-full ${theme.sectionAccent}`}
                aria-hidden="true"
              />
              <h2
                className={`text-xs font-bold uppercase tracking-widest ${theme.badgeText} opacity-80`}
              >
                Tutores
              </h2>
            </div>
            <div className="flex flex-col gap-2">
              {responsaveis.map((r, i) => (
                <ContactItem
                  key={i}
                  icon="👤"
                  label={r.parentesco ?? `Tutor ${i + 1}`}
                  value={r.nome_responsavel ?? ""}
                  href={
                    r.contato_responsavel
                      ? `tel:${r.contato_responsavel.replace(/\D/g, "")}`
                      : undefined
                  }
                  sublabel={r.contato_responsavel ?? undefined}
                />
              ))}
            </div>
          </CardSection>
        )}

        <DeveloperFooter developerSlug={d.desenvolvedor_slug ?? null} />
      </div>
    </CardWrapper>
  );
}
