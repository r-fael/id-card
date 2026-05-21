// ============================================================
// Componente: DeveloperFooter
// Rodapé discreto presente em todos os cards (exceto Pessoa)
// Aponta para o card do Desenvolvedor
// ============================================================

import Link from "next/link";

interface DeveloperFooterProps {
  developerSlug: string | null;
  accentColor?: string;
}

export function DeveloperFooter({
  developerSlug,
  accentColor = "rgba(255,255,255,0.08)",
}: DeveloperFooterProps) {
  if (!developerSlug) return null;

  return (
    <footer
      className="mt-4 pt-4 border-t border-white/[0.07]"
      aria-label="Link para o desenvolvedor deste card"
    >
      <Link
        href={`/pessoa/${developerSlug}`}
        className="flex items-center justify-center gap-2 text-xs text-white/35 hover:text-white/60 transition-colors duration-300 group"
        aria-label="Ver cartão do desenvolvedor deste sistema"
      >
        <span
          className="w-4 h-px bg-white/20 group-hover:bg-white/40 transition-colors"
          aria-hidden="true"
        />
        <span className="font-medium tracking-wide">
          feito com ♥ por{" "}
          <span className="underline underline-offset-2 decoration-dotted group-hover:decoration-solid">
            Rafael
          </span>
        </span>
        <span
          className="w-4 h-px bg-white/20 group-hover:bg-white/40 transition-colors"
          aria-hidden="true"
        />
      </Link>
    </footer>
  );
}
