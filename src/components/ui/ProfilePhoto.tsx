// ============================================================
// Componente: ProfilePhoto
// Foto de perfil com suporte a orelhinhas (Pet)
// ============================================================

import Image from "next/image";
import { CatEars } from "@/components/icons/CatEars";
import { DogEars } from "@/components/icons/DogEars";
import type { ImageField } from "@prismicio/client";

type PhotoVariant = "default" | "pet-cat" | "pet-dog";

interface ProfilePhotoProps {
  image: ImageField;
  name: string;
  variant?: PhotoVariant;
  size?: number;
  /** Classes extra para o container */
  className?: string;
  /** Classes extra para a borda/anel */
  ringClassName?: string;
}

const ringColors: Record<PhotoVariant, string> = {
  default: "ring-white/20",
  "pet-cat": "ring-purple-500/60",
  "pet-dog": "ring-amber-500/60",
};

export function ProfilePhoto({
  image,
  name,
  variant = "default",
  size = 112,
  className = "",
  ringClassName,
}: ProfilePhotoProps) {
  const imageUrl = image?.url;
  const ringClass = ringClassName ?? ringColors[variant];

  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Orelhinhas de gato — vazam para cima do container */}
      {variant === "pet-cat" && (
        <div
          aria-hidden="true"
          className="absolute -top-8 left-1/2 -translate-x-1/2 pointer-events-none z-10"
          style={{ width: size * 1.1 }}
        >
          <CatEars className="w-full h-auto drop-shadow-lg" />
        </div>
      )}

      {/* Orelhinhas de cachorro — vazam lateralmente */}
      {variant === "pet-dog" && (
        <div
          aria-hidden="true"
          className="absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none z-10"
          style={{ width: size * 1.3 }}
        >
          <DogEars className="w-full h-auto drop-shadow-lg" />
        </div>
      )}

      {/* Container da foto */}
      <div
        className={`relative rounded-full overflow-hidden ring-4 ${ringClass} ring-offset-2 ring-offset-transparent`}
        style={{ width: size, height: size }}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={image.alt ?? `Foto de ${name}`}
            fill
            sizes={`${size}px`}
            className="object-cover"
            priority
          />
        ) : (
          /* Fallback: avatar com inicial do nome */
          <div
            className="w-full h-full flex items-center justify-center bg-white/10 text-white font-display font-bold"
            style={{ fontSize: size * 0.38 }}
            aria-label={`Inicial do nome: ${name.charAt(0)}`}
          >
            {name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      {/* Halo/glow atrás da foto */}
      {(variant === "pet-cat" || variant === "pet-dog") && (
        <div
          className={`absolute inset-0 rounded-full blur-xl opacity-40 -z-10 ${
            variant === "pet-cat" ? "bg-purple-500" : "bg-amber-400"
          }`}
        />
      )}
    </div>
  );
}
