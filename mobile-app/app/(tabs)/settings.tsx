import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { Colors } from '../../constants/Colors';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Wylogowanie', 'Czy na pewno chcesz się wylogować?', [
      { text: 'Anuluj', style: 'cancel' },
      {
        text: 'Wyloguj',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card>
        <Text style={styles.sectionTitle}>Informacje o koncie</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Imię i nazwisko:</Text>
          <Text style={styles.value}>
            {user?.firstName} {user?.lastName}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{user?.email}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Telefon:</Text>
          <Text style={styles.value}>{user?.phone}</Text>
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Ustawienia</Text>
        <Button
          title="📊 Wykresy kursów"
          onPress={() => router.push('/charts')}
          variant="secondary"
          style={styles.button}
        />
        <Button
          title="ℹ️ O aplikacji"
          onPress={() => Alert.alert('Kantor Walut', 'Wersja 1.0.0\n\nProjekt edukacyjny')}
          variant="secondary"
          style={styles.button}
        />
      </Card>

      <Button
        title="Wyloguj się"
        onPress={handleLogout}
        variant="danger"
        style={styles.logoutButton}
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
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.textPrimary,
    marginBottom: 16,
  },
  infoRow: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: Colors.light.textPrimary,
    fontWeight: '500',
  },
  button: {
    marginBottom: 12,
  },
  logoutButton: {
    marginTop: 24,
  },
});