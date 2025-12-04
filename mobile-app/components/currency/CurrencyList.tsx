import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { CurrencyCard } from './CurrencyCard';
import { Currency } from '../../types';

interface CurrencyListProps {
  currencies: Currency[];
  onBuy?: (currency: Currency) => void;
  onSell?: (currency: Currency) => void;
}

export const CurrencyList: React.FC<CurrencyListProps> = ({
  currencies,
  onBuy,
  onSell,
}) => {
  return (
    <FlatList
      data={currencies}
      keyExtractor={(item) => item.currency}
      renderItem={({ item }) => (
        <CurrencyCard
          currency={item}
          onBuyPress={onBuy ? () => onBuy(item) : undefined}
          onSellPress={onSell ? () => onSell(item) : undefined}
        />
      )}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
});