import { apiClient } from '@/api';
import { ENV_VARS } from '@/constants';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshResponse,
} from '@/types';

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login/', data, {
      withCredentials: true,
    });
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<RegisterResponse> => {
    const response = await apiClient.post<RegisterResponse>(
      '/auth/register/',
      data,
    );
    return response.data;
  },

  /**
   * Attempts to refresh the access token using the refresh token in HTTP-only cookie.
   * Returns the new access token if successful, null otherwise.
   */
  refreshToken: async (): Promise<string | null> => {
    try {
      // Use plain axios to avoid interceptors interfering
      const response = await apiClient.post<RefreshResponse>(
        `${ENV_VARS.API_BASE_URL}/auth/login/refresh/`,
        {},
        { withCredentials: true },
      );
      return response.data.access;
    } catch {
      // Refresh token is invalid/expired or doesn't exist
      return null;
    }
  },
};
