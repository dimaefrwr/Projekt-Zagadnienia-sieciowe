import React, { useEffect } from 'react';
import { View, StyleSheet, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { CurrencyList } from '../../components/currency/CurrencyList';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { useCurrencies } from '../../hooks/useCurrencies';
import { Currency } from '../../types';

export default function HomeScreen() {
  const router = useRouter();
  const { currencies, isLoading, error, refetch } = useCurrencies();

  const handleBuy = (currency: Currency) => {
    router.push({
      pathname: '/exchange',
      params: { currency: currency.currency, type: 'BUY' },
    });
  };

  const handleSell = (currency: Currency) => {
    router.push({
      pathname: '/exchange',
      params: { currency: currency.currency, type: 'SELL' },
    });
  };

  if (isLoading && currencies.length === 0) {
    return <LoadingSpinner message="Pobieranie kursów walut..." />;
  }

  if (error && currencies.length === 0) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  return (
    <View style={styles.container}>
      <CurrencyList
        currencies={currencies}
        onBuy={handleBuy}
        onSell={handleSell}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
});