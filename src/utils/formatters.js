/**
 * Funções puras de formatação de valores para o padrão brasileiro
 */

/**
 * Formata um número como moeda brasileira (BRL: R$ 1.234,56)
 */
export function formatCurrency(value) {
  if (value === null || value === undefined || isNaN(value)) return 'R$ --,--';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

/**
 * Formata um número como percentual com sinal (ex: +9,77% ou -3,84%)
 */
export function formatPercent(value) {
  if (value === null || value === undefined || isNaN(value)) return '0,00%';
  const formatted = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
  return `${value > 0 ? '+' : ''}${formatted}%`;
}

/**
 * Formata um número grande de volume (ex: 45,2 M ou 1,2 B)
 */
export function formatVolume(value) {
  if (value === null || value === undefined || isNaN(value)) return '--';
  if (value >= 1_000_000_000) {
    return (value / 1_000_000_000).toFixed(2).replace('.', ',') + ' B';
  }
  if (value >= 1_000_000) {
    return (value / 1_000_000).toFixed(2).replace('.', ',') + ' M';
  }
  return value.toLocaleString('pt-BR');
}
