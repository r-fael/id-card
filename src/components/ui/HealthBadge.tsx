// ============================================================
// Componente: HealthBadge
// Badge visual para dados de saúde (tipo sanguíneo, alergias, PcD)
// ============================================================

interface HealthBadgeProps {
  type: "blood" | "allergy" | "pcd" | "meds" | "condition";
  label: string;
  value?: string;
  /** Ícone emoji ou texto curto a exibir antes do valor */
  icon?: string;
}

const badgeStyles: Record<HealthBadgeProps["type"], string> = {
  blood:
    "bg-red-500/15 border-red-500/30 text-red-300",
  allergy:
    "bg-orange-500/15 border-orange-500/30 text-orange-300",
  pcd:
    "bg-blue-500/15 border-blue-500/30 text-blue-300",
  meds:
    "bg-violet-500/15 border-violet-500/30 text-violet-300",
  condition:
    "bg-rose-500/15 border-rose-500/30 text-rose-300",
};

const defaultIcons: Record<HealthBadgeProps["type"], string> = {
  blood: "🩸",
  allergy: "⚠️",
  pcd: "♿",
  meds: "💊",
  condition: "🏥",
};

export function HealthBadge({ type, label, value, icon }: HealthBadgeProps) {
  const displayIcon = icon ?? defaultIcons[type];
  const style = badgeStyles[type];

  return (
    <div
      role="status"
      aria-label={`${label}: ${value ?? "Informado"}`}
      className={`
        flex items-start gap-2 px-3 py-2 rounded-xl border
        text-sm font-medium
        ${style}
        transition-all duration-200
        hover:scale-[1.02]
      `}
    >
      <span className="text-base leading-tight mt-0.5 shrink-0" aria-hidden="true">
        {displayIcon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider opacity-70 leading-tight">
          {label}
        </p>
        {value && (
          <p className="font-bold leading-snug mt-0.5 break-words">{value}</p>
        )}
      </div>
    </div>
  );
}
