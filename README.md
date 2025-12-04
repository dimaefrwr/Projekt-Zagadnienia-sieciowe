# 💱 Kantor Walut - Aplikacja Mobilna

Aplikacja do wymiany walut z backendem Node.js i mobilną aplikacją React Native (Expo).

## ✨ Funkcje

- Przeglądanie aktualnych kursów walut (EUR, USD, GBP, CHF) z API NBP
- Rejestracja i logowanie użytkowników (JWT)
- Zasilanie konta w PLN
- Kupno i sprzedaż walut (spread 1.5%)
- Historia transakcji
- Wykresy kursów walut (30 dni)
- Portfel wielowalutowy

## 🛠️ Technologie

**Backend:** Node.js 20.x, Express, Sequelize, SQLite, JWT  
**Mobile:** React Native, Expo 54, TypeScript, Expo Router  
**API:** Narodowy Bank Polski (kursy walut)

## 📦 Wymagania

- Node.js 20.x LTS
- Expo Go na iPhone
- Komputer i telefon w tej samej sieci WiFi

## 🚀 Instalacja i uruchomienie

### 1. Backend
```bash
cd backend
npm install
npm run dev
```

Backend działa na `http://localhost:3000`

**Opcjonalnie** - załaduj dane testowe:
```bash
npm run db:reset
```

### 2. Mobile App

**Znajdź swoje IP:**
- Windows: `ipconfig`
- Mac/Linux: `ifconfig`

**Edytuj** `mobile-app/constants/Config.ts`:
```typescript
export const API_URL = 'http://TWOJE_IP:3000/api';
```

**Uruchom:**
```bash
cd mobile-app
npm install
npx expo start
```

**Zeskanuj QR kod** w Expo Go na iPhone.

## 🌐 API Endpoints

- `POST /api/auth/register` - Rejestracja
- `POST /api/auth/login` - Logowanie
- `GET /api/currencies` - Kursy walut
- `POST /api/wallet/deposit` - Zasilenie
- `POST /api/exchange/buy` - Kupno waluty
- `POST /api/exchange/sell` - Sprzedaż waluty
- `GET /api/transactions` - Historia

Zainstaluj Node.js 20 LTS

**Backend:** `http://localhost:3000`  
