import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.light.primary,
        tabBarInactiveTintColor: Colors.light.textSecondary,
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Kursy',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>💱</Text>,
          headerTitle: 'Aktualne kursy walut',
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Portfel',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>💰</Text>,
          headerTitle: 'Mój portfel',
        }}
      />
      <Tabs.Screen
        name="exchange"
        options={{
          title: 'Wymiana',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🔄</Text>,
          headerTitle: 'Wymiana walut',
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Historia',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>📊</Text>,
          headerTitle: 'Historia transakcji',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Ustawienia',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>⚙️</Text>,
          headerTitle: 'Ustawienia',
        }}
      />
    </Tabs>
  );
}