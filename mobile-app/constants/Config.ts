/**
 * Konfiguracja aplikacji
 * 
 * WAŻNE: Przed uruchomieniem na telefonie, zmień API_URL na adres IP swojego komputera!
 * 
 * Jak znaleźć swój IP:
 * - Windows: otwórz CMD i wpisz 'ipconfig' (szukaj IPv4 Address)
 * - macOS/Linux: otwórz Terminal i wpisz 'ifconfig' lub 'ip addr'
 * 
 * Przykład:
 * - Localhost (tylko emulator): 'http://localhost:3000/api'
 * - Telefon fizyczny: 'http://192.168.1.100:3000/api' (zamień 192.168.1.100 na swoje IP)
 */

// ZMIEŃ TO NA SWOJE IP KOMPUTERA!
export const API_URL = 'http://192.168.0.104:3000/api';

// Alternatywnie możesz użyć localhost jeśli testujesz na emulatorze:
// export const API_URL = 'http://localhost:3000/api';

// Timeouty
export const API_TIMEOUT = 10000; // 10 sekund
export const RETRY_ATTEMPTS = 3;

// Cache
export const CACHE_DURATION = 3600000; // 1 godzina w milisekundach

// Walidacja
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 50;

// Transakcje
export const MIN_TRANSACTION_AMOUNT = 10;
export const MAX_TRANSACTION_AMOUNT = 100000;
export const MAX_DEPOSIT_AMOUNT = 50000;

// Formatowanie
export const DEFAULT_LOCALE = 'pl-PL';
export const DEFAULT_CURRENCY = 'PLN';

// Features (funkcje dodatkowe)
export const FEATURES = {
  CHARTS: true,           // Wykresy kursów
  NOTIFICATIONS: true,    // Powiadomienia push
  DARK_MODE: true,        // Tryb ciemny
  MULTI_LANGUAGE: true,   // Wiele języków
  OFFLINE_MODE: true,     // Tryb offline
  EXPORT_PDF: true,       // Eksport do PDF
};

// Debug
export const DEBUG_MODE = __DEV__; // true w development, false w production