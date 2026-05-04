import { create } from 'zustand';
import type { UserProfileInfo } from '../types/api';

const ACCESS_TOKEN_KEY = 'micro_event_access_token';

const readAccessToken = () => {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
};

const writeAccessToken = (token: string | null) => {
  if (typeof window === 'undefined') return;
  if (token) {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
  } else {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
};

interface AuthState {
  accessToken: string | null;
  user: UserProfileInfo | null;
  isInitialized: boolean;
  isAuthenticated: boolean;
  setAccessToken: (token: string | null) => void;
  setUser: (user: UserProfileInfo | null) => void;
  setCredentials: (user: UserProfileInfo, token: string) => void;
  setInitialized: () => void;
  logout: () => void;
}

const initialToken = readAccessToken();

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: initialToken,
  user: null,
  isInitialized: false,
  isAuthenticated: !!initialToken,

  setAccessToken: (token) => {
    writeAccessToken(token);
    set({ accessToken: token, isAuthenticated: !!token });
  },

  setUser: (user) => set({ user }),

  setCredentials: (user, token) => {
    writeAccessToken(token);
    set({
      user,
      accessToken: token,
      isAuthenticated: true,
    });
  },

  setInitialized: () => set({ isInitialized: true }),

  logout: () => {
    writeAccessToken(null);
    set({
      accessToken: null,
      user: null,
      isAuthenticated: false,
    });
  },
}));

export const useIsAdmin = () => useAuthStore((state) => state.user?.role === 'ROLE_ADMIN');
export const useIsEmployee = () => useAuthStore((state) => state.user?.role === 'ROLE_EMPLOYEE');
export const useIsCustomer = () => useAuthStore((state) => state.user?.role === 'ROLE_USER');
