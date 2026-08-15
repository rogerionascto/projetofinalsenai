import React from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import { Card } from '../common/Card';
import { LoadingSkeleton } from '../common/LoadingSkeleton';
import { Button } from '../common/Button';
import { formatCurrency } from '../../utils/formatters';

/**
 * Componente de Gráfico de Histórico de Preços
 * 
 * Responsável por renderizar a evolução do preço da ação ao longo do tempo utilizando Recharts.
 * 
 * Requisitos atendidos:
 * - Data no eixo X e Preço no eixo Y
 * - Tooltip customizado em BRL ao passar o cursor
 * - Gráfico responsivo com gradiente suave
 * - 4 estados obrigatórios: Carregamento, Erro, Vazio e Sucesso
 */
export function PriceHistoryChart({ ticker = 'PETR4', historyData = [], isLoading = false, error = null, onRetry }) {
  
  // 1. Estado de Carregamento
  if (isLoading) {
    return (
      <Card title={`Histórico de Preços (${ticker})`} subtitle="Consultando histórico diário na brapi.dev...">
        <div style={{ height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
          <LoadingSkeleton height="220px" width="100%" />
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            ⏳ Carregando histórico...
          </span>
        </div>
      </Card>
    );
  }

  // 2. Estado de Erro na Consulta
  if (error) {
    return (
      <Card title={`Histórico de Preços (${ticker})`}>
        <div style={{
          height: '300px',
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
            <h4 style={{ color: 'var(--status-negative)', fontWeight: 600, fontSize: '1.1rem' }}>
              Erro ao carregar o histórico
            </h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
              {error || 'Não foi possível carregar o histórico. Tente novamente.'}
            </p>
          </div>
          {onRetry && (
            <Button variant="danger" onClick={onRetry}>
              Tentar Novamente
            </Button>
          )}
        </div>
      </Card>
    );
  }

  // 3. Estado de Histórico Vazio
  if (!historyData || historyData.length === 0) {
    return (
      <Card title={`Histórico de Preços (${ticker})`}>
        <div style={{
          height: '300px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          color: 'var(--text-muted)',
          border: '1px dashed var(--border-color)',
          borderRadius: 'var(--radius-md)'
        }}>
          <span style={{ fontSize: '2.5rem' }}>📊</span>
          <p style={{ fontSize: '0.95rem', fontWeight: 500 }}>
            Nenhum histórico disponível para esta ação.
          </p>
        </div>
      </Card>
    );
  }

  // 4. Estado de Sucesso: Prepara a cor do gráfico (Verde se o preço subiu no período, Vermelho se caiu)
  const firstPrice = historyData[0]?.price || 0;
  const lastPrice = historyData[historyData.length - 1]?.price || 0;
  const isPositiveTrend = lastPrice >= firstPrice;
  const strokeColor = isPositiveTrend ? 'var(--status-positive)' : 'var(--status-negative)';
  const gradientId = `colorPrice_${ticker}`;

  return (
    <Card 
      title={`Histórico de Preços (${ticker})`} 
      subtitle={`Evolução diária dos últimos 30 dias • ${historyData.length} pontos consultados`}
    >
      <div style={{ width: '100%', height: '320px', marginTop: '0.5rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={historyData}
            margin={{ top: 15, right: 15, left: -15, bottom: 5 }}
          >
            {/* Definição de gradiente sutil sob a curva de preços */}
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.35} />
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            {/* Linhas de grade horizontais limpas */}
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />

            {/* Eixo X - Datas formatadas (ex: 15/07) */}
            <XAxis 
              dataKey="date" 
              stroke="var(--text-muted)"
              tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
              tickLine={false}
              axisLine={{ stroke: 'var(--border-color)' }}
            />

            {/* Eixo Y - Preço da Ação (BRL) com zoom automático no intervalo */}
            <YAxis 
              domain={['auto', 'auto']}
              stroke="var(--text-muted)"
              tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
              tickFormatter={(val) => `R$ ${val}`}
              tickLine={false}
              axisLine={{ stroke: 'var(--border-color)' }}
            />

            {/* Tooltip flutuante formatado ao passar o mouse */}
            <Tooltip content={<CustomTooltip />} />

            {/* Área e Linha de Cotação */}
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke={strokeColor} 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill={`url(#${gradientId})`} 
              activeDot={{ r: 6, stroke: '#ffffff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

/**
 * Componente Customizado para o Tooltip do Recharts
 * Formata a data completa e o valor em moeda brasileira (R$)
 */
function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div style={{
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-sm)',
        padding: '0.65rem 0.85rem',
        boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(8px)'
      }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
          📅 {data.fullDate || data.date}
        </div>
        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          {formatCurrency(data.price)}
        </div>
      </div>
    );
  }
  return null;
}
