// ============================================================
// Types: Perfil Idoso
// Custom Type no Prismic: "idoso"
// ============================================================

import type {
  ImageField,
  KeyTextField,
  DateField,
  SelectField,
  RichTextField,
} from "./shared.types";
import type { PrismicDocumentWithUID } from "@prismicio/client";

export interface ResponsavelItem {
  nome_responsavel: KeyTextField;
  contato_responsavel: KeyTextField;
  parentesco: KeyTextField;
}

export interface ContatoEmergenciaItem {
  nome_contato: KeyTextField;
  telefone_contato: KeyTextField;
  relacao: KeyTextField;
}

/** Dados fortemente tipados do documento Idoso */
export interface IdosoData {
  foto: ImageField;
  nome_completo: KeyTextField;
  data_nascimento: DateField;
  alergias: KeyTextField;
  tipo_sanguineo: SelectField<"A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | "Não sei">;
  pcd: KeyTextField;
  /** Lista de medicamentos de uso contínuo (RichText para suportar listas) */
  medicamentos_continuos: RichTextField;
  /** Condições médicas pré-existentes (ex: hipertensão, diabetes) */
  condicoes_medicas: KeyTextField;
  responsaveis: ResponsavelItem[];
  contatos_emergencia: ContatoEmergenciaItem[];
  endereco: KeyTextField;
  email: KeyTextField;
  desenvolvedor_slug: KeyTextField;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type IdosoDocument = PrismicDocumentWithUID<Record<string, any>, "idoso"> & {
  data: IdosoData;
};
