/**
 * Definicje obsługiwanych walut
 */

export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  country: string;
}

export const CURRENCIES: Record<string, CurrencyInfo> = {
  PLN: {
    code: 'PLN',
    name: 'Polski złoty',
    symbol: 'zł',
    flag: '🇵🇱',
    country: 'Polska',
  },
  EUR: {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    flag: '🇪🇺',
    country: 'Strefa Euro',
  },
  USD: {
    code: 'USD',
    name: 'Dolar amerykański',
    symbol: '$',
    flag: '🇺🇸',
    country: 'USA',
  },
  GBP: {
    code: 'GBP',
    name: 'Funt szterling',
    symbol: '£',
    flag: '🇬🇧',
    country: 'Wielka Brytania',
  },
  CHF: {
    code: 'CHF',
    name: 'Frank szwajcarski',
    symbol: 'CHF',
    flag: '🇨🇭',
    country: 'Szwajcaria',
  },
};

export const FOREIGN_CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF'];
export const ALL_CURRENCIES = ['PLN', ...FOREIGN_CURRENCIES];

export const getCurrencyInfo = (code: string): CurrencyInfo => {
  return CURRENCIES[code] || CURRENCIES.PLN;
};

export const formatCurrency = (amount: number, currencyCode: string): string => {
  const currency = getCurrencyInfo(currencyCode);
  return `${amount.toFixed(2)} ${currency.symbol}`;
};