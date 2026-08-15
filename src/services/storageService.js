/**
 * Camada de Serviço para a Persistência da Carteira Simulada no LocalStorage
 * 
 * Por que armazenamos a carteira no LocalStorage?
 * O LocalStorage permite salvar os dados de investimento informados pelo usuário (ticker, quantidade e preço de compra)
 * diretamente no navegador. Assim, quando a página for recarregada ou o navegador for reaberto,
 * as posições da carteira continuam disponíveis.
 * 
 * Por que o Preço Atual e os Resultados NÃO são salvos no LocalStorage?
 * O preço de mercado de uma ação muda constantemente. Se salvássemos o preço atual, ao abrir a aplicação
 * horas ou dias depois, o usuário veria valores defasados. Por isso, salvamos APENAS os dados de entrada
 * (ticker, quantidade, preço de compra). Ao carregar a aplicação, as cotações atuais são consultadas em tempo real na brapi.dev
 * e os valores da carteira são recalculados.
 */

const STORAGE_KEY = 'b3_dashboard_portfolio';
const ALLOWED_TICKERS = ['PETR4', 'VALE3', 'ITUB4', 'MGLU3'];

/**
 * Lê e valida as posições cadastradas salvas no LocalStorage.
 * 
 * Resiliência:
 * - Trata exceções do JSON.parse caso a string esteja corrompida.
 * - Valida se cada item possui o formato correto (ticker válido, quantidade > 0, precoCompra > 0).
 * - Ignora itens inválidos sem quebrar a aplicação.
 * 
 * @returns {Array<Object>} Lista sanitizada de posições recuperadas
 */
export function getStoredPortfolio() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);

    if (!rawData) {
      return [];
    }

    // Tenta converter a string JSON para array de objetos JavaScript
    const parsedData = JSON.parse(rawData);

    if (!Array.isArray(parsedData)) {
      console.warn('[storageService] Conteúdo do LocalStorage não é um array válido. Inicializando carteira vazia.');
      return [];
    }

    // Sanitiza e valida cada posição recuperada
    const validPositions = parsedData.filter((item) => {
      if (!item || typeof item !== 'object') return false;

      const isValidTicker = item.ticker && ALLOWED_TICKERS.includes(item.ticker.toUpperCase());
      const isValidQty = typeof item.quantidade === 'number' && !isNaN(item.quantidade) && item.quantidade > 0;
      const isValidPrice = typeof item.precoCompra === 'number' && !isNaN(item.precoCompra) && item.precoCompra > 0;

      return isValidTicker && isValidQty && isValidPrice;
    }).map((item) => ({
      id: item.id || `pos_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      ticker: item.ticker.toUpperCase(),
      quantidade: Number(item.quantidade),
      precoCompra: Number(item.precoCompra),
      createdAt: item.createdAt || new Date().toISOString()
    }));

    return validPositions;

  } catch (error) {
    console.error('[storageService] Erro ao ler ou converter o LocalStorage:', error);
    return [];
  }
}

/**
 * Serializa e grava as posições da carteira no LocalStorage do navegador.
 * 
 * Importante:
 * Filtra e armazena apenas os atributos estritamente necessários (id, ticker, quantidade, precoCompra, createdAt),
 * descartando dados temporários de API ou cálculo.
 * 
 * @param {Array<Object>} portfolio Lista de posições da carteira
 * @returns {boolean} Retorna true se a gravação foi bem-sucedida
 */
export function saveStoredPortfolio(portfolio = []) {
  try {
    if (!Array.isArray(portfolio)) return false;

    // Filtra apenas os dados permanentes essenciais para gravação
    const cleanPortfolio = portfolio.map((item) => ({
      id: item.id,
      ticker: item.ticker,
      quantidade: item.quantidade,
      precoCompra: item.precoCompra,
      createdAt: item.createdAt
    }));

    // O LocalStorage armazena apenas textos, por isso convertemos para string JSON
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanPortfolio));
    return true;
  } catch (error) {
    console.error('[storageService] Erro ao gravar posições no LocalStorage:', error);
    return false;
  }
}

/**
 * Remove a chave da carteira no LocalStorage
 */
export function clearStoredPortfolio() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('[storageService] Erro ao limpar o LocalStorage:', error);
    return false;
  }
}
