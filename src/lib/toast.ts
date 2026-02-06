import { toast as sonnerToast } from 'sonner';

/**
 * Typed toast utility wrapping sonner.
 * Provides a consistent API for all notification types.
 */
export const toast = {
  success: (message: string, description?: string) => {
    sonnerToast.success(message, { description });
  },

  error: (message: string, description?: string) => {
    sonnerToast.error(message, { description });
  },

  info: (message: string, description?: string) => {
    sonnerToast.info(message, { description });
  },

  loading: (message: string) => {
    return sonnerToast.loading(message);
  },

  dismiss: (id?: string | number) => {
    sonnerToast.dismiss(id);
  },

  promise: <T,>(
    promise: Promise<T>,
    options: { loading: string; success: string; error: string }
  ) => {
    return sonnerToast.promise(promise, options);
  },
};
