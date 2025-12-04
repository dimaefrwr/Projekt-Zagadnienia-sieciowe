import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/Colors';
import { useAuth } from '../../hooks/useAuth';
import { validateEmail, validatePassword, validatePhone, validateName } from '../../utils/validation';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'Email jest wymagany';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Nieprawidłowy format email';
    }

    const passwordValidation = validatePassword(formData.password);
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.errors[0];
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Hasła nie są identyczne';
    }

    if (!validateName(formData.firstName)) {
      newErrors.firstName = 'Imię musi mieć min. 2 znaki';
    }

    if (!validateName(formData.lastName)) {
      newErrors.lastName = 'Nazwisko musi mieć min. 2 znaki';
    }

    if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Nieprawidłowy format telefonu';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      await register({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
      });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Błąd rejestracji', error.message || 'Nie udało się utworzyć konta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Utwórz konto</Text>
        <Text style={styles.subtitle}>Wypełnij formularz rejestracji</Text>
      </View>

      <View style={styles.form}>
        <Input
          label="Imię"
          value={formData.firstName}
          onChangeText={(text) => setFormData({ ...formData, firstName: text })}
          placeholder="Jan"
          error={errors.firstName}
        />

        <Input
          label="Nazwisko"
          value={formData.lastName}
          onChangeText={(text) => setFormData({ ...formData, lastName: text })}
          placeholder="Kowalski"
          error={errors.lastName}
        />

        <Input
          label="Email"
          value={formData.email}
          onChangeText={(text) => setFormData({ ...formData, email: text })}
          placeholder="twoj@email.com"
          keyboardType="email-address"
          error={errors.email}
        />

        <Input
          label="Telefon"
          value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text })}
          placeholder="+48123456789"
          keyboardType="phone-pad"
          error={errors.phone}
        />

        <Input
          label="Hasło"
          value={formData.password}
          onChangeText={(text) => setFormData({ ...formData, password: text })}
          placeholder="Min. 8 znaków"
          secureTextEntry
          error={errors.password}
        />

        <Input
          label="Potwierdź hasło"
          value={formData.confirmPassword}
          onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
          placeholder="Powtórz hasło"
          secureTextEntry
          error={errors.confirmPassword}
        />

        <Button
          title="Zarejestruj się"
          onPress={handleRegister}
          loading={loading}
          style={styles.registerButton}
        />

        <Button
          title="Masz już konto? Zaloguj się"
          onPress={() => router.back()}
          variant="secondary"
          style={styles.loginButton}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.light.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
  },
  form: {
    marginTop: 20,
  },
  registerButton: {
    marginTop: 24,
  },
  loginButton: {
    marginTop: 12,
  },
});