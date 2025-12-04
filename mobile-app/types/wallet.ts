import { Transaction } from './transaction';

export interface Wallet {
  id: number;
  userId: number;
  balancePLN: string;
  balanceEUR: string;
  balanceUSD: string;
  balanceGBP: string;
  balanceCHF: string;
  updatedAt: string;
}

export interface Balance {
  currency: string;
  amount: number;
  valueInPLN: number;
}

export interface DepositRequest {
  amount: number;
  title?: string;
}

export interface DepositResponse {
  transaction: Transaction;
  newBalance: string;
}

export interface WalletSummary {
  balances: Balance[];
  totalValuePLN: number;
  lastUpdate: string;
}