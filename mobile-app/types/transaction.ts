export type TransactionType = 'DEPOSIT' | 'BUY' | 'SELL';
export type TransactionStatus = 'COMPLETED' | 'CANCELLED';

export interface Transaction {
  id: number;
  userId: number;
  type: TransactionType;
  currencyFrom: string;
  currencyTo: string;
  amountFrom: string;
  amountTo: string;
  exchangeRate: string | null;
  status: TransactionStatus;
  createdAt: string;
}

export interface TransactionFilters {
  type?: TransactionType;
  currency?: string;
  from?: string;
  to?: string;
  limit?: number;
  offset?: number;
}

export interface TransactionsResponse {
  transactions: Transaction[];
  total: number;
  page: number;
  limit: number;
}

export interface TransactionDetail extends Transaction {
  user?: {
    email: string;
    firstName: string;
    lastName: string;
  };
}

export interface TransactionSummary {
  totalDeposits: number;
  totalBuys: number;
  totalSells: number;
  transactionCount: number;
  period: {
    from: string;
    to: string;
  };
}