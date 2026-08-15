import React from 'react';
import { Card } from '../common/Card';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { FinancialResult } from '../common/FinancialResult';
import { formatCurrency } from '../../utils/formatters';

/**
 * Componente do Resumo Consolidado da Carteira Simulada
 * 
 * Exibe em destaque:
 * 1. Total Investido
 * 2. Valor Atual Total
 * 3. Lucro ou Prejuízo Total (Utilizando o componente FinancialResult)
 * 4. Rentabilidade Consolidada (Utilizando o componente FinancialResult)
 */
export function PortfolioSummaryCard({ summary, isLoadingPrices }) {
  // 1. Estado: Carteira Vazia
  if (!summary || !summary.hasPositions) {
    return (
      <Card 
        title="Resumo da Carteira Simulada" 
        subtitle="Visão consolidada dos seus investimentos na B3."
      >
        <div style={{
          padding: '1.5rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          border: '1px dashed var(--border-color)',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-secondary)'
        }}>
          <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.35rem' }}>📌</span>
          <p style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
            Sua carteira simulada ainda não possui posições.
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            Adicione ações no formulário abaixo para visualizar os valores totais, lucro/prejuízo e rentabilidade consolidada.
          </p>
        </div>
      </Card>
    );
  }

  // 2. Estado: Carregando Cotações em Tempo Real
  if (isLoadingPrices) {
    return (
      <Card title="Resumo da Carteira Simulada" subtitle="Atualizando valores em tempo real na brapi.dev...">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <LoadingSkeleton height="90px" />
          <LoadingSkeleton height="90px" />
          <LoadingSkeleton height="90px" />
          <LoadingSkeleton height="90px" />
        </div>
      </Card>
    );
  }

  const isProfit = summary.totalProfitOrLoss > 0;
  const isLoss = summary.totalProfitOrLoss < 0;

  return (
    <Card title="Resumo da Carteira Simulada" subtitle="Visão consolidada calculada com preços em tempo real da brapi.dev.">
      {/* Alerta de aviso se alguma cotação falhar */}
      {summary.hasMissingPrices && (
        <div style={{
          backgroundColor: 'var(--status-neutral-bg)',
          border: '1px solid var(--status-neutral)',
          color: 'var(--text-secondary)',
          padding: '0.5rem 0.85rem',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.8rem',
          marginBottom: '1rem'
        }}>
          ⚠️ Algumas cotações atuais não puderam ser obtidas da API brapi.dev e não foram somadas ao valor atual.
        </div>
      )}

      {/* Grid de Cards Financeiros Consolidados */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
        {/* Total Investido */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          padding: '1.15rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Total Investido
          </span>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.35rem' }}>
            {formatCurrency(summary.totalInvested)}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Custo histórico total</span>
        </div>

        {/* Valor Atual Total */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          padding: '1.15rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)'
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Valor Atual Total
          </span>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.35rem' }}>
            {formatCurrency(summary.totalCurrentValue)}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Patrimônio a mercado</span>
        </div>

        {/* Resultado Total (Lucro / Prejuízo / Neutro) */}
        <div style={{
          backgroundColor: isProfit ? 'var(--status-positive-bg)' : isLoss ? 'var(--status-negative-bg)' : 'var(--bg-secondary)',
          padding: '1.15rem',
          borderRadius: 'var(--radius-md)',
          border: `1px solid ${isProfit ? 'rgba(16, 185, 129, 0.3)' : isLoss ? 'rgba(244, 63, 94, 0.3)' : 'var(--border-color)'}`
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>
            Resultado Total
          </span>
          <div>
            <FinancialResult 
              value={summary.totalProfitOrLoss} 
              type="currency" 
              showLabel={true}
              style={{ fontSize: '1.15rem', padding: '0.35rem 0.75rem' }}
            />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem', display: 'block' }}>
            Diferença em Reais
          </span>
        </div>

        {/* Rentabilidade Consolidada */}
        <div style={{
          backgroundColor: isProfit ? 'var(--status-positive-bg)' : isLoss ? 'var(--status-negative-bg)' : 'var(--bg-secondary)',
          padding: '1.15rem',
          borderRadius: 'var(--radius-md)',
          border: `1px solid ${isProfit ? 'rgba(16, 185, 129, 0.3)' : isLoss ? 'rgba(244, 63, 94, 0.3)' : 'var(--border-color)'}`
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.4rem' }}>
            Rentabilidade Consolidada
          </span>
          <div>
            <FinancialResult 
              value={summary.totalRentabilityPercent} 
              type="percent" 
              showLabel={false}
              style={{ fontSize: '1.15rem', padding: '0.35rem 0.75rem' }}
            />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem', display: 'block' }}>
            Desempenho sobre o total
          </span>
        </div>
      </div>
    </Card>
  );
}
