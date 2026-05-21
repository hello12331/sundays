import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  ChevronLeft,
  ChevronRight,
  Edit,
  FileText,
  Gift,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessageSquare,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "../../store/auth";
import { useNotificationsStore } from "../../store/notifications";

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Menu Items", path: "/admin/products", icon: Package },
  { label: "Categories", path: "/admin/categories", icon: Tag },
  { label: "Orders", path: "/admin/orders", icon: ShoppingCart },
  { label: "Shipping", path: "/admin/shipping", icon: MapPin },
  { label: "Reviews", path: "/admin/reviews", icon: MessageSquare },
  { label: "Coupons", path: "/admin/coupons", icon: Gift },
  { label: "Analytics", path: "/admin/analytics", icon: BarChart3 },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Notifications", path: "/admin/notifications", icon: Bell },
  { label: "Reports", path: "/admin/reports", icon: FileText },
  { label: "Settings", path: "/admin/settings", icon: Settings },
  { label: "Content Settings", path: "/admin/content-settings", icon: Edit },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const logout = useAuthStore((s) => s.logout);
  const unreadCount = useNotificationsStore((s) => s.unreadCount);
  const currentPath = routerState.location.pathname;

  function isActive(path: string) {
    if (path === "/admin") return currentPath === "/admin";
    return currentPath.startsWith(path);
  }

  function handleNav(path: string) {
    navigate({ to: path as "/" });
    onMobileClose();
  }

  function handleLogout() {
    logout();
    navigate({ to: "/admin/login" });
  }

  const sidebarContent = (
    <div
      className={`flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700/50 transition-all duration-300 ease-in-out ${
        collapsed ? "w-[72px]" : "w-[260px]"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-slate-200 dark:border-slate-700/50 flex-shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          {collapsed ? (
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#C8A55B" }}
            >
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#06110D",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1,
                }}
              >
                S
              </span>
            </div>
          ) : (
            <img
              src="/assets/sundays-logo.png"
              alt="SUNDAYS"
              className="h-10 w-auto object-contain"
            />
          )}
        </div>
        {!collapsed && (
          <button
            type="button"
            onClick={onToggle}
            className="ml-auto p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            data-ocid="sidebar.collapse_button"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {navItems.map((item) => {
          const active = isActive(item.path);
          const badge =
            item.label === "Notifications" && unreadCount > 0
              ? unreadCount
              : undefined;
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => handleNav(item.path)}
              data-ocid={`sidebar.nav_${item.label.toLowerCase().replace(/ /g, "_")}`}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative ${
                active
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
              }`}
            >
              <item.icon
                size={18}
                className={`flex-shrink-0 ${active ? "text-white" : "text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"}`}
              />
              {!collapsed && (
                <span className="truncate flex-1 text-left">{item.label}</span>
              )}
              {!collapsed && badge !== undefined && (
                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                  {badge > 99 ? "99+" : badge}
                </span>
              )}
              {collapsed && badge !== undefined && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              )}
              {collapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 dark:bg-slate-700 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom: collapse toggle + logout */}
      <div className="flex-shrink-0 border-t border-slate-200 dark:border-slate-700/50 p-2 space-y-0.5">
        {collapsed && (
          <button
            type="button"
            onClick={onToggle}
            className="w-full flex items-center justify-center p-2.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            data-ocid="sidebar.expand_button"
          >
            <ChevronRight size={16} />
          </button>
        )}
        <button
          type="button"
          onClick={handleLogout}
          data-ocid="sidebar.logout_button"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-shrink-0">{sidebarContent}</div>

      {/* Mobile overlay + drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <div className="absolute left-0 top-0 h-full shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
