import { create } from 'zustand';

import type { Toast } from '@/types/toast';

type ToastState = {
  // State
  toasts: Toast[];
};

type ToastActions = {
  // Actions
  addToast: (
    toast: Omit<Toast, 'id' | 'durationInMs'> & {
      id?: string;
      durationInMs?: number;
    },
  ) => void;
  removeToast: (id: string) => void;
  clearAll: () => void;
};

type ToastStore = ToastState & ToastActions;

const initialState: ToastState = {
  toasts: [],
};

export const useToastStore = create<ToastStore>((set) => ({
  ...initialState,

  addToast: (toast) => {
    const id = toast.id || crypto.randomUUID();
    const durationInMs = toast.durationInMs ?? 5000;

    set((state) => ({
      toasts: [...state.toasts, { ...toast, id, durationInMs }],
    }));
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),

  clearAll: () => set({ toasts: [] }),
}));

// Selectors for common access patterns
export const selectToasts = (state: ToastStore) => state.toasts;
