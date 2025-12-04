import { ApiError } from '../types';

export const handleApiError = (error: any): string => {
  if (error.response) {
    // Server responded with error
    const apiError = error.response.data as { error?: ApiError };
    
    if (apiError.error?.message) {
      return apiError.error.message;
    }
    
    switch (error.response.status) {
      case 400:
        return 'Nieprawidłowe dane';
      case 401:
        return 'Sesja wygasła. Zaloguj się ponownie';
      case 403:
        return 'Brak uprawnień';
      case 404:
        return 'Nie znaleziono zasobu';
      case 500:
        return 'Błąd serwera';
      default:
        return 'Wystąpił błąd';
    }
  } else if (error.request) {
    // Request made but no response
    return 'Brak połączenia z serwerem';
  } else {
    // Something else happened
    return error.message || 'Nieznany błąd';
  }
};

export const logError = (error: any, context?: string): void => {
  console.error(`[Error${context ? ` - ${context}` : ''}]:`, error);
};

export class AppError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = 'AppError';
  }
}