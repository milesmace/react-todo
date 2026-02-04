import { create } from 'zustand';

import { authService } from '@/api/services';
import type { User } from '@/types';

type AuthState = {
  // State
  accessToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitialized: boolean;
};

type AuthActions = {
  // Actions
  setAccessToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  login: (accessToken: string, user: User) => void;
  logout: () => void;
  reset: () => void;
  initializeAuth: () => Promise<void>;
};

type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  accessToken: null,
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
};

export const useAuthStore = create<AuthStore>((set) => ({
  ...initialState,

  setAccessToken: (token) =>
    set({
      accessToken: token,
      isAuthenticated: !!token,
    }),

  setUser: (user) => set({ user }),

  setLoading: (loading) => set({ isLoading: loading }),

  setInitialized: (initialized) => set({ isInitialized: initialized }),

  login: (accessToken) =>
    set({
      accessToken,
      isAuthenticated: true,
      isLoading: false,
    }),

  logout: () =>
    set({
      ...initialState,
      isInitialized: true,
    }),

  reset: () => set(initialState),

  initializeAuth: async () => {
    const state = useAuthStore.getState();

    // Already initialized, skip
    if (state.isInitialized) {
      return;
    }

    // Set loading state
    state.setLoading(true);

    try {
      // Attempt to refresh token using HTTP-only cookie
      const accessToken = await authService.refreshToken();

      if (accessToken) {
        // Successfully refreshed - user is authenticated
        state.setAccessToken(accessToken);

        const user = await authService.me();
        state.setUser(user);
      } else {
        // No valid refresh token - user is not authenticated
        state.setAccessToken(null);
      }
    } catch {
      // Error refreshing - user is not authenticated
      state.setAccessToken(null);
    } finally {
      // Mark as initialized and stop loading
      state.setLoading(false);
      state.setInitialized(true);
    }
  },
}));

// Selectors for common access patterns
export const selectAccessToken = (state: AuthStore) => state.accessToken;
export const selectUser = (state: AuthStore) => state.user;
export const selectIsAuthenticated = (state: AuthStore) =>
  state.isAuthenticated;
export const selectIsLoading = (state: AuthStore) => state.isLoading;
export const selectIsInitialized = (state: AuthStore) => state.isInitialized;
