// ============================================================
// Card: Idoso
// Tema: esmeralda/verde | Inclui medicamentos e condições médicas
// ============================================================

import { PrismicRichText } from "@prismicio/react";
import { CardWrapper, CardSection } from "@/components/ui/CardWrapper";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { HealthBadge } from "@/components/ui/HealthBadge";
import { ContactItem } from "@/components/ui/ContactItem";
import { DeveloperFooter } from "@/components/ui/DeveloperFooter";
import { hasValue, filterEmpty } from "@/lib/utils/conditionalRender";
import { formatAge } from "@/lib/utils/calculateAge";
import type { IdosoDocument } from "@/types/elderly.types";

interface ElderlyCardProps {
  document: IdosoDocument;
}

export function ElderlyCard({ document }: ElderlyCardProps) {
  const d = document.data;
  const age = formatAge(d.data_nascimento);
  const responsaveis = filterEmpty(d.responsaveis, "nome_responsavel");
  const contatosEmergencia = filterEmpty(
    d.contatos_emergencia,
    "nome_contato"
  );

  /* Verifica se medicamentos RichText tem conteúdo */
  const hasMeds =
    Array.isArray(d.medicamentos_continuos) &&
    d.medicamentos_continuos.length > 0;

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
            "linear-gradient(145deg, #064e3b 0%, #16161d 40%, #0f0f13 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-16 -left-16 w-48 h-48 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle, #10b981, transparent)" }}
        aria-hidden="true"
      />

      <div className="relative p-6 flex flex-col gap-5">
        {/* ── CABEÇALHO ── */}
        <CardSection className="flex flex-col items-center text-center gap-3 pt-2">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-xs" aria-hidden="true">🧓</span>
            <span className="text-xs font-semibold text-emerald-300 uppercase tracking-widest">
              Idoso
            </span>
          </div>

          <ProfilePhoto
            image={d.foto}
            name={d.nome_completo ?? ""}
            variant="default"
            size={108}
            ringClassName="ring-emerald-500/50"
          />

          <div>
            {hasValue(d.nome_completo) && (
              <h1 className="font-display text-xl font-bold text-white leading-tight">
                {d.nome_completo}
              </h1>
            )}
            {age && (
              <p className="text-sm font-medium text-emerald-300 mt-1">
                {age}
              </p>
            )}
          </div>
        </CardSection>

        {/* ── SAÚDE & CONDIÇÕES ── */}
        {(hasValue(d.tipo_sanguineo) ||
          hasValue(d.alergias) ||
          hasValue(d.pcd) ||
          hasValue(d.condicoes_medicas) ||
          hasMeds) && (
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
              {hasValue(d.condicoes_medicas) && (
                <HealthBadge
                  type="condition"
                  label="Condições Médicas"
                  value={d.condicoes_medicas ?? undefined}
                />
              )}
              {hasValue(d.pcd) && (
                <HealthBadge
                  type="pcd"
                  label="Deficiência (PcD)"
                  value={d.pcd ?? undefined}
                />
              )}
              {hasMeds && (
                <div className="flex items-start gap-2 px-3 py-2 rounded-xl border bg-violet-500/15 border-violet-500/30 text-violet-300 text-sm font-medium">
                  <span className="text-base shrink-0 mt-0.5" aria-hidden="true">💊</span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider opacity-70 leading-tight mb-1">
                      Medicamentos Contínuos
                    </p>
                    <div className="prose prose-invert prose-sm max-w-none text-violet-200 [&_ul]:list-disc [&_ul]:pl-4 [&_li]:my-0.5">
                      <PrismicRichText field={d.medicamentos_continuos} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardSection>
        )}

        {/* ── CONTATOS E EMERGÊNCIA ── */}
        {(responsaveis.length > 0 ||
          contatosEmergencia.length > 0 ||
          hasValue(d.endereco) ||
          hasValue(d.email)) && (
          <CardSection>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-4 rounded-full bg-emerald-400" aria-hidden="true" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-300/80">
                Contatos
              </h2>
            </div>
            <div className="flex flex-col gap-2">
              {contatosEmergencia.map((c, i) => (
                <ContactItem
                  key={i}
                  icon="🚨"
                  label={c.relacao ?? `Emergência ${i + 1}`}
                  value={c.nome_contato ?? ""}
                  href={
                    c.telefone_contato
                      ? `tel:${c.telefone_contato.replace(/\D/g, "")}`
                      : undefined
                  }
                  sublabel={c.telefone_contato ?? undefined}
                />
              ))}
              {responsaveis.map((r, i) => (
                <ContactItem
                  key={`resp-${i}`}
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

        <DeveloperFooter developerSlug={d.desenvolvedor_slug ?? null} />
      </div>
    </CardWrapper>
  );
}
