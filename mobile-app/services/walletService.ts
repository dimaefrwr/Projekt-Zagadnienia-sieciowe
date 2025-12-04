import api from './api';
import { Wallet, DepositRequest, DepositResponse } from '../types';

class WalletService {
  async getWallet(): Promise<Wallet> {
    const response = await api.get<Wallet>('/wallet');
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get wallet');
  }

  async deposit(data: DepositRequest): Promise<DepositResponse> {
    const response = await api.post<DepositResponse>('/wallet/deposit', data);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Deposit failed');
  }

  async getBalance(currency: string): Promise<number> {
    const response = await api.get<{ currency: string; balance: number }>(
      `/wallet/balance/${currency}`
    );
    
    if (response.success && response.data) {
      return response.data.balance;
    }
    
    throw new Error('Failed to get balance');
  }
}

export default new WalletService();