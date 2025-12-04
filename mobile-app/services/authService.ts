import api from './api';
import storageService from './storageService';
import { LoginCredentials, RegisterData, AuthResponse } from '../types';

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    
    if (response.success && response.data) {
      await storageService.saveToken(response.data.token);
      await storageService.saveUser(response.data.user);
      return response.data;
    }
    
    throw new Error('Login failed');
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', data);
    
    if (response.success && response.data) {
      await storageService.saveToken(response.data.token);
      await storageService.saveUser(response.data.user);
      return response.data;
    }
    
    throw new Error('Registration failed');
  }

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      await storageService.removeToken();
      await storageService.removeUser();
    }
  }

  async getCurrentUser(): Promise<any> {
    const response = await api.get('/auth/me');
    
    if (response.success && response.data) {
      await storageService.saveUser(response.data);
      return response.data;
    }
    
    throw new Error('Failed to get current user');
  }

  async checkAuth(): Promise<boolean> {
    const token = await storageService.getToken();
    return !!token;
  }
}

export default new AuthService();