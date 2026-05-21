// ============================================================
// Types: Perfil Pet
// Custom Type no Prismic: "pet"
// ============================================================

import type {
  ImageField,
  KeyTextField,
  DateField,
  SelectField,
} from "./shared.types";
import type { PrismicDocumentWithUID } from "@prismicio/client";

/** Espécies suportadas — determina o tema visual do card */
export type EspeciePet = "cachorro" | "gato";

export interface ResponsavelItem {
  nome_responsavel: KeyTextField;
  contato_responsavel: KeyTextField;
  parentesco: KeyTextField;
}

/** Dados fortemente tipados do documento Pet */
export interface PetData {
  foto: ImageField;
  nome_completo: KeyTextField;
  data_nascimento: DateField;
  /**
   * Espécie do pet — CONTROLA tema visual do card e as orelhinhas.
   * "cachorro" → âmbar/DogEars | "gato" → lilás/CatEars
   */
  especie: SelectField<EspeciePet>;
  raca: KeyTextField;
  cor: KeyTextField;
  alergias: KeyTextField;
  castrado: SelectField<"Sim" | "Não">;
  responsaveis: ResponsavelItem[];
  desenvolvedor_slug: KeyTextField;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PetDocument = PrismicDocumentWithUID<Record<string, any>, "pet"> & {
  data: PetData;
};
