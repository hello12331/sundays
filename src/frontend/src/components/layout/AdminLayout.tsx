import { Outlet, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { useBackendActor } from "../../lib/backend-client";
import { useAuthStore } from "../../store/auth";
import { useNotificationsStore } from "../../store/notifications";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const SEED_KEY = "sundays-seeded";
const INACTIVITY_MS = 15 * 60 * 1000; // 15 min

export default function AdminLayout() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const logout = useAuthStore((s) => s.logout);
  const setUnreadCount = useNotificationsStore((s) => s.setUnreadCount);
  const { actor, isFetching } = useBackendActor();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inactivityTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/admin/login" });
    }
  }, [isAuthenticated, navigate]);

  // Seed data once
  useEffect(() => {
    if (!actor || isFetching) return;
    const seeded = localStorage.getItem(SEED_KEY);
    if (!seeded) {
      actor.initSeedData().then((ok) => {
        if (ok) localStorage.setItem(SEED_KEY, "1");
      });
    }
  }, [actor, isFetching]);

  // Poll unread notification count every 30s
  useEffect(() => {
    if (!actor || isFetching) return;
    function pollCount() {
      if (!actor) return;
      actor.getUnreadNotificationCount().then((n) => {
        setUnreadCount(Number(n));
      });
    }
    pollCount();
    const id = setInterval(pollCount, 30_000);
    return () => clearInterval(id);
  }, [actor, isFetching, setUnreadCount]);

  // Inactivity auto-logout
  const resetInactivity = useCallback(() => {
    if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
    inactivityTimer.current = setTimeout(() => {
      logout();
      navigate({ to: "/admin/login" });
    }, INACTIVITY_MS);
  }, [logout, navigate]);

  useEffect(() => {
    resetInactivity();
    window.addEventListener("click", resetInactivity);
    window.addEventListener("keydown", resetInactivity);
    return () => {
      window.removeEventListener("click", resetInactivity);
      window.removeEventListener("keydown", resetInactivity);
      if (inactivityTimer.current) clearTimeout(inactivityTimer.current);
    };
  }, [resetInactivity]);

  if (!isAuthenticated) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Navbar onMobileMenuOpen={() => setMobileMenuOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
