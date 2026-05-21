// ============================================================
// Card: Criança
// Tema: azul-índigo | Foco: professores e emergência
// ============================================================

import { CardWrapper, CardSection } from "@/components/ui/CardWrapper";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { HealthBadge } from "@/components/ui/HealthBadge";
import { ContactItem } from "@/components/ui/ContactItem";
import { DeveloperFooter } from "@/components/ui/DeveloperFooter";
import { hasValue, filterEmpty } from "@/lib/utils/conditionalRender";
import { formatAge } from "@/lib/utils/calculateAge";
import type { CriancaDocument } from "@/types/child.types";

interface ChildCardProps {
  document: CriancaDocument;
}

export function ChildCard({ document }: ChildCardProps) {
  const d = document.data;
  const age = formatAge(d.data_nascimento);
  const responsaveis = filterEmpty(d.responsaveis, "nome_responsavel");

  return (
    <CardWrapper
      className="relative w-full max-w-sm mx-auto rounded-3xl overflow-hidden noise"
      aria-label={`Cartão de identificação: ${d.nome_completo}`}
    >
      {/* Background gradient temático */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(145deg, #1e1b4b 0%, #16161d 40%, #0f0f13 100%)",
        }}
        aria-hidden="true"
      />
      {/* Orb decorativo */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
        aria-hidden="true"
      />

      <div className="relative p-6 flex flex-col gap-5">
        {/* ── CABEÇALHO ── */}
        <CardSection className="flex flex-col items-center text-center gap-3 pt-2">
          {/* Badge de tipo */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <span className="text-xs" aria-hidden="true">🧒</span>
            <span className="text-xs font-semibold text-indigo-300 uppercase tracking-widest">
              Criança
            </span>
          </div>

          <ProfilePhoto
            image={d.foto}
            name={d.nome_completo ?? ""}
            variant="default"
            size={108}
            ringClassName="ring-indigo-500/50"
          />

          <div>
            {hasValue(d.nome_completo) && (
              <h1 className="font-display text-xl font-bold text-white leading-tight">
                {d.nome_completo}
              </h1>
            )}
            {age && (
              <p className="text-sm font-medium text-indigo-300 mt-1">
                {age}
              </p>
            )}
          </div>
        </CardSection>

        {/* ── SAÚDE (Destaque Visual) ── */}
        {(hasValue(d.tipo_sanguineo) || hasValue(d.alergias) || hasValue(d.pcd)) && (
          <CardSection>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-4 rounded-full bg-red-400" aria-hidden="true" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-red-300/80">
                Saúde & Emergência
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {hasValue(d.tipo_sanguineo) && (
                <HealthBadge
                  type="blood"
                  label="Tipo Sanguíneo"
                  value={d.tipo_sanguineo ?? undefined}
                />
              )}
              {hasValue(d.alergias) && (
                <HealthBadge
                  type="allergy"
                  label="Alergias"
                  value={d.alergias ?? undefined}
                />
              )}
              {hasValue(d.pcd) && (
                <HealthBadge
                  type="pcd"
                  label="Deficiência (PcD)"
                  value={d.pcd ?? undefined}
                />
              )}
            </div>
          </CardSection>
        )}

        {/* ── CONTATOS ── */}
        {(responsaveis.length > 0 || hasValue(d.endereco) || hasValue(d.email)) && (
          <CardSection>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-4 rounded-full bg-indigo-400" aria-hidden="true" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-300/80">
                Contatos
              </h2>
            </div>
            <div className="flex flex-col gap-2">
              {responsaveis.map((r, i) => (
                <ContactItem
                  key={i}
                  icon="👤"
                  label={r.parentesco ?? `Responsável ${i + 1}`}
                  value={r.nome_responsavel ?? ""}
                  href={
                    r.contato_responsavel
                      ? `tel:${r.contato_responsavel.replace(/\D/g, "")}`
                      : undefined
                  }
                  sublabel={r.contato_responsavel ?? undefined}
                />
              ))}
              {hasValue(d.endereco) && (
                <ContactItem icon="📍" label="Endereço" value={d.endereco ?? ""} />
              )}
              {hasValue(d.email) && (
                <ContactItem
                  icon="✉️"
                  label="Email"
                  value={d.email ?? ""}
                  href={`mailto:${d.email}`}
                />
              )}
            </div>
          </CardSection>
        )}

        {/* ── RODAPÉ ── */}
        <DeveloperFooter developerSlug={d.desenvolvedor_slug ?? null} />
      </div>
    </CardWrapper>
  );
}
