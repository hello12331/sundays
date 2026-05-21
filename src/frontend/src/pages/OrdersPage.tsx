import type { Order } from "@/backend";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useDeleteOrder, useOrders } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Package,
  Search,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";

const STATUS_OPTIONS = [
  "All",
  "Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered",
  "Failed",
  "Cancelled",
];
const PAYMENT_OPTIONS = ["All", "Paid", "Unpaid", "Failed"];
const PAGE_SIZE = 10;

const statusColors: Record<string, string> = {
  Pending:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-300 dark:border-yellow-700",
  Paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-300 dark:border-green-700",
  Processing:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-300 dark:border-blue-700",
  Shipped:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 border-purple-300 dark:border-purple-700",
  Delivered:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700",
  Failed:
    "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-300 dark:border-red-700",
  Cancelled:
    "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 border-gray-300 dark:border-gray-700",
};

function formatDate(ts: bigint) {
  const d = new Date(Number(ts));
  return `${d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })} ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
}

function exportCSV(orders: Order[]) {
  const headers = [
    "Order ID",
    "Date",
    "Customer",
    "Items",
    "Status",
    "Payment",
    "Shipment",
    "Amount",
  ];
  const rows = orders.map((o) => [
    `#${o.id}`,
    formatDate(o.createdAt),
    o.customerName,
    o.items.length.toString(),
    o.paymentStatus,
    o.paymentStatus,
    "",
    `\u20b9${o.totalAmount.toFixed(2)}`,
  ]);
  const csv = [headers, ...rows]
    .map((r) => r.map((c) => `"${c}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "orders.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function OrdersPage() {
  const navigate = useNavigate();
  const { data: orders = [], isLoading } = useOrders();
  const deleteOrder = useDeleteOrder();
  const { toast } = useToast();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);

  const filtered = useMemo(() => {
    return [...orders]
      .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
      .filter((o) => {
        const q = search.toLowerCase();
        const matchSearch =
          !q ||
          `#${o.id}`.includes(q) ||
          `#${Number(o.id) + 100}`.includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q);
        const matchStatus =
          statusFilter === "All" || o.paymentStatus === statusFilter;
        const matchPayment =
          paymentFilter === "All" ||
          (paymentFilter === "Paid" && o.paymentStatus === "Paid") ||
          (paymentFilter === "Unpaid" && o.paymentStatus === "Pending") ||
          (paymentFilter === "Failed" && o.paymentStatus === "Failed");
        const oDate = new Date(Number(o.createdAt));
        const matchFrom = !dateFrom || oDate >= new Date(dateFrom);
        const matchTo = !dateTo || oDate <= new Date(`${dateTo}T23:59:59`);
        return (
          matchSearch && matchStatus && matchPayment && matchFrom && matchTo
        );
      });
  }, [orders, search, statusFilter, paymentFilter, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleDelete() {
    if (!deleteId) return;
    deleteOrder.mutate(deleteId, {
      onSuccess: () => {
        toast({ title: "Order deleted" });
        setDeleteId(null);
      },
      onError: () => toast({ title: "Delete failed", variant: "destructive" }),
    });
  }

  return (
    <div className="space-y-6" data-ocid="orders.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Orders</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {filtered.length} orders found
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => exportCSV(filtered)}
          data-ocid="orders.export_button"
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by order ID or customer\u2026"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9"
              data-ocid="orders.search_input"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
          >
            <SelectTrigger data-ocid="orders.status_filter.select">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={paymentFilter}
            onValueChange={(v) => {
              setPaymentFilter(v);
              setPage(1);
            }}
          >
            <SelectTrigger data-ocid="orders.payment_filter.select">
              <SelectValue placeholder="Payment" />
            </SelectTrigger>
            <SelectContent>
              {PAYMENT_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => {
                setDateFrom(e.target.value);
                setPage(1);
              }}
              className="text-sm"
              data-ocid="orders.date_from.input"
            />
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => {
                setDateTo(e.target.value);
                setPage(1);
              }}
              className="text-sm"
              data-ocid="orders.date_to.input"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Order ID
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Date &amp; Time
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Customer
                </th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                  Items
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                  Shipment
                </th>
                <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                  Amount
                </th>
                <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 8 }).map((__, j) => (
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-5 w-full rounded" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-16 text-center"
                    data-ocid="orders.empty_state"
                  >
                    <Package className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-40" />
                    <p className="text-muted-foreground font-medium">
                      No orders found
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Try adjusting your filters
                    </p>
                  </td>
                </tr>
              ) : (
                paginated.map((order, i) => (
                  <tr
                    key={order.id.toString()}
                    className="hover:bg-muted/30 transition-colors"
                    data-ocid={`orders.item.${i + 1}`}
                  >
                    <td className="px-4 py-3">
                      <span className="font-mono font-semibold text-primary">
                        #{(Number(order.id) + 100).toString()}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground whitespace-nowrap">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="font-medium text-foreground">
                        {order.customerName}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {order.customerEmail}
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-muted text-xs font-bold">
                        {order.items.length}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                          statusColors[order.paymentStatus] ??
                          statusColors["Pending"]
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs text-muted-foreground">
                        &mdash;
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <span className="font-semibold text-foreground whitespace-nowrap">
                        ₹{order.totalAmount.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center justify-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                          onClick={() =>
                            navigate({ to: `/admin/orders/${order.id}` })
                          }
                          data-ocid={`orders.view_button.${i + 1}`}
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => setDeleteId(order.id)}
                          data-ocid={`orders.delete_button.${i + 1}`}
                          title="Delete Order"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isLoading && filtered.length > PAGE_SIZE && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/20">
            <span className="text-sm text-muted-foreground">
              Showing {(page - 1) * PAGE_SIZE + 1}\u2013
              {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                data-ocid="orders.pagination_prev"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm px-2 font-medium">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                data-ocid="orders.pagination_next"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirm */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="orders.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Order?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. Order #{deleteId?.toString()} will
              be permanently removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="orders.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="orders.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
