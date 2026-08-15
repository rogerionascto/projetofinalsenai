/**
 * Camada de Serviço Centralizada para Comunicação com a API brapi.dev
 * 
 * Solução para o Erro HTTP 429 (Too Many Requests):
 * 1. Cache em Memória (TTL 30s): Armazena em memória as respostas obtidas para evitar requisições idênticas repetidas.
 * 2. Deduplicação em Voo (In-Flight Deduplication): Se uma requisição para a mesma URL já estiver em andamento,
 *    reutiliza a mesma Promise ao invés de disparar conexões HTTP simultâneas duplicadas.
 * 3. Requisição Unificada: A rota `?range=1mo&interval=1d` retorna a Cotação Atual E o Histórico em uma única chamada.
 * 4. Tratamento Específico para HTTP 429: Apresenta mensagem amigável solicitando aguardar alguns segundos.
 */

const BASE_URL = 'https://brapi.dev/api/quote';
export const ALLOWED_TICKERS = ['PETR4', 'VALE3', 'ITUB4', 'MGLU3'];

// Cache em memória: Map<url, { timestamp: number, data: any }>
const apiCache = new Map();
const CACHE_TTL_MS = 30000; // 30 segundos de cache para otimização do plano gratuito

// Mapa de requisições em andamento para deduplicação em tempo real
const inFlightRequests = new Map();

/**
 * Função de Fetch Inteligente com Cache e Deduplicação em Voo
 */
async function fetchWithCache(url) {
  const now = Date.now();

  // 1. Reutiliza cache em memória se a resposta tiver menos de 30 segundos
  if (apiCache.has(url)) {
    const cached = apiCache.get(url);
    if (now - cached.timestamp < CACHE_TTL_MS) {
      return cached.data;
    }
  }

  // 2. Se já houver uma requisição idêntica em andamento, aguarda a mesma Promise (Deduplicação)
  if (inFlightRequests.has(url)) {
    return inFlightRequests.get(url);
  }

  // 3. Dispara uma única requisição HTTP real à API
  const requestPromise = (async () => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Limite de requisições atingido na API (Erro 429). Por favor, aguarde alguns segundos antes de tentar novamente.');
        }
        if (response.status === 404) {
          throw new Error('Não foi possível encontrar dados para a ação solicitada.');
        }
        throw new Error(`A API brapi.dev respondeu com um erro temporário (Código HTTP ${response.status}).`);
      }

      const data = await response.json();

      if (!data || !Array.isArray(data.results) || data.results.length === 0) {
        throw new Error('Não há dados disponíveis para a ação no momento.');
      }

      // Registra no cache em memória
      apiCache.set(url, { timestamp: Date.now(), data });
      return data;

    } catch (error) {
      if (error instanceof TypeError || (error.message && error.message.includes('fetch'))) {
        throw new Error('Não foi possível conectar ao serviço de dados. Verifique sua conexão com a internet.');
      }
      throw error;
    } finally {
      // Remove a requisição do mapa in-flight após finalizar
      inFlightRequests.delete(url);
    }
  })();

  inFlightRequests.set(url, requestPromise);
  return requestPromise;
}

/**
 * Limpa o cache em memória manualmente (acionado ao clicar em Atualizar Todos os Dados)
 */
export function clearApiCache() {
  apiCache.clear();
}

/**
 * Consulta a cotação em tempo real de uma ação na brapi.dev.
 */
export async function fetchStockQuote(ticker) {
  const sanitizedTicker = ticker ? ticker.toUpperCase().trim() : '';

  if (!ALLOWED_TICKERS.includes(sanitizedTicker)) {
    throw new Error(`Ticker '${sanitizedTicker}' não é suportado pelo dashboard.`);
  }

  try {
    const url = `${BASE_URL}/${sanitizedTicker}?range=1mo&interval=1d`;
    const data = await fetchWithCache(url);
    const stockRaw = data.results[0];

    if (stockRaw.regularMarketPrice === undefined || stockRaw.regularMarketPrice === null) {
      throw new Error(`Os dados recebidos da ação '${sanitizedTicker}' estão incompletos.`);
    }

    return {
      symbol: stockRaw.symbol || sanitizedTicker,
      shortName: stockRaw.shortName || stockRaw.longName || sanitizedTicker,
      longName: stockRaw.longName || stockRaw.shortName || sanitizedTicker,
      currency: stockRaw.currency || 'BRL',
      price: stockRaw.regularMarketPrice,
      change: stockRaw.regularMarketChange ?? 0,
      changePercent: stockRaw.regularMarketChangePercent ?? 0,
      high: stockRaw.regularMarketDayHigh ?? null,
      low: stockRaw.regularMarketDayLow ?? null,
      volume: stockRaw.regularMarketVolume ?? null,
      updatedAt: stockRaw.regularMarketTime || new Date().toISOString(),
      logoUrl: stockRaw.logourl || null
    };

  } catch (error) {
    console.error(`[brapiService Log] Erro na cotação de ${sanitizedTicker}:`, error.message);
    throw error;
  }
}

/**
 * Consulta o histórico diário de preços de uma ação na brapi.dev.
 */
export async function fetchStockHistory(ticker, range = '1mo', interval = '1d') {
  const sanitizedTicker = ticker ? ticker.toUpperCase().trim() : '';

  if (!ALLOWED_TICKERS.includes(sanitizedTicker)) {
    throw new Error(`Ticker '${sanitizedTicker}' não é suportado pelo dashboard.`);
  }

  try {
    const url = `${BASE_URL}/${sanitizedTicker}?range=${range}&interval=${interval}`;
    const data = await fetchWithCache(url);
    const result = data.results[0];

    if (!result.historicalDataPrice || !Array.isArray(result.historicalDataPrice) || result.historicalDataPrice.length === 0) {
      return [];
    }

    const formattedHistory = result.historicalDataPrice
      .filter((point) => point && point.date && (point.close !== undefined && point.close !== null || point.adjustedClose !== undefined && point.adjustedClose !== null))
      .map((point) => {
        const rawPrice = point.close ?? point.adjustedClose;
        const dateObj = new Date(point.date * 1000);
        return {
          timestamp: point.date,
          date: dateObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
          fullDate: dateObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
          price: Number(rawPrice.toFixed(2))
        };
      });

    return formattedHistory;

  } catch (error) {
    console.error(`[brapiService Log] Erro no histórico de ${sanitizedTicker}:`, error.message);
    throw error;
  }
}

/**
 * Consulta em lote os preços atuais em tempo real para as posições da carteira.
 */
export async function fetchQuotesForTickers(tickers = []) {
  if (!tickers || tickers.length === 0) return {};

  const uniqueTickers = Array.from(new Set(tickers.map((t) => t.toUpperCase())));
  const pricesMap = {};

  await Promise.all(
    uniqueTickers.map(async (ticker) => {
      try {
        const quote = await fetchStockQuote(ticker);
        if (quote && typeof quote.price === 'number') {
          pricesMap[ticker] = quote.price;
        }
      } catch (err) {
        console.warn(`[brapiService] Cotação em tempo real indisponível para ${ticker}:`, err.message);
        pricesMap[ticker] = null;
      }
    })
  );

  return pricesMap;
}
