import api from './api';
import {
  Transaction,
  TransactionFilters,
  TransactionsResponse,
} from '../types';

class TransactionService {
  async getHistory(filters?: TransactionFilters): Promise<TransactionsResponse> {
    const response = await api.get<TransactionsResponse>('/transactions', filters);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get transaction history');
  }

  async getById(id: number): Promise<Transaction> {
    const response = await api.get<Transaction>(`/transactions/${id}`);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get transaction');
  }
}

export default new TransactionService();