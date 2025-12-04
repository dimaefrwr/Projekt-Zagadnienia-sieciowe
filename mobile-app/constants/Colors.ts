/**
 * Paleta kolorów aplikacji
 * Wspiera tryb jasny i ciemny
 */

const tintColorLight = '#4A90E2';
const tintColorDark = '#5BA3F5';

export const Colors = {
  light: {
    text: '#000000',
    background: '#FFFFFF',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    
    // Kolory główne
    primary: '#4A90E2',
    secondary: '#50C878',
    accent: '#FFB74D',
    error: '#E57373',
    warning: '#FFB74D',
    success: '#81C784',
    info: '#64B5F6',
    
    // Tła
    card: '#F5F5F5',
    border: '#E0E0E0',
    
    // Tekst
    textPrimary: '#212121',
    textSecondary: '#757575',
    textDisabled: '#BDBDBD',
    
    // Waluty
    currency: {
      PLN: '#DC143C',  // Czerwony (polski)
      EUR: '#003399',  // Niebieski (UE)
      USD: '#008000',  // Zielony (dolar)
      GBP: '#012169',  // Granatowy (UK)
      CHF: '#FF0000',  // Czerwony (Szwajcaria)
    },
    
    // Transakcje
    transaction: {
      deposit: '#81C784',
      buy: '#64B5F6',
      sell: '#FFB74D',
    },
  },
  
  dark: {
    text: '#FFFFFF',
    background: '#121212',
    tint: tintColorDark,
    tabIconDefault: '#666666',
    tabIconSelected: tintColorDark,
    
    // Kolory główne
    primary: '#5BA3F5',
    secondary: '#66D98B',
    accent: '#FFC87D',
    error: '#EF5350',
    warning: '#FFC87D',
    success: '#9CCC65',
    info: '#81D4FA',
    
    // Tła
    card: '#1E1E1E',
    border: '#333333',
    
    // Tekst
    textPrimary: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textDisabled: '#666666',
    
    // Waluty
    currency: {
      PLN: '#FF6B6B',
      EUR: '#4D94FF',
      USD: '#4CAF50',
      GBP: '#5C7CFA',
      CHF: '#FF8A80',
    },
    
    // Transakcje
    transaction: {
      deposit: '#9CCC65',
      buy: '#81D4FA',
      sell: '#FFC87D',
    },
  },
};

export type ColorScheme = 'light' | 'dark';