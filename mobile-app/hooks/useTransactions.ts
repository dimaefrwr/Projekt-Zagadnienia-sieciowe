import { useState, useEffect, useCallback } from 'react';
import transactionService from '../services/transactionService';
import { Transaction, TransactionFilters } from '../types';
import { handleApiError } from '../utils/errorHandler';

export const useTransactions = (filters?: TransactionFilters) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const fetchTransactions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await transactionService.getHistory(filters);
      setTransactions(data.transactions);
      setTotal(data.total);
    } catch (err) {
      const message = handleApiError(err);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return {
    transactions,
    total,
    isLoading,
    error,
    refetch: fetchTransactions,
  };
};