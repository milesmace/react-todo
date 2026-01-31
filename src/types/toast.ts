export type ToastType = 'success' | 'error' | 'info' | 'warning' | 'neutral';

export type Toast = {
  id: string;
  type: ToastType;
  message: string;
  durationInMs: number;
};

export type ToastOptions = {
  id?: string;
  duration?: number;
  redirectTo?: string;
};
