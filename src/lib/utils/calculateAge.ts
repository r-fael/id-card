// ============================================================
// Utilitário: Cálculo de Idade
// Calcula a idade atual a partir de uma string de data ISO
// Compatível com o campo DateField do Prismic (YYYY-MM-DD)
// ============================================================

/**
 * Calcula a idade em anos completos a partir de uma data de nascimento.
 * @param dateString - String de data no formato "YYYY-MM-DD" (padrão Prismic)
 * @returns Idade em anos inteiros, ou null se a data for inválida ou nula
 */
export function calculateAge(dateString: string | null | undefined): number | null {
  if (!dateString) return null;

  const birthDate = new Date(dateString);

  // Verifica se a data é válida
  if (isNaN(birthDate.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  // Corrige se o aniversário deste ano ainda não ocorreu
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age -= 1;
  }

  // Retorna null para datas futuras (data inválida de negócio)
  if (age < 0) return null;

  return age;
}

/**
 * Retorna uma string de exibição da idade formatada.
 * Para pets e bebês, retorna meses se < 2 anos.
 * @param dateString - String de data ISO
 * @param showMonthsUnder2 - Se true, exibe em meses para < 2 anos
 */
export function formatAge(
  dateString: string | null | undefined,
  showMonthsUnder2 = false
): string | null {
  if (!dateString) return null;

  const birthDate = new Date(dateString);
  if (isNaN(birthDate.getTime())) return null;

  const today = new Date();
  const years = calculateAge(dateString);
  if (years === null) return null;

  if (showMonthsUnder2 && years < 2) {
    const months =
      (today.getFullYear() - birthDate.getFullYear()) * 12 +
      (today.getMonth() - birthDate.getMonth()) -
      (today.getDate() < birthDate.getDate() ? 1 : 0);

    if (months < 1) return "Recém-nascido";
    if (months === 1) return "1 mês";
    return `${months} meses`;
  }

  if (years === 0) return "Menos de 1 ano";
  if (years === 1) return "1 ano";
  return `${years} anos`;
}
