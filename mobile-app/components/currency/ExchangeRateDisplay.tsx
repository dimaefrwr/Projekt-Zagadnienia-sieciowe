import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/Colors';
import { formatNumber } from '../../utils/formatters';

interface ExchangeRateDisplayProps {
  fromCurrency: string;
  toCurrency: string;
  rate: number;
  amount?: number;
  result?: number;
}

export const ExchangeRateDisplay: React.FC<ExchangeRateDisplayProps> = ({
  fromCurrency,
  toCurrency,
  rate,
  amount,
  result,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Kurs wymiany</Text>
      <Text style={styles.rate}>
        1 {toCurrency} = {formatNumber(rate, 4)} {fromCurrency}
      </Text>
      {amount !== undefined && result !== undefined && (
        <View style={styles.calculation}>
          <Text style={styles.calculationText}>
            {formatNumber(amount, 2)} {fromCurrency} = {formatNumber(result, 2)} {toCurrency}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.card,
    padding: 16,
    borderRadius: 8,
    marginVertical: 16,
  },
  label: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  rate: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.textPrimary,
  },
  calculation: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  calculationText: {
    fontSize: 16,
    color: Colors.light.primary,
    fontWeight: '600',
  },
});