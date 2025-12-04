import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Card } from '../../components/ui/Card';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Colors } from '../../constants/Colors';
import { Transaction } from '../../types';
import transactionService from '../../services/transactionService';
import { formatDateTime, formatCurrency } from '../../utils/formatters';
import { handleApiError } from '../../utils/errorHandler';

export default function TransactionDetailScreen() {
  const { id } = useLocalSearchParams();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTransaction();
  }, [id]);

  const fetchTransaction = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await transactionService.getById(Number(id));
      setTransaction(data);
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Ładowanie szczegółów..." />;
  }

  if (error || !transaction) {
    return <ErrorMessage message={error || 'Nie znaleziono transakcji'} onRetry={fetchTransaction} />;
  }

  const getTypeLabel = () => {
    switch (transaction.type) {
      case 'DEPOSIT':
        return 'Zasilenie';
      case 'BUY':
        return 'Kupno';
      case 'SELL':
        return 'Sprzedaż';
      default:
        return transaction.type;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <Text style={styles.title}>Szczegóły transakcji</Text>

        <View style={styles.row}>
          <Text style={styles.label}>ID transakcji:</Text>
          <Text style={styles.value}>#{transaction.id}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Typ:</Text>
          <Text style={styles.value}>{getTypeLabel()}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Data:</Text>
          <Text style={styles.value}>{formatDateTime(transaction.createdAt)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Z waluty:</Text>
          <Text style={styles.value}>{transaction.currencyFrom}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Na walutę:</Text>
          <Text style={styles.value}>{transaction.currencyTo}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Kwota przekazana:</Text>
          <Text style={styles.value}>
            {formatCurrency(parseFloat(transaction.amountFrom), transaction.currencyFrom)}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Kwota otrzymana:</Text>
          <Text style={styles.value}>
            {formatCurrency(parseFloat(transaction.amountTo), transaction.currencyTo)}
          </Text>
        </View>

        {transaction.exchangeRate && (
          <View style={styles.row}>
            <Text style={styles.label}>Kurs wymiany:</Text>
            <Text style={styles.value}>{parseFloat(transaction.exchangeRate).toFixed(4)}</Text>
          </View>
        )}

        <View style={styles.row}>
          <Text style={styles.label}>Status:</Text>
          <Text style={[styles.value, styles.statusCompleted]}>
            {transaction.status === 'COMPLETED' ? 'Wykonana' : 'Anulowana'}
          </Text>
        </View>
      </Card>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.textPrimary,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.textPrimary,
  },
  statusCompleted: {
    color: Colors.light.success,
  },
});