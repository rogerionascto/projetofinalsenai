/**
 * Utilitários de Normalização e Alinhamento para Comparação de Desempenho
 * 
 * Por que os preços são normalizados?
 * Cada ação possui um preço unitário diferente (ex: PETR4 a R$ 42 e MGLU3 a R$ 2).
 * Comparar os preços absolutos no mesmo gráfico impediria a leitura do ativo mais barato.
 * Por isso, utilizamos o primeiro preço válido de cada ação no período como "Base Inicial" (Base 100)
 * e calculamos a evolução percentual acumulada ao longo do tempo.
 * 
 * Fórmula utilizada:
 * Variação Percentual (%) = ((Preço Atual - Preço Inicial) / Preço Inicial) * 100
 */

/**
 * Recebe um mapa de históricos { PETR4: [...], VALE3: [...] } e retorna uma lista
 * combinada por data, onde cada ticker possui seu valor percentual relativo.
 * 
 * Tratamento de dados ausentes:
 * Se um ticker não possui dados em uma determinada data (ex: devido a um dia de menor liquidez),
 * aquele ticker terá o valor undefined naquela data, fazendo com que a linha do Recharts omita o ponto
 * sem inventar dados fictícios ou distorcer os outros ativos.
 * 
 * @param {Object} historiesMap Objeto contendo o ticker como chave e o array de histórico como valor.
 * @returns {Array<Object>} Lista de objetos contendo date, fullDate e a variação % de cada ticker.
 */
export function normalizeAndCombineHistories(historiesMap) {
  const tickers = Object.keys(historiesMap).filter(
    (ticker) => Array.isArray(historiesMap[ticker]) && historiesMap[ticker].length > 0
  );

  if (tickers.length === 0) return [];

  // 1. Identifica a base inicial (primeiro preço válido) de cada ação no período
  const initialPricesMap = {};
  tickers.forEach((ticker) => {
    const history = historiesMap[ticker];
    const firstPoint = history.find(
      (p) => p && typeof p.price === 'number' && !isNaN(p.price) && p.price > 0
    );
    if (firstPoint) {
      initialPricesMap[ticker] = firstPoint.price;
    }
  });

  // 2. Coleta e consolida todas as datas únicas ordenadas por timestamp
  const dateMap = new Map();

  tickers.forEach((ticker) => {
    const initialPrice = initialPricesMap[ticker];
    if (!initialPrice) return; // Se a ação não tiver preço inicial válido, é desconsiderada

    historiesMap[ticker].forEach((point) => {
      if (!point || !point.date || typeof point.price !== 'number' || isNaN(point.price)) return;

      // Cria a entrada da data se ainda não existir no Map
      if (!dateMap.has(point.date)) {
        dateMap.set(point.date, {
          timestamp: point.timestamp,
          date: point.date,
          fullDate: point.fullDate
        });
      }

      // Calcula a evolução percentual em relação ao preço inicial (Base 100)
      const percentChange = ((point.price - initialPrice) / initialPrice) * 100;
      
      // Associa a variação percentual da ação ao objeto daquela data
      dateMap.get(point.date)[ticker] = Number(percentChange.toFixed(2));
    });
  });

  // 3. Ordena os pontos temporalmente pelo timestamp Unix
  const combinedPoints = Array.from(dateMap.values()).sort((a, b) => a.timestamp - b.timestamp);

  return combinedPoints;
}
