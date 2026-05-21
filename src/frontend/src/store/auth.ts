import { create } from "zustand";

const SESSION_KEY = "sundays-session";
const SESSION_EMAIL_KEY = "sundays-email";

interface AuthState {
  isAuthenticated: boolean;
  adminEmail: string | null;
  sessionToken: string | null;
  login: (email: string, token: string) => void;
  logout: () => void;
  checkSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  adminEmail: null,
  sessionToken: null,

  login: (email, token) => {
    localStorage.setItem(SESSION_KEY, token);
    localStorage.setItem(SESSION_EMAIL_KEY, email);
    set({ isAuthenticated: true, adminEmail: email, sessionToken: token });
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_EMAIL_KEY);
    set({ isAuthenticated: false, adminEmail: null, sessionToken: null });
  },

  checkSession: () => {
    const token = localStorage.getItem(SESSION_KEY);
    const email = localStorage.getItem(SESSION_EMAIL_KEY);
    if (token && email) {
      set({ isAuthenticated: true, adminEmail: email, sessionToken: token });
    } else {
      set({ isAuthenticated: false, adminEmail: null, sessionToken: null });
    }
  },
}));
