// ============================================================
// Ícone: Orelhas de Cachorro (SVG)
// Posicionadas absolutamente sobre a foto do pet
// ============================================================

interface DogEarsProps {
  className?: string;
}

export function DogEars({ className = "" }: DogEarsProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 140 70"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Orelha esquerda — caída e arredondada */}
      <ellipse
        cx="22"
        cy="42"
        rx="20"
        ry="28"
        fill="#d97706"
        stroke="#92400e"
        strokeWidth="2"
        transform="rotate(-20 22 42)"
      />
      {/* Detalhe interior orelha esquerda */}
      <ellipse
        cx="22"
        cy="44"
        rx="12"
        ry="20"
        fill="#fbbf24"
        opacity="0.6"
        transform="rotate(-20 22 44)"
      />
      {/* Orelha direita — caída e arredondada */}
      <ellipse
        cx="118"
        cy="42"
        rx="20"
        ry="28"
        fill="#d97706"
        stroke="#92400e"
        strokeWidth="2"
        transform="rotate(20 118 42)"
      />
      {/* Detalhe interior orelha direita */}
      <ellipse
        cx="118"
        cy="44"
        rx="12"
        ry="20"
        fill="#fbbf24"
        opacity="0.6"
        transform="rotate(20 118 44)"
      />
    </svg>
  );
}
