import React from 'react';
import { View, StyleSheet, ScrollView, RefreshControl, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { WalletBalance } from '../../components/wallet/WalletBalance';
import { WalletSummary } from '../../components/wallet/WalletSummary';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Button } from '../../components/ui/Button';
import { useWallet } from '../../hooks/useWallet';
import { useCurrencies } from '../../hooks/useCurrencies';
import { Colors } from '../../constants/Colors';
import { calculateTotalValue } from '../../utils/calculations';
import { ALL_CURRENCIES } from '../../constants/Currencies';

export default function WalletScreen() {
  const router = useRouter();
  const { wallet, isLoading: walletLoading, error: walletError, refetch } = useWallet();
  const { currencies, isLoading: currenciesLoading } = useCurrencies();

  const isLoading = walletLoading || currenciesLoading;

  const getTotalValue = (): number => {
    if (!wallet || currencies.length === 0) return 0;

    const balances: Record<string, number> = {};
    const rates: Record<string, number> = {};

    ALL_CURRENCIES.forEach((curr) => {
      const key = `balance${curr}` as keyof typeof wallet;
      balances[curr] = parseFloat(wallet[key] as string) || 0;
    });

    currencies.forEach((curr) => {
      rates[curr.currency] = curr.midRate;
    });

    return calculateTotalValue(balances, rates);
  };

  if (isLoading && !wallet) {
    return <LoadingSpinner message="Ładowanie portfela..." />;
  }

  if (walletError) {
    return <ErrorMessage message={walletError} onRetry={refetch} />;
  }

  if (!wallet) {
    return <ErrorMessage message="Nie znaleziono portfela" />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={refetch} />
      }
    >
      <WalletBalance
        balancePLN={parseFloat(wallet.balancePLN)}
        totalValuePLN={getTotalValue()}
      />

      <Button
        title="💰 Zasilenie konta"
        onPress={() => router.push('/deposit')}
        style={styles.depositButton}
      />

      <WalletSummary wallet={wallet} currencies={currencies} />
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
  depositButton: {
    marginBottom: 24,
  },
});