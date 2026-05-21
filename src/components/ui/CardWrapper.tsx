"use client";

// ============================================================
// Componente: CardWrapper (Animação de Entrada — Framer Motion)
// Wrapper base para todos os cards de perfil
// ============================================================

import { motion, type Variants } from "framer-motion";
import { ReactNode } from "react";

interface CardWrapperProps {
  children: ReactNode;
  /** Delay extra para animação em cascata (segundos) */
  delay?: number;
  className?: string;
}

/** Variantes de animação do card */
const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

export function CardWrapper({
  children,
  delay = 0,
  className = "",
}: CardWrapperProps) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      transition={{
        delay,
        duration: 0.6,
        // Framer Motion aceita bezier como [x1, y1, x2, y2] — tipagem correta
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        staggerChildren: 0.08,
      }}
      whileHover={{
        scale: 1.012,
        transition: { duration: 0.25, ease: "easeOut" },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Variante para seções internas do card (stagger children) */
export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

/** Wrapper para seções individuais do card */
export function CardSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={sectionVariants}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
