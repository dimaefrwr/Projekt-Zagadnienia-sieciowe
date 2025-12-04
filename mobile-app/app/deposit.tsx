import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Colors } from '../constants/Colors';
import { useWallet } from '../hooks/useWallet';
import { validateAmount } from '../utils/validation';
import { MAX_DEPOSIT_AMOUNT, MIN_TRANSACTION_AMOUNT } from '../constants/Config';
import { handleApiError } from '../utils/errorHandler';

export default function DepositScreen() {
  const router = useRouter();
  const { deposit } = useWallet();
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDeposit = async () => {
    const amountNum = parseFloat(amount);

    if (!validateAmount(amountNum, MIN_TRANSACTION_AMOUNT, MAX_DEPOSIT_AMOUNT)) {
      Alert.alert(
        'Błąd',
        `Kwota musi być między ${MIN_TRANSACTION_AMOUNT} a ${MAX_DEPOSIT_AMOUNT} PLN`
      );
      return;
    }

    setLoading(true);
    try {
      await deposit(amountNum, title || undefined);
      Alert.alert('Sukces', `Konto zostało zasilone kwotą ${amountNum} PLN`);
      router.back();
    } catch (error) {
      Alert.alert('Błąd', handleApiError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <Text style={styles.title}>Zasilenie konta</Text>
        <Text style={styles.description}>
          Wprowadź kwotę, którą chcesz wpłacić na swoje konto w PLN
        </Text>

        <Input
          label="Kwota (PLN)"
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="numeric"
        />

        <Input
          label="Tytuł przelewu (opcjonalnie)"
          value={title}
          onChangeText={setTitle}
          placeholder="np. Zasilenie konta"
        />

        <View style={styles.info}>
          <Text style={styles.infoText}>💡 To jest symulowany przelew</Text>
          <Text style={styles.infoText}>
            Minimalna kwota: {MIN_TRANSACTION_AMOUNT} PLN
          </Text>
          <Text style={styles.infoText}>
            Maksymalna kwota: {MAX_DEPOSIT_AMOUNT} PLN
          </Text>
        </View>

        <Button
          title="Zasilenie konto"
          onPress={handleDeposit}
          loading={loading}
          disabled={!amount || parseFloat(amount) <= 0}
          style={styles.button}
        />
      </Card>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.light.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 24,
  },
  info: {
    backgroundColor: Colors.light.card,
    padding: 16,
    borderRadius: 8,
    marginVertical: 16,
  },
  infoText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  button: {
    marginTop: 8,
  },
});