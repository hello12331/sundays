import { r as reactExports, j as jsxRuntimeExports } from "./index-CC9gGGVM.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-kMIRzOwk.js";
import { D as Download } from "./download-DNZjHkxJ.js";
import { P as Printer } from "./printer-fvNBCKMY.js";
import "./index-HsX4rjlm.js";
import "./utils-DhysG-PH.js";
import "./clsx-DgYk2OaC.js";
import "./index-PXUuki41.js";
import "./index-Cxr4w6Gd.js";
function exportCSV(headers, rows, filename) {
  const lines = [headers.join(","), ...rows.map((r) => r.join(","))];
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
function StatCard({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-slate-900 dark:text-white mt-1", children: value })
  ] });
}
function TableWrap({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "w-full text-sm", children }) }) });
}
function Th({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/80 dark:bg-slate-700/50", children });
}
function Td({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-700 dark:text-slate-300 border-t border-slate-100 dark:border-slate-700/50", children });
}
const SALES_DATA = [];
const REV_DATA = [];
const INV_DATA = [];
const COUPON_DATA = [];
function ReportsPage() {
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "reports.page", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Reports" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "date",
            value: dateFrom,
            onChange: (e) => setDateFrom(e.target.value),
            "data-ocid": "reports.date_from.input",
            className: "text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-400 text-sm", children: "to" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "date",
            value: dateTo,
            onChange: (e) => setDateTo(e.target.value),
            "data-ocid": "reports.date_to.input",
            className: "text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "sales", "data-ocid": "reports.tabs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "sales", "data-ocid": "reports.sales.tab", children: "Sales" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "revenue", "data-ocid": "reports.revenue.tab", children: "Revenue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "inventory", "data-ocid": "reports.inventory.tab", children: "Inventory" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "coupons", "data-ocid": "reports.coupons.tab", children: "Coupons" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "sales", className: "space-y-4 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Sales", value: "₹0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Orders", value: "0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Avg Order Value", value: "₹0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "reports.sales.export_button",
              onClick: () => exportCSV(
                ["Date", "Orders", "Revenue", "Avg Order", "Top Product"],
                SALES_DATA.map((r) => [
                  r.month,
                  r.orders,
                  r.revenue,
                  r.avg,
                  r.top
                ]),
                "sales-report.csv"
              ),
              className: "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
                " Export CSV"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "reports.sales.print_button",
              onClick: () => window.print(),
              className: "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14 }),
                " Print"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableWrap, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Orders" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Revenue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Avg Order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Top Product" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: SALES_DATA.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 5,
              className: "px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500",
              children: "No sales data yet."
            }
          ) }) : SALES_DATA.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `reports.sales.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.month }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.orders }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { children: [
                  "₹",
                  r.revenue.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { children: [
                  "₹",
                  r.avg.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.top })
              ]
            },
            `sales-${i}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "revenue", className: "space-y-4 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Gross Revenue", value: "₹0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Net Revenue", value: "₹0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Tax", value: "₹0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "reports.revenue.export_button",
            onClick: () => exportCSV(
              ["Month", "Gross", "Tax", "Shipping", "Net"],
              REV_DATA.map((r) => [
                r.month,
                r.gross,
                r.tax,
                r.shipping,
                r.net
              ]),
              "revenue-report.csv"
            ),
            className: "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
              " Export CSV"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableWrap, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Month" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Gross" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Tax" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Shipping" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Net" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: REV_DATA.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 5,
              className: "px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500",
              children: "No revenue data yet — revenue will appear here once orders are placed."
            }
          ) }) : REV_DATA.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `reports.revenue.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.month }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { children: [
                  "₹",
                  r.gross.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { children: [
                  "₹",
                  r.tax.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { children: [
                  "₹",
                  r.shipping.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { children: [
                  "₹",
                  r.net.toLocaleString("en-IN")
                ] })
              ]
            },
            `rev-${i}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "inventory", className: "space-y-4 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total SKUs", value: "0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Low Stock", value: "0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Out of Stock", value: "0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "reports.inventory.export_button",
            onClick: () => exportCSV(
              [
                "Product",
                "Category",
                "Stock",
                "Reserved",
                "Available",
                "Status"
              ],
              INV_DATA.map((r) => [
                r.name,
                r.cat,
                r.stock,
                r.reserved,
                r.avail,
                r.status
              ]),
              "inventory-report.csv"
            ),
            className: "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
              " Export CSV"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableWrap, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Product" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Stock" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Reserved" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Available" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Status" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: INV_DATA.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 6,
              className: "px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500",
              children: "No inventory data yet — products will appear here once stock is tracked."
            }
          ) }) : INV_DATA.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `reports.inventory.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.cat }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.stock }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.reserved }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.avail }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `px-2 py-0.5 rounded-full text-xs font-medium ${r.status === "Low Stock" ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"}`,
                    children: r.status
                  }
                ) })
              ]
            },
            `inv-${i}`
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "coupons", className: "space-y-4 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Active Coupons", value: "0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Total Discounts Given", value: "₹0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { label: "Most Used", value: "—" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "reports.coupons.export_button",
            onClick: () => exportCSV(
              ["Code", "Type", "Used", "Savings", "Expiry", "Status"],
              COUPON_DATA.map((r) => [
                r.code,
                r.type,
                r.used,
                r.savings,
                r.expiry,
                r.status
              ]),
              "coupon-report.csv"
            ),
            className: "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
              " Export CSV"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TableWrap, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Code" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Used" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Savings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Expiry" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Th, { children: "Status" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: COUPON_DATA.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 6,
              className: "px-4 py-10 text-center text-sm text-slate-400 dark:text-slate-500",
              children: "No coupon usage data yet."
            }
          ) }) : COUPON_DATA.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `reports.coupons.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold", children: r.code }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.type }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.used }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Td, { children: [
                  "₹",
                  r.savings.toLocaleString("en-IN")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: r.expiry }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Td, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", children: r.status }) })
              ]
            },
            `coupon-${i}`
          )) })
        ] })
      ] })
    ] })
  ] });
}
export {
  ReportsPage as default
};
