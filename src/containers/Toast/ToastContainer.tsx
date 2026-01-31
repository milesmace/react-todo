import { Toast } from '@/components/toasts';
import { useToastStore, selectToasts } from '@/stores/toastStore';

export const ToastContainer = () => {
  const toasts = useToastStore(selectToasts);
  const removeToast = useToastStore((state) => state.removeToast);

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div className="toast toast-end z-100">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          type={toast.type}
          message={toast.message}
          durationInMs={toast.durationInMs}
          onClose={removeToast}
        />
      ))}
    </div>
  );
};
