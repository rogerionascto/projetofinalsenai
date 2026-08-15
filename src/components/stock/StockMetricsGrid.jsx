import React from 'react';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { formatCurrency, formatVolume } from '../../utils/formatters';

/**
 * Grid de Cards com Indicadores Secundários (Máxima, Mínima e Volume)
 */
export function StockMetricsGrid({ stockData, isLoading }) {
  if (isLoading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <LoadingSkeleton height="100px" />
        <LoadingSkeleton height="100px" />
        <LoadingSkeleton height="100px" />
      </div>
    );
  }

  const highFormatted = stockData && stockData.high !== null ? formatCurrency(stockData.high) : 'R$ --,--';
  const lowFormatted = stockData && stockData.low !== null ? formatCurrency(stockData.low) : 'R$ --,--';
  const volumeFormatted = stockData && stockData.volume !== null ? formatVolume(stockData.volume) : '--';

  const metrics = [
    {
      label: 'Máxima do Dia',
      value: highFormatted,
      icon: '📈',
      color: 'var(--status-positive)',
      description: 'Maior preço negociado hoje'
    },
    {
      label: 'Mínima do Dia',
      value: lowFormatted,
      icon: '📉',
      color: 'var(--status-negative)',
      description: 'Menor preço negociado hoje'
    },
    {
      label: 'Volume Negociado',
      value: volumeFormatted,
      icon: '📊',
      color: 'var(--accent-primary)',
      description: 'Volume financeiro das trocas'
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
      {metrics.map((item, index) => (
        <div
          key={index}
          style={{
            backgroundColor: 'var(--bg-card)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '1.5rem',
            boxShadow: 'var(--shadow-card)',
            transition: 'var(--transition-normal)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {item.label}
            </span>
            <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
          </div>

          <div style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            {item.value}
          </div>

          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem', display: 'block' }}>
            {item.description}
          </span>
        </div>
      ))}
    </div>
  );
}
