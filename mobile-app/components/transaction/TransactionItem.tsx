import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Transaction } from '../../types';
import { Colors } from '../../constants/Colors';
import { formatDateTime, formatCurrency } from '../../utils/formatters';

interface TransactionItemProps {
  transaction: Transaction;
  onPress?: () => void;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onPress,
}) => {
  const getTypeColor = () => {
    switch (transaction.type) {
      case 'DEPOSIT':
        return Colors.light.transaction.deposit;
      case 'BUY':
        return Colors.light.transaction.buy;
      case 'SELL':
        return Colors.light.transaction.sell;
      default:
        return Colors.light.textSecondary;
    }
  };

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

  const getIcon = () => {
    switch (transaction.type) {
      case 'DEPOSIT':
        return '💰';
      case 'BUY':
        return '🔼';
      case 'SELL':
        return '🔽';
      default:
        return '💱';
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: getTypeColor() }]}>
        <Text style={styles.icon}>{getIcon()}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.type}>{getTypeLabel()}</Text>
          <Text style={styles.amount}>
            {formatCurrency(parseFloat(transaction.amountTo), transaction.currencyTo)}
          </Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.currencies}>
            {transaction.currencyFrom} → {transaction.currencyTo}
          </Text>
          <Text style={styles.date}>{formatDateTime(transaction.createdAt)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  type: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.textPrimary,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.light.textPrimary,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  currencies: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  date: {
    fontSize: 12,
    color: Colors.light.textSecondary,
  },
});