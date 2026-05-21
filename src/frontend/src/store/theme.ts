import { create } from "zustand";

const THEME_KEY = "sundays-theme";

interface ThemeState {
  isDark: boolean;
  toggle: () => void;
  initialize: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  isDark: false,

  initialize: () => {
    const stored = localStorage.getItem(THEME_KEY);
    const isDark = stored === "dark";
    if (isDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    set({ isDark });
  },

  toggle: () =>
    set((state) => {
      const next = !state.isDark;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem(THEME_KEY, "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem(THEME_KEY, "light");
      }
      return { isDark: next };
    }),
}));
