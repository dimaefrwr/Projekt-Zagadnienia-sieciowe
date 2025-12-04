import { useState, useEffect, useCallback } from 'react';
import walletService from '../services/walletService';
import { Wallet } from '../types';
import { handleApiError } from '../utils/errorHandler';

export const useWallet = () => {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWallet = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await walletService.getWallet();
      setWallet(data);
    } catch (err) {
      const message = handleApiError(err);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deposit = async (amount: number, title?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await walletService.deposit({ amount, title });
      await fetchWallet(); // Refresh wallet after deposit
      return result;
    } catch (err) {
      const message = handleApiError(err);
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWallet();
  }, [fetchWallet]);

  return {
    wallet,
    isLoading,
    error,
    refetch: fetchWallet,
    deposit,
  };
};