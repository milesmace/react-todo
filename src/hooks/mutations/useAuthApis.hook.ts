import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { authService } from '@/api/services';
import { useAuthStore } from '@/stores';
import type {
  ApiErrorResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  VerifyEmailRequest,
} from '@/types';

export const useLogin = () => {
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  return useMutation<LoginResponse, AxiosError<ApiErrorResponse>, LoginRequest>(
    {
      mutationFn: authService.login,
      onSuccess: (data) => {
        setAccessToken(data.access);
      },
    },
  );
};

export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);

  return useMutation<void, AxiosError<ApiErrorResponse>, void>({
    mutationFn: authService.logout,
    onSuccess: () => {
      logout();
    },
  });
};

export const useRegister = () =>
  useMutation<RegisterResponse, AxiosError<ApiErrorResponse>, RegisterRequest>({
    mutationFn: authService.register,
  });

export const useVerifyEmail = () =>
  useMutation<void, AxiosError<ApiErrorResponse>, VerifyEmailRequest>({
    mutationFn: authService.verifyEmail,
  });
