import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from '../ui/Card';
import { Currency } from '../../types';
import { Colors } from '../../constants/Colors';
import { getCurrencyInfo } from '../../constants/Currencies';
import { formatNumber } from '../../utils/formatters';

interface CurrencyCardProps {
  currency: Currency;
  onBuyPress?: () => void;
  onSellPress?: () => void;
}

export const CurrencyCard: React.FC<CurrencyCardProps> = ({
  currency,
  onBuyPress,
  onSellPress,
}) => {
  const currencyInfo = getCurrencyInfo(currency.currency);

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.flag}>{currencyInfo.flag}</Text>
        <View style={styles.info}>
          <Text style={styles.code}>{currency.currency}</Text>
          <Text style={styles.name}>{currency.name}</Text>
        </View>
      </View>
      
      <View style={styles.rates}>
        <View style={styles.rateBox}>
          <Text style={styles.rateLabel}>Kupno</Text>
          <Text style={[styles.rateValue, styles.buyRate]}>
            {formatNumber(currency.buyRate, 4)}
          </Text>
        </View>
        <View style={styles.rateBox}>
          <Text style={styles.rateLabel}>Sprzedaż</Text>
          <Text style={[styles.rateValue, styles.sellRate]}>
            {formatNumber(currency.sellRate, 4)}
          </Text>
        </View>
      </View>

      {(onBuyPress || onSellPress) && (
        <View style={styles.actions}>
          {onBuyPress && (
            <TouchableOpacity style={styles.buyButton} onPress={onBuyPress}>
              <Text style={styles.buttonText}>Kup</Text>
            </TouchableOpacity>
          )}
          {onSellPress && (
            <TouchableOpacity style={styles.sellButton} onPress={onSellPress}>
              <Text style={styles.buttonText}>Sprzedaj</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  flag: {
    fontSize: 40,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  code: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.textPrimary,
  },
  name: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  rates: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  rateBox: {
    alignItems: 'center',
  },
  rateLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  rateValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  buyRate: {
    color: Colors.light.transaction.buy,
  },
  sellRate: {
    color: Colors.light.transaction.sell,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  buyButton: {
    flex: 1,
    backgroundColor: Colors.light.transaction.buy,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  sellButton: {
    flex: 1,
    backgroundColor: Colors.light.transaction.sell,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});