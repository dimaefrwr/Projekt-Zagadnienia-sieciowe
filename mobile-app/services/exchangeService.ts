import api from './api';
import storageService from './storageService';
import {
  Currency,
  CurrenciesResponse,
  BuyRequest,
  SellRequest,
  ExchangeResponse,
  HistoricalRatesRequest,
  HistoricalRatesResponse,
} from '../types';

class ExchangeService {
  async getCurrencies(): Promise<Currency[]> {
    try {
      // Try to get from cache first
      const cached = await storageService.getCurrenciesCache();
      if (cached) {
        return cached;
      }

      const response = await api.get<CurrenciesResponse>('/currencies');
      
      if (response.success && response.data) {
        const currencies = response.data.rates;
        await storageService.saveCurrenciesCache(currencies);
        return currencies;
      }
      
      throw new Error('Failed to get currencies');
    } catch (error) {
      // If offline, return cached data
      const cached = await storageService.getCurrenciesCache();
      if (cached) {
        return cached;
      }
      throw error;
    }
  }

  async getHistoricalRates(
    params: HistoricalRatesRequest
  ): Promise<HistoricalRatesResponse> {
    const response = await api.get<HistoricalRatesResponse>(
      '/currencies/historical',
      params
    );
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get historical rates');
  }

  async buy(data: BuyRequest): Promise<ExchangeResponse> {
    const response = await api.post<ExchangeResponse>('/exchange/buy', data);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Buy transaction failed');
  }

  async sell(data: SellRequest): Promise<ExchangeResponse> {
    const response = await api.post<ExchangeResponse>('/exchange/sell', data);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Sell transaction failed');
  }
}

export default new ExchangeService();