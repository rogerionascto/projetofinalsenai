import { useState, useEffect, useCallback } from 'react';
import { fetchStockHistory } from '../services/brapiService';

/**
 * Hook customizado para gerenciar a consulta e o estado do histórico de preços.
 * 
 * Regra de Atualização Manual:
 * Durante um refresh manual da ação ativa, se a API falhar, o histórico anterior é preservado
 * para evitar que o gráfico desapareça.
 */
export function useStockHistory(selectedTicker) {
  const [historyData, setHistoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadHistory = useCallback(async (ticker) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchStockHistory(ticker, '1mo', '1d');
      setHistoryData(data);
    } catch (err) {
      console.error(`[useStockHistory] Erro ao carregar histórico para ${ticker}:`, err);
      setError(err.message || 'Não foi possível carregar o histórico. Os últimos dados válidos permanecem exibidos.');
      // Preserva o histórico anterior se já existia
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedTicker) {
      // Ao trocar de ticker, reseta para carregar o novo histórico sem misturar dados
      setHistoryData([]);
      loadHistory(selectedTicker);
    }
  }, [selectedTicker, loadHistory]);

  const refetch = () => {
    if (selectedTicker) {
      return loadHistory(selectedTicker);
    }
  };

  return {
    historyData,
    isLoading,
    error,
    refetch
  };
}
