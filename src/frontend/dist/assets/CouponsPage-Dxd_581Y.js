import { U as useCoupons, V as useDeleteCoupon, W as useToggleCoupon, r as reactExports, j as jsxRuntimeExports, X as useCreateCoupon, Y as useUpdateCoupon } from "./index-BO44T8fc.js";
import { A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-Ciqsd2Cx.js";
import { B as Button, S as Skeleton } from "./skeleton-CK2c2xlN.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CqyeJIWc.js";
import { I as Input } from "./input-zUxMP7Gj.js";
import { L as Label } from "./label-C2zpo0H3.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CAuTG9A-.js";
import { S as Switch } from "./switch-BJRREj36.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C9S2PC7u.js";
import { u as useToast } from "./use-toast-CW3I0Trt.js";
import { u as useForm } from "./index.esm-D5m3GBlo.js";
import { P as Plus } from "./plus-Bz_rjb_G.js";
import { T as Tag } from "./tag-DOhLEglR.js";
import { P as Pencil } from "./pencil-DcHTJ9dB.js";
import { T as Trash2 } from "./trash-2-BnII6gJG.js";
import "./index-BEDqZYOP.js";
import "./utils-CsKD3u3Z.js";
import "./clsx-DgYk2OaC.js";
import "./index-BwCPD_qH.js";
import "./index-DwrhSv3u.js";
import "./index-BrjqR_sy.js";
import "./x-U2fWvOQS.js";
import "./index-DpfCygxi.js";
import "./index-DnxU2jRO.js";
import "./chevron-up-DLp_Sk_T.js";
import "./index-BFAYH_1t.js";
const COUPON_TYPES = [
  { value: "flat", label: "Flat Discount" },
  { value: "percentage", label: "Percentage Discount" },
  { value: "freeshipping", label: "Free Shipping" },
  { value: "product", label: "Product Coupon" },
  { value: "category", label: "Category Coupon" },
  { value: "cart", label: "Cart Coupon" }
];
const COUPON_CATEGORIES = [
  { value: "standard", label: "Standard Discount" },
  { value: "delivery", label: "Free Delivery Coupon" },
  { value: "subtotal", label: "Minimum Subtotal Based" },
  { value: "pincode", label: "Pincode Specific" }
];
const CATEGORY_COLORS = {
  standard: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  delivery: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  subtotal: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  pincode: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
};
const TYPE_COLORS = {
  flat: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  percentage: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  freeshipping: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  product: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  category: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300",
  cart: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300"
};
const formatDate = (ts) => new Date(Number(ts)).toLocaleDateString();
const isExpired = (ts) => Number(ts) < Date.now();
const dateToTs = (s) => BigInt(new Date(s).getTime());
const tsToDate = (ts) => new Date(Number(ts)).toISOString().split("T")[0];
function CouponFormModal({
  open,
  onClose,
  editing
}) {
  const { toast } = useToast();
  const createCoupon = useCreateCoupon();
  const updateCoupon = useUpdateCoupon();
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: editing ? {
      code: editing.code,
      couponType: editing.couponType,
      couponCategory: editing.couponCategory ?? "standard",
      value: editing.value,
      minOrderValue: editing.minOrderValue,
      maxDiscount: editing.maxDiscount,
      usageLimit: Number(editing.usageLimit),
      startDate: tsToDate(editing.startDate),
      expiryDate: tsToDate(editing.expiryDate),
      isActive: editing.isActive,
      minSubtotal: editing.minSubtotal ?? 0,
      pincodeList: (editing.pincodes ?? []).join(", ")
    } : {
      code: "",
      couponType: "flat",
      couponCategory: "standard",
      value: 0,
      minOrderValue: 0,
      maxDiscount: 0,
      usageLimit: 100,
      startDate: today,
      expiryDate: "",
      isActive: true,
      minSubtotal: 0,
      pincodeList: ""
    }
  });
  const couponType = watch("couponType");
  const couponCategory = watch("couponCategory");
  const isActive = watch("isActive");
  const onSubmit = (data) => {
    const input = {
      code: data.code.toUpperCase(),
      couponType: data.couponType,
      value: Number(data.value),
      minOrderValue: Number(data.minOrderValue),
      maxDiscount: Number(data.maxDiscount),
      usageLimit: BigInt(data.usageLimit),
      startDate: dateToTs(data.startDate),
      expiryDate: dateToTs(data.expiryDate),
      isActive: data.isActive,
      // Extended fields (passed when backend type supports them)
      ...data.couponCategory !== "standard" && {
        couponCategory: data.couponCategory
      },
      ...data.couponCategory === "subtotal" && data.minSubtotal > 0 && { minSubtotal: data.minSubtotal },
      ...data.couponCategory === "pincode" && data.pincodeList.trim() && {
        pincodes: data.pincodeList.split(/[,\n]+/).map((s) => s.trim()).filter(Boolean)
      },
      ...data.couponCategory === "delivery" && { freeDelivery: true }
    };
    if (editing) {
      updateCoupon.mutate(
        { id: editing.id, c: input },
        {
          onSuccess: () => {
            toast({ title: "Coupon updated" });
            onClose();
            reset();
          },
          onError: () => toast({ title: "Failed to update coupon", variant: "destructive" })
        }
      );
    } else {
      createCoupon.mutate(input, {
        onSuccess: () => {
          toast({ title: "Coupon created" });
          onClose();
          reset();
        },
        onError: () => toast({ title: "Failed to create coupon", variant: "destructive" })
      });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (o) => {
        if (!o) {
          onClose();
          reset();
        }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "coupons.dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editing ? "Edit Coupon" : "Add Coupon" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "code", children: "Coupon Code" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "code",
                  ...register("code", { required: true }),
                  onChange: (e) => setValue("code", e.target.value.toUpperCase()),
                  placeholder: "SAVE20",
                  className: "font-mono uppercase",
                  "data-ocid": "coupons.code_input"
                }
              ),
              errors.code && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-500", children: "Required" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: couponType,
                  onValueChange: (v) => setValue("couponType", v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "coupons.type_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: COUPON_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t.value, children: t.label }, t.value)) })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Coupon Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: couponCategory,
                onValueChange: (v) => setValue("couponCategory", v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "coupons.category_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: COUPON_CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c.value, children: c.label }, c.value)) })
                ]
              }
            )
          ] }),
          couponCategory === "delivery" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-green-700 dark:text-green-400", children: "✓ Applies Free Delivery — delivery charge waived when this coupon is used at checkout" }) }),
          couponCategory === "subtotal" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "minSubtotal", children: "Minimum Subtotal (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "minSubtotal",
                type: "number",
                min: 0,
                ...register("minSubtotal"),
                placeholder: "e.g. 799",
                "data-ocid": "coupons.min_subtotal_input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Coupon only applies when cart subtotal meets this threshold." })
          ] }),
          couponCategory === "pincode" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pincodeList", children: "Applicable Pincodes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "pincodeList",
                ...register("pincodeList"),
                rows: 3,
                placeholder: "500032, 500049, 500072 (comma-separated)",
                className: "flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 font-mono",
                "data-ocid": "coupons.pincodes_textarea"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Enter comma-separated pincodes where this coupon is valid." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "value", children: couponType === "percentage" ? "Discount %" : "Value (₹)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "value",
                  type: "number",
                  min: 0,
                  ...register("value", { required: true, min: 0 }),
                  "data-ocid": "coupons.value_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "minOrderValue", children: "Min Order (₹)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "minOrderValue",
                  type: "number",
                  min: 0,
                  ...register("minOrderValue")
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "maxDiscount", children: "Max Discount (₹)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "maxDiscount",
                  type: "number",
                  min: 0,
                  ...register("maxDiscount")
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "usageLimit", children: "Usage Limit" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "usageLimit",
                  type: "number",
                  min: 1,
                  ...register("usageLimit", { required: true })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "startDate", children: "Start Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "startDate",
                  type: "date",
                  ...register("startDate", { required: true }),
                  "data-ocid": "coupons.start_date_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "expiryDate", children: "Expiry Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "expiryDate",
                  type: "date",
                  ...register("expiryDate", { required: true }),
                  "data-ocid": "coupons.expiry_date_input"
                }
              ),
              errors.expiryDate && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-500", children: "Required" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: isActive,
                onCheckedChange: (v) => setValue("isActive", v),
                "data-ocid": "coupons.active_switch"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Active" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                onClick: () => {
                  onClose();
                  reset();
                },
                "data-ocid": "coupons.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: createCoupon.isPending || updateCoupon.isPending,
                className: "bg-[#3B5BDB] hover:bg-[#3451c7] text-white",
                "data-ocid": "coupons.submit_button",
                children: editing ? updateCoupon.isPending ? "Saving…" : "Save Changes" : createCoupon.isPending ? "Creating…" : "Create Coupon"
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
function CouponsPage() {
  const { data: coupons = [], isLoading } = useCoupons();
  const deleteCoupon = useDeleteCoupon();
  const toggleCoupon = useToggleCoupon();
  const { toast } = useToast();
  const [search, setSearch] = reactExports.useState("");
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const filtered = coupons.filter(
    (c) => c.code.toLowerCase().includes(search.toLowerCase()) || c.couponType.toLowerCase().includes(search.toLowerCase())
  );
  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };
  const openEdit = (c) => {
    setEditing(c);
    setModalOpen(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "coupons.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Coupons" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage discount codes and promotions" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "bg-[#3B5BDB] hover:bg-[#3451c7] text-white gap-2",
          "data-ocid": "coupons.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            " Add Coupon"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search coupons by code or type…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "max-w-sm",
          "data-ocid": "coupons.search_input"
        }
      ) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 text-muted-foreground",
          "data-ocid": "coupons.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No coupons found" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-white/20 dark:border-slate-700/50 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Code" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Value" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Min Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Usage" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Expiry" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Active" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filtered.map((c, idx) => {
          var _a;
          const expired = isExpired(c.expiryDate);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TableRow,
            {
              className: `transition-colors hover:bg-muted/40 ${expired ? "opacity-50" : ""}`,
              "data-ocid": `coupons.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono font-semibold text-sm bg-muted px-2 py-0.5 rounded", children: c.code }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[c.couponType] ?? "bg-muted text-muted-foreground"}`,
                    children: ((_a = COUPON_TYPES.find((t) => t.value === c.couponType)) == null ? void 0 : _a.label) ?? c.couponType
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: (() => {
                  var _a2;
                  const cat = c.couponCategory ?? "standard";
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[cat] ?? "bg-muted text-muted-foreground"}`,
                      children: ((_a2 = COUPON_CATEGORIES.find((cc) => cc.value === cat)) == null ? void 0 : _a2.label) ?? cat
                    }
                  );
                })() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-medium", children: c.couponType === "percentage" ? `${c.value}%` : `₹${c.value}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-muted-foreground", children: c.minOrderValue > 0 ? `₹${c.minOrderValue}` : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: Number(c.usedCount) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
                    "/",
                    Number(c.usageLimit)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: `text-sm ${expired ? "text-red-500" : "text-muted-foreground"}`,
                    children: [
                      formatDate(c.expiryDate),
                      expired ? " (Expired)" : ""
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: c.isActive,
                    onCheckedChange: () => toggleCoupon.mutate(c.id, {
                      onSuccess: () => toast({
                        title: `Coupon ${c.isActive ? "deactivated" : "activated"}`
                      })
                    }),
                    "data-ocid": `coupons.toggle.${idx + 1}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      className: "h-7 px-2",
                      onClick: () => openEdit(c),
                      "data-ocid": `coupons.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "sm",
                        variant: "ghost",
                        className: "h-7 px-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20",
                        "data-ocid": `coupons.delete_button.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "coupons.delete_dialog", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Coupon?" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
                          "Delete coupon ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: c.code }),
                          "? This cannot be undone."
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "coupons.cancel_button", children: "Cancel" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AlertDialogAction,
                          {
                            className: "bg-red-600 hover:bg-red-700",
                            onClick: () => deleteCoupon.mutate(c.id, {
                              onSuccess: () => toast({ title: "Coupon deleted" })
                            }),
                            "data-ocid": "coupons.confirm_button",
                            children: "Delete"
                          }
                        )
                      ] })
                    ] })
                  ] })
                ] }) })
              ]
            },
            c.id.toString()
          );
        }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CouponFormModal,
      {
        open: modalOpen,
        onClose: () => setModalOpen(false),
        editing
      }
    )
  ] });
}
export {
  CouponsPage as default
};
