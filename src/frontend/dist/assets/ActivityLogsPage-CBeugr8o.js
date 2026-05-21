import { d as createLucideIcon, aa as useActivityLogs, r as reactExports, j as jsxRuntimeExports, S as Search } from "./index-BO44T8fc.js";
import { a as SkeletonLoader } from "./SkeletonLoader-CBJ6ssV9.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
];
const Activity = createLucideIcon("activity", __iconNode);
const PAGE_SIZE = 10;
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function Initials({ name }) {
  const parts = name.trim().split(" ");
  const letters = parts.length >= 2 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : name.slice(0, 2);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold uppercase", children: letters.toUpperCase() });
}
function ActivityLogsPage() {
  const { data: logs = [], isLoading } = useActivityLogs();
  const [search, setSearch] = reactExports.useState("");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const filtered = reactExports.useMemo(() => {
    const q = search.toLowerCase();
    return logs.filter((l) => {
      const matchText = !q || l.action.toLowerCase().includes(q) || l.admin.toLowerCase().includes(q);
      const ts = Number(l.timestamp) / 1e6;
      const fromMs = dateFrom ? new Date(dateFrom).getTime() : 0;
      const toMs = dateTo ? new Date(dateTo).getTime() + 864e5 : Number.POSITIVE_INFINITY;
      return matchText && ts >= fromMs && ts <= toMs;
    }).sort((a, b) => Number(b.timestamp) - Number(a.timestamp));
  }, [logs, search, dateFrom, dateTo]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonLoader, { rows: 10 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "activity_logs.page", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Activity Logs" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[200px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 14,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: search,
            onChange: (e) => {
              setSearch(e.target.value);
              setPage(1);
            },
            placeholder: "Search by action or admin...",
            "data-ocid": "activity_logs.search_input",
            className: "w-full pl-8 pr-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "date",
          value: dateFrom,
          onChange: (e) => {
            setDateFrom(e.target.value);
            setPage(1);
          },
          "data-ocid": "activity_logs.date_from.input",
          className: "text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "date",
          value: dateTo,
          onChange: (e) => {
            setDateTo(e.target.value);
            setPage(1);
          },
          "data-ocid": "activity_logs.date_to.input",
          className: "text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300"
        }
      )
    ] }),
    paged.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "activity_logs.empty_state",
        className: "flex flex-col items-center justify-center py-20 gap-3 text-slate-400",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 48, strokeWidth: 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-lg", children: "No activity logs found." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
          "#",
          "Action",
          "Admin",
          "Timestamp",
          "Details",
          "Status"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/80 dark:bg-slate-700/50",
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: paged.map((log, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `activity_logs.item.${(page - 1) * PAGE_SIZE + idx + 1}`,
            className: "hover:bg-slate-50/60 dark:hover:bg-slate-700/30 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-400 border-t border-slate-100 dark:border-slate-700/50", children: (page - 1) * PAGE_SIZE + idx + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-slate-800 dark:text-slate-200 border-t border-slate-100 dark:border-slate-700/50", children: log.action }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-t border-slate-100 dark:border-slate-700/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Initials, { name: log.admin }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-slate-700 dark:text-slate-300", children: log.admin })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700/50 whitespace-nowrap", children: formatDate(log.timestamp) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-700/50 max-w-[200px] truncate", children: log.details }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 border-t border-slate-100 dark:border-slate-700/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", children: "Success" }) })
            ]
          },
          log.id.toString()
        )) })
      ] }) }),
      totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-700/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-slate-500", children: [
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
            "button",
            {
              type: "button",
              "data-ocid": "activity_logs.pagination_prev",
              disabled: page === 1,
              onClick: () => setPage((p) => p - 1),
              className: "px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors",
              children: "Previous"
            }
          ),
          Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `activity_logs.page.${p}`,
                onClick: () => setPage(p),
                className: `px-3 py-1.5 text-xs rounded-lg border transition-colors ${page === p ? "bg-blue-600 text-white border-blue-600" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 hover:bg-slate-50"}`,
                children: p
              },
              p
            )
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "activity_logs.pagination_next",
              disabled: page === totalPages,
              onClick: () => setPage((p) => p + 1),
              className: "px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-50 transition-colors",
              children: "Next"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  ActivityLogsPage as default
};
