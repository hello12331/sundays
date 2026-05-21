import { d as createLucideIcon, ab as usePincodes, ac as useCreatePincode, ad as useUpdatePincode, ae as useDeletePincode, af as useTogglePincode, r as reactExports, j as jsxRuntimeExports } from "./index-CC9gGGVM.js";
import { A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-BRUCUj9T.js";
import { B as Button, S as Skeleton } from "./skeleton-SBAK2b1j.js";
import { I as Input } from "./input-j2atwMvi.js";
import { L as Label } from "./label-QuBmrC3L.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-i0amdX5Z.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-D-pazRjO.js";
import { u as useToast } from "./use-toast-CL9iLCyd.js";
import { X } from "./x-kaafl6SB.js";
import { P as Plus } from "./plus-HEzes9Ci.js";
import { D as Download } from "./download-DNZjHkxJ.js";
import { M as MapPin } from "./map-pin-riB4JoVM.js";
import { C as CircleCheck } from "./circle-check-nJsWwAfi.js";
import { P as Pencil } from "./pencil-PqqEJVU1.js";
import { T as Trash2 } from "./trash-2-B-oDWXQD.js";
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
const __iconNode$1 = [
  ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
];
const ToggleLeft = createLucideIcon("toggle-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
];
const ToggleRight = createLucideIcon("toggle-right", __iconNode);
const formatDate = (ts) => new Date(Number(ts)).toLocaleDateString("en-IN");
const ZONE_OPTIONS = [
  { value: "zone1", label: "Zone 1", charge: 49 },
  { value: "zone2", label: "Zone 2", charge: 79 },
  { value: "zone3", label: "Zone 3", charge: 99 }
];
const ZONE_COLORS = {
  zone1: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  zone2: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  zone3: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
};
const emptyForm = {
  code: "",
  area: "",
  city: "",
  isActive: true,
  zone: "zone1",
  deliveryCharge: 49
};
const DEFAULT_PINCODES = [
  // Zone 1 — ₹49
  {
    code: "500049",
    area: "Kondapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49)
  },
  {
    code: "500050",
    area: "Madhapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49)
  },
  {
    code: "500072",
    area: "Kukatpally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49)
  },
  {
    code: "500085",
    area: "Miyapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49)
  },
  {
    code: "500090",
    area: "Bachupally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone1",
    deliveryCharge: BigInt(49)
  },
  // Zone 2 — ₹79
  {
    code: "500016",
    area: "Ameerpet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  {
    code: "500018",
    area: "SR Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  {
    code: "500032",
    area: "Jubilee Hills",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  {
    code: "500037",
    area: "Banjara Hills",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  {
    code: "500038",
    area: "Somajiguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  {
    code: "500081",
    area: "Gachibowli",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  {
    code: "500084",
    area: "Manikonda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  {
    code: "500089",
    area: "Nanakramguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone2",
    deliveryCharge: BigInt(79)
  },
  // Zone 3 — ₹99 (sample subset; admin can add remaining)
  {
    code: "500001",
    area: "Abids",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500003",
    area: "Adikmet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500004",
    area: "Afzalgunj",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500008",
    area: "Begum Bazar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500012",
    area: "Charminar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500013",
    area: "Chilkalguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500020",
    area: "Himayatnagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500026",
    area: "Kachiguda",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500028",
    area: "Secunderabad",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500029",
    area: "Marredpally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500033",
    area: "Mehdipatnam",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500034",
    area: "Tolichowki",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500036",
    area: "Nampally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500039",
    area: "Masab Tank",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500044",
    area: "ECIL",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500045",
    area: "Malkajgiri",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500048",
    area: "Moosapet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500051",
    area: "Nagole",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500055",
    area: "LB Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500060",
    area: "AS Rao Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500062",
    area: "Uppal",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500068",
    area: "Vanasthalipuram",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500070",
    area: "Saroornagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500074",
    area: "Dilsukhnagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500076",
    area: "Santoshnagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500079",
    area: "Shamshabad",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500080",
    area: "Rajendra Nagar",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500082",
    area: "Patancheru",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500086",
    area: "Kompally",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500091",
    area: "Hafizpet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500092",
    area: "Nizampet",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500093",
    area: "Quthbullapur",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500094",
    area: "Dundigal",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  },
  {
    code: "500095",
    area: "Medchal",
    city: "Hyderabad",
    isActive: true,
    zone: "zone3",
    deliveryCharge: BigInt(99)
  }
];
function StatCard({
  label,
  value,
  color
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold ${color}`, children: value })
  ] });
}
function ShippingPage() {
  const { data: pincodes = [], isLoading, error } = usePincodes();
  const createPincode = useCreatePincode();
  const updatePincode = useUpdatePincode();
  const deletePincode = useDeletePincode();
  const togglePincode = useTogglePincode();
  const { toast } = useToast();
  const [search, setSearch] = reactExports.useState("");
  const [showAddForm, setShowAddForm] = reactExports.useState(false);
  const [addForm, setAddForm] = reactExports.useState(emptyForm);
  const [editingId, setEditingId] = reactExports.useState(null);
  const [editForm, setEditForm] = reactExports.useState(emptyForm);
  const [isSeeding, setIsSeeding] = reactExports.useState(false);
  const [seedProgress, setSeedProgress] = reactExports.useState(0);
  const totalCount = pincodes.length;
  const activeCount = pincodes.filter((p) => p.isActive).length;
  const inactiveCount = totalCount - activeCount;
  const filtered = pincodes.filter(
    (p) => p.code.includes(search) || p.area.toLowerCase().includes(search.toLowerCase()) || p.city.toLowerCase().includes(search.toLowerCase())
  );
  function handleAddSubmit(e) {
    e.preventDefault();
    if (addForm.code.length !== 6 || !/^\d{6}$/.test(addForm.code)) {
      toast({
        title: "Pincode must be exactly 6 digits",
        variant: "destructive"
      });
      return;
    }
    const input = {
      code: addForm.code,
      area: addForm.area.trim(),
      city: addForm.city.trim(),
      isActive: addForm.isActive,
      zone: addForm.zone,
      deliveryCharge: BigInt(addForm.deliveryCharge)
    };
    createPincode.mutate(input, {
      onSuccess: () => {
        toast({ title: "Pincode added successfully" });
        setShowAddForm(false);
        setAddForm(emptyForm);
      },
      onError: () => toast({ title: "Failed to add pincode", variant: "destructive" })
    });
  }
  function startEdit(p) {
    setEditingId(p.id);
    const pAny = p;
    setEditForm({
      code: p.code,
      area: p.area,
      city: p.city,
      isActive: p.isActive,
      zone: pAny.zone ?? "zone1",
      deliveryCharge: pAny.deliveryCharge ?? 49
    });
  }
  function cancelEdit() {
    setEditingId(null);
    setEditForm(emptyForm);
  }
  function handleEditSubmit(id) {
    if (editForm.code.length !== 6 || !/^\d{6}$/.test(editForm.code)) {
      toast({
        title: "Pincode must be exactly 6 digits",
        variant: "destructive"
      });
      return;
    }
    const input = {
      code: editForm.code,
      area: editForm.area.trim(),
      city: editForm.city.trim(),
      isActive: editForm.isActive,
      zone: editForm.zone,
      deliveryCharge: BigInt(editForm.deliveryCharge)
    };
    updatePincode.mutate(
      { id, input },
      {
        onSuccess: () => {
          toast({ title: "Pincode updated" });
          cancelEdit();
        },
        onError: () => toast({ title: "Failed to update pincode", variant: "destructive" })
      }
    );
  }
  function handleToggle(p) {
    togglePincode.mutate(
      { id: p.id, isActive: !p.isActive },
      {
        onSuccess: () => toast({ title: p.isActive ? "Pincode disabled" : "Pincode enabled" }),
        onError: () => toast({ title: "Failed to toggle pincode", variant: "destructive" })
      }
    );
  }
  function handleDelete(id) {
    deletePincode.mutate(id, {
      onSuccess: () => toast({ title: "Pincode deleted" }),
      onError: () => toast({ title: "Failed to delete pincode", variant: "destructive" })
    });
  }
  async function handleSeedDefaults() {
    setIsSeeding(true);
    setSeedProgress(0);
    let added = 0;
    for (const input of DEFAULT_PINCODES) {
      try {
        await new Promise((resolve, reject) => {
          createPincode.mutate(input, {
            onSuccess: () => resolve(),
            onError: () => reject()
          });
        });
        added++;
      } catch {
      }
      setSeedProgress(
        Math.round(
          (DEFAULT_PINCODES.indexOf(input) + 1) / DEFAULT_PINCODES.length * 100
        )
      );
    }
    setIsSeeding(false);
    setSeedProgress(0);
    toast({ title: `Loaded ${added} default pincodes` });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "shipping.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-slate-900 dark:text-white", children: "Shipping Control" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage serviceable delivery pincodes" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: () => {
            setShowAddForm((v) => !v);
            setAddForm(emptyForm);
          },
          className: "bg-[#3B5BDB] hover:bg-[#3451c7] text-white gap-2",
          "data-ocid": "shipping.add_button",
          children: showAddForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }),
            " Cancel"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            " Add Pincode"
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Pincodes",
          value: totalCount,
          color: "text-slate-900 dark:text-white"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Active",
          value: activeCount,
          color: "text-emerald-600 dark:text-emerald-400"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Inactive",
          value: inactiveCount,
          color: "text-slate-500 dark:text-slate-400"
        }
      )
    ] }),
    !isLoading && !error && pincodes.length === 0 && !isSeeding && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col sm:flex-row items-start sm:items-center gap-4 backdrop-blur-md bg-blue-50/80 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700/50 shadow-md rounded-xl p-5",
        "data-ocid": "shipping.seed_banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-blue-800 dark:text-blue-200", children: "No delivery zones configured yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-blue-600 dark:text-blue-400 mt-0.5", children: "Load the default Hyderabad pincode zones (Zone 1 ₹49 · Zone 2 ₹79 · Zone 3 ₹99) to get started instantly." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: handleSeedDefaults,
              className: "bg-blue-600 hover:bg-blue-700 text-white gap-2 shrink-0",
              "data-ocid": "shipping.load_defaults_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                " Load Default Zones"
              ]
            }
          )
        ]
      }
    ),
    isSeeding && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 text-sm text-blue-600 dark:text-blue-400",
        "data-ocid": "shipping.seed_loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 flex-1 bg-blue-100 dark:bg-blue-900/30 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full bg-blue-500 transition-all duration-300",
              style: { width: `${seedProgress}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0", children: [
            seedProgress,
            "% — loading default zones…"
          ] })
        ]
      }
    ),
    showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-blue-200 dark:border-blue-700/50 shadow-lg rounded-xl p-6",
        "data-ocid": "shipping.add_form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-blue-500" }),
            " Add New Pincode"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAddSubmit, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-code", children: "Pincode (6 digits)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "add-code",
                    value: addForm.code,
                    onChange: (e) => setAddForm((f) => ({
                      ...f,
                      code: e.target.value.replace(/\D/g, "").slice(0, 6)
                    })),
                    placeholder: "500032",
                    maxLength: 6,
                    className: "font-mono",
                    "data-ocid": "shipping.code_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-area", children: "Area" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "add-area",
                    value: addForm.area,
                    onChange: (e) => setAddForm((f) => ({ ...f, area: e.target.value })),
                    placeholder: "Banjara Hills",
                    "data-ocid": "shipping.area_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-city", children: "City" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "add-city",
                    value: addForm.city,
                    onChange: (e) => setAddForm((f) => ({ ...f, city: e.target.value })),
                    placeholder: "Hyderabad",
                    "data-ocid": "shipping.city_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 items-end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Delivery Zone" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: addForm.zone,
                    onValueChange: (v) => {
                      var _a;
                      const z = v;
                      const charge = ((_a = ZONE_OPTIONS.find((o) => o.value === z)) == null ? void 0 : _a.charge) ?? 49;
                      setAddForm((f) => ({
                        ...f,
                        zone: z,
                        deliveryCharge: charge
                      }));
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "shipping.zone_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ZONE_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: o.value, children: [
                        o.label,
                        " — ₹",
                        o.charge
                      ] }, o.value)) })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-charge", children: "Delivery Charge (₹)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "add-charge",
                    type: "number",
                    min: 0,
                    value: addForm.deliveryCharge,
                    onChange: (e) => setAddForm((f) => ({
                      ...f,
                      deliveryCharge: Number(e.target.value)
                    })),
                    "data-ocid": "shipping.charge_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer select-none", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: addForm.isActive,
                      onChange: (e) => setAddForm((f) => ({ ...f, isActive: e.target.checked })),
                      className: "w-4 h-4 rounded accent-blue-600",
                      "data-ocid": "shipping.active_checkbox"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-slate-600 dark:text-slate-400", children: "Active" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    disabled: createPincode.isPending,
                    className: "bg-[#3B5BDB] hover:bg-[#3451c7] text-white ml-auto",
                    "data-ocid": "shipping.submit_button",
                    children: createPincode.isPending ? "Adding…" : "Add"
                  }
                )
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "backdrop-blur-md bg-white/80 dark:bg-slate-800/80 border border-white/20 dark:border-slate-700/50 shadow-lg rounded-xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search by pincode, area or city…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "max-w-sm",
          "data-ocid": "shipping.search_input"
        }
      ) }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 text-red-600 dark:text-red-400 text-sm py-4",
          "data-ocid": "shipping.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" }),
            " Failed to load pincodes. Please refresh."
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "shipping.loading_state", children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Pincode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Area" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "City" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Zone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Charge" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Created" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableCell,
          {
            colSpan: 8,
            className: "text-center py-12 text-slate-400 dark:text-slate-500",
            "data-ocid": "shipping.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-8 h-8 mx-auto mb-2 opacity-30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: search ? "No pincodes match your search." : "No pincodes added yet. Use 'Load Default Zones' above to seed Hyderabad delivery zones, or add pincodes manually." })
            ]
          }
        ) }) : filtered.map((pincode, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TableRow,
          {
            "data-ocid": `shipping.item.${idx + 1}`,
            children: editingId === pincode.id ? (
              // Inline edit row
              /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: editForm.code,
                    onChange: (e) => setEditForm((f) => ({
                      ...f,
                      code: e.target.value.replace(/\D/g, "").slice(0, 6)
                    })),
                    className: "w-28 font-mono text-sm h-8",
                    maxLength: 6,
                    "data-ocid": `shipping.edit_code_input.${idx + 1}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: editForm.area,
                    onChange: (e) => setEditForm((f) => ({
                      ...f,
                      area: e.target.value
                    })),
                    className: "text-sm h-8",
                    "data-ocid": `shipping.edit_area_input.${idx + 1}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: editForm.city,
                    onChange: (e) => setEditForm((f) => ({
                      ...f,
                      city: e.target.value
                    })),
                    className: "text-sm h-8",
                    "data-ocid": `shipping.edit_city_input.${idx + 1}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: editForm.zone,
                    onValueChange: (v) => {
                      var _a;
                      const z = v;
                      const charge = ((_a = ZONE_OPTIONS.find((o) => o.value === z)) == null ? void 0 : _a.charge) ?? 49;
                      setEditForm((f) => ({
                        ...f,
                        zone: z,
                        deliveryCharge: charge
                      }));
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 text-xs w-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ZONE_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectItem,
                        {
                          value: o.value,
                          className: "text-xs",
                          children: o.label
                        },
                        o.value
                      )) })
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: 0,
                    value: editForm.deliveryCharge,
                    onChange: (e) => setEditForm((f) => ({
                      ...f,
                      deliveryCharge: Number(e.target.value)
                    })),
                    className: "text-sm h-8 w-20"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: editForm.isActive,
                      onChange: (e) => setEditForm((f) => ({
                        ...f,
                        isActive: e.target.checked
                      })),
                      className: "w-4 h-4 rounded accent-blue-600"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-slate-500", children: editForm.isActive ? "Active" : "Inactive" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      disabled: updatePincode.isPending,
                      onClick: () => handleEditSubmit(pincode.id),
                      className: "bg-[#3B5BDB] hover:bg-[#3451c7] text-white h-8 px-3 text-xs",
                      "data-ocid": `shipping.save_button.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 mr-1" }),
                        "Save"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      variant: "ghost",
                      onClick: cancelEdit,
                      className: "h-8 px-2 text-slate-400 hover:text-slate-600",
                      "data-ocid": `shipping.cancel_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }) })
              ] })
            ) : (
              // Normal read row
              /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono font-semibold text-slate-800 dark:text-slate-200", children: pincode.code }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-slate-700 dark:text-slate-300", children: pincode.area }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-slate-600 dark:text-slate-400", children: pincode.city }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: (() => {
                  const pAny = pincode;
                  const z = pAny.zone ?? "zone1";
                  const opt = ZONE_OPTIONS.find((o) => o.value === z);
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-xs px-2 py-0.5 rounded-full font-medium ${ZONE_COLORS[z]}`,
                      children: (opt == null ? void 0 : opt.label) ?? z
                    }
                  );
                })() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-sm", children: (() => {
                  var _a;
                  const pAny = pincode;
                  const charge = pAny.deliveryCharge ?? ((_a = ZONE_OPTIONS.find(
                    (o) => o.value === (pAny.zone ?? "zone1")
                  )) == null ? void 0 : _a.charge) ?? 49;
                  return `₹${charge}`;
                })() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: pincode.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
                  " Active"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400", children: "Inactive" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-xs text-slate-400", children: formatDate(pincode.createdAt) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      size: "icon",
                      variant: "ghost",
                      onClick: () => startEdit(pincode),
                      className: "h-8 w-8 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20",
                      "data-ocid": `shipping.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      size: "icon",
                      variant: "ghost",
                      onClick: () => handleToggle(pincode),
                      disabled: togglePincode.isPending,
                      className: `h-8 w-8 ${pincode.isActive ? "text-emerald-500 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20" : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"}`,
                      "data-ocid": `shipping.toggle.${idx + 1}`,
                      children: pincode.isActive ? /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleRight, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleLeft, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        size: "icon",
                        variant: "ghost",
                        className: "h-8 w-8 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20",
                        "data-ocid": `shipping.delete_button.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "shipping.dialog", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Pincode?" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
                          "Remove ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: pincode.code }),
                          " (",
                          pincode.area,
                          ", ",
                          pincode.city,
                          ") from serviceable pincodes. Orders to this pincode will be blocked."
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "shipping.cancel_button", children: "Cancel" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          AlertDialogAction,
                          {
                            onClick: () => handleDelete(pincode.id),
                            className: "bg-red-600 hover:bg-red-700 text-white",
                            "data-ocid": "shipping.confirm_button",
                            children: "Delete"
                          }
                        )
                      ] })
                    ] })
                  ] })
                ] }) })
              ] })
            )
          },
          pincode.id.toString()
        )) })
      ] })
    ] })
  ] });
}
export {
  ShippingPage as default
};
