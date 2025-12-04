import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '../ui/Card';
import { Colors } from '../../constants/Colors';
import { formatCurrency } from '../../utils/formatters';

interface WalletBalanceProps {
  balancePLN: number;
  totalValuePLN: number;
}

export const WalletBalance: React.FC<WalletBalanceProps> = ({
  balancePLN,
  totalValuePLN,
}) => {
  return (
    <Card style={styles.card}>
      <Text style={styles.label}>Saldo główne</Text>
      <Text style={styles.balance}>{formatCurrency(balancePLN, 'PLN')}</Text>
      <View style={styles.divider} />
      <Text style={styles.totalLabel}>Całkowita wartość portfela</Text>
      <Text style={styles.totalValue}>{formatCurrency(totalValuePLN, 'PLN')}</Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.primary,
    marginBottom: 16,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
  },
  balance: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#FFFFFF',
    opacity: 0.3,
    marginVertical: 16,
  },
  totalLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    opacity: 0.8,
  },
  totalValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
  },
});