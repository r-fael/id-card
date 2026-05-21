// ============================================================
// Helpers de Renderização Condicional
// Garante que campos nulos/vazios do Prismic não sejam
// renderizados na UI (Requisito de Negócio)
// ============================================================

/**
 * Verifica se um valor do Prismic é renderizável.
 * Retorna false para: null, undefined, string vazia,
 * array vazio, objetos Prismic vazios (RichText empty state).
 */
export function hasValue(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") {
    // Campos Prismic Image vazios têm url null
    if ("url" in (value as Record<string, unknown>)) {
      return (value as Record<string, unknown>).url !== null;
    }
    // Campos Prismic RichText vazios têm array vazio
    if ("richText" in (value as Record<string, unknown>)) {
      const rt = (value as Record<string, unknown>).richText;
      return Array.isArray(rt) && rt.length > 0;
    }
    return Object.keys(value as object).length > 0;
  }
  return Boolean(value);
}

/**
 * Retorna o valor se existir, ou undefined.
 * Útil para renderização condicional inline.
 */
export function orUndefined<T>(value: T | null | undefined): T | undefined {
  if (!hasValue(value)) return undefined;
  return value as T;
}

/**
 * Filtra um array removendo entradas com campo obrigatório vazio.
 * Útil para grupos de itens do Prismic (ex: responsáveis, contatos).
 */
export function filterEmpty<T extends object>(
  items: T[] | null | undefined,
  requiredKey: keyof T
): T[] {
  if (!items || !Array.isArray(items)) return [];
  return items.filter((item) => hasValue(item[requiredKey]));
}
