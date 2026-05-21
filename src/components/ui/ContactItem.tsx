// ============================================================
// Componente: ContactItem
// Item de contato reutilizável (responsável, telefone, email, etc)
// ============================================================

interface ContactItemProps {
  icon: string;
  label: string;
  value: string;
  href?: string;
  /** Subtítulo (ex: parentesco do responsável) */
  sublabel?: string;
}

export function ContactItem({
  icon,
  label,
  value,
  href,
  sublabel,
}: ContactItemProps) {
  const content = (
    <>
      <span
        className="text-lg leading-none shrink-0 mt-0.5"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/40 leading-tight">
          {label}
        </p>
        <p className="text-sm font-medium text-white/90 mt-0.5 break-words leading-snug">
          {value}
        </p>
        {sublabel && (
          <p className="text-xs text-white/40 mt-0.5">{sublabel}</p>
        )}
      </div>
    </>
  );

  const baseClass =
    "flex items-start gap-3 py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-colors duration-200";

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        aria-label={`${label}: ${value}`}
        className={`${baseClass} group cursor-pointer`}
      >
        {content}
        <span
          className="text-white/20 group-hover:text-white/50 transition-colors mt-0.5 shrink-0"
          aria-hidden="true"
        >
          ↗
        </span>
      </a>
    );
  }

  return (
    <div className={baseClass} aria-label={`${label}: ${value}`}>
      {content}
    </div>
  );
}
