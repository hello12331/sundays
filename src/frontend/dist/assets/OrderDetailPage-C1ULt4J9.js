import { d as createLucideIcon, E as useParams, g as useNavigate, F as useOrder, G as useUpdateOrderStatus, H as useUpdateOrderNotes, D as useDeleteOrder, r as reactExports, j as jsxRuntimeExports, P as Package, I as CircleX } from "./index-CC9gGGVM.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-BRUCUj9T.js";
import { S as Skeleton, B as Button } from "./skeleton-SBAK2b1j.js";
import { L as Label } from "./label-QuBmrC3L.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-i0amdX5Z.js";
import { T as Textarea } from "./textarea-C--ttY75.js";
import { u as useToast } from "./use-toast-CL9iLCyd.js";
import { A as ArrowLeft } from "./arrow-left-BpECSyyC.js";
import { P as Printer } from "./printer-fvNBCKMY.js";
import { T as Trash2 } from "./trash-2-B-oDWXQD.js";
import { U as User } from "./user-DxA8rM6_.js";
import { M as MapPin } from "./map-pin-riB4JoVM.js";
import { C as CircleCheck } from "./circle-check-nJsWwAfi.js";
import "./index-HsX4rjlm.js";
import "./utils-DhysG-PH.js";
import "./clsx-DgYk2OaC.js";
import "./index-Ch3g4NAu.js";
import "./index-Cxr4w6Gd.js";
import "./index-CRkggKHR.js";
import "./index-PXUuki41.js";
import "./index-CFQRCotV.js";
import "./chevron-up-A4pRb8pj.js";
import "./index-BbWi0-cc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z", key: "qazsjp" }],
  ["path", { d: "M15 3v4a2 2 0 0 0 2 2h4", key: "40519r" }]
];
const StickyNote = createLucideIcon("sticky-note", __iconNode);
const ORDER_STATUSES = [
  "Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered",
  "Failed",
  "Cancelled"
];
const TIMELINE_STEPS = [
  "Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered"
];
const statusColors = {
  Pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-300",
  Paid: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-300",
  Processing: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-300",
  Shipped: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 border-purple-300",
  Delivered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-300",
  Failed: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-300",
  Cancelled: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400 border-gray-300"
};
function SectionCard({
  icon: Icon,
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-sm overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-5 py-4 border-b border-border bg-muted/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: title })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5", children })
  ] });
}
function OrderTimeline({ status }) {
  const isStopped = status === "Failed" || status === "Cancelled";
  const currentIdx = TIMELINE_STEPS.indexOf(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center w-full", children: [
    TIMELINE_STEPS.map((step, i) => {
      const isDone = !isStopped && i <= currentIdx;
      const isActive = !isStopped && i === currentIdx;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1 last:flex-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${isDone ? "bg-primary border-primary" : "bg-muted border-border"} ${isActive ? "ring-2 ring-primary/30 ring-offset-1" : ""}`,
              children: isDone ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-4 w-4 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-[10px] font-medium whitespace-nowrap ${isDone ? "text-primary" : "text-muted-foreground"}`,
              children: step
            }
          )
        ] }),
        i < TIMELINE_STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex-1 h-0.5 mb-5 ${!isStopped && i < currentIdx ? "bg-primary" : "bg-border"}`
          }
        )
      ] }, step);
    }),
    isStopped && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-4 flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-5 w-5 text-destructive" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-destructive", children: status })
    ] })
  ] });
}
function OrderDetailPage() {
  const params = useParams({ strict: false });
  const navigate = useNavigate();
  const { toast } = useToast();
  const orderId = params.id ? BigInt(params.id) : BigInt(0);
  const { data: order, isLoading } = useOrder(orderId);
  const updateStatus = useUpdateOrderStatus();
  const updateNotes = useUpdateOrderNotes();
  const deleteOrder = useDeleteOrder();
  const [selectedStatus, setSelectedStatus] = reactExports.useState("");
  const [adminNotes, setAdminNotes] = reactExports.useState("");
  const [showDeleteDialog, setShowDeleteDialog] = reactExports.useState(false);
  reactExports.useEffect(() => {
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
        onError: () => toast({ title: "Update failed", variant: "destructive" })
      }
    );
  }
  function handleSaveNotes() {
    updateNotes.mutate(
      { id: orderId, adminNotes },
      {
        onSuccess: () => toast({ title: "Admin notes saved" }),
        onError: () => toast({ title: "Save failed", variant: "destructive" })
      }
    );
  }
  function handleDelete() {
    deleteOrder.mutate(orderId, {
      onSuccess: () => {
        toast({ title: "Order deleted" });
        navigate({ to: "/admin/orders" });
      },
      onError: () => toast({ title: "Delete failed", variant: "destructive" })
    });
  }
  const subtotal = order ? order.items.reduce((s, item) => s + item.price * Number(item.qty), 0) : 0;
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-48 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }, i)) })
    ] });
  }
  if (!order) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-4",
        "data-ocid": "order-detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-16 w-16 text-muted-foreground opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Order not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({ to: "/admin/orders" }),
              children: "Back to Orders"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @media print {
          body > * { display: none !important; }
          #print-invoice { display: block !important; position: static !important; }
          .no-print { display: none !important; }
        }
        #print-invoice { display: none; }
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        id: "print-invoice",
        style: {
          fontFamily: "Inter, system-ui, sans-serif",
          padding: 40,
          maxWidth: 760,
          margin: "0 auto",
          color: "#1a1a1a"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                borderBottom: "3px solid #C8A55B",
                paddingBottom: 20,
                marginBottom: 28
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h1",
                    {
                      style: {
                        fontSize: 32,
                        fontWeight: 800,
                        color: "#C8A55B",
                        letterSpacing: "0.12em",
                        fontFamily: "Georgia, serif",
                        margin: 0
                      },
                      children: "SUNDAYS"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontSize: 11,
                        color: "#666",
                        margin: "4px 0 0",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase"
                      },
                      children: "Hyderabad Handcrafted Cookie"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "right" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontSize: 18,
                        fontWeight: 700,
                        margin: 0,
                        color: "#1a1a1a"
                      },
                      children: "INVOICE"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      style: {
                        fontSize: 13,
                        color: "#C8A55B",
                        fontWeight: 600,
                        margin: "4px 0 0"
                      },
                      children: [
                        "#",
                        (Number(order.id) + 100).toString()
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: 11, color: "#666", margin: "2px 0 0" }, children: new Date(Number(order.createdAt)).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                  }) })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "flex",
                gap: 12,
                marginBottom: 24,
                flexWrap: "wrap"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      background: "#f7f7f7",
                      borderRadius: 6,
                      padding: "6px 14px",
                      fontSize: 11
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Order ID: " }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600 }, children: [
                        "#",
                        order.id.toString()
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      background: "#f7f7f7",
                      borderRadius: 6,
                      padding: "6px 14px",
                      fontSize: 11
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#888" }, children: "Payment: " }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontWeight: 600,
                            color: order.paymentStatus === "Paid" ? "#16a34a" : order.paymentStatus === "Failed" ? "#dc2626" : "#ca8a04"
                          },
                          children: order.paymentStatus
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
                marginBottom: 28
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      background: "#fafafa",
                      borderRadius: 8,
                      padding: "14px 16px",
                      border: "1px solid #eee"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          style: {
                            fontSize: 10,
                            fontWeight: 700,
                            color: "#C8A55B",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                            margin: "0 0 8px"
                          },
                          children: "Bill To"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontWeight: 700, margin: "0 0 3px", fontSize: 13 }, children: order.customerName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: 12, color: "#555", margin: "0 0 2px" }, children: order.customerEmail }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: 12, color: "#555", margin: 0 }, children: order.customerPhone })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      background: "#fafafa",
                      borderRadius: 8,
                      padding: "14px 16px",
                      border: "1px solid #eee"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          style: {
                            fontSize: 10,
                            fontWeight: 700,
                            color: "#C8A55B",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                            margin: "0 0 8px"
                          },
                          children: "Delivery Address"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          style: {
                            fontSize: 12,
                            color: "#555",
                            margin: 0,
                            whiteSpace: "pre-wrap",
                            lineHeight: 1.6
                          },
                          children: order.shippingAddress
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "table",
            {
              style: { width: "100%", borderCollapse: "collapse", marginBottom: 0 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { background: "#C8A55B" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      style: {
                        textAlign: "left",
                        padding: "9px 12px",
                        fontSize: 11,
                        color: "#fff",
                        fontWeight: 700,
                        letterSpacing: "0.04em"
                      },
                      children: "ITEM"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      style: {
                        textAlign: "center",
                        padding: "9px 12px",
                        fontSize: 11,
                        color: "#fff",
                        fontWeight: 700
                      },
                      children: "QTY"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      style: {
                        textAlign: "right",
                        padding: "9px 12px",
                        fontSize: 11,
                        color: "#fff",
                        fontWeight: 700
                      },
                      children: "UNIT PRICE"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      style: {
                        textAlign: "right",
                        padding: "9px 12px",
                        fontSize: 11,
                        color: "#fff",
                        fontWeight: 700
                      },
                      children: "TOTAL"
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    style: {
                      borderBottom: "1px solid #eee",
                      background: i % 2 === 0 ? "#fff" : "#fafafa"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          style: { padding: "9px 12px", fontSize: 12, fontWeight: 500 },
                          children: item.productName
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          style: {
                            padding: "9px 12px",
                            fontSize: 12,
                            textAlign: "center",
                            color: "#555"
                          },
                          children: item.qty.toString()
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "td",
                        {
                          style: {
                            padding: "9px 12px",
                            fontSize: 12,
                            textAlign: "right",
                            color: "#555"
                          },
                          children: [
                            "₹",
                            item.price.toFixed(2)
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "td",
                        {
                          style: {
                            padding: "9px 12px",
                            fontSize: 12,
                            textAlign: "right",
                            fontWeight: 600
                          },
                          children: [
                            "₹",
                            (item.price * Number(item.qty)).toFixed(2)
                          ]
                        }
                      )
                    ]
                  },
                  i
                )) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: { borderTop: "2px solid #eee", paddingTop: 12, marginTop: 0 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { style: { width: "100%", borderCollapse: "collapse" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      style: {
                        padding: "4px 12px",
                        textAlign: "right",
                        fontSize: 12,
                        color: "#666"
                      },
                      colSpan: 3,
                      children: "Subtotal"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "td",
                    {
                      style: {
                        padding: "4px 12px",
                        textAlign: "right",
                        fontSize: 12,
                        width: 110
                      },
                      children: [
                        "₹",
                        subtotal.toFixed(2)
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      style: {
                        padding: "4px 12px",
                        textAlign: "right",
                        fontSize: 12,
                        color: "#666"
                      },
                      colSpan: 3,
                      children: "Delivery Charge"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      style: {
                        padding: "4px 12px",
                        textAlign: "right",
                        fontSize: 12
                      },
                      children: order.shippingCharge === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#16a34a", fontWeight: 600 }, children: "FREE" }) : `₹${order.shippingCharge.toFixed(2)}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { style: { borderTop: "2px solid #C8A55B" }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      style: {
                        padding: "10px 12px",
                        textAlign: "right",
                        fontSize: 14,
                        fontWeight: 800
                      },
                      colSpan: 3,
                      children: "GRAND TOTAL"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "td",
                    {
                      style: {
                        padding: "10px 12px",
                        textAlign: "right",
                        fontSize: 15,
                        fontWeight: 800,
                        color: "#C8A55B"
                      },
                      children: [
                        "₹",
                        order.totalAmount.toFixed(2)
                      ]
                    }
                  )
                ] })
              ] }) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                marginTop: 36,
                borderTop: "1px solid #eee",
                paddingTop: 16,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#C8A55B",
                        letterSpacing: "0.08em",
                        margin: 0
                      },
                      children: "SUNDAYS"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: 10, color: "#888", margin: "2px 0 0" }, children: "Hyderabad Handcrafted Cookie • 100% Eggless" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { fontSize: 10, color: "#aaa", margin: 0 }, children: "Thank you for your order! 🍪" })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "order-detail.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 no-print", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => navigate({ to: "/admin/orders" }),
              "data-ocid": "order-detail.back_link",
              className: "gap-2 text-muted-foreground hover:text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "Orders"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-bold text-foreground", children: [
            "Order #",
            (Number(order.id) + 100).toString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusColors[order.paymentStatus] ?? statusColors["Pending"]}`,
              children: order.paymentStatus
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => window.print(),
              className: "gap-2",
              "data-ocid": "order-detail.print_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4" }),
                "Print Invoice"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setShowDeleteDialog(true),
              className: "gap-2 border-destructive text-destructive hover:bg-destructive/10",
              "data-ocid": "order-detail.delete_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }),
                "Delete"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { icon: User, title: "Customer Information", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "space-y-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: "Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-medium text-foreground", children: order.customerName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: "Email" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-medium text-foreground break-all", children: order.customerEmail })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground", children: "Phone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-medium text-foreground", children: order.customerPhone })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("dt", { className: "text-muted-foreground mb-1 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
                "Shipping Address"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-foreground text-xs leading-relaxed whitespace-pre-wrap", children: order.shippingAddress })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { icon: Package, title: "Order Items", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 text-muted-foreground font-medium", children: "Product" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center pb-2 text-muted-foreground font-medium", children: "Qty" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-2 text-muted-foreground font-medium", children: "Price" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-2 text-muted-foreground font-medium", children: "Total" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: order.items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-2 font-medium text-foreground", children: item.productName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 text-center text-muted-foreground", children: item.qty.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 text-right text-muted-foreground", children: [
                "\\u20b9",
                item.price.toFixed(2)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 text-right font-medium", children: [
                "\\u20b9",
                (item.price * Number(item.qty)).toFixed(2)
              ] })
            ] }, i)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("tfoot", { className: "border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 3,
                    className: "pt-2 pr-2 text-right text-muted-foreground text-xs",
                    children: "Subtotal"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "pt-2 text-right text-sm", children: [
                  "\\u20b9",
                  subtotal.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 3,
                    className: "pr-2 text-right text-muted-foreground text-xs",
                    children: "Shipping"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "text-right text-sm", children: [
                  "\\u20b9",
                  order.shippingCharge.toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 3,
                    className: "pt-2 pr-2 text-right font-semibold",
                    children: "Total"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "pt-2 text-right font-bold text-primary text-base", children: [
                  "\\u20b9",
                  order.totalAmount.toFixed(2)
                ] })
              ] })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { icon: CircleCheck, title: "Order Timeline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OrderTimeline, { status: order.paymentStatus }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { icon: CircleCheck, title: "Order Status", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: selectedStatus,
                onValueChange: setSelectedStatus,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "order-detail.status.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ORDER_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s)) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full bg-primary hover:bg-primary/90",
                onClick: handleUpdateStatus,
                disabled: updateStatus.isPending,
                "data-ocid": "order-detail.update_status.submit_button",
                children: updateStatus.isPending ? "Updating…" : "Update Status"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { icon: StickyNote, title: "Notes", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium text-muted-foreground mb-1 block", children: "Admin Notes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  rows: 3,
                  value: adminNotes,
                  onChange: (e) => setAdminNotes(e.target.value),
                  placeholder: "Internal notes about this order\\u2026",
                  "data-ocid": "order-detail.admin_notes.textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "w-full bg-primary hover:bg-primary/90",
                onClick: handleSaveNotes,
                disabled: updateNotes.isPending,
                "data-ocid": "order-detail.save_notes.submit_button",
                children: updateNotes.isPending ? "Saving…" : "Save Notes"
              }
            ),
            order.customerNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1", children: "Customer Notes (read-only)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground bg-muted/40 rounded-lg p-3 leading-relaxed", children: order.customerNotes })
            ] })
          ] }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: showDeleteDialog, onOpenChange: setShowDeleteDialog, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "order-detail.delete.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
          "Delete Order #",
          (Number(order.id) + 100).toString(),
          "?"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action is permanent and cannot be reversed. All order data will be lost." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "order-detail.delete.cancel_button", children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDialogAction,
          {
            onClick: handleDelete,
            className: "bg-destructive hover:bg-destructive/90 text-destructive-foreground",
            "data-ocid": "order-detail.delete.confirm_button",
            children: "Delete Order"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  OrderDetailPage as default
};
