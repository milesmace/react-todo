import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { authService } from '@/api/services';
import type { VerifyEmailRequest } from '@/types';

type ApiErrorResponse = {
  detail?: string;
  [key: string]: string | string[] | undefined;
};

export const useVerifyEmail = () =>
  useMutation<void, AxiosError<ApiErrorResponse>, VerifyEmailRequest>({
    mutationFn: authService.verifyEmail,
  });
