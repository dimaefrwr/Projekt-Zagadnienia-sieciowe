import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from '../components/ui/Button';
import { CurrencyChart } from '../components/currency/CurrencyChart';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { Colors } from '../constants/Colors';
import { FOREIGN_CURRENCIES, getCurrencyInfo } from '../constants/Currencies';
import exchangeService from '../services/exchangeService';
import { ExchangeRate } from '../types';

export default function ChartsScreen() {
  const [selectedCurrency, setSelectedCurrency] = useState('EUR');
  const [historicalRates, setHistoricalRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistoricalRates = async (currency: string) => {
    setLoading(true);
    setError(null);

    const toDate = new Date();
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 30);

    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    try {
      const response = await exchangeService.getHistoricalRates({
        currency,
        from: formatDate(fromDate),
        to: formatDate(toDate),
      });
      setHistoricalRates(response.rates);
    } catch (err: any) {
      setError(err.message || 'Nie udało się pobrać danych');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchHistoricalRates(selectedCurrency);
  }, [selectedCurrency]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Wykresy kursów walut</Text>
      <Text style={styles.subtitle}>Historia z ostatnich 30 dni</Text>

      <View style={styles.currencyButtons}>
        {FOREIGN_CURRENCIES.map((curr) => (
          <Button
            key={curr}
            title={`${getCurrencyInfo(curr).flag} ${curr}`}
            onPress={() => setSelectedCurrency(curr)}
            variant={selectedCurrency === curr ? 'primary' : 'secondary'}
            style={styles.currencyButton}
          />
        ))}
      </View>

      {loading ? (
        <LoadingSpinner message="Ładowanie wykresu..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => fetchHistoricalRates(selectedCurrency)} />
      ) : (
        <CurrencyChart data={historicalRates} currency={selectedCurrency} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.light.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 24,
  },
  currencyButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  currencyButton: {
    flex: 1,
    minWidth: '45%',
  },
});