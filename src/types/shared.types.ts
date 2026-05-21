// ============================================================
// Types: Prismic — Shared / Base
// Tipos compartilhados que refletem a estrutura de resposta
// da API do Prismic (v7 @prismicio/client)
// ============================================================

import type {
  AnyRegularField,
  GroupField,
  SliceZone,
  ImageField,
  KeyTextField,
  DateField,
  SelectField,
  RichTextField,
  LinkField,
} from "@prismicio/client";

/** Tipo base de dados do Prismic — satisfaz o constraint do PrismicDocument */
export type PrismicData = Record<string, AnyRegularField | GroupField | SliceZone>;

/** Tipo de campo de responsável/contato de emergência */
export type ResponsavelField = {
  nome_responsavel: KeyTextField;
  contato_responsavel: KeyTextField;
  parentesco: KeyTextField;
};

/** Tipo de contato de emergência (para Idoso e Pessoa) */
export type ContatoEmergenciaField = {
  nome_contato: KeyTextField;
  telefone_contato: KeyTextField;
  relacao: KeyTextField;
};

// Re-exporta os tipos Prismic para uso nos types de perfil
export type {
  ImageField,
  KeyTextField,
  DateField,
  SelectField,
  RichTextField,
  LinkField,
  AnyRegularField,
  GroupField,
  SliceZone,
};
