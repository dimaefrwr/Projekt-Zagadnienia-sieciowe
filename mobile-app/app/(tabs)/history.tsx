import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { TransactionList } from '../../components/transaction/TransactionList';
import { TransactionFilter } from '../../components/transaction/TransactionFilter';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { useTransactions } from '../../hooks/useTransactions';
import { Transaction, TransactionType } from '../../types';

export default function HistoryScreen() {
  const router = useRouter();
  const [filterType, setFilterType] = useState<TransactionType | 'ALL'>('ALL');

  const filters = filterType !== 'ALL' ? { type: filterType } : undefined;
  const { transactions, isLoading, error, refetch } = useTransactions(filters);

  const handleTransactionPress = (transaction: Transaction) => {
    router.push(`/transaction/${transaction.id}`);
  };

  const handleFilterChange = (type: TransactionType | 'ALL') => {
    setFilterType(type);
  };

  if (isLoading && transactions.length === 0) {
    return <LoadingSpinner message="Ładowanie historii..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  return (
    <View style={styles.container}>
      <TransactionFilter onFilterChange={handleFilterChange} />
      <TransactionList
        transactions={transactions}
        onTransactionPress={handleTransactionPress}
        emptyMessage="Brak transakcji"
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