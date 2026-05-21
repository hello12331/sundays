import { j as jsxRuntimeExports } from "./index-CC9gGGVM.js";
function SkeletonLoader({
  rows = 5,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `space-y-3 ${className}`,
      "aria-busy": "true",
      "aria-label": "Loading",
      children: Array.from({ length: rows }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-10 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse",
          style: { opacity: 1 - i * 0.12 }
        },
        `skeleton-${i}`
      ))
    }
  );
}
function SkeletonCard({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-5 ${className}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-1/3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-1/2 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-2/3 bg-slate-100 dark:bg-slate-700/60 rounded animate-pulse" })
      ]
    }
  );
}
export {
  SkeletonCard as S,
  SkeletonLoader as a
};
