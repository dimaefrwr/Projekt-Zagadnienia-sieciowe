import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from '../context/AuthContext';

function RootLayoutNav() {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      // Przekieruj do logowania
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      // Przekieruj do głównego ekranu
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, segments, isLoading]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="deposit" options={{ presentation: 'modal', headerShown: true, title: 'Zasilenie konta' }} />
      <Stack.Screen name="charts" options={{ headerShown: true, title: 'Wykresy kursów' }} />
      <Stack.Screen name="transaction/[id]" options={{ headerShown: true, title: 'Szczegóły transakcji' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}