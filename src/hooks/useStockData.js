import { useState, useEffect, useCallback } from 'react';
import { fetchStockQuote } from '../services/brapiService';

/**
 * Hook customizado para gerenciar a consulta, estado e ciclo de vida
 * da ação selecionada no Dashboard B3.
 * 
 * Preservação de Dados em Falha de Refresh:
 * Caso uma nova consulta manual à API falhe, o estado 'stockData' anterior é mantido,
 * garantindo que a interface continue exibindo os últimos dados válidos em vez de apresentar telas vazias.
 */
export function useStockData(initialTicker = 'PETR4') {
  const [selectedTicker, setSelectedTicker] = useState(initialTicker);
  const [stockData, setStockData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Consulta a cotação em tempo real da ação selecionada na brapi.dev
   */
  const loadStockQuote = useCallback(async (tickerToFetch) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchStockQuote(tickerToFetch);
      setStockData(data);
    } catch (err) {
      console.error(`[useStockData] Erro ao carregar cotação para ${tickerToFetch}:`, err);
      setError(err.message || 'Ocorreu um erro ao consultar a API. Os últimos dados válidos continuam sendo exibidos.');
      // Preserva o stockData anterior se já existia, sem redefinir para null
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Dispara nova consulta sempre que o ticker selecionado for alterado
   */
  useEffect(() => {
    if (selectedTicker) {
      loadStockQuote(selectedTicker);
    }
  }, [selectedTicker, loadStockQuote]);

  /**
   * Executa uma nova consulta manual mediante clique do usuário
   */
  const refetch = () => {
    if (selectedTicker) {
      return loadStockQuote(selectedTicker);
    }
  };

  return {
    selectedTicker,
    setSelectedTicker,
    stockData,
    isLoading,
    error,
    refetch
  };
}
