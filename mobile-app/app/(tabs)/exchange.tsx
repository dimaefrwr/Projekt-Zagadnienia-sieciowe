import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ExchangeRateDisplay } from '../../components/currency/ExchangeRateDisplay';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { Colors } from '../../constants/Colors';
import { useCurrencies } from '../../hooks/useCurrencies';
import { useWallet } from '../../hooks/useWallet';
import exchangeService from '../../services/exchangeService';
import { handleApiError } from '../../utils/errorHandler';
import { validateAmount } from '../../utils/validation';
import { FOREIGN_CURRENCIES, getCurrencyInfo } from '../../constants/Currencies';
import { MIN_TRANSACTION_AMOUNT, MAX_TRANSACTION_AMOUNT } from '../../constants/Config';

export default function ExchangeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { currencies } = useCurrencies();
  const { wallet, refetch: refetchWallet } = useWallet();

  const [selectedCurrency, setSelectedCurrency] = useState(params.currency as string || 'EUR');
  const [operationType, setOperationType] = useState<'BUY' | 'SELL'>(
    (params.type as 'BUY' | 'SELL') || 'BUY'
  );
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const currency = currencies.find((c) => c.currency === selectedCurrency);
  const currencyInfo = getCurrencyInfo(selectedCurrency);

  const calculateResult = (): number => {
    if (!amount || !currency) return 0;
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum)) return 0;

    if (operationType === 'BUY') {
      return amountNum / currency.buyRate;
    } else {
      return amountNum * currency.sellRate;
    }
  };

  const handleExchange = async () => {
    const amountNum = parseFloat(amount);

    if (!validateAmount(amountNum, MIN_TRANSACTION_AMOUNT, MAX_TRANSACTION_AMOUNT)) {
      Alert.alert(
        'Błąd',
        `Kwota musi być między ${MIN_TRANSACTION_AMOUNT} a ${MAX_TRANSACTION_AMOUNT} PLN`
      );
      return;
    }

    setLoading(true);
    try {
      if (operationType === 'BUY') {
        await exchangeService.buy({
          currency: selectedCurrency,
          amountPLN: amountNum,
        });
        Alert.alert('Sukces', `Zakupiono ${calculateResult().toFixed(2)} ${selectedCurrency}`);
      } else {
        await exchangeService.sell({
          currency: selectedCurrency,
          amount: amountNum,
        });
        Alert.alert('Sukces', `Sprzedano ${amountNum} ${selectedCurrency}`);
      }

      await refetchWallet();
      setAmount('');
      router.push('/(tabs)/wallet');
    } catch (error) {
      Alert.alert('Błąd', handleApiError(error));
    } finally {
      setLoading(false);
    }
  };

  if (!currency) {
    return <LoadingSpinner />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <Text style={styles.sectionTitle}>Wybierz operację</Text>
        <View style={styles.typeButtons}>
          <Button
            title="Kup"
            onPress={() => setOperationType('BUY')}
            variant={operationType === 'BUY' ? 'primary' : 'secondary'}
            style={styles.typeButton}
          />
          <Button
            title="Sprzedaj"
            onPress={() => setOperationType('SELL')}
            variant={operationType === 'SELL' ? 'primary' : 'secondary'}
            style={styles.typeButton}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Wybierz walutę</Text>
        <View style={styles.currencyButtons}>
          {FOREIGN_CURRENCIES.map((curr) => (
            <Button
              key={curr}
              title={`${getCurrencyInfo(curr).flag} ${curr}`}
              onPress={() => setSelectedCurrency(curr)}
              variant={selectedCurrency === curr ? 'primary' : 'secondary'}
              style={styles.currencyButton}
            />
          ))}
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>
          {operationType === 'BUY' ? 'Kwota w PLN' : `Kwota w ${selectedCurrency}`}
        </Text>
        <Input
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="numeric"
        />

        {currency && amount && (
          <ExchangeRateDisplay
            fromCurrency={operationType === 'BUY' ? 'PLN' : selectedCurrency}
            toCurrency={operationType === 'BUY' ? selectedCurrency : 'PLN'}
            rate={operationType === 'BUY' ? currency.buyRate : currency.sellRate}
            amount={parseFloat(amount) || 0}
            result={calculateResult()}
          />
        )}
      </Card>

      <Button
        title={operationType === 'BUY' ? 'Kup walutę' : 'Sprzedaj walutę'}
        onPress={handleExchange}
        loading={loading}
        disabled={!amount || parseFloat(amount) <= 0}
        style={styles.submitButton}
      />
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.textPrimary,
    marginBottom: 12,
  },
  typeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButton: {
    flex: 1,
  },
  currencyButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  currencyButton: {
    flex: 1,
    minWidth: '45%',
  },
  submitButton: {
    marginTop: 16,
  },
});