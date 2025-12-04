import { useState, useEffect, useCallback } from 'react';
import exchangeService from '../services/exchangeService';
import { Currency } from '../types';
import { handleApiError } from '../utils/errorHandler';

export const useCurrencies = () => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCurrencies = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await exchangeService.getCurrencies();
      setCurrencies(data);
    } catch (err) {
      const message = handleApiError(err);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCurrencies();
  }, [fetchCurrencies]);

  return {
    currencies,
    isLoading,
    error,
    refetch: fetchCurrencies,
  };
};