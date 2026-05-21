import type { Customer, Notification, Order } from "@/backend";
import SkeletonLoader, { SkeletonCard } from "@/components/ui/SkeletonLoader";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  useAnalytics,
  useCustomers,
  useNotifications,
  useOrders,
  useTopProducts,
} from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  Bell,
  Boxes,
  Clock,
  Eye,
  Package,
  Percent,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Tag,
  TrendingUp,
  UserCircle,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ─── Dummy chart data ────────────────────────────────────────────────────────
const salesData = [
  { day: "Mon", sales: 0 },
  { day: "Tue", sales: 0 },
  { day: "Wed", sales: 0 },
  { day: "Thu", sales: 0 },
  { day: "Fri", sales: 0 },
  { day: "Sat", sales: 0 },
  { day: "Sun", sales: 0 },
];

const monthlyData = [
  { month: "Jan", revenue: 0 },
  { month: "Feb", revenue: 0 },
  { month: "Mar", revenue: 0 },
  { month: "Apr", revenue: 0 },
  { month: "May", revenue: 0 },
  { month: "Jun", revenue: 0 },
  { month: "Jul", revenue: 0 },
  { month: "Aug", revenue: 0 },
  { month: "Sep", revenue: 0 },
  { month: "Oct", revenue: 0 },
  { month: "Nov", revenue: 0 },
  { month: "Dec", revenue: 0 },
];

const weeklyOrdersData = [
  { week: "Week 1", orders: 0 },
  { week: "Week 2", orders: 0 },
  { week: "Week 3", orders: 0 },
  { week: "Week 4", orders: 0 },
];

// ─── Metric Card ─────────────────────────────────────────────────────────────
interface MetricCardProps {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  accent: string;
  delay: number;
}

function MetricCard({
  label,
  value,
  trend,
  icon,
  accent,
  delay,
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2, boxShadow: "0 12px 32px rgba(59,91,219,0.15)" }}
      className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6 flex flex-col gap-3 transition-shadow"
      data-ocid="dashboard.metric.card"
    >
      <div className="flex items-center justify-between">
        <div className={`p-2.5 rounded-lg ${accent}`}>{icon}</div>
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full">
          {trend}
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground tracking-tight">
          {value}
        </p>
        <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
      </div>
    </motion.div>
  );
}

// ─── Quick Action Button ──────────────────────────────────────────────────────
function QuickAction({
  label,
  icon,
  onClick,
  ocid,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  ocid: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={ocid}
      className="flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-200 font-medium text-sm"
    >
      {icon}
      {label}
    </button>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function timeAgo(ts: bigint): string {
  const ms = Number(ts);
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function notifIcon(notifType: string) {
  switch (notifType) {
    case "order":
      return <ShoppingCart size={16} className="text-blue-500" />;
    case "review":
      return <Bell size={16} className="text-amber-500" />;
    case "stock":
      return <AlertTriangle size={16} className="text-red-500" />;
    default:
      return <Bell size={16} className="text-muted-foreground" />;
  }
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const { data: analytics, isLoading: analyticsLoading } = useAnalytics();
  const { data: orders = [], isLoading: ordersLoading } = useOrders();
  const { data: notifications = [], isLoading: notifsLoading } =
    useNotifications();
  const { data: topProducts = [], isLoading: topLoading } = useTopProducts();
  const { data: customers = [], isLoading: customersLoading } = useCustomers();

  const recentOrders: Order[] = [...orders].reverse().slice(0, 5);
  const recentNotifs: Notification[] = [...notifications].reverse().slice(0, 3);
  const recentCustomers: Customer[] = [...customers].reverse().slice(0, 3);

  const metrics = [
    {
      label: "Total Revenue",
      value: analytics
        ? `₹${analytics.totalRevenue.toLocaleString("en-IN")}`
        : "—",
      trend: "+12.4%",
      icon: <TrendingUp size={18} className="text-green-600" />,
      accent: "bg-green-100 dark:bg-green-900/30",
    },
    {
      label: "Total Orders",
      value: analytics ? String(analytics.totalOrders) : "—",
      trend: "+8.1%",
      icon: <ShoppingCart size={18} className="text-blue-600" />,
      accent: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      label: "Products Count",
      value: analytics ? String(analytics.totalProducts) : "—",
      trend: "+3.2%",
      icon: <Package size={18} className="text-purple-600" />,
      accent: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      label: "Pending Orders",
      value: analytics ? String(analytics.pendingOrders) : "—",
      trend: "-5.0%",
      icon: <Clock size={18} className="text-orange-600" />,
      accent: "bg-orange-100 dark:bg-orange-900/30",
    },
    {
      label: "Low Stock Products",
      value: analytics ? String(analytics.lowStockProducts) : "—",
      trend: "-2.1%",
      icon: <AlertTriangle size={18} className="text-red-600" />,
      accent: "bg-red-100 dark:bg-red-900/30",
    },
    {
      label: "Conversion Rate",
      value: analytics
        ? `${Number(analytics.conversionRate).toFixed(1)}%`
        : "—",
      trend: "+1.3%",
      icon: <Percent size={18} className="text-teal-600" />,
      accent: "bg-teal-100 dark:bg-teal-900/30",
    },
    {
      label: "Returning Customers",
      value: analytics ? String(analytics.returningCustomers) : "—",
      trend: "+9.7%",
      icon: <Users size={18} className="text-indigo-600" />,
      accent: "bg-indigo-100 dark:bg-indigo-900/30",
    },
  ];

  return (
    <div data-ocid="dashboard.page" className="space-y-8 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Welcome back — here's what's happening at SUNDAYS.
          </p>
        </div>
        <span className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </motion.div>

      {/* Metric Cards */}
      {analyticsLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 7 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          data-ocid="dashboard.metrics.section"
        >
          {metrics.map((m, i) => (
            <MetricCard key={m.label} {...m} delay={i * 0.05} />
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="flex flex-wrap gap-3"
        data-ocid="dashboard.quick-actions.section"
      >
        <QuickAction
          label="Add Product"
          icon={<Plus size={16} />}
          onClick={() => navigate({ to: "/admin/products" })}
          ocid="dashboard.add-product.button"
        />
        <QuickAction
          label="Create Coupon"
          icon={<Tag size={16} />}
          onClick={() => navigate({ to: "/admin/coupons" })}
          ocid="dashboard.create-coupon.button"
        />
        <QuickAction
          label="View Orders"
          icon={<Eye size={16} />}
          onClick={() => navigate({ to: "/admin/orders" })}
          ocid="dashboard.view-orders.button"
        />
        <QuickAction
          label="Manage Inventory"
          icon={<Boxes size={16} />}
          onClick={() => navigate({ to: "/admin/products" })}
          ocid="dashboard.manage-inventory.button"
        />
      </motion.div>

      {/* Charts Row 1 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.45 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        data-ocid="dashboard.charts.section"
      >
        {/* Sales Overview */}
        <div className="lg:col-span-2 backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6">
          <h2 className="text-sm font-semibold text-foreground mb-4">
            Sales Overview — This Week
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={salesData} barSize={28}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="currentColor"
                strokeOpacity={0.06}
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: "currentColor", opacity: 0.6 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "currentColor", opacity: 0.6 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--popover)",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                cursor={{ fill: "rgba(59,91,219,0.06)" }}
              />
              <Bar dataKey="sales" fill="#3B5BDB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Revenue */}
        <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6">
          <h2 className="text-sm font-semibold text-foreground mb-4">
            Monthly Revenue (₹)
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="currentColor"
                strokeOpacity={0.06}
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "currentColor", opacity: 0.6 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "currentColor", opacity: 0.6 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `₹${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--popover)",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                formatter={(v: number) => [
                  `₹${v.toLocaleString("en-IN")}`,
                  "Revenue",
                ]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3B5BDB"
                strokeWidth={2.5}
                dot={{ r: 3, fill: "#3B5BDB" }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Charts Row 2 — Weekly Orders */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.55 }}
        className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6"
      >
        <h2 className="text-sm font-semibold text-foreground mb-4">
          Weekly Orders — Last 4 Weeks
        </h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={weeklyOrdersData} barSize={40}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="currentColor"
              strokeOpacity={0.06}
            />
            <XAxis
              dataKey="week"
              tick={{ fontSize: 12, fill: "currentColor", opacity: 0.6 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "currentColor", opacity: 0.6 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "var(--popover)",
                border: "none",
                borderRadius: 8,
                fontSize: 12,
              }}
              cursor={{ fill: "rgba(59,91,219,0.06)" }}
            />
            <Bar dataKey="orders" fill="#818CF8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Bottom 2-Column Grid */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Recent Orders */}
        <div
          className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6"
          data-ocid="dashboard.recent-orders.section"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">
              Recent Orders
            </h2>
            <button
              type="button"
              onClick={() => navigate({ to: "/admin/orders" })}
              className="text-xs text-primary hover:underline"
              data-ocid="dashboard.view-all-orders.link"
            >
              View all
            </button>
          </div>
          {ordersLoading ? (
            <SkeletonLoader rows={5} />
          ) : recentOrders.length === 0 ? (
            <div
              className="text-center py-8"
              data-ocid="dashboard.recent-orders.empty_state"
            >
              <ShoppingBag
                size={32}
                className="mx-auto text-muted-foreground mb-2 opacity-40"
              />
              <p className="text-sm text-muted-foreground">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-0 overflow-hidden rounded-lg border border-border">
              {recentOrders.map((order, idx) => (
                <button
                  key={String(order.id)}
                  type="button"
                  onClick={() =>
                    navigate({
                      to: "/admin/orders/$id",
                      params: { id: String(order.id) },
                    })
                  }
                  className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/60 transition-colors border-b border-border last:border-0"
                  data-ocid={`dashboard.recent-orders.item.${idx + 1}`}
                >
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-mono text-muted-foreground">
                      #{String(order.id)}
                    </span>
                    <span className="text-sm font-medium text-foreground truncate">
                      {order.customerName}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge
                      variant={
                        order.paymentStatus as
                          | "Pending"
                          | "Paid"
                          | "Processing"
                          | "Shipped"
                          | "Delivered"
                          | "Failed"
                          | "Cancelled"
                      }
                    >
                      {order.paymentStatus}
                    </StatusBadge>
                    <span className="text-sm font-semibold text-foreground">
                      ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Notifications + Top Products */}
        <div className="flex flex-col gap-6">
          {/* Notifications Widget */}
          <div
            className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6"
            data-ocid="dashboard.notifications.section"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-foreground">
                Notifications
              </h2>
              <button
                type="button"
                onClick={() => navigate({ to: "/admin/notifications" })}
                className="text-xs text-primary hover:underline"
                data-ocid="dashboard.view-all-notifications.link"
              >
                View all
              </button>
            </div>
            {notifsLoading ? (
              <SkeletonLoader rows={3} />
            ) : recentNotifs.length === 0 ? (
              <div
                className="text-center py-4"
                data-ocid="dashboard.notifications.empty_state"
              >
                <p className="text-sm text-muted-foreground">All caught up!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentNotifs.map((n, idx) => (
                  <div
                    key={String(n.id)}
                    className="flex items-start gap-3"
                    data-ocid={`dashboard.notifications.item.${idx + 1}`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {notifIcon(n.notifType)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-foreground leading-snug">
                        {n.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {timeAgo(n.createdAt)}
                      </p>
                    </div>
                    {!n.isRead && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Top Selling Products */}
          <div
            className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6"
            data-ocid="dashboard.top-products.section"
          >
            <h2 className="text-sm font-semibold text-foreground mb-4">
              Top Selling Products
            </h2>
            {topLoading ? (
              <SkeletonLoader rows={5} />
            ) : topProducts.length === 0 ? (
              <div
                className="text-center py-4"
                data-ocid="dashboard.top-products.empty_state"
              >
                <p className="text-sm text-muted-foreground">
                  No product data yet
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {topProducts.slice(0, 5).map((p, idx) => (
                  <div
                    key={String(p.productId)}
                    className="flex items-center justify-between"
                    data-ocid={`dashboard.top-products.item.${idx + 1}`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-foreground truncate">
                        {p.productName}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-foreground shrink-0">
                      ₹{Number(p.revenue).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Recent Customer Activity */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.7 }}
        className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6"
        data-ocid="dashboard.customer-activity.section"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-foreground">
            Recent Customer Activity
          </h2>
          <button
            type="button"
            onClick={() => navigate({ to: "/admin/customers" })}
            className="text-xs text-primary hover:underline"
            data-ocid="dashboard.view-all-customers.link"
          >
            View all
          </button>
        </div>
        {customersLoading ? (
          <SkeletonLoader rows={3} />
        ) : recentCustomers.length === 0 ? (
          <div
            className="text-center py-4"
            data-ocid="dashboard.customer-activity.empty_state"
          >
            <p className="text-sm text-muted-foreground">No customers yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recentCustomers.map((c, idx) => (
              <div
                key={String(c.id)}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/40"
                data-ocid={`dashboard.customer-activity.item.${idx + 1}`}
              >
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <UserCircle size={20} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {c.name}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {c.status}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Joined{" "}
                    {new Date(Number(c.createdAt)).toLocaleDateString("en-IN", {
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
