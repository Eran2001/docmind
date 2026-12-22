import { createKumoToastManager } from "@cloudflare/kumo";

/** Shared with the Toasty provider in App, so code outside React can show toasts too. */
export const toastManager = createKumoToastManager();

type ToastVariant = "success" | "error" | "warning" | "info";

const STAYS_FOR_MS: Record<ToastVariant, number> = { success: 4000, info: 4000, warning: 6000, error: 7000 };

const show = (title: string, variant: ToastVariant) => {
  toastManager.add({ id: `${variant}:${title}`, title, variant, timeout: STAYS_FOR_MS[variant] });
};

export const Notification = {
  success: (message: string) => show(message, "success"),
  error: (message: string) => show(message, "error"),
  warning: (message: string) => show(message, "warning"),
  info: (message: string) => show(message, "info"),
};
