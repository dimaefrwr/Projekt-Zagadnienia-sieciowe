export const calculateExchangeAmount = (
  amountFrom: number,
  exchangeRate: number
): number => {
  return amountFrom / exchangeRate;
};

export const calculateTotalValue = (
  balances: Record<string, number>,
  rates: Record<string, number>
): number => {
  let total = balances.PLN || 0;

  Object.keys(balances).forEach((currency) => {
    if (currency !== 'PLN' && rates[currency]) {
      total += balances[currency] * rates[currency];
    }
  });

  return total;
};

export const calculateSpread = (
  midRate: number,
  spreadPercentage: number = 1.5
): { buyRate: number; sellRate: number } => {
  const spread = spreadPercentage / 100;
  return {
    buyRate: midRate * (1 + spread),
    sellRate: midRate * (1 - spread),
  };
};

export const calculateProfit = (
  buyRate: number,
  sellRate: number,
  amount: number
): number => {
  const bought = amount / buyRate;
  const sold = bought * sellRate;
  return sold - amount;
};

export const calculatePercentageChange = (
  oldValue: number,
  newValue: number
): number => {
  if (oldValue === 0) return 0;
  return ((newValue - oldValue) / oldValue) * 100;
};