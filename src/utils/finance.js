/**
 * Funções puras de Matemática Financeira para a Carteira Simulada
 */

/**
 * Calcula o valor investido de uma posição: Quantidade * Preço de Compra
 * 
 * Explicação:
 * Multiplica o número de ações adquiridas pelo valor unitário pago na data da compra.
 */
export function calculateInvestedValue(quantity, buyPrice) {
  if (!quantity || !buyPrice || quantity <= 0 || buyPrice <= 0) return 0;
  return quantity * buyPrice;
}

/**
 * Calcula o valor atual de uma posição: Quantidade * Preço Atual da API
 * 
 * Explicação:
 * Multiplica o número de ações adquiridas pelo preço de mercado mais recente fornecido pela brapi.dev.
 */
export function calculateCurrentValue(quantity, currentPrice) {
  if (!quantity || !currentPrice || quantity <= 0 || currentPrice <= 0) return 0;
  return quantity * currentPrice;
}

/**
 * Calcula Lucro ou Prejuízo absoluto (em Reais): Valor Atual - Valor Investido
 * 
 * Explicação:
 * Compara o valor de mercado atual da posição com o montante investido na compra.
 * Resultado > 0 indica Lucro; Resultado < 0 indica Prejuízo.
 */
export function calculateProfitOrLoss(currentValue, investedValue) {
  return currentValue - investedValue;
}

/**
 * Calcula a Rentabilidade Percentual da posição ou da carteira:
 * Rentabilidade (%) = ((Valor Atual - Valor Investido) / Valor Investido) * 100
 * 
 * Prevenção de Divisão por Zero:
 * Caso o valor investido seja 0 (ou inválido), retorna 0 para evitar resultados como NaN ou Infinity.
 */
export function calculateRentabilityPercent(currentValue, investedValue) {
  if (!investedValue || investedValue <= 0) return 0;
  return ((currentValue - investedValue) / investedValue) * 100;
}

/**
 * Consolida os totais financeiros de toda a carteira simulada.
 * 
 * REGRA CRÍTICA DE MATEMÁTICA FINANCEIRA:
 * A rentabilidade consolidada da carteira é calculada estritamente sobre a soma
 * do Valor Atual Total e a soma do Valor Investido Total:
 * 
 * Rentabilidade Total (%) = ((Valor Atual Total - Valor Investido Total) / Valor Investido Total) * 100
 * 
 * Jamais calculamos a rentabilidade total através da média simples das rentabilidades individuais das ações,
 * pois posições de tamanhos diferentes teriam pesos desproporcionais na carteira.
 * 
 * @param {Array<Object>} positions Lista de posições cadastradas na carteira
 * @param {Object} stockPricesMap Mapa de preços em tempo real da API { PETR4: 42.09, VALE3: 71.30 }
 * @returns {Object} Objeto com o resumo consolidado da carteira e posições enriquecidas
 */
export function calculatePortfolioSummary(positions = [], stockPricesMap = {}) {
  if (!positions || positions.length === 0) {
    return {
      totalInvested: 0,
      totalCurrentValue: 0,
      totalProfitOrLoss: 0,
      totalRentabilityPercent: 0,
      hasPositions: false,
      hasMissingPrices: false,
      positionsEnriched: []
    };
  }

  let totalInvested = 0;
  let totalCurrentValue = 0;
  let hasMissingPrices = false;

  // Processa e enriquece cada posição com cotações em tempo real da brapi.dev
  const positionsEnriched = positions.map((pos) => {
    const invested = calculateInvestedValue(pos.quantidade, pos.precoCompra);
    const currentPrice = stockPricesMap[pos.ticker] ?? null;

    let currentValue = 0;
    let profitOrLoss = 0;
    let rentabilityPercent = 0;
    let priceAvailable = false;

    if (currentPrice !== null && currentPrice !== undefined && !isNaN(currentPrice) && currentPrice > 0) {
      priceAvailable = true;
      currentValue = calculateCurrentValue(pos.quantidade, currentPrice);
      profitOrLoss = calculateProfitOrLoss(currentValue, invested);
      rentabilityPercent = calculateRentabilityPercent(currentValue, invested);
      totalCurrentValue += currentValue;
    } else {
      hasMissingPrices = true;
    }

    totalInvested += invested;

    return {
      ...pos,
      investedValue: invested,
      currentPrice,
      currentValue: priceAvailable ? currentValue : null,
      profitOrLoss: priceAvailable ? profitOrLoss : null,
      rentabilityPercent: priceAvailable ? rentabilityPercent : null,
      priceAvailable
    };
  });

  // Resultado total em Reais da carteira consolidada
  const totalProfitOrLoss = totalCurrentValue - totalInvested;

  // Rentabilidade percentual consolidada da carteira (Sobre os totais)
  const totalRentabilityPercent = calculateRentabilityPercent(totalCurrentValue, totalInvested);

  return {
    totalInvested,
    totalCurrentValue,
    totalProfitOrLoss,
    totalRentabilityPercent,
    hasPositions: true,
    hasMissingPrices,
    positionsEnriched
  };
}
