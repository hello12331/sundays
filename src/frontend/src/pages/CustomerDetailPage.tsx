import type { Order } from "@/backend";
import StatusBadge from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  useCustomer,
  useOrders,
  useUpdateCustomerNotes,
  useUpdateCustomerStatus,
} from "@/hooks/useBackend";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart2,
  MapPin,
  ShoppingBag,
  Star,
  TrendingUp,
  User,
} from "lucide-react";
import { useState } from "react";

const formatDate = (ts: bigint) => new Date(Number(ts)).toLocaleDateString();

const STATUS_VARIANT_MAP: Record<
  string,
  | "Pending"
  | "Paid"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Failed"
  | "Cancelled"
  | "default"
> = {
  pending: "Pending",
  paid: "Paid",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  failed: "Failed",
  cancelled: "Cancelled",
};
function OrderStatusBadge({ status }: { status: string }) {
  return (
    <StatusBadge variant={STATUS_VARIANT_MAP[status] ?? "default"}>
      {status}
    </StatusBadge>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <div className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#3B5BDB]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#3B5BDB]" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white">
            {value}
          </p>
          {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
        </div>
      </div>
    </div>
  );
}

export default function CustomerDetailPage() {
  const params = useParams({ strict: false }) as { id?: string };
  const navigate = useNavigate();
  const { toast } = useToast();
  const customerId = BigInt(params.id ?? "0");

  const { data: customer, isLoading } = useCustomer(customerId);
  const { data: allOrders = [] } = useOrders();
  const updateStatus = useUpdateCustomerStatus();
  const updateNotes = useUpdateCustomerNotes();

  const [notes, setNotes] = useState("");
  const [notesInitialized, setNotesInitialized] = useState(false);

  if (!isLoading && customer && !notesInitialized) {
    setNotes(customer.notes || "");
    setNotesInitialized(true);
  }

  const customerOrders = allOrders.filter(
    (o: Order) => o.customerId === customerId,
  );
  const totalSpend = customerOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const avgOrder =
    customerOrders.length > 0 ? totalSpend / customerOrders.length : 0;

  const handleSaveNotes = () => {
    updateNotes.mutate(
      { id: customerId, notes },
      { onSuccess: () => toast({ title: "Notes saved" }) },
    );
  };

  const handleStatusChange = (status: string) => {
    updateStatus.mutate(
      { id: customerId, status },
      { onSuccess: () => toast({ title: `Status updated to ${status}` }) },
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-6" data-ocid="customer-detail.page">
        <Skeleton className="h-8 w-40" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <Skeleton className="h-48 rounded-xl" />
            <Skeleton className="h-36 rounded-xl" />
          </div>
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-64 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div
        className="text-center py-20"
        data-ocid="customer-detail.error_state"
      >
        <p className="text-muted-foreground">Customer not found</p>
        <Button
          variant="link"
          onClick={() => navigate({ to: "/admin/customers" })}
          className="mt-2"
        >
          ← Back to Customers
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-ocid="customer-detail.page">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground hover:text-slate-900 dark:hover:text-white"
          onClick={() => navigate({ to: "/admin/customers" })}
          data-ocid="customer-detail.back_button"
        >
          <ArrowLeft className="w-4 h-4" /> Customers
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {customer.name}
          </h1>
          <p className="text-sm text-muted-foreground">{customer.email}</p>
        </div>
        <StatusBadge
          variant={customer.status === "active" ? "Active" : "destructive"}
        >
          {customer.status}
        </StatusBadge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <div
            className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5"
            data-ocid="customer-detail.info_card"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-[#3B5BDB]" /> Personal Info
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Full Name</p>
                <p className="font-medium">{customer.name}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium break-all">{customer.email}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="font-medium">{customer.phone || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Member Since</p>
                <p className="font-medium">{formatDate(customer.createdAt)}</p>
              </div>
              {customer.addresses.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Addresses
                  </p>
                  <div className="mt-1 space-y-1">
                    {customer.addresses.map((addr, i) => (
                      <p
                        key={i}
                        className="text-xs text-muted-foreground bg-muted/50 rounded p-2"
                      >
                        {addr}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5"
            data-ocid="customer-detail.notes_card"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">
              Account Management
            </h3>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Account Status
                </Label>
                <Select
                  value={customer.status}
                  onValueChange={handleStatusChange}
                >
                  <SelectTrigger
                    className="h-8 text-sm"
                    data-ocid="customer-detail.status_select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Admin Notes
                </Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Internal notes about this customer…"
                  rows={3}
                  className="text-sm resize-none"
                  data-ocid="customer-detail.notes_textarea"
                />
                <Button
                  size="sm"
                  className="w-full bg-[#3B5BDB] hover:bg-[#3451c7] text-white"
                  onClick={handleSaveNotes}
                  disabled={updateNotes.isPending}
                  data-ocid="customer-detail.save_notes_button"
                >
                  {updateNotes.isPending ? "Saving…" : "Save Notes"}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard
              icon={ShoppingBag}
              label="Total Orders"
              value={customerOrders.length}
            />
            <StatCard
              icon={TrendingUp}
              label="Total Spend"
              value={`₹${totalSpend.toLocaleString()}`}
            />
            <StatCard
              icon={BarChart2}
              label="Avg Order"
              value={`₹${avgOrder.toFixed(0)}`}
            />
            <StatCard icon={Star} label="Reviews" value={0} sub="Not tracked" />
          </div>

          <div
            className="backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5"
            data-ocid="customer-detail.orders_card"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#3B5BDB]" /> Order History
              <StatusBadge variant="outline" className="ml-auto">
                {customerOrders.length} orders
              </StatusBadge>
            </h3>
            {customerOrders.length === 0 ? (
              <div
                className="text-center py-10 text-muted-foreground"
                data-ocid="customer-detail.orders_empty_state"
              >
                <ShoppingBag className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No orders yet</p>
              </div>
            ) : (
              <div className="rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>Order ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customerOrders.map((order: Order, idx) => (
                      <TableRow
                        key={order.id.toString()}
                        className="hover:bg-muted/40 transition-colors cursor-pointer"
                        onClick={() =>
                          navigate({
                            to: `/admin/orders/${order.id.toString()}`,
                          })
                        }
                        data-ocid={`customer-detail.order.${idx + 1}`}
                      >
                        <TableCell className="font-mono text-xs font-semibold text-[#3B5BDB]">
                          #ORD-{order.id.toString().padStart(4, "0")}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatDate(order.createdAt)}
                        </TableCell>
                        <TableCell className="text-sm">
                          {order.items.length} item
                          {order.items.length !== 1 ? "s" : ""}
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          ₹{order.totalAmount.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <OrderStatusBadge status={order.paymentStatus} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
