import { d as createLucideIcon, o as useNotifications, a4 as useMarkNotificationRead, a5 as useMarkAllNotificationsRead, a6 as useDeleteNotification, j as jsxRuntimeExports } from "./index-BO44T8fc.js";
import { a as SkeletonLoader } from "./SkeletonLoader-CBJ6ssV9.js";
import { B as Bell } from "./bell-tBNNezvI.js";
import { T as Trash2 } from "./trash-2-BnII6gJG.js";
import { S as ShoppingBag } from "./shopping-bag-SX9CdJg2.js";
import { T as TriangleAlert } from "./triangle-alert-CMLuWNCJ.js";
import { S as Star } from "./star-CFvG4o_S.js";
import { T as Tag } from "./tag-DOhLEglR.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode);
function timeAgo(ts) {
  const diffMs = Date.now() - Number(ts) / 1e6;
  const diffMins = Math.floor(diffMs / 6e4);
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return `${Math.floor(diffHrs / 24)}d ago`;
}
function notifIconBg(type) {
  if (type === "new_order")
    return "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400";
  if (type === "payment")
    return "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400";
  if (type === "low_stock")
    return "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400";
  if (type === "review")
    return "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/40 dark:text-yellow-400";
  if (type === "coupon")
    return "bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400";
  return "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400";
}
function NotifIcon({ type }) {
  const cls = "w-5 h-5";
  if (type === "new_order") return /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: cls });
  if (type === "payment") return /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: cls });
  if (type === "low_stock") return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: cls });
  if (type === "review") return /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: cls });
  if (type === "coupon") return /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: cls });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: cls });
}
function NotificationsPage() {
  const { data: notifications = [], isLoading } = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAll = useMarkAllNotificationsRead();
  const deleteNotif = useDeleteNotification();
  const sorted = [...notifications].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt)
  );
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  function handleRowClick(n) {
    if (!n.isRead) markRead.mutate(n.id);
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonLoader, { rows: 8 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "notifications.page", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Notifications" }),
        unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold", children: unreadCount })
      ] }),
      unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "notifications.mark_all_read_button",
          onClick: () => markAll.mutate(),
          disabled: markAll.isPending,
          className: "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { size: 16 }),
            "Mark All as Read"
          ]
        }
      )
    ] }),
    sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "notifications.empty_state",
        className: "flex flex-col items-center justify-center py-20 gap-3 text-slate-400",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 48, strokeWidth: 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-lg", children: "All caught up! No notifications." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: sorted.map((n, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `notifications.item.${idx + 1}`,
        onClick: () => handleRowClick(n),
        className: `flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-colors ${n.isRead ? "bg-white/60 dark:bg-slate-800/60 border border-transparent" : "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `p-2 rounded-lg shrink-0 ${notifIconBg(n.notifType)}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(NotifIcon, { type: n.notifType })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `text-sm ${n.isRead ? "font-normal text-slate-700 dark:text-slate-300" : "font-semibold text-slate-900 dark:text-white"}`,
                children: n.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2", children: n.message }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-slate-400 dark:text-slate-500 mt-1", children: timeAgo(n.createdAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 shrink-0",
              onClick: (e) => e.stopPropagation(),
              children: [
                !n.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-blue-500 shrink-0" }),
                !n.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `notifications.mark_read.${idx + 1}`,
                    onClick: () => markRead.mutate(n.id),
                    className: "text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 font-medium px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors",
                    children: "Mark Read"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `notifications.delete_button.${idx + 1}`,
                    onClick: () => deleteNotif.mutate(n.id),
                    className: "p-1.5 text-slate-400 hover:text-red-500 rounded transition-colors",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                  }
                )
              ]
            }
          )
        ]
      },
      n.id.toString()
    )) })
  ] });
}
export {
  NotificationsPage as default
};
