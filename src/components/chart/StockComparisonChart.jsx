import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { Card } from '../common/Card';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { Button } from '../common/Button';
import { TICKER_COLORS } from '../../hooks/useStockComparison';

/**
 * Componente do Gráfico de Comparação de Desempenho (%)
 * 
 * Permite ao usuário selecionar 2 ou mais ações da B3 (PETR4, VALE3, ITUB4, MGLU3)
 * e comparar a evolução percentual acumulada relativa a partir da base inicial (Base 100).
 * 
 * Tratamento dos 7 estados obrigatórios:
 * 1. Nenhuma ação selecionada
 * 2. Uma única ação selecionada
 * 3. Duas ou mais selecionadas (Ativo)
 * 4. Carregamento
 * 5. Histórico disponível (Gráfico de Linhas)
 * 6. Histórico insuficiente
 * 7. Erro na API
 */
export function StockComparisonChart({ 
  selectedTickers = [], 
  onToggleTicker, 
  combinedData = [], 
  isLoading = false, 
  error = null, 
  onRetry 
}) {
  const allTickers = ['PETR4', 'VALE3', 'ITUB4', 'MGLU3'];
  const hasMinTickers = selectedTickers.length >= 2;

  return (
    <Card 
      title="Comparação de Desempenho (%)" 
      subtitle="Compare a evolução percentual acumulada relativa entre as ações selecionadas."
    >
      {/* 1. Seleção dos Ativos para Comparação */}
      <div style={{ marginBottom: '1.25rem' }}>
        <span style={{ 
          fontSize: '0.75rem', 
          color: 'var(--text-muted)', 
          fontWeight: 600, 
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          display: 'block',
          marginBottom: '0.5rem'
        }}>
          Selecione os ativos para comparar (Mínimo: 2 ações)
        </span>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {allTickers.map((ticker) => {
            const isSelected = selectedTickers.includes(ticker);
            const color = TICKER_COLORS[ticker] || 'var(--accent-primary)';

            return (
              <button
                key={ticker}
                onClick={() => onToggleTicker && onToggleTicker(ticker)}
                style={{
                  padding: '0.45rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  border: isSelected ? `1px solid ${color}` : '1px solid var(--border-color)',
                  backgroundColor: isSelected ? 'rgba(30, 41, 59, 0.9)' : 'var(--bg-secondary)',
                  color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                  fontWeight: isSelected ? 600 : 500,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: isSelected ? `0 0 10px ${color}33` : 'none'
                }}
              >
                <span style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: isSelected ? color : 'var(--text-muted)'
                }} />
                {ticker}
                {isSelected ? ' ✓' : ' +'}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Estado: Menos de 2 ações selecionadas */}
      {!hasMinTickers && (
        <div style={{
          height: '280px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          padding: '1.5rem',
          textAlign: 'center',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-md)',
          border: '1px dashed var(--border-color)'
        }}>
          <span style={{ fontSize: '2.25rem' }}>⚖️</span>
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '1rem' }}>
              Selecione pelo menos duas ações para comparar o desempenho.
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {selectedTickers.length === 1 
                ? `(Ação selecionada no momento: ${selectedTickers[0]}. Escolha mais uma para visualizar o gráfico.)`
                : 'Clique em pelo menos dois botões acima para iniciar a análise comparativa.'}
            </p>
          </div>
        </div>
      )}

      {/* 3. Estado: Carregamento */}
      {hasMinTickers && isLoading && (
        <div style={{ height: '280px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
          <LoadingSkeleton height="200px" width="100%" />
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            ⏳ Consultando histórico das ações selecionadas...
          </span>
        </div>
      )}

      {/* 4. Estado: Erro na API */}
      {hasMinTickers && !isLoading && error && (
        <div style={{
          height: '280px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          padding: '1.5rem',
          textAlign: 'center',
          backgroundColor: 'var(--status-negative-bg)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--status-negative)'
        }}>
          <span style={{ fontSize: '2.5rem' }}>⚠️</span>
          <div>
            <h4 style={{ color: 'var(--status-negative)', fontWeight: 600 }}>Erro na Comparação</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              {error}
            </p>
          </div>
          {onRetry && (
            <Button variant="danger" onClick={onRetry}>
              Tentar Novamente
            </Button>
          )}
        </div>
      )}

      {/* 5. Estado: Histórico Insuficiente */}
      {hasMinTickers && !isLoading && !error && combinedData.length === 0 && (
        <div style={{
          height: '280px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          color: 'var(--text-muted)',
          border: '1px dashed var(--border-color)',
          borderRadius: 'var(--radius-md)'
        }}>
          <span style={{ fontSize: '2.25rem' }}>📊</span>
          <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>
            Não há dados suficientes para realizar a comparação das ações selecionadas.
          </p>
        </div>
      )}

      {/* 6. Estado: Sucesso - Renderiza o Gráfico Comparativo */}
      {hasMinTickers && !isLoading && !error && combinedData.length > 0 && (
        <div style={{ width: '100%', height: '320px', marginTop: '0.5rem' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={combinedData}
              margin={{ top: 15, right: 15, left: -15, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />

              <XAxis 
                dataKey="date" 
                stroke="var(--text-muted)"
                tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
                tickLine={false}
                axisLine={{ stroke: 'var(--border-color)' }}
              />

              <YAxis 
                stroke="var(--text-muted)"
                tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
                tickFormatter={(val) => `${val > 0 ? '+' : ''}${val}%`}
                tickLine={false}
                axisLine={{ stroke: 'var(--border-color)' }}
              />

              <Tooltip content={<ComparisonTooltip />} />

              <Legend 
                verticalAlign="top" 
                height={36}
                wrapperStyle={{ fontSize: '0.85rem', fontWeight: 500 }}
              />

              {/* Renderiza uma Linha para cada ticker selecionado */}
              {selectedTickers.map((ticker) => (
                <Line
                  key={ticker}
                  type="monotone"
                  dataKey={ticker}
                  name={ticker}
                  stroke={TICKER_COLORS[ticker] || 'var(--accent-primary)'}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 6, stroke: '#ffffff', strokeWidth: 2 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}

/**
 * Tooltip Customizado para o Gráfico de Comparação
 * Apresenta a variação % acumulada de cada ação selecionada na data focada.
 */
function ComparisonTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const firstPoint = payload[0].payload;

    return (
      <div style={{
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-sm)',
        padding: '0.75rem 1rem',
        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(8px)',
        minWidth: '160px'
      }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.25rem' }}>
          📅 {firstPoint.fullDate || firstPoint.date}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {payload.map((entry) => {
            const val = entry.value;
            const isPos = val >= 0;

            return (
              <div key={entry.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: entry.color }}>
                  ● {entry.name}:
                </span>
                <span style={{ 
                  fontSize: '0.85rem', 
                  fontWeight: 700, 
                  color: isPos ? 'var(--status-positive)' : 'var(--status-negative)' 
                }}>
                  {val !== undefined ? `${isPos ? '+' : ''}${val.toFixed(2)}%` : 'N/A'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  return null;
}
