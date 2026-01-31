import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import { useToastStore } from '@/stores/toastStore';
import type { ToastOptions, ToastType } from '@/types/toast';

type ToastFunction = (message: string, options?: ToastOptions) => void;

type UseToastReturn = {
  toast: ToastFunction & {
    success: ToastFunction;
    error: ToastFunction;
    info: ToastFunction;
    warn: ToastFunction;
  };
  removeToast: (id: string) => void;
  clearAll: () => void;
};

export const useToast = (): UseToastReturn => {
  const navigate = useNavigate();
  const addToast = useToastStore((state) => state.addToast);
  const removeToast = useToastStore((state) => state.removeToast);
  const clearAll = useToastStore((state) => state.clearAll);

  const createToastFunction = useCallback(
    (type: ToastType): ToastFunction =>
      (message: string, options?: ToastOptions) => {
        addToast({
          type,
          message,
          id: options?.id,
          durationInMs: options?.duration,
        });
      },
    [addToast],
  );

  const toast = useCallback(
    (message: string, options?: ToastOptions) => {
      if (options?.redirectTo) {
        navigate(options.redirectTo);
      }

      createToastFunction('neutral')(message, options);
    },
    [createToastFunction, navigate],
  ) as ToastFunction & {
    success: ToastFunction;
    error: ToastFunction;
    info: ToastFunction;
    warn: ToastFunction;
  };

  // Attach typed methods to toast function
  toast.success = createToastFunction('success');
  toast.error = createToastFunction('error');
  toast.info = createToastFunction('info');
  toast.warn = createToastFunction('warning');

  return {
    toast,
    removeToast,
    clearAll,
  };
};
