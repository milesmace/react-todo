import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { authService } from '@/api/services';
import { useAuthStore } from '@/stores';
import type { LoginRequest, LoginResponse } from '@/types';

type ApiErrorResponse = {
  detail?: string;
  [key: string]: string | string[] | undefined;
};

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
