import { E as useParams, g as useNavigate, a1 as useCustomer, n as useOrders, a2 as useUpdateCustomerStatus, a3 as useUpdateCustomerNotes, r as reactExports, j as jsxRuntimeExports } from "./index-BO44T8fc.js";
import { S as StatusBadge } from "./StatusBadge-CO9MgQsZ.js";
import { S as Skeleton, B as Button } from "./skeleton-CK2c2xlN.js";
import { L as Label } from "./label-C2zpo0H3.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CAuTG9A-.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C9S2PC7u.js";
import { T as Textarea } from "./textarea-DG5InAH6.js";
import { u as useToast } from "./use-toast-CW3I0Trt.js";
import { A as ArrowLeft } from "./arrow-left-D-22uP96.js";
import { U as User } from "./user-CXtmCYh8.js";
import { M as MapPin } from "./map-pin-DEPSJ13k.js";
import { S as ShoppingBag } from "./shopping-bag-SX9CdJg2.js";
import { T as TrendingUp } from "./trending-up-_UGvo-so.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-D4Cz2FCo.js";
import { S as Star } from "./star-CFvG4o_S.js";
import "./index-BrjqR_sy.js";
import "./utils-CsKD3u3Z.js";
import "./clsx-DgYk2OaC.js";
import "./index-BEDqZYOP.js";
import "./index-DpfCygxi.js";
import "./index-BwCPD_qH.js";
import "./index-DnxU2jRO.js";
import "./chevron-up-DLp_Sk_T.js";
import "./index-BFAYH_1t.js";
const formatDate = (ts) => new Date(Number(ts)).toLocaleDateString();
const STATUS_VARIANT_MAP = {
  pending: "Pending",
  paid: "Paid",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  failed: "Failed",
  cancelled: "Cancelled"
};
function OrderStatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: STATUS_VARIANT_MAP[status] ?? "default", children: status });
}
function StatCard({
  icon: Icon,
  label,
  value,
  sub
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-[#3B5BDB]/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-[#3B5BDB]" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-slate-900 dark:text-white", children: value }),
      sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: sub })
    ] })
  ] }) });
}
function CustomerDetailPage() {
  const params = useParams({ strict: false });
  const navigate = useNavigate();
  const { toast } = useToast();
  const customerId = BigInt(params.id ?? "0");
  const { data: customer, isLoading } = useCustomer(customerId);
  const { data: allOrders = [] } = useOrders();
  const updateStatus = useUpdateCustomerStatus();
  const updateNotes = useUpdateCustomerNotes();
  const [notes, setNotes] = reactExports.useState("");
  const [notesInitialized, setNotesInitialized] = reactExports.useState(false);
  if (!isLoading && customer && !notesInitialized) {
    setNotes(customer.notes || "");
    setNotesInitialized(true);
  }
  const customerOrders = allOrders.filter(
    (o) => o.customerId === customerId
  );
  const totalSpend = customerOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const avgOrder = customerOrders.length > 0 ? totalSpend / customerOrders.length : 0;
  const handleSaveNotes = () => {
    updateNotes.mutate(
      { id: customerId, notes },
      { onSuccess: () => toast({ title: "Notes saved" }) }
    );
  };
  const handleStatusChange = (status) => {
    updateStatus.mutate(
      { id: customerId, status },
      { onSuccess: () => toast({ title: `Status updated to ${status}` }) }
    );
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "customer-detail.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" })
        ] })
      ] })
    ] });
  }
  if (!customer) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20",
        "data-ocid": "customer-detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Customer not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "link",
              onClick: () => navigate({ to: "/admin/customers" }),
              className: "mt-2",
              children: "← Back to Customers"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "customer-detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "gap-1.5 text-muted-foreground hover:text-slate-900 dark:hover:text-white",
          onClick: () => navigate({ to: "/admin/customers" }),
          "data-ocid": "customer-detail.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            " Customers"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: customer.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: customer.email })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatusBadge,
        {
          variant: customer.status === "active" ? "Active" : "destructive",
          children: customer.status
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5",
            "data-ocid": "customer-detail.info_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-[#3B5BDB]" }),
                " Personal Info"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Full Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: customer.name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Email" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium break-all", children: customer.email })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Phone" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: customer.phone || "—" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Member Since" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: formatDate(customer.createdAt) })
                ] }),
                customer.addresses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3" }),
                    " Addresses"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 space-y-1", children: customer.addresses.map((addr, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-muted-foreground bg-muted/50 rounded p-2",
                      children: addr
                    },
                    i
                  )) })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5",
            "data-ocid": "customer-detail.notes_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-slate-900 dark:text-white mb-4", children: "Account Management" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Account Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: customer.status,
                      onValueChange: handleStatusChange,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "h-8 text-sm",
                            "data-ocid": "customer-detail.status_select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "active", children: "Active" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "blocked", children: "Blocked" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "inactive", children: "Inactive" })
                        ] })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Admin Notes" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      value: notes,
                      onChange: (e) => setNotes(e.target.value),
                      placeholder: "Internal notes about this customer…",
                      rows: 3,
                      className: "text-sm resize-none",
                      "data-ocid": "customer-detail.notes_textarea"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      className: "w-full bg-[#3B5BDB] hover:bg-[#3451c7] text-white",
                      onClick: handleSaveNotes,
                      disabled: updateNotes.isPending,
                      "data-ocid": "customer-detail.save_notes_button",
                      children: updateNotes.isPending ? "Saving…" : "Save Notes"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: ShoppingBag,
              label: "Total Orders",
              value: customerOrders.length
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: TrendingUp,
              label: "Total Spend",
              value: `₹${totalSpend.toLocaleString()}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: ChartNoAxesColumn,
              label: "Avg Order",
              value: `₹${avgOrder.toFixed(0)}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { icon: Star, label: "Reviews", value: 0, sub: "Not tracked" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5",
            "data-ocid": "customer-detail.orders_card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 text-[#3B5BDB]" }),
                " Order History",
                /* @__PURE__ */ jsxRuntimeExports.jsxs(StatusBadge, { variant: "outline", className: "ml-auto", children: [
                  customerOrders.length,
                  " orders"
                ] })
              ] }),
              customerOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-center py-10 text-muted-foreground",
                  "data-ocid": "customer-detail.orders_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-8 h-8 mx-auto mb-2 opacity-30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No orders yet" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Order ID" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Date" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Items" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Amount" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: customerOrders.map((order, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  TableRow,
                  {
                    className: "hover:bg-muted/40 transition-colors cursor-pointer",
                    onClick: () => navigate({
                      to: `/admin/orders/${order.id.toString()}`
                    }),
                    "data-ocid": `customer-detail.order.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "font-mono text-xs font-semibold text-[#3B5BDB]", children: [
                        "#ORD-",
                        order.id.toString().padStart(4, "0")
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground", children: formatDate(order.createdAt) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-sm", children: [
                        order.items.length,
                        " item",
                        order.items.length !== 1 ? "s" : ""
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-right font-medium", children: [
                        "₹",
                        order.totalAmount.toLocaleString()
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(OrderStatusBadge, { status: order.paymentStatus }) })
                    ]
                  },
                  order.id.toString()
                )) })
              ] }) })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  CustomerDetailPage as default
};
