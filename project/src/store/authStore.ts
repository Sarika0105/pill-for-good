import { create } from 'zustand';
import { AuthState, UserRole } from '../types';
import { authService } from '../services/authService';

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: async (email: string, password: string, role: UserRole) => {
    try {
      const user = await authService.login(email, password, role);
      set({ user, isAuthenticated: true });
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },
  
  register: async (userData, password) => {
    try {
      const user = await authService.register(userData, password);
      set({ user, isAuthenticated: true });
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  },
  
  logout: () => {
    authService.logout();
    set({ user: null, isAuthenticated: false });
  }
}));

export default useAuthStore;