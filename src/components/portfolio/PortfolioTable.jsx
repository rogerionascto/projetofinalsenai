import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { FinancialResult } from '../common/FinancialResult';
import { AddPositionForm } from './AddPositionForm';
import { formatCurrency } from '../../utils/formatters';

/**
 * Componente da Tabela Detalhada da Carteira Simulada
 * 
 * Exibe as posições individuais com indicadores visuais acessíveis para:
 * - Lucro ou Prejuízo em R$ (FinancialResult)
 * - Rentabilidade Percentual em % (FinancialResult)
 */
export function PortfolioTable({ summary, onAddPosition, onRemovePosition }) {
  const positionsEnriched = summary?.positionsEnriched || [];

  return (
    <Card 
      title="Minhas Posições" 
      subtitle="Detalhamento individual de cada ação adquirida na simulação."
    >
      {/* Formulário para Inclusão de Novas Posições */}
      <AddPositionForm onAddPosition={onAddPosition} />

      {/* Lista / Tabela de Posições */}
      {positionsEnriched.length === 0 ? (
        <div style={{
          padding: '2.5rem 1.5rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          border: '1px dashed var(--border-color)',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-secondary)'
        }}>
          <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.5rem' }}>💼</span>
          <p style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
            Sua carteira simulada ainda não possui posições.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            Utilize o formulário acima para cadastrar suas ações.
          </p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            textAlign: 'left',
            fontSize: '0.875rem'
          }}>
            <thead>
              <tr style={{
                borderBottom: '1px solid var(--border-color)',
                color: 'var(--text-muted)',
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                <th style={{ padding: '0.75rem 0.75rem' }}>Ticker</th>
                <th style={{ padding: '0.75rem 0.75rem' }}>Qtde</th>
                <th style={{ padding: '0.75rem 0.75rem' }}>Preço Compra</th>
                <th style={{ padding: '0.75rem 0.75rem' }}>Preço Atual (API)</th>
                <th style={{ padding: '0.75rem 0.75rem' }}>Investido Total</th>
                <th style={{ padding: '0.75rem 0.75rem' }}>Valor Atual Total</th>
                <th style={{ padding: '0.75rem 0.75rem' }}>Resultado (R$)</th>
                <th style={{ padding: '0.75rem 0.75rem' }}>Rentabilidade</th>
                <th style={{ padding: '0.75rem 0.75rem', textAlign: 'right' }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {positionsEnriched.map((pos) => (
                <tr 
                  key={pos.id}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    transition: 'var(--transition-fast)'
                  }}
                >
                  {/* Ticker */}
                  <td style={{ padding: '0.85rem 0.75rem', fontWeight: 700 }}>
                    <span style={{
                      backgroundColor: 'var(--bg-secondary)',
                      padding: '0.25rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)'
                    }}>
                      {pos.ticker}
                    </span>
                  </td>

                  {/* Quantidade */}
                  <td style={{ padding: '0.85rem 0.75rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                    {pos.quantidade.toLocaleString('pt-BR')} un
                  </td>

                  {/* Preço de Compra */}
                  <td style={{ padding: '0.85rem 0.75rem', color: 'var(--text-secondary)' }}>
                    {formatCurrency(pos.precoCompra)}
                  </td>

                  {/* Preço Atual da API */}
                  <td style={{ padding: '0.85rem 0.75rem', fontWeight: 600, color: pos.priceAvailable ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {pos.priceAvailable ? formatCurrency(pos.currentPrice) : 'Indisponível'}
                  </td>

                  {/* Investido Total */}
                  <td style={{ padding: '0.85rem 0.75rem', color: 'var(--text-secondary)' }}>
                    {formatCurrency(pos.investedValue)}
                  </td>

                  {/* Valor Atual Total */}
                  <td style={{ padding: '0.85rem 0.75rem', fontWeight: 600, color: pos.priceAvailable ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {pos.priceAvailable ? formatCurrency(pos.currentValue) : 'Indisponível'}
                  </td>

                  {/* Resultado em R$ (Componente Reutilizável Acessível) */}
                  <td style={{ padding: '0.85rem 0.75rem' }}>
                    {pos.priceAvailable ? (
                      <FinancialResult value={pos.profitOrLoss} type="currency" />
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>N/A</span>
                    )}
                  </td>

                  {/* Rentabilidade % (Componente Reutilizável Acessível) */}
                  <td style={{ padding: '0.85rem 0.75rem' }}>
                    {pos.priceAvailable ? (
                      <FinancialResult value={pos.rentabilityPercent} type="percent" />
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>N/A</span>
                    )}
                  </td>

                  {/* Botão de Remoção */}
                  <td style={{ padding: '0.85rem 0.75rem', textAlign: 'right' }}>
                    <Button 
                      variant="danger" 
                      onClick={() => onRemovePosition(pos.id)}
                      style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                    >
                      🗑️ Remover
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
