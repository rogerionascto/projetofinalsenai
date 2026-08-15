import { useState, useEffect, useCallback } from 'react';
import { fetchQuotesForTickers } from '../services/brapiService';
import { getStoredPortfolio, saveStoredPortfolio } from '../services/storageService';
import { calculatePortfolioSummary } from '../utils/finance';

/**
 * Hook customizado para gerenciar a carteira simulada com persistência no LocalStorage.
 * 
 * Fluxo de Inicialização:
 * 1. Inicializa o estado lendo as posições salvas no LocalStorage (`getStoredPortfolio()`)
 * 2. Consulta os preços de mercado mais recentes na API brapi.dev para os tickers presentes
 * 3. Recalcula os totais e a rentabilidade consolidada
 * 4. Sempre que uma posição for adicionada ou removida, atualiza o LocalStorage
 */
export function usePortfolio() {
  // Inicialização lazy lendo do LocalStorage para evitar atraso visual ao recarregar a página
  const [positions, setPositions] = useState(() => getStoredPortfolio());
  const [stockPricesMap, setStockPricesMap] = useState({});
  const [isLoadingPrices, setIsLoadingPrices] = useState(false);
  const [pricesError, setPricesError] = useState(null);

  /**
   * Consulta na API brapi.dev o preço de mercado atual de todas as ações presentes na carteira
   */
  const loadPortfolioPrices = useCallback(async (currentPositions) => {
    if (!currentPositions || currentPositions.length === 0) {
      setStockPricesMap({});
      setIsLoadingPrices(false);
      setPricesError(null);
      return;
    }

    setIsLoadingPrices(true);
    setPricesError(null);

    try {
      const tickers = currentPositions.map((p) => p.ticker);
      const prices = await fetchQuotesForTickers(tickers);
      setStockPricesMap(prices);
    } catch (err) {
      console.error('[usePortfolio] Erro ao carregar preços atuais da carteira:', err);
      setPricesError('Não foi possível atualizar as cotações atuais de algumas ações.');
    } finally {
      setIsLoadingPrices(false);
    }
  }, []);

  /**
   * Sincronização: sempre que a lista de posições mudar (adição ou remoção),
   * salva no LocalStorage e atualiza os preços atuais da API.
   */
  useEffect(() => {
    saveStoredPortfolio(positions);
    loadPortfolioPrices(positions);
  }, [positions, loadPortfolioPrices]);

  /**
   * Adiciona uma nova posição independente na carteira e sincroniza com o LocalStorage
   */
  const addPosition = ({ ticker, quantidade, precoCompra }) => {
    const newPosition = {
      id: `pos_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      ticker: ticker.toUpperCase(),
      quantidade: Number(quantidade),
      precoCompra: Number(precoCompra),
      createdAt: new Date().toISOString()
    };

    setPositions((prev) => [newPosition, ...prev]);
    return newPosition;
  };

  /**
   * Remove uma posição específica pelo seu ID único e sincroniza com o LocalStorage
   */
  const removePosition = (id) => {
    setPositions((prev) => prev.filter((position) => position.id !== id));
  };

  /**
   * Recarrega as cotações atuais manualmente
   */
  const refreshPortfolioPrices = () => {
    loadPortfolioPrices(positions);
  };

  // Consolida o resumo financeiro com base nas posições salvas e cotações vivas da API
  const summary = calculatePortfolioSummary(positions, stockPricesMap);

  return {
    positions,
    addPosition,
    removePosition,
    stockPricesMap,
    summary,
    isLoadingPrices,
    pricesError,
    refreshPortfolioPrices
  };
}
