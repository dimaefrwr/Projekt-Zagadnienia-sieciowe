import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '../ui/Card';
import { Colors } from '../../constants/Colors';
import { getCurrencyInfo, formatCurrency } from '../../constants/Currencies';

interface WalletCardProps {
  currency: string;
  balance: number;
  currentRate?: number;
  onPress?: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({
  currency,
  balance,
  currentRate,
  onPress,
}) => {
  const currencyInfo = getCurrencyInfo(currency);
  const valueInPLN = currentRate ? balance * currentRate : 0;

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.flag}>{currencyInfo.flag}</Text>
        <View style={styles.info}>
          <Text style={styles.currencyCode}>{currencyInfo.code}</Text>
          <Text style={styles.currencyName}>{currencyInfo.name}</Text>
        </View>
      </View>
      <View style={styles.balanceContainer}>
        <Text style={styles.balance}>
          {balance.toFixed(2)} {currencyInfo.symbol}
        </Text>
        {currentRate && currency !== 'PLN' && (
          <Text style={styles.valuePLN}>≈ {formatCurrency(valueInPLN, 'PLN')}</Text>
        )}
      </View>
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
    marginBottom: 12,
  },
  flag: {
    fontSize: 32,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  currencyCode: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.textPrimary,
  },
  currencyName: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  balanceContainer: {
    alignItems: 'flex-end',
  },
  balance: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.light.textPrimary,
  },
  valuePLN: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 4,
  },
});