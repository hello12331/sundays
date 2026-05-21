import { RouterProvider } from "@tanstack/react-router";
import { useEffect } from "react";
import { ToastProvider } from "./components/ui/Toast";
import { router } from "./router";
import { useAuthStore } from "./store/auth";
import { useThemeStore } from "./store/theme";

export default function App() {
  const checkSession = useAuthStore((s) => s.checkSession);
  const initTheme = useThemeStore((s) => s.initialize);

  useEffect(() => {
    checkSession();
    initTheme();
  }, [checkSession, initTheme]);

  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  );
}
