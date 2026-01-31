import axios from 'axios';

import { apiClient } from '@/api';
import { ENV_VARS } from '@/constants';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  RefreshResponse,
  VerifyEmailRequest,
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
   * Uses plain axios (not apiClient) to avoid interceptor interference.
   * Returns the new access token if successful, null otherwise.
   */
  refreshToken: async (): Promise<string | null> => {
    try {
      // Use plain axios to avoid interceptors interfering
      const response = await axios.post<RefreshResponse>(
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

  verifyEmail: async (data: VerifyEmailRequest): Promise<void> => {
    const response = await apiClient.post<void>('/auth/verify-email/', {
      data,
    });
    return response.data;
  },
};
