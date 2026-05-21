// ============================================================
// Types: Perfil Pessoa (Desenvolvedor)
// Custom Type no Prismic: "pessoa"
// ============================================================

import type {
  ImageField,
  KeyTextField,
  DateField,
  SelectField,
  LinkField,
} from "./shared.types";
import type { PrismicDocumentWithUID } from "@prismicio/client";

export interface ContatoEmergenciaItem {
  nome_contato: KeyTextField;
  telefone_contato: KeyTextField;
  relacao: KeyTextField;
}

/** Dados fortemente tipados do documento Pessoa */
export interface PessoaData {
  foto: ImageField;
  nome_completo: KeyTextField;
  data_nascimento: DateField;
  /** Handle do Instagram sem @ — null = não renderizar */
  instagram: KeyTextField;
  instagram_link: LinkField;
  tipo_sanguineo: SelectField<"A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | "Não sei">;
  alergias: KeyTextField;
  pcd: KeyTextField;
  contatos_emergencia: ContatoEmergenciaItem[];
  endereco: KeyTextField;
  celular: KeyTextField;
  email: KeyTextField;
  /** Título profissional exibido no cabeçalho do card */
  titulo: KeyTextField;
  /** Frase/slogan curto opcional */
  bio_curta: KeyTextField;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PessoaDocument = PrismicDocumentWithUID<Record<string, any>, "pessoa"> & {
  data: PessoaData;
};
