// ============================================================
// Card: Pessoa (Desenvolvedor)
// Tema: rosa-magenta premium | Card público de referência
// ============================================================

import Link from "next/link";
import { CardWrapper, CardSection } from "@/components/ui/CardWrapper";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { HealthBadge } from "@/components/ui/HealthBadge";
import { ContactItem } from "@/components/ui/ContactItem";
import { hasValue, filterEmpty } from "@/lib/utils/conditionalRender";
import { formatAge } from "@/lib/utils/calculateAge";
import type { PessoaDocument } from "@/types/person.types";

interface PersonCardProps {
  document: PessoaDocument;
}

export function PersonCard({ document }: PersonCardProps) {
  const d = document.data;
  const age = formatAge(d.data_nascimento);
  const contatosEmergencia = filterEmpty(
    d.contatos_emergencia,
    "nome_contato"
  );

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
            "linear-gradient(145deg, #4c0519 0%, #16161d 45%, #0f0f13 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle, #f43f5e, transparent)" }}
        aria-hidden="true"
      />

      <div className="relative p-6 flex flex-col gap-5">
        {/* ── CABEÇALHO ── */}
        <CardSection className="flex flex-col items-center text-center gap-3 pt-2">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20">
            <span className="text-xs" aria-hidden="true">💻</span>
            <span className="text-xs font-semibold text-rose-300 uppercase tracking-widest">
              Desenvolvedor
            </span>
          </div>

          <ProfilePhoto
            image={d.foto}
            name={d.nome_completo ?? ""}
            variant="default"
            size={108}
            ringClassName="ring-rose-500/50"
          />

          <div>
            {hasValue(d.nome_completo) && (
              <h1 className="font-display text-xl font-bold text-white leading-tight">
                {d.nome_completo}
              </h1>
            )}
            {hasValue(d.titulo) && (
              <p className="text-sm text-rose-300 font-medium mt-0.5">
                {d.titulo}
              </p>
            )}
            {age && (
              <p className="text-xs text-white/40 mt-1">{age}</p>
            )}
            {hasValue(d.bio_curta) && (
              <p className="text-xs text-white/50 mt-2 max-w-[220px] mx-auto italic leading-snug">
                &ldquo;{d.bio_curta}&rdquo;
              </p>
            )}

            {/* Instagram */}
            {hasValue(d.instagram) && (
              <a
                href={`https://instagram.com/${d.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram: @${d.instagram}`}
                className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-pink-500/20 text-xs font-semibold text-pink-300 hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-200"
              >
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                @{d.instagram}
              </a>
            )}
          </div>
        </CardSection>

        {/* ── SAÚDE & SEGURANÇA ── */}
        {(hasValue(d.tipo_sanguineo) ||
          hasValue(d.alergias) ||
          hasValue(d.pcd)) && (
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

        {/* Contatos de Emergência */}
        {contatosEmergencia.length > 0 && (
          <CardSection>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-4 rounded-full bg-rose-400" aria-hidden="true" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-rose-300/80">
                Contatos de Emergência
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
            </div>
          </CardSection>
        )}

        {/* ── GERAL ── */}
        {(hasValue(d.endereco) || hasValue(d.celular) || hasValue(d.email)) && (
          <CardSection>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-4 rounded-full bg-rose-400" aria-hidden="true" />
              <h2 className="text-xs font-bold uppercase tracking-widest text-rose-300/80">
                Contato
              </h2>
            </div>
            <div className="flex flex-col gap-2">
              {hasValue(d.celular) && (
                <ContactItem
                  icon="📱"
                  label="Celular / WhatsApp"
                  value={d.celular ?? ""}
                  href={`tel:${(d.celular ?? "").replace(/\D/g, "")}`}
                />
              )}
              {hasValue(d.email) && (
                <ContactItem
                  icon="✉️"
                  label="Email"
                  value={d.email ?? ""}
                  href={`mailto:${d.email}`}
                />
              )}
              {hasValue(d.endereco) && (
                <ContactItem icon="📍" label="Endereço" value={d.endereco ?? ""} />
              )}
            </div>
          </CardSection>
        )}

        {/* ── RODAPÉ: CTA para orçamento ── */}
        <footer className="mt-2 pt-4 border-t border-white/[0.07]">
          <a
            href={`mailto:${d.email ?? ""}?subject=Orçamento ID Card&body=Olá, gostaria de solicitar um orçamento para criar meu ID Card.`}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600/80 to-pink-600/80 hover:from-rose-500/80 hover:to-pink-500/80 border border-rose-500/30 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-rose-900/30 group"
            aria-label="Solicitar orçamento para criar seu ID Card"
          >
            <span>✨ Quero meu ID Card</span>
            <span className="group-hover:translate-x-0.5 transition-transform duration-200" aria-hidden="true">→</span>
          </a>
        </footer>
      </div>
    </CardWrapper>
  );
}
