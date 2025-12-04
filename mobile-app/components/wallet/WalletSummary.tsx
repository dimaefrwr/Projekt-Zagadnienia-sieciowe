import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { WalletCard } from './WalletCard';
import { Wallet, Currency } from '../../types';
import { ALL_CURRENCIES } from '../../constants/Currencies';

interface WalletSummaryProps {
  wallet: Wallet;
  currencies: Currency[];
}

export const WalletSummary: React.FC<WalletSummaryProps> = ({
  wallet,
  currencies,
}) => {
  const getBalance = (currency: string): number => {
    const key = `balance${currency}` as keyof Wallet;
    return parseFloat(wallet[key] as string) || 0;
  };

  const getRate = (currency: string): number | undefined => {
    if (currency === 'PLN') return undefined;
    const curr = currencies.find((c) => c.currency === currency);
    return curr?.midRate;
  };

  return (
    <ScrollView style={styles.container}>
      {ALL_CURRENCIES.map((currency) => {
        const balance = getBalance(currency);
        if (balance === 0 && currency !== 'PLN') return null;

        return (
          <WalletCard
            key={currency}
            currency={currency}
            balance={balance}
            currentRate={getRate(currency)}
          />
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});