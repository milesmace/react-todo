export type ToastType = 'success' | 'error' | 'info' | 'warning' | 'neutral';

export type Toast = {
  id: string;
  type: ToastType;
  message: string;
  durationInMs: number;
};

export type ToastOptions = {
  duration?: number;
  redirectTo?: string;
  id?: string;
};
