import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { formatCurrency, formatPercent } from '../../utils/formatters';

/**
 * Card Destaque para a Cotação Principal da Ação Selecionada
 * Exibe cotação atual, variação %, logo e hierarquia visual forte com borda/sombra dinâmica.
 */
export function StockOverviewCard({ ticker = 'PETR4', stockData, isLoading, error }) {
  // 1. Estado de carregamento
  if (isLoading) {
    return (
      <Card style={{ padding: '2rem' }}>
        <LoadingSkeleton height="90px" />
      </Card>
    );
  }

  // 2. Estado de erro / dados ausentes
  if (error || !stockData) {
    return (
      <Card style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Ticker Ativo
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {ticker}
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.75rem', color: 'var(--text-muted)' }}>R$ --,--</div>
            <Badge type="neutral">Sem dados da API</Badge>
          </div>
        </div>
      </Card>
    );
  }

  // 3. Renderização dos dados reais com diferenciação positiva/negativa
  const priceFormatted = formatCurrency(stockData.price);
  const changePercentFormatted = formatPercent(stockData.changePercent);
  const isPositive = stockData.changePercent >= 0;

  return (
    <div style={{
      backgroundColor: 'var(--bg-card)',
      backdropFilter: 'blur(16px)',
      border: `1px solid ${isPositive ? 'rgba(16, 185, 129, 0.3)' : 'rgba(244, 63, 94, 0.3)'}`,
      borderRadius: 'var(--radius-lg)',
      padding: '2rem',
      boxShadow: isPositive 
        ? '0 10px 30px -5px rgba(16, 185, 129, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.3)' 
        : '0 10px 30px -5px rgba(244, 63, 94, 0.15), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
      transition: 'var(--transition-normal)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        {/* Lado Esquerdo: Logo, Nome Completo e Ticker */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {stockData.logoUrl && (
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: '#ffffff',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}>
              <img 
                src={stockData.logoUrl} 
                alt={stockData.symbol} 
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                onError={(e) => { e.target.parentElement.style.display = 'none'; }}
              />
            </div>
          )}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {stockData.symbol}
              </h2>
              <span style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                backgroundColor: 'var(--bg-secondary)',
                padding: '0.2rem 0.5rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)'
              }}>
                B3
              </span>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginTop: '0.2rem', fontWeight: 500 }}>
              {stockData.longName || stockData.shortName}
            </p>
          </div>
        </div>

        {/* Lado Direito: Cotação Atual e Badge de Variação % */}
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Preço Atual
          </span>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            {priceFormatted}
          </div>
          <div style={{ marginTop: '0.4rem', display: 'inline-block' }}>
            <Badge type={isPositive ? 'positive' : 'negative'}>
              {isPositive ? `▲ ${changePercentFormatted}` : `▼ ${changePercentFormatted}`}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
