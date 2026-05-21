import { create } from "zustand";

interface NotificationsState {
  unreadCount: number;
  setUnreadCount: (n: number) => void;
}

export const useNotificationsStore = create<NotificationsState>((set) => ({
  unreadCount: 0,
  setUnreadCount: (n) => set({ unreadCount: n }),
}));
