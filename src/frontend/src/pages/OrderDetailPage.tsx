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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  useDeleteOrder,
  useOrder,
  useUpdateOrderNotes,
  useUpdateOrderStatus,
} from "@/hooks/useBackend";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  MapPin,
  Package,
  Printer,
  StickyNote,
  Trash2,
  User,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

const ORDER_STATUSES = [
  "Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered",
  "Failed",
  "Cancelled",
];
const TIMELINE_STEPS = [
  "Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered",
];

const statusColors: Record<string, string> = {
  Pending:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-300",
  Paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-300",
  Processing:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-300",
  Shipped:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 border-purple-300",
  Delivered:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-300",
  Failed:
    "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-300",
  Cancelled:
    "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 border-gray-300",
};

function SectionCard({
  icon: Icon,
  title,
  children,
}: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-border bg-muted/20">
        <Icon className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-sm text-foreground">{title}</h3>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function OrderTimeline({ status }: { status: string }) {
  const isStopped = status === "Failed" || status === "Cancelled";
  const currentIdx = TIMELINE_STEPS.indexOf(status);
  return (
    <div className="flex items-center w-full">
      {TIMELINE_STEPS.map((step, i) => {
        const isDone = !isStopped && i <= currentIdx;
        const isActive = !isStopped && i === currentIdx;
        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
                  isDone
                    ? "bg-primary border-primary"
                    : "bg-muted border-border"
                } ${isActive ? "ring-2 ring-primary/30 ring-offset-1" : ""}`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                ) : (
                  <Circle className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
              <span
                className={`text-[10px] font-medium whitespace-nowrap ${
                  isDone ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {step}
              </span>
            </div>
            {i < TIMELINE_STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mb-5 ${
                  !isStopped && i < currentIdx ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
      {isStopped && (
        <div className="ml-4 flex items-center gap-1.5">
          <XCircle className="h-5 w-5 text-destructive" />
          <span className="text-xs font-semibold text-destructive">
            {status}
          </span>
        </div>
      )}
    </div>
  );
}

export default function OrderDetailPage() {
  const params = useParams({ strict: false }) as { id?: string };
  const navigate = useNavigate();
  const { toast } = useToast();

  const orderId = params.id ? BigInt(params.id) : BigInt(0);
  const { data: order, isLoading } = useOrder(orderId);

  const updateStatus = useUpdateOrderStatus();
  const updateNotes = useUpdateOrderNotes();
  const deleteOrder = useDeleteOrder();

  const [selectedStatus, setSelectedStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    if (order) {
      setSelectedStatus(order.paymentStatus);
      setAdminNotes(order.adminNotes);
    }
  }, [order]);

  function handleUpdateStatus() {
    updateStatus.mutate(
      { id: orderId, status: selectedStatus },
      {
        onSuccess: () => toast({ title: "Order status updated" }),
        onError: () =>
          toast({ title: "Update failed", variant: "destructive" }),
      },
    );
  }

  function handleSaveNotes() {
    updateNotes.mutate(
      { id: orderId, adminNotes },
      {
        onSuccess: () => toast({ title: "Admin notes saved" }),
        onError: () => toast({ title: "Save failed", variant: "destructive" }),
      },
    );
  }

  function handleDelete() {
    deleteOrder.mutate(orderId, {
      onSuccess: () => {
        toast({ title: "Order deleted" });
        navigate({ to: "/admin/orders" });
      },
      onError: () => toast({ title: "Delete failed", variant: "destructive" }),
    });
  }

  const subtotal = order
    ? order.items.reduce((s, item) => s + item.price * Number(item.qty), 0)
    : 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48 rounded-lg" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 gap-4"
        data-ocid="order-detail.error_state"
      >
        <Package className="h-16 w-16 text-muted-foreground opacity-30" />
        <p className="text-muted-foreground">Order not found</p>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/admin/orders" })}
        >
          Back to Orders
        </Button>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @media print {
          body > * { display: none !important; }
          #print-invoice { display: block !important; position: static !important; }
          .no-print { display: none !important; }
        }
        #print-invoice { display: none; }
      `}</style>

      {/* ── PRINT INVOICE ── */}
      <div
        id="print-invoice"
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          padding: 40,
          maxWidth: 760,
          margin: "0 auto",
          color: "#1a1a1a",
        }}
      >
        {/* Brand header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            borderBottom: "3px solid #C8A55B",
            paddingBottom: 20,
            marginBottom: 28,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: "#C8A55B",
                letterSpacing: "0.12em",
                fontFamily: "Georgia, serif",
                margin: 0,
              }}
            >
              SUNDAYS
            </h1>
            <p
              style={{
                fontSize: 11,
                color: "#666",
                margin: "4px 0 0",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Hyderabad Handcrafted Cookie
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p
              style={{
                fontSize: 18,
                fontWeight: 700,
                margin: 0,
                color: "#1a1a1a",
              }}
            >
              INVOICE
            </p>
            <p
              style={{
                fontSize: 13,
                color: "#C8A55B",
                fontWeight: 600,
                margin: "4px 0 0",
              }}
            >
              #{(Number(order.id) + 100).toString()}
            </p>
            <p style={{ fontSize: 11, color: "#666", margin: "2px 0 0" }}>
              {new Date(Number(order.createdAt)).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        {/* Meta row: order ID + payment */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 24,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "#f7f7f7",
              borderRadius: 6,
              padding: "6px 14px",
              fontSize: 11,
            }}
          >
            <span style={{ color: "#888" }}>Order ID: </span>
            <span style={{ fontWeight: 600 }}>#{order.id.toString()}</span>
          </div>
          <div
            style={{
              background: "#f7f7f7",
              borderRadius: 6,
              padding: "6px 14px",
              fontSize: 11,
            }}
          >
            <span style={{ color: "#888" }}>Payment: </span>
            <span
              style={{
                fontWeight: 600,
                color:
                  order.paymentStatus === "Paid"
                    ? "#16a34a"
                    : order.paymentStatus === "Failed"
                      ? "#dc2626"
                      : "#ca8a04",
              }}
            >
              {order.paymentStatus}
            </span>
          </div>
        </div>

        {/* Customer info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              background: "#fafafa",
              borderRadius: 8,
              padding: "14px 16px",
              border: "1px solid #eee",
            }}
          >
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "#C8A55B",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                margin: "0 0 8px",
              }}
            >
              Bill To
            </p>
            <p style={{ fontWeight: 700, margin: "0 0 3px", fontSize: 13 }}>
              {order.customerName}
            </p>
            <p style={{ fontSize: 12, color: "#555", margin: "0 0 2px" }}>
              {order.customerEmail}
            </p>
            <p style={{ fontSize: 12, color: "#555", margin: 0 }}>
              {order.customerPhone}
            </p>
          </div>
          <div
            style={{
              background: "#fafafa",
              borderRadius: 8,
              padding: "14px 16px",
              border: "1px solid #eee",
            }}
          >
            <p
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "#C8A55B",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                margin: "0 0 8px",
              }}
            >
              Delivery Address
            </p>
            <p
              style={{
                fontSize: 12,
                color: "#555",
                margin: 0,
                whiteSpace: "pre-wrap",
                lineHeight: 1.6,
              }}
            >
              {order.shippingAddress}
            </p>
          </div>
        </div>

        {/* Items table */}
        <table
          style={{ width: "100%", borderCollapse: "collapse", marginBottom: 0 }}
        >
          <thead>
            <tr style={{ background: "#C8A55B" }}>
              <th
                style={{
                  textAlign: "left",
                  padding: "9px 12px",
                  fontSize: 11,
                  color: "#fff",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                }}
              >
                ITEM
              </th>
              <th
                style={{
                  textAlign: "center",
                  padding: "9px 12px",
                  fontSize: 11,
                  color: "#fff",
                  fontWeight: 700,
                }}
              >
                QTY
              </th>
              <th
                style={{
                  textAlign: "right",
                  padding: "9px 12px",
                  fontSize: 11,
                  color: "#fff",
                  fontWeight: 700,
                }}
              >
                UNIT PRICE
              </th>
              <th
                style={{
                  textAlign: "right",
                  padding: "9px 12px",
                  fontSize: 11,
                  color: "#fff",
                  fontWeight: 700,
                }}
              >
                TOTAL
              </th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, i) => (
              <tr
                key={i}
                style={{
                  borderBottom: "1px solid #eee",
                  background: i % 2 === 0 ? "#fff" : "#fafafa",
                }}
              >
                <td
                  style={{ padding: "9px 12px", fontSize: 12, fontWeight: 500 }}
                >
                  {item.productName}
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 12,
                    textAlign: "center",
                    color: "#555",
                  }}
                >
                  {item.qty.toString()}
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 12,
                    textAlign: "right",
                    color: "#555",
                  }}
                >
                  ₹{item.price.toFixed(2)}
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 12,
                    textAlign: "right",
                    fontWeight: 600,
                  }}
                >
                  ₹{(item.price * Number(item.qty)).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div
          style={{ borderTop: "2px solid #eee", paddingTop: 12, marginTop: 0 }}
        >
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td
                  style={{
                    padding: "4px 12px",
                    textAlign: "right",
                    fontSize: 12,
                    color: "#666",
                  }}
                  colSpan={3}
                >
                  Subtotal
                </td>
                <td
                  style={{
                    padding: "4px 12px",
                    textAlign: "right",
                    fontSize: 12,
                    width: 110,
                  }}
                >
                  ₹{subtotal.toFixed(2)}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    padding: "4px 12px",
                    textAlign: "right",
                    fontSize: 12,
                    color: "#666",
                  }}
                  colSpan={3}
                >
                  Delivery Charge
                </td>
                <td
                  style={{
                    padding: "4px 12px",
                    textAlign: "right",
                    fontSize: 12,
                  }}
                >
                  {order.shippingCharge === 0 ? (
                    <span style={{ color: "#16a34a", fontWeight: 600 }}>
                      FREE
                    </span>
                  ) : (
                    `₹${order.shippingCharge.toFixed(2)}`
                  )}
                </td>
              </tr>
              <tr style={{ borderTop: "2px solid #C8A55B" }}>
                <td
                  style={{
                    padding: "10px 12px",
                    textAlign: "right",
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                  colSpan={3}
                >
                  GRAND TOTAL
                </td>
                <td
                  style={{
                    padding: "10px 12px",
                    textAlign: "right",
                    fontSize: 15,
                    fontWeight: 800,
                    color: "#C8A55B",
                  }}
                >
                  ₹{order.totalAmount.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: 36,
            borderTop: "1px solid #eee",
            paddingTop: 16,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "#C8A55B",
                letterSpacing: "0.08em",
                margin: 0,
              }}
            >
              SUNDAYS
            </p>
            <p style={{ fontSize: 10, color: "#888", margin: "2px 0 0" }}>
              Hyderabad Handcrafted Cookie • 100% Eggless
            </p>
          </div>
          <p style={{ fontSize: 10, color: "#aaa", margin: 0 }}>
            Thank you for your order! 🍪
          </p>
        </div>
      </div>

      <div className="space-y-6" data-ocid="order-detail.page">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate({ to: "/admin/orders" })}
              data-ocid="order-detail.back_link"
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Orders
            </Button>
            <div className="h-4 w-px bg-border" />
            <h1 className="text-xl font-bold text-foreground">
              Order #{(Number(order.id) + 100).toString()}
            </h1>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                statusColors[order.paymentStatus] ?? statusColors["Pending"]
              }`}
            >
              {order.paymentStatus}
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="gap-2"
              data-ocid="order-detail.print_button"
            >
              <Printer className="h-4 w-4" />
              Print Invoice
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDeleteDialog(true)}
              className="gap-2 border-destructive text-destructive hover:bg-destructive/10"
              data-ocid="order-detail.delete_button"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-5">
            <SectionCard icon={User} title="Customer Information">
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Name</dt>
                  <dd className="font-medium text-foreground">
                    {order.customerName}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Email</dt>
                  <dd className="font-medium text-foreground break-all">
                    {order.customerEmail}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Phone</dt>
                  <dd className="font-medium text-foreground">
                    {order.customerPhone}
                  </dd>
                </div>
                <div className="pt-2 border-t border-border">
                  <dt className="text-muted-foreground mb-1 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    Shipping Address
                  </dt>
                  <dd className="text-foreground text-xs leading-relaxed whitespace-pre-wrap">
                    {order.shippingAddress}
                  </dd>
                </div>
              </dl>
            </SectionCard>

            <SectionCard icon={Package} title="Order Items">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left pb-2 text-muted-foreground font-medium">
                      Product
                    </th>
                    <th className="text-center pb-2 text-muted-foreground font-medium">
                      Qty
                    </th>
                    <th className="text-right pb-2 text-muted-foreground font-medium">
                      Price
                    </th>
                    <th className="text-right pb-2 text-muted-foreground font-medium">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {order.items.map((item, i) => (
                    <tr key={i}>
                      <td className="py-2 pr-2 font-medium text-foreground">
                        {item.productName}
                      </td>
                      <td className="py-2 text-center text-muted-foreground">
                        {item.qty.toString()}
                      </td>
                      <td className="py-2 text-right text-muted-foreground">
                        \u20b9{item.price.toFixed(2)}
                      </td>
                      <td className="py-2 text-right font-medium">
                        \u20b9{(item.price * Number(item.qty)).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-border">
                  <tr>
                    <td
                      colSpan={3}
                      className="pt-2 pr-2 text-right text-muted-foreground text-xs"
                    >
                      Subtotal
                    </td>
                    <td className="pt-2 text-right text-sm">
                      \u20b9{subtotal.toFixed(2)}
                    </td>
                  </tr>

                  <tr>
                    <td
                      colSpan={3}
                      className="pr-2 text-right text-muted-foreground text-xs"
                    >
                      Shipping
                    </td>
                    <td className="text-right text-sm">
                      \u20b9{order.shippingCharge.toFixed(2)}
                    </td>
                  </tr>
                  <tr>
                    <td
                      colSpan={3}
                      className="pt-2 pr-2 text-right font-semibold"
                    >
                      Total
                    </td>
                    <td className="pt-2 text-right font-bold text-primary text-base">
                      \u20b9{order.totalAmount.toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </SectionCard>

            <SectionCard icon={CheckCircle2} title="Order Timeline">
              <OrderTimeline status={order.paymentStatus} />
            </SectionCard>
          </div>

          <div className="space-y-5">
            <SectionCard icon={CheckCircle2} title="Order Status">
              <div className="space-y-3">
                <Select
                  value={selectedStatus}
                  onValueChange={setSelectedStatus}
                >
                  <SelectTrigger data-ocid="order-detail.status.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ORDER_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={handleUpdateStatus}
                  disabled={updateStatus.isPending}
                  data-ocid="order-detail.update_status.submit_button"
                >
                  {updateStatus.isPending ? "Updating\u2026" : "Update Status"}
                </Button>
              </div>
            </SectionCard>

            <SectionCard icon={StickyNote} title="Notes">
              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-muted-foreground mb-1 block">
                    Admin Notes
                  </Label>
                  <Textarea
                    rows={3}
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Internal notes about this order\u2026"
                    data-ocid="order-detail.admin_notes.textarea"
                  />
                </div>
                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={handleSaveNotes}
                  disabled={updateNotes.isPending}
                  data-ocid="order-detail.save_notes.submit_button"
                >
                  {updateNotes.isPending ? "Saving\u2026" : "Save Notes"}
                </Button>
                {order.customerNotes && (
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      Customer Notes (read-only)
                    </p>
                    <p className="text-sm text-foreground bg-muted/40 rounded-lg p-3 leading-relaxed">
                      {order.customerNotes}
                    </p>
                  </div>
                )}
              </div>
            </SectionCard>
          </div>
        </div>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent data-ocid="order-detail.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete Order #{(Number(order.id) + 100).toString()}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action is permanent and cannot be reversed. All order data
              will be lost.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="order-detail.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="order-detail.delete.confirm_button"
            >
              Delete Order
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
