import { q as useCustomers, n as useOrders, g as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-BO44T8fc.js";
import { S as StatusBadge } from "./StatusBadge-CO9MgQsZ.js";
import { S as Skeleton, B as Button } from "./skeleton-CK2c2xlN.js";
import { I as Input } from "./input-zUxMP7Gj.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C9S2PC7u.js";
import { U as Users } from "./users-DM2pBqnL.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-5EYEdd7s.js";
import "./index-BrjqR_sy.js";
import "./utils-CsKD3u3Z.js";
import "./clsx-DgYk2OaC.js";
const formatDate = (ts) => new Date(Number(ts)).toLocaleDateString();
const PAGE_SIZE = 10;
function getInitials(name) {
  return name.split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}
function customerStats(customerId, orders) {
  const customerOrders = orders.filter((o) => o.customerId === customerId);
  const totalSpend = customerOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  return { orderCount: customerOrders.length, totalSpend };
}
function CustomerStatusBadge({ status }) {
  if (status === "active")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "Active", children: "Active" });
  if (status === "blocked")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "destructive", children: "Blocked" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "outline", children: status });
}
function CustomersPage() {
  const { data: customers = [], isLoading: loadingCustomers } = useCustomers();
  const { data: orders = [], isLoading: loadingOrders } = useOrders();
  const navigate = useNavigate();
  const [search, setSearch] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const filtered = customers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const isLoading = loadingCustomers || loadingOrders;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "customers.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Customers" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
        customers.length,
        " total customers"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search by name, email or phone…",
          value: search,
          onChange: (e) => {
            setSearch(e.target.value);
            setPage(1);
          },
          className: "max-w-sm",
          "data-ocid": "customers.search_input"
        }
      ) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 text-muted-foreground",
          "data-ocid": "customers.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: search ? "No customers match your search" : "No customers yet" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Customer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Orders" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Total Spend" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Joined" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, {})
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: paginated.map((customer, idx) => {
            const { orderCount, totalSpend } = customerStats(
              customer.id,
              orders
            );
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TableRow,
              {
                className: "hover:bg-muted/40 transition-colors cursor-pointer",
                "data-ocid": `customers.item.${(page - 1) * PAGE_SIZE + idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 flex items-center justify-center font-semibold text-sm flex-shrink-0", children: getInitials(customer.name) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-sm text-slate-900 dark:text-white truncate", children: customer.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate", children: customer.email })
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground", children: customer.phone || "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-medium", children: orderCount }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-right font-medium", children: [
                    "₹",
                    totalSpend.toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomerStatusBadge, { status: customer.status }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground", children: formatDate(customer.createdAt) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: "outline",
                      className: "h-7 text-xs",
                      onClick: () => navigate({
                        to: `/admin/customers/${customer.id.toString()}`
                      }),
                      "data-ocid": `customers.view_button.${(page - 1) * PAGE_SIZE + idx + 1}`,
                      children: "View"
                    }
                  ) })
                ]
              },
              customer.id.toString()
            );
          }) })
        ] }) }),
        totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Showing ",
            (page - 1) * PAGE_SIZE + 1,
            "–",
            Math.min(page * PAGE_SIZE, filtered.length),
            " of",
            " ",
            filtered.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                disabled: page === 1,
                onClick: () => setPage((p) => p - 1),
                "data-ocid": "customers.pagination_prev",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                disabled: page === totalPages,
                onClick: () => setPage((p) => p + 1),
                "data-ocid": "customers.pagination_next",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  CustomersPage as default
};
