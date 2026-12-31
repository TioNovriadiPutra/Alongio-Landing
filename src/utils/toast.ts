type ToastListener = (message: string) => void;

const listeners = new Set<ToastListener>();

export const showToast = (message: string) => {
  listeners.forEach((listener) => listener(message));
};

export const subscribeToast = (listener: ToastListener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
