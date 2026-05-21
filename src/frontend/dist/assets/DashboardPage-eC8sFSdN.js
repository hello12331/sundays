import { d as createLucideIcon, g as useNavigate, l as useAnalytics, n as useOrders, o as useNotifications, p as useTopProducts, q as useCustomers, j as jsxRuntimeExports, P as Package, m as motion } from "./index-CC9gGGVM.js";
import { S as SkeletonCard, a as SkeletonLoader } from "./SkeletonLoader-DmOM2f8m.js";
import { S as StatusBadge } from "./StatusBadge-DlB-SIBE.js";
import { T as TrendingUp } from "./trending-up-OpIjWxiW.js";
import { S as ShoppingCart } from "./shopping-cart-BwroRoyt.js";
import { C as Clock } from "./clock-DbmSIQzg.js";
import { T as TriangleAlert } from "./triangle-alert-C8OGxPVK.js";
import { U as Users } from "./users-CFsRSVy6.js";
import { P as Plus } from "./plus-HEzes9Ci.js";
import { T as Tag } from "./tag-DIEnM_RG.js";
import { E as Eye } from "./eye-x5soVjKx.js";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, L as LineChart, b as Line } from "./BarChart-UXS4Mjey.js";
import { S as ShoppingBag } from "./shopping-bag-CZO5pRze.js";
import { B as Bell } from "./bell-CJLSZ2Em.js";
import "./clsx-DgYk2OaC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
      key: "lc1i9w"
    }
  ],
  ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
  ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
  ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
  [
    "path",
    {
      d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
      key: "8zsnat"
    }
  ],
  ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
  ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
  ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
  [
    "path",
    {
      d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
      key: "1xygjf"
    }
  ],
  ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
  ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
  ["path", { d: "M12 13.5V8", key: "1io7kd" }]
];
const Boxes = createLucideIcon("boxes", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
];
const CircleUser = createLucideIcon("circle-user", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
  ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
  ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
];
const Percent = createLucideIcon("percent", __iconNode);
const salesData = [
  { day: "Mon", sales: 0 },
  { day: "Tue", sales: 0 },
  { day: "Wed", sales: 0 },
  { day: "Thu", sales: 0 },
  { day: "Fri", sales: 0 },
  { day: "Sat", sales: 0 },
  { day: "Sun", sales: 0 }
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
  { month: "Dec", revenue: 0 }
];
const weeklyOrdersData = [
  { week: "Week 1", orders: 0 },
  { week: "Week 2", orders: 0 },
  { week: "Week 3", orders: 0 },
  { week: "Week 4", orders: 0 }
];
function MetricCard({
  label,
  value,
  trend,
  icon,
  accent,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, delay },
      whileHover: { y: -2, boxShadow: "0 12px 32px rgba(59,91,219,0.15)" },
      className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6 flex flex-col gap-3 transition-shadow",
      "data-ocid": "dashboard.metric.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-2.5 rounded-lg ${accent}`, children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-0.5 rounded-full", children: trend })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground tracking-tight", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: label })
        ] })
      ]
    }
  );
}
function QuickAction({
  label,
  icon,
  onClick,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": ocid,
      className: "flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-200 font-medium text-sm",
      children: [
        icon,
        label
      ]
    }
  );
}
function timeAgo(ts) {
  const ms = Number(ts);
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 6e4);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
function notifIcon(notifType) {
  switch (notifType) {
    case "order":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 16, className: "text-blue-500" });
    case "review":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 16, className: "text-amber-500" });
    case "stock":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 16, className: "text-red-500" });
    default:
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 16, className: "text-muted-foreground" });
  }
}
function DashboardPage() {
  const navigate = useNavigate();
  const { data: analytics, isLoading: analyticsLoading } = useAnalytics();
  const { data: orders = [], isLoading: ordersLoading } = useOrders();
  const { data: notifications = [], isLoading: notifsLoading } = useNotifications();
  const { data: topProducts = [], isLoading: topLoading } = useTopProducts();
  const { data: customers = [], isLoading: customersLoading } = useCustomers();
  const recentOrders = [...orders].reverse().slice(0, 5);
  const recentNotifs = [...notifications].reverse().slice(0, 3);
  const recentCustomers = [...customers].reverse().slice(0, 3);
  const metrics = [
    {
      label: "Total Revenue",
      value: analytics ? `₹${analytics.totalRevenue.toLocaleString("en-IN")}` : "—",
      trend: "+12.4%",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 18, className: "text-green-600" }),
      accent: "bg-green-100 dark:bg-green-900/30"
    },
    {
      label: "Total Orders",
      value: analytics ? String(analytics.totalOrders) : "—",
      trend: "+8.1%",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18, className: "text-blue-600" }),
      accent: "bg-blue-100 dark:bg-blue-900/30"
    },
    {
      label: "Products Count",
      value: analytics ? String(analytics.totalProducts) : "—",
      trend: "+3.2%",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 18, className: "text-purple-600" }),
      accent: "bg-purple-100 dark:bg-purple-900/30"
    },
    {
      label: "Pending Orders",
      value: analytics ? String(analytics.pendingOrders) : "—",
      trend: "-5.0%",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18, className: "text-orange-600" }),
      accent: "bg-orange-100 dark:bg-orange-900/30"
    },
    {
      label: "Low Stock Products",
      value: analytics ? String(analytics.lowStockProducts) : "—",
      trend: "-2.1%",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 18, className: "text-red-600" }),
      accent: "bg-red-100 dark:bg-red-900/30"
    },
    {
      label: "Conversion Rate",
      value: analytics ? `${Number(analytics.conversionRate).toFixed(1)}%` : "—",
      trend: "+1.3%",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Percent, { size: 18, className: "text-teal-600" }),
      accent: "bg-teal-100 dark:bg-teal-900/30"
    },
    {
      label: "Returning Customers",
      value: analytics ? String(analytics.returningCustomers) : "—",
      trend: "+9.7%",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18, className: "text-indigo-600" }),
      accent: "bg-indigo-100 dark:bg-indigo-900/30"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "dashboard.page", className: "space-y-8 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Welcome back — here's what's happening at SUNDAYS." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-full", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
          }) })
        ]
      }
    ),
    analyticsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: Array.from({ length: 7 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
        "data-ocid": "dashboard.metrics.section",
        children: metrics.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(MetricCard, { ...m, delay: i * 0.05 }, m.label))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.35 },
        className: "flex flex-wrap gap-3",
        "data-ocid": "dashboard.quick-actions.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              label: "Add Product",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
              onClick: () => navigate({ to: "/admin/products" }),
              ocid: "dashboard.add-product.button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              label: "Create Coupon",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 16 }),
              onClick: () => navigate({ to: "/admin/coupons" }),
              ocid: "dashboard.create-coupon.button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              label: "View Orders",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 }),
              onClick: () => navigate({ to: "/admin/orders" }),
              ocid: "dashboard.view-orders.button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              label: "Manage Inventory",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Boxes, { size: 16 }),
              onClick: () => navigate({ to: "/admin/products" }),
              ocid: "dashboard.manage-inventory.button"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.45 },
        className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
        "data-ocid": "dashboard.charts.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground mb-4", children: "Sales Overview — This Week" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: salesData, barSize: 28, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  stroke: "currentColor",
                  strokeOpacity: 0.06
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "day",
                  tick: { fontSize: 12, fill: "currentColor", opacity: 0.6 },
                  axisLine: false,
                  tickLine: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tick: { fontSize: 12, fill: "currentColor", opacity: 0.6 },
                  axisLine: false,
                  tickLine: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: {
                    background: "var(--popover)",
                    border: "none",
                    borderRadius: 8,
                    fontSize: 12
                  },
                  cursor: { fill: "rgba(59,91,219,0.06)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "sales", fill: "#3B5BDB", radius: [4, 4, 0, 0] })
            ] }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground mb-4", children: "Monthly Revenue (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: monthlyData, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  stroke: "currentColor",
                  strokeOpacity: 0.06
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "month",
                  tick: { fontSize: 11, fill: "currentColor", opacity: 0.6 },
                  axisLine: false,
                  tickLine: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tick: { fontSize: 11, fill: "currentColor", opacity: 0.6 },
                  axisLine: false,
                  tickLine: false,
                  tickFormatter: (v) => `₹${v / 1e3}k`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: {
                    background: "var(--popover)",
                    border: "none",
                    borderRadius: 8,
                    fontSize: 12
                  },
                  formatter: (v) => [
                    `₹${v.toLocaleString("en-IN")}`,
                    "Revenue"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Line,
                {
                  type: "monotone",
                  dataKey: "revenue",
                  stroke: "#3B5BDB",
                  strokeWidth: 2.5,
                  dot: { r: 3, fill: "#3B5BDB" },
                  activeDot: { r: 5 }
                }
              )
            ] }) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.55 },
        className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground mb-4", children: "Weekly Orders — Last 4 Weeks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 180, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: weeklyOrdersData, barSize: 40, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CartesianGrid,
              {
                strokeDasharray: "3 3",
                stroke: "currentColor",
                strokeOpacity: 0.06
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              XAxis,
              {
                dataKey: "week",
                tick: { fontSize: 12, fill: "currentColor", opacity: 0.6 },
                axisLine: false,
                tickLine: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              YAxis,
              {
                tick: { fontSize: 12, fill: "currentColor", opacity: 0.6 },
                axisLine: false,
                tickLine: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Tooltip,
              {
                contentStyle: {
                  background: "var(--popover)",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 12
                },
                cursor: { fill: "rgba(59,91,219,0.06)" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "orders", fill: "#818CF8", radius: [4, 4, 0, 0] })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.6 },
        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6",
              "data-ocid": "dashboard.recent-orders.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Recent Orders" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => navigate({ to: "/admin/orders" }),
                      className: "text-xs text-primary hover:underline",
                      "data-ocid": "dashboard.view-all-orders.link",
                      children: "View all"
                    }
                  )
                ] }),
                ordersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonLoader, { rows: 5 }) : recentOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "text-center py-8",
                    "data-ocid": "dashboard.recent-orders.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ShoppingBag,
                        {
                          size: 32,
                          className: "mx-auto text-muted-foreground mb-2 opacity-40"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No orders yet" })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0 overflow-hidden rounded-lg border border-border", children: recentOrders.map((order, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => navigate({
                      to: "/admin/orders/$id",
                      params: { id: String(order.id) }
                    }),
                    className: "w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/60 transition-colors border-b border-border last:border-0",
                    "data-ocid": `dashboard.recent-orders.item.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground", children: [
                          "#",
                          String(order.id)
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground truncate", children: order.customerName })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          StatusBadge,
                          {
                            variant: order.paymentStatus,
                            children: order.paymentStatus
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground", children: [
                          "₹",
                          Number(order.totalAmount).toLocaleString("en-IN")
                        ] })
                      ] })
                    ]
                  },
                  String(order.id)
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6",
                "data-ocid": "dashboard.notifications.section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Notifications" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => navigate({ to: "/admin/notifications" }),
                        className: "text-xs text-primary hover:underline",
                        "data-ocid": "dashboard.view-all-notifications.link",
                        children: "View all"
                      }
                    )
                  ] }),
                  notifsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonLoader, { rows: 3 }) : recentNotifs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "text-center py-4",
                      "data-ocid": "dashboard.notifications.empty_state",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "All caught up!" })
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: recentNotifs.map((n, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-start gap-3",
                      "data-ocid": `dashboard.notifications.item.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 shrink-0", children: notifIcon(n.notifType) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug", children: n.message }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: timeAgo(n.createdAt) })
                        ] }),
                        !n.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" })
                      ]
                    },
                    String(n.id)
                  )) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6",
                "data-ocid": "dashboard.top-products.section",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground mb-4", children: "Top Selling Products" }),
                  topLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonLoader, { rows: 5 }) : topProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "text-center py-4",
                      "data-ocid": "dashboard.top-products.empty_state",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No product data yet" })
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: topProducts.slice(0, 5).map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-between",
                      "data-ocid": `dashboard.top-products.item.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center shrink-0", children: idx + 1 }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground truncate", children: p.productName })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-foreground shrink-0", children: [
                          "₹",
                          Number(p.revenue).toLocaleString("en-IN")
                        ] })
                      ]
                    },
                    String(p.productId)
                  )) })
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.7 },
        className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6",
        "data-ocid": "dashboard.customer-activity.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground", children: "Recent Customer Activity" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => navigate({ to: "/admin/customers" }),
                className: "text-xs text-primary hover:underline",
                "data-ocid": "dashboard.view-all-customers.link",
                children: "View all"
              }
            )
          ] }),
          customersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonLoader, { rows: 3 }) : recentCustomers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-center py-4",
              "data-ocid": "dashboard.customer-activity.empty_state",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No customers yet" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: recentCustomers.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 p-3 rounded-lg bg-muted/40",
              "data-ocid": `dashboard.customer-activity.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleUser, { size: 20, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: c.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground capitalize", children: c.status }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "Joined",
                    " ",
                    new Date(Number(c.createdAt)).toLocaleDateString("en-IN", {
                      month: "short",
                      year: "numeric"
                    })
                  ] })
                ] })
              ]
            },
            String(c.id)
          )) })
        ]
      }
    )
  ] });
}
export {
  DashboardPage as default
};
