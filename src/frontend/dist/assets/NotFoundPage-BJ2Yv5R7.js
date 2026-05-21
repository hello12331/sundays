import { g as useNavigate, j as jsxRuntimeExports } from "./index-CC9gGGVM.js";
function NotFoundPage() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4",
      "data-ocid": "notfound.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-8xl font-black text-blue-600/20 dark:text-blue-400/20 select-none", children: "404" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white mt-2", children: "Page Not Found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-500 dark:text-slate-400 mt-2 mb-6", children: "The page you're looking for doesn't exist." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: "/" }),
            className: "px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-colors",
            "data-ocid": "notfound.primary_button",
            children: "Back to Dashboard"
          }
        )
      ] })
    }
  );
}
export {
  NotFoundPage as default
};
