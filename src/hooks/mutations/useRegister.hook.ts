import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { authService } from '@/api/services';
import type { RegisterRequest, RegisterResponse } from '@/types';

type ApiErrorResponse = {
  detail?: string;
  [key: string]: string | string[] | undefined;
};

export const useRegister = () =>
  useMutation<RegisterResponse, AxiosError<ApiErrorResponse>, RegisterRequest>({
    mutationFn: authService.register,
  });
