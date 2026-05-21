import SkeletonLoader from "@/components/ui/SkeletonLoader";
import {
  useAnalytics,
  useCategoryPerformance,
  useOrders,
  useTopProducts,
} from "@/hooks/useBackend";
import {
  BarChart2,
  DollarSign,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type FilterPeriod = "daily" | "weekly" | "monthly" | "yearly";

const MONTHLY_REVENUE = [
  { name: "Jan", revenue: 0 },
  { name: "Feb", revenue: 0 },
  { name: "Mar", revenue: 0 },
  { name: "Apr", revenue: 0 },
  { name: "May", revenue: 0 },
  { name: "Jun", revenue: 0 },
  { name: "Jul", revenue: 0 },
  { name: "Aug", revenue: 0 },
  { name: "Sep", revenue: 0 },
  { name: "Oct", revenue: 0 },
  { name: "Nov", revenue: 0 },
  { name: "Dec", revenue: 0 },
];
const WEEKLY_REVENUE = [
  { name: "W1", revenue: 0 },
  { name: "W2", revenue: 0 },
  { name: "W3", revenue: 0 },
  { name: "W4", revenue: 0 },
  { name: "W5", revenue: 0 },
  { name: "W6", revenue: 0 },
  { name: "W7", revenue: 0 },
  { name: "W8", revenue: 0 },
];
const DAILY_REVENUE = [
  { name: "Mon", revenue: 0 },
  { name: "Tue", revenue: 0 },
  { name: "Wed", revenue: 0 },
  { name: "Thu", revenue: 0 },
  { name: "Fri", revenue: 0 },
  { name: "Sat", revenue: 0 },
  { name: "Sun", revenue: 0 },
];
const YEARLY_REVENUE = [
  { name: "2022", revenue: 0 },
  { name: "2023", revenue: 0 },
  { name: "2024", revenue: 0 },
  { name: "2025", revenue: 0 },
];

const ORDER_STATUS_COLORS: Record<string, string> = {
  Pending: "#F59E0B",
  Paid: "#10B981",
  Processing: "#3B82F6",
  Shipped: "#8B5CF6",
  Delivered: "#059669",
  Failed: "#EF4444",
  Cancelled: "#6B7280",
};
const PIE_COLORS = [
  "#3B5BDB",
  "#7C3AED",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EF4444",
];

function getRevenueData(period: FilterPeriod) {
  if (period === "daily") return DAILY_REVENUE;
  if (period === "weekly") return WEEKLY_REVENUE;
  if (period === "yearly") return YEARLY_REVENUE;
  return MONTHLY_REVENUE;
}

const fmtInr = (v: number) => `₹${v.toLocaleString("en-IN")}`;

export default function AnalyticsPage() {
  const [filterPeriod, setFilterPeriod] = useState<FilterPeriod>("monthly");
  const { data: analytics, isLoading: aLoading } = useAnalytics();
  const { data: topProducts = [], isLoading: tpLoading } = useTopProducts();
  const { data: catPerf = [], isLoading: cpLoading } = useCategoryPerformance();
  const { data: orders = [], isLoading: oLoading } = useOrders();

  const isLoading = aLoading || tpLoading || cpLoading || oLoading;

  const totalRevenue = analytics?.totalRevenue ?? 0;
  const totalOrders = Number(analytics?.totalOrders ?? 0);
  const conversionRate = analytics?.conversionRate ?? 0;
  const returningCustomers = Number(analytics?.returningCustomers ?? 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const orderStatusCounts: Record<string, number> = {};
  orders.forEach((o) => {
    const s = o.paymentStatus || "Pending";
    orderStatusCounts[s] = (orderStatusCounts[s] ?? 0) + 1;
  });
  const orderStatusData = Object.entries(orderStatusCounts).map(
    ([status, count]) => ({ status, count }),
  );
  const catPieData = catPerf.map((c) => ({
    name: c.categoryName,
    revenue: c.revenue,
  }));
  const topProductsData = topProducts.map((p) => ({
    name: p.productName,
    revenue: p.revenue,
  }));
  const revenueData = getRevenueData(filterPeriod);

  const filters: { label: string; value: FilterPeriod }[] = [
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
    { label: "Yearly", value: "yearly" },
  ];

  const metricCards = [
    {
      label: "Total Revenue",
      value: fmtInr(totalRevenue),
      icon: DollarSign,
      color: "text-blue-600",
    },
    {
      label: "Total Orders",
      value: totalOrders.toString(),
      icon: ShoppingBag,
      color: "text-violet-600",
    },
    {
      label: "Conversion Rate",
      value: `${conversionRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: "text-green-600",
    },
    {
      label: "Returning Customers",
      value: returningCustomers.toString(),
      icon: Users,
      color: "text-orange-500",
    },
    {
      label: "Avg Order Value",
      value: fmtInr(avgOrderValue),
      icon: BarChart2,
      color: "text-teal-600",
    },
  ];

  if (isLoading) return <SkeletonLoader rows={6} />;

  return (
    <div data-ocid="analytics.page" className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Analytics
        </h1>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              data-ocid={`analytics.${f.value}.tab`}
              onClick={() => setFilterPeriod(f.value)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                filterPeriod === f.value
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metricCards.map((card) => (
          <div
            key={card.label}
            className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-4"
          >
            <div
              className={`p-2 rounded-lg bg-slate-100 dark:bg-slate-700 w-fit mb-3 ${card.color}`}
            >
              <card.icon size={18} />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {card.label}
            </p>
            <p className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
            Revenue ({filters.find((f) => f.value === filterPeriod)?.label})
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B5BDB" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3B5BDB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(v: number) => [
                  `₹${v.toLocaleString("en-IN")}`,
                  "Revenue",
                ]}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3B5BDB"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
            Orders by Status
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={orderStatusData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="status" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {orderStatusData.map((entry) => (
                  <Cell
                    key={entry.status}
                    fill={ORDER_STATUS_COLORS[entry.status] ?? "#3B5BDB"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
            Category Performance
          </h2>
          {catPieData.length === 0 ? (
            <div className="h-[300px] flex items-center justify-center text-slate-400 text-sm">
              No category data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={catPieData}
                  dataKey="revenue"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({
                    name,
                    percent,
                  }: { name: string; percent: number }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {catPieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [
                    `₹${v.toLocaleString("en-IN")}`,
                    "Revenue",
                  ]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">
            Top Products by Revenue
          </h2>
          {topProductsData.length === 0 ? (
            <div className="h-[300px] flex items-center justify-center text-slate-400 text-sm">
              No product data yet
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProductsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tick={{ fontSize: 11 }}
                  width={120}
                />
                <Tooltip
                  formatter={(v: number) => [
                    `₹${v.toLocaleString("en-IN")}`,
                    "Revenue",
                  ]}
                />
                <Bar dataKey="revenue" fill="#3B5BDB" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
