import { useState, useEffect, useCallback } from 'react';
import { fetchStockHistory } from '../services/brapiService';
import { normalizeAndCombineHistories } from '../utils/normalize';

/**
 * Cores temáticas fixas para identificação de cada ticker no gráfico comparativo
 */
export const TICKER_COLORS = {
  PETR4: '#f59e0b', // Amarelo / Laranja
  VALE3: '#10b981', // Verde
  ITUB4: '#3b82f6', // Azul
  MGLU3: '#ec4899'  // Rosa / Roxo
};

/**
 * Hook customizado para gerenciamento da comparação percentual.
 * Preserva os tickers selecionados e o estado anterior em caso de erro no refresh.
 */
export function useStockComparison(initialTickers = ['PETR4', 'VALE3']) {
  const [selectedTickers, setSelectedTickers] = useState(initialTickers);
  const [combinedData, setCombinedData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const toggleTicker = (ticker) => {
    setSelectedTickers((prev) => {
      if (prev.includes(ticker)) {
        return prev.filter((t) => t !== ticker);
      } else {
        return [...prev, ticker];
      }
    });
  };

  const loadComparison = useCallback(async (tickersToFetch) => {
    if (!tickersToFetch || tickersToFetch.length < 2) {
      setCombinedData([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const historyPromises = tickersToFetch.map(async (ticker) => {
        try {
          const history = await fetchStockHistory(ticker, '1mo', '1d');
          return { ticker, history };
        } catch (err) {
          console.warn(`[useStockComparison] Erro ao buscar histórico para ${ticker}:`, err);
          return { ticker, history: [] };
        }
      });

      const results = await Promise.all(historyPromises);

      const historiesMap = {};
      results.forEach(({ ticker, history }) => {
        historiesMap[ticker] = history;
      });

      const combined = normalizeAndCombineHistories(historiesMap);

      if (combined.length === 0) {
        setError('Não há dados suficientes para realizar a comparação das ações selecionadas.');
      } else {
        setCombinedData(combined);
      }

    } catch (err) {
      console.error('[useStockComparison] Erro ao carregar comparação:', err);
      setError('Erro ao carregar os dados para comparação. Os dados anteriores continuam sendo exibidos.');
      // Preserva combinedData anterior em caso de falha de conexão no refresh
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadComparison(selectedTickers);
  }, [selectedTickers, loadComparison]);

  const refetch = () => {
    return loadComparison(selectedTickers);
  };

  return {
    selectedTickers,
    toggleTicker,
    combinedData,
    isLoading,
    error,
    refetch
  };
}
