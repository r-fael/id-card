// ============================================================
// Types: Perfil Criança
// Custom Type no Prismic: "crianca"
// ============================================================

import type {
  ImageField,
  KeyTextField,
  DateField,
  SelectField,
} from "./shared.types";
import type { PrismicDocumentWithUID } from "@prismicio/client";

/** Tipo de responsável para o campo de grupo da Criança */
export interface ResponsavelItem {
  nome_responsavel: KeyTextField;
  contato_responsavel: KeyTextField;
  parentesco: KeyTextField;
}

/** Dados fortemente tipados do documento Criança */
export interface CriancaData {
  foto: ImageField;
  nome_completo: KeyTextField;
  /**
   * Data de nascimento (YYYY-MM-DD).
   * Idade calculada no front-end via calculateAge()
   */
  data_nascimento: DateField;
  /** null = sem alergias conhecidas → não renderizar */
  alergias: KeyTextField;
  tipo_sanguineo: SelectField<"A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | "Não sei">;
  /** null = sem deficiência → não renderizar */
  pcd: KeyTextField;
  responsaveis: ResponsavelItem[];
  endereco: KeyTextField;
  email: KeyTextField;
  /** Slug do card Pessoa do desenvolvedor */
  desenvolvedor_slug: KeyTextField;
}

/**
 * Documento Criança do Prismic.
 * Usamos Record<string, any> no generic para satisfazer o constraint
 * do PrismicDocument. Os dados reais são acessados via cast para CriancaData.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CriancaDocument = PrismicDocumentWithUID<Record<string, any>, "crianca"> & {
  data: CriancaData;
};
