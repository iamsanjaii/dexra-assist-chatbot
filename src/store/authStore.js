import { create } from 'zustand';
import { api } from '../api/apiInit';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  checkAuth: async () => {
    try {
      const { data } = await api.get('/auth/me');
      set({ user: data.user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  login: () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/client/google/login`;
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (e) {}
    set({ user: null, isAuthenticated: false });
  },
}));
