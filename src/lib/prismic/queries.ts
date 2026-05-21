// ============================================================
// Prismic: Queries por Tipo de Perfil
// ============================================================

import { client } from "./client";
import type { CriancaDocument } from "@/types/child.types";
import type { IdosoDocument } from "@/types/elderly.types";
import type { PetDocument } from "@/types/pet.types";
import type { PessoaDocument } from "@/types/person.types";
import { notFound } from "next/navigation";

/** Tipo de perfil — mapeado ao Custom Type no Prismic */
export type ProfileType = "crianca" | "idoso" | "pet" | "pessoa";

/** Retorna todos os slugs de um tipo de perfil (para generateStaticParams) */
export async function getAllSlugs(type: ProfileType): Promise<string[]> {
  if (!client) return [];
  try {
    const docs = await client.getAllByType(type);
    return docs
      .map((doc) => doc.uid)
      .filter((uid): uid is string => uid !== null);
  } catch {
    return [];
  }
}

/** Busca documento Criança por slug */
export async function getChildBySlug(slug: string): Promise<CriancaDocument> {
  if (!client) notFound();
  try {
    return await client.getByUID<CriancaDocument>("crianca", slug);
  } catch {
    notFound();
  }
}

/** Busca documento Idoso por slug */
export async function getElderlyBySlug(slug: string): Promise<IdosoDocument> {
  if (!client) notFound();
  try {
    return await client.getByUID<IdosoDocument>("idoso", slug);
  } catch {
    notFound();
  }
}

/** Busca documento Pet por slug */
export async function getPetBySlug(slug: string): Promise<PetDocument> {
  if (!client) notFound();
  try {
    return await client.getByUID<PetDocument>("pet", slug);
  } catch {
    notFound();
  }
}

/** Busca documento Pessoa por slug */
export async function getPersonBySlug(slug: string): Promise<PessoaDocument> {
  if (!client) notFound();
  try {
    return await client.getByUID<PessoaDocument>("pessoa", slug);
  } catch {
    notFound();
  }
}
