import { a7 as useSettings, a8 as useUpdateSettings, a9 as useChangeAdminPassword, i as useThemeStore, r as reactExports, j as jsxRuntimeExports } from "./index-CC9gGGVM.js";
import { L as Label } from "./label-QuBmrC3L.js";
import { S as Switch } from "./switch-BRDtVLn0.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-kMIRzOwk.js";
import { u as useToast } from "./use-toast-CL9iLCyd.js";
import { u as useForm } from "./index.esm-CO2OrmUP.js";
import "./index-CRkggKHR.js";
import "./utils-DhysG-PH.js";
import "./clsx-DgYk2OaC.js";
import "./index-HsX4rjlm.js";
import "./index-CFQRCotV.js";
import "./index-PXUuki41.js";
import "./index-Cxr4w6Gd.js";
import "./index-BbWi0-cc.js";
const inputCls = "w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed";
function SectionCard({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold text-slate-900 dark:text-white", children: title }),
    children
  ] });
}
function FieldRow({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider", children: label }),
    children
  ] });
}
const PALETTE = [
  { name: "Royal Blue", hex: "#3B5BDB" },
  { name: "Midnight", hex: "#0F172A" },
  { name: "Slate Dark", hex: "#1E293B" },
  { name: "Soft White", hex: "#F8FAFC" }
];
function SettingsPage() {
  const { data: settings } = useSettings();
  const updateSettings = useUpdateSettings();
  const changePwd = useChangeAdminPassword();
  const { isDark, toggle } = useThemeStore();
  const { toast } = useToast();
  const [pwdError, setPwdError] = reactExports.useState("");
  const [backupFile, setBackupFile] = reactExports.useState(null);
  const storeForm = useForm({
    values: {
      storeName: (settings == null ? void 0 : settings.storeName) ?? "",
      storeAddress: (settings == null ? void 0 : settings.storeAddress) ?? "",
      contactEmail: (settings == null ? void 0 : settings.contactEmail) ?? "",
      contactPhone: (settings == null ? void 0 : settings.contactPhone) ?? ""
    }
  });
  const seoForm = useForm({
    values: {
      seoTitle: (settings == null ? void 0 : settings.seoTitle) ?? "",
      seoDesc: (settings == null ? void 0 : settings.seoDesc) ?? "",
      seoKeywords: (settings == null ? void 0 : settings.seoKeywords) ?? ""
    }
  });
  const pwdForm = useForm();
  function buildInput(overrides) {
    return {
      storeName: (settings == null ? void 0 : settings.storeName) ?? "",
      storeAddress: (settings == null ? void 0 : settings.storeAddress) ?? "",
      contactEmail: (settings == null ? void 0 : settings.contactEmail) ?? "",
      contactPhone: (settings == null ? void 0 : settings.contactPhone) ?? "",
      seoTitle: (settings == null ? void 0 : settings.seoTitle) ?? "",
      seoDesc: (settings == null ? void 0 : settings.seoDesc) ?? "",
      seoKeywords: (settings == null ? void 0 : settings.seoKeywords) ?? "",
      sessionTimeout: (settings == null ? void 0 : settings.sessionTimeout) ?? 15n,
      ...overrides
    };
  }
  async function onSaveStore(data) {
    try {
      await updateSettings.mutateAsync(buildInput(data));
      toast({ title: "Store settings saved" });
    } catch {
      toast({ title: "Failed to save", variant: "destructive" });
    }
  }
  async function onSaveSeo(data) {
    try {
      await updateSettings.mutateAsync(buildInput(data));
      toast({ title: "SEO settings saved" });
    } catch {
      toast({ title: "Failed to save", variant: "destructive" });
    }
  }
  async function onChangePwd(data) {
    setPwdError("");
    if (data.newPassword !== data.confirmPassword) {
      setPwdError("New passwords do not match.");
      return;
    }
    const res = await changePwd.mutateAsync({
      oldPwd: data.currentPassword,
      newPwd: data.newPassword
    });
    if (res.__kind__ === "ok") {
      toast({ title: "Password changed successfully" });
      pwdForm.reset();
    } else {
      toast({ title: res.err, variant: "destructive" });
    }
  }
  function handleExportData() {
    const payload = {
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      settings: settings ?? {},
      note: "SUNDAYS backup"
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sundays-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "settings.page", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Settings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "store", "data-ocid": "settings.tabs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsList, { className: "flex-wrap h-auto bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700", children: ["store", "seo", "theme", "security", "backup"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        TabsTrigger,
        {
          value: t,
          "data-ocid": `settings.${t}.tab`,
          className: "capitalize",
          children: t === "seo" ? "SEO" : t.charAt(0).toUpperCase() + t.slice(1)
        },
        t
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "store", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Store Information", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: storeForm.handleSubmit(onSaveStore),
          className: "space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Store Name", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ...storeForm.register("storeName"),
                  className: inputCls,
                  "data-ocid": "settings.store_name.input"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Contact Email", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ...storeForm.register("contactEmail"),
                  className: inputCls,
                  "data-ocid": "settings.contact_email.input"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Contact Phone", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ...storeForm.register("contactPhone"),
                  className: inputCls,
                  "data-ocid": "settings.contact_phone.input"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Store Address", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                ...storeForm.register("storeAddress"),
                rows: 3,
                className: inputCls,
                "data-ocid": "settings.store_address.textarea"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                "data-ocid": "settings.store.submit_button",
                disabled: updateSettings.isPending,
                className: "px-5 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60",
                children: updateSettings.isPending ? "Saving..." : "Save Changes"
              }
            ) })
          ]
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "seo", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "SEO Settings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: seoForm.handleSubmit(onSaveSeo),
          className: "space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "SEO Title", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ...seoForm.register("seoTitle"),
                className: inputCls,
                "data-ocid": "settings.seo_title.input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Meta Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                ...seoForm.register("seoDesc"),
                rows: 3,
                className: inputCls,
                "data-ocid": "settings.seo_desc.textarea"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Keywords", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ...seoForm.register("seoKeywords"),
                className: inputCls,
                "data-ocid": "settings.seo_keywords.input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                "data-ocid": "settings.seo.submit_button",
                disabled: updateSettings.isPending,
                className: "px-5 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60",
                children: updateSettings.isPending ? "Saving..." : "Save SEO"
              }
            ) })
          ]
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "theme", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { title: "Theme & Appearance", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-slate-800 dark:text-slate-200", children: "Dark Mode" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: "Toggle between light and dark theme" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              id: "theme-toggle",
              "data-ocid": "settings.theme.toggle",
              checked: isDark,
              onCheckedChange: toggle
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider", children: "Color Palette" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 flex-wrap", children: PALETTE.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-10 h-10 rounded-lg shadow border border-white/20",
                style: { backgroundColor: c.hex }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-slate-500 dark:text-slate-400", children: c.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-slate-400", children: c.hex })
          ] }, c.hex)) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "security", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Change Admin Password", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: pwdForm.handleSubmit(onChangePwd),
          className: "space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Current Password", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "password",
                ...pwdForm.register("currentPassword", { required: true }),
                className: inputCls,
                "data-ocid": "settings.current_password.input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "New Password", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "password",
                ...pwdForm.register("newPassword", {
                  required: true,
                  minLength: 6
                }),
                className: inputCls,
                "data-ocid": "settings.new_password.input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Confirm New Password", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "password",
                ...pwdForm.register("confirmPassword", { required: true }),
                className: inputCls,
                "data-ocid": "settings.confirm_password.input"
              }
            ) }),
            pwdError && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                "data-ocid": "settings.pwd.error_state",
                className: "text-sm text-red-500",
                children: pwdError
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                "data-ocid": "settings.security.submit_button",
                disabled: changePwd.isPending,
                className: "px-5 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60",
                children: changePwd.isPending ? "Updating..." : "Update Password"
              }
            ) })
          ]
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "backup", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(SectionCard, { title: "Backup & Restore", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-700", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-slate-800 dark:text-slate-200", children: "Export All Data" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: "Download a full JSON backup of your store data" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "settings.backup.export_button",
              onClick: handleExportData,
              className: "px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors",
              children: "Export JSON"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-lg border border-slate-200 dark:border-slate-700 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-slate-800 dark:text-slate-200", children: "Import Data" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "file",
              accept: ".json",
              "data-ocid": "settings.backup.import_button",
              onChange: (e) => {
                var _a, _b;
                return setBackupFile(((_b = (_a = e.target.files) == null ? void 0 : _a[0]) == null ? void 0 : _b.name) ?? null);
              },
              className: "block w-full text-sm text-slate-600 dark:text-slate-400 file:mr-3 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 dark:file:bg-blue-900/30 dark:file:text-blue-400 hover:file:bg-blue-100 transition-colors"
            }
          ),
          backupFile && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-slate-500", children: backupFile }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/40 rounded px-3 py-2", children: "Import not yet supported. Please contact support for data restoration." })
        ] })
      ] }) })
    ] })
  ] });
}
export {
  SettingsPage as default
};
