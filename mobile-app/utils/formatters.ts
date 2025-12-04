export const formatCurrency = (
  amount: number,
  currency: string = 'PLN'
): string => {
  const symbols: Record<string, string> = {
    PLN: 'zł',
    EUR: '€',
    USD: '$',
    GBP: '£',
    CHF: 'CHF',
  };

  const symbol = symbols[currency] || currency;
  return `${amount.toFixed(2)} ${symbol}`;
};

export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
};

export const formatDateTime = (date: string | Date): string => {
  const d = new Date(date);
  const dateStr = formatDate(d);
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${dateStr} ${hours}:${minutes}`;
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  return num.toFixed(decimals);
};

export const formatPercentage = (value: number): string => {
  return `${(value * 100).toFixed(2)}%`;
};

export const formatPhoneNumber = (phone: string): string => {
  // Format: +48 123 456 789
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('48')) {
    return `+48 ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }
  return phone;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};