import React, { useState } from 'react';
import { Header } from './components/common/Header';
import { Button } from './components/common/Button';
import { ErrorAlert } from './components/common/ErrorAlert';
import { StockSelector } from './components/stock/StockSelector';
import { StockOverviewCard } from './components/stock/StockOverviewCard';
import { StockMetricsGrid } from './components/stock/StockMetricsGrid';
import { PriceHistoryChart } from './components/chart/PriceHistoryChart';
import { StockComparisonChart } from './components/chart/StockComparisonChart';
import { PortfolioSummaryCard } from './components/portfolio/PortfolioSummaryCard';
import { PortfolioTable } from './components/portfolio/PortfolioTable';
import { useStockData } from './hooks/useStockData';
import { useStockHistory } from './hooks/useStockHistory';
import { useStockComparison } from './hooks/useStockComparison';
import { usePortfolio } from './hooks/usePortfolio';
import { clearApiCache } from './services/brapiService';

/**
 * Dashboard B3 - Aplicação Principal
 */
export default function App() {
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // 1. Cotação em tempo real da ação principal selecionada
  const { 
    selectedTicker, 
    setSelectedTicker, 
    stockData, 
    isLoading: isStockLoading, 
    error: stockError, 
    refetch: refetchStock 
  } = useStockData('PETR4');

  // 2. Histórico temporal individual do ticker ativo
  const { 
    historyData, 
    isLoading: isHistoryLoading, 
    error: historyError, 
    refetch: refetchHistory 
  } = useStockHistory(selectedTicker);

  // 3. Comparação percentual entre múltiplos ativos (Inicia com PETR4 e VALE3)
  const {
    selectedTickers: compTickers,
    toggleTicker: toggleCompTicker,
    combinedData: compData,
    isLoading: isCompLoading,
    error: compError,
    refetch: refetchComp
  } = useStockComparison(['PETR4', 'VALE3']);

  // 4. Carteira Simulada com Persistência LocalStorage
  const {
    positions,
    addPosition,
    removePosition,
    summary,
    isLoadingPrices: isPortfolioLoading,
    pricesError: portfolioError,
    refreshPortfolioPrices
  } = usePortfolio();

  /**
   * Função para recarregar atomicamente todos os módulos da aplicação via API.
   * Zera o cache em memória antes de disparar as novas requisições.
   */
  const handleRefreshAll = async () => {
    try {
      clearApiCache(); // Zera o cache temporário para forçar a busca de novas cotações
      await Promise.all([
        refetchStock(),
        refetchHistory(),
        refetchComp(),
        refreshPortfolioPrices()
      ]);
      setLastUpdated(new Date());
    } catch (err) {
      console.warn('[App] Ocorreu um aviso durante a atualização parcial:', err);
    }
  };

  const isGlobalLoading = isStockLoading || isHistoryLoading || isCompLoading || isPortfolioLoading;

  return (
    <div>
      {/* Cabeçalho Fixo com Status e Timestamp da Última Atualização */}
      <Header lastUpdated={lastUpdated} />

      <main className="container main-content">
        {/* Banner de Alerta de Erro em caso de falha de conexão */}
        {(stockError || historyError || compError || portfolioError) && (
          <ErrorAlert 
            message={stockError || historyError || compError || portfolioError} 
            onRetry={handleRefreshAll} 
          />
        )}

        {/* Barra de Controle: Seletor de Ticker e Botão de Atualização Manual */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem',
          backgroundColor: 'var(--bg-card)',
          backdropFilter: 'blur(12px)',
          padding: '1.25rem 1.5rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-card)'
        }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <span style={{ 
              fontSize: '0.75rem', 
              color: 'var(--text-muted)', 
              display: 'block', 
              marginBottom: '0.5rem', 
              fontWeight: 600, 
              letterSpacing: '0.05em',
              textTransform: 'uppercase'
            }}>
              Selecione a Ação Principal (B3)
            </span>
            <StockSelector 
              selectedTicker={selectedTicker} 
              onSelectTicker={setSelectedTicker}
              disabled={isGlobalLoading}
            />
          </div>

          <div>
            <Button 
              variant="secondary" 
              onClick={handleRefreshAll}
              disabled={isGlobalLoading}
              style={{ padding: '0.75rem 1.25rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              {isGlobalLoading ? '⏳ Atualizando...' : '🔄 Atualizar Todos os Dados'}
            </Button>
          </div>
        </div>

        {/* Cotação Atual e Métricas da Ação Principal */}
        <StockOverviewCard 
          ticker={selectedTicker}
          stockData={stockData} 
          isLoading={isStockLoading} 
          error={stockError} 
        />

        <StockMetricsGrid 
          stockData={stockData} 
          isLoading={isStockLoading} 
        />

        {/* Módulo 1: Gráfico de Histórico Individual */}
        <PriceHistoryChart 
          ticker={selectedTicker}
          historyData={historyData}
          isLoading={isHistoryLoading}
          error={historyError}
          onRetry={refetchHistory}
        />

        {/* Módulo 2: Gráfico de Comparação Percentual */}
        <StockComparisonChart 
          selectedTickers={compTickers}
          onToggleTicker={toggleCompTicker}
          combinedData={compData}
          isLoading={isCompLoading}
          error={compError}
          onRetry={refetchComp}
        />

        {/* Módulo 3: Carteira Simulada & Resumo Financeiro Consolidado */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <PortfolioSummaryCard 
            summary={summary}
            isLoadingPrices={isPortfolioLoading}
            pricesError={portfolioError}
          />

          <PortfolioTable 
            summary={summary}
            onAddPosition={addPosition}
            onRemovePosition={removePosition}
          />
        </div>
      </main>
    </div>
  );
}
