// ============================================================
// Ícone: Orelhas de Gato (SVG)
// Posicionadas absolutamente sobre a foto do pet
// ============================================================

interface CatEarsProps {
  className?: string;
}

export function CatEars({ className = "" }: CatEarsProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 60"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Orelha esquerda */}
      <polygon
        points="5,55 25,5 45,55"
        fill="#a855f7"
        stroke="#7e22ce"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Interior orelha esquerda */}
      <polygon
        points="15,52 25,18 35,52"
        fill="#d8b4fe"
        opacity="0.7"
      />
      {/* Orelha direita */}
      <polygon
        points="75,55 95,5 115,55"
        fill="#a855f7"
        stroke="#7e22ce"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Interior orelha direita */}
      <polygon
        points="85,52 95,18 105,52"
        fill="#d8b4fe"
        opacity="0.7"
      />
    </svg>
  );
}
