import { toast as sonnerToast } from "sonner";

export interface ToastOptions {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
}

export const useToast = () => ({
  toast: ({ title, description, variant }: ToastOptions = {}) => {
    const message = title || "";
    const options = description ? { description } : {};
    if (variant === "destructive") {
      sonnerToast.error(message, options);
    } else {
      sonnerToast.success(message, options);
    }
  },
});
