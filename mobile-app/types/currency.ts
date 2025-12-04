import { Transaction } from './transaction';

export interface Currency {
  currency: string;
  name: string;
  buyRate: number;
  sellRate: number;
  midRate: number;
  effectiveDate: string;
}

export interface ExchangeRate {
  id?: number;
  currency: string;
  rate: number;
  effectiveDate: string;
  source?: string;
  createdAt?: string;
}

export interface CurrenciesResponse {
  rates: Currency[];
  lastUpdate: string;
}

export interface HistoricalRatesRequest {
  currency: string;
  from: string;
  to: string;
}

export interface HistoricalRatesResponse {
  currency: string;
  rates: ExchangeRate[];
}

export interface BuyRequest {
  currency: string;
  amountPLN: number;
}

export interface SellRequest {
  currency: string;
  amount: number;
}

export interface ExchangeResponse {
  transaction: Transaction;
  newBalancePLN: string;
  newBalanceForeign: string;
}

export interface ExchangeCalculation {
  fromCurrency: string;
  toCurrency: string;
  amountFrom: number;
  amountTo: number;
  exchangeRate: number;
  spread: number;
}