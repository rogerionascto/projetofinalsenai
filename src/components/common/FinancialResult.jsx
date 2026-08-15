import React from 'react';
import { formatCurrency, formatPercent } from '../../utils/formatters';

/**
 * Componente Reutilizável para Exibição Acessível de Resultados Financeiros
 * 
 * Regra de Classificação Visual (Numérica):
 * - valor > 0   => Positivo (Lucro / Variação Positiva): Cor Verde + Seta ↑ + Sinal +
 * - valor < 0   => Negativo (Prejuízo / Variação Negativa): Cor Vermelha + Seta ↓ + Sinal -
 * - valor === 0 => Neutro (Sem Variação / Estável): Cor Cinza + Seta →
 * 
 * Princípios de Acessibilidade:
 * Não depende exclusivamente de cores para transmitir informação. Combina simultaneamente
 * cores de alto contraste, setas direcionais (↑ ↓ →), sinais (+ -) e texto explicativo,
 * permitindo total compreensão em telas P&B ou por usuários com daltonismo.
 * 
 * @param {number} value Valor numérico real do resultado (Lucro, Prejuízo, Variação)
 * @param {string} type Tipo de formatação: 'currency' (R$) ou 'percent' (%)
 * @param {boolean} showLabel Se true, exibe o texto descritivo '(Lucro)', '(Prejuízo)' ou '(Neutro)'
 */
export function FinancialResult({ value = 0, type = 'currency', showLabel = false, style = {} }) {
  // 1. Classificação estritamente baseada no valor numérico real
  const numericValue = typeof value === 'number' && !isNaN(value) ? value : 0;
  
  const status = numericValue > 0 ? 'positive' : numericValue < 0 ? 'negative' : 'neutral';

  // 2. Configuração de ícones, cores HSL e textos acessíveis
  const config = {
    positive: {
      icon: '↑',
      label: 'Lucro',
      bgColor: 'var(--status-positive-bg)',
      color: 'var(--status-positive)',
      borderColor: 'rgba(16, 185, 129, 0.3)'
    },
    negative: {
      icon: '↓',
      label: 'Prejuízo',
      bgColor: 'var(--status-negative-bg)',
      color: 'var(--status-negative)',
      borderColor: 'rgba(244, 63, 94, 0.3)'
    },
    neutral: {
      icon: '→',
      label: 'Neutro',
      bgColor: 'var(--status-neutral-bg)',
      color: 'var(--text-muted)',
      borderColor: 'var(--border-color)'
    }
  }[status];

  // 3. Formatação visual do valor (Moeda BRL ou Porcentagem)
  let formattedValue = '';
  if (type === 'percent') {
    formattedValue = formatPercent(numericValue);
  } else {
    // Para valores monetários: adiciona o sinal '+' explicitamente para ganhos positivos
    const rawFormatted = formatCurrency(Math.abs(numericValue));
    if (status === 'positive') {
      formattedValue = `+${rawFormatted}`;
    } else if (status === 'negative') {
      formattedValue = `-${rawFormatted}`;
    } else {
      formattedValue = rawFormatted;
    }
  }

  return (
    <span 
      aria-label={`${config.label}: ${formattedValue}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: '0.25rem 0.65rem',
        borderRadius: 'var(--radius-sm)',
        backgroundColor: config.bgColor,
        color: config.color,
        border: `1px solid ${config.borderColor}`,
        fontWeight: 700,
        fontSize: '0.85rem',
        whiteSpace: 'nowrap', // Previne quebras de linha indesejadas em telas pequenas
        ...style
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '0.9rem', fontWeight: 800 }}>
        {config.icon}
      </span>
      <span>{formattedValue}</span>
      {showLabel && (
        <span style={{ fontSize: '0.75rem', opacity: 0.85, fontWeight: 500, marginLeft: '0.2rem' }}>
          ({config.label})
        </span>
      )}
    </span>
  );
}
