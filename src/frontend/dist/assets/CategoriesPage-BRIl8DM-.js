import { d as createLucideIcon, t as useCategories, y as useCreateCategory, z as useUpdateCategory, B as useDeleteCategory, C as useReorderCategory, r as reactExports, j as jsxRuntimeExports, S as Search } from "./index-CC9gGGVM.js";
import { S as StatusBadge } from "./StatusBadge-DlB-SIBE.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-BRUCUj9T.js";
import { B as Button, S as Skeleton } from "./skeleton-SBAK2b1j.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BzneqxaJ.js";
import { I as Input } from "./input-j2atwMvi.js";
import { L as Label } from "./label-QuBmrC3L.js";
import { S as Switch } from "./switch-BRDtVLn0.js";
import { T as Textarea } from "./textarea-C--ttY75.js";
import { u as ue } from "./index-BbWi0-cc.js";
import { P as Plus } from "./plus-HEzes9Ci.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-A4pRb8pj.js";
import { P as Pencil } from "./pencil-PqqEJVU1.js";
import { T as Trash2 } from "./trash-2-B-oDWXQD.js";
import { U as Upload } from "./upload-W9Pg71MC.js";
import "./index-HsX4rjlm.js";
import "./utils-DhysG-PH.js";
import "./clsx-DgYk2OaC.js";
import "./index-Ch3g4NAu.js";
import "./index-Cxr4w6Gd.js";
import "./index-CRkggKHR.js";
import "./x-kaafl6SB.js";
import "./index-CFQRCotV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode);
const CATEGORY_COLORS = {
  Cookies: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  Signature: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  Seasonal: "bg-stone-100 text-stone-600 dark:bg-stone-900/40 dark:text-stone-300",
  Gifting: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  "Bite-Size": "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  Menu: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300"
};
function toKebab(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function CategoryImagePlaceholder({ name }) {
  const colorClass = CATEGORY_COLORS[name] || "bg-primary/10 text-primary";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold ${colorClass}`,
      children: name.slice(0, 2).toUpperCase()
    }
  );
}
const DEFAULT_FORM = {
  name: "",
  slug: "",
  image: "",
  sortOrder: "1",
  seoTitle: "",
  seoDesc: "",
  isActive: true
};
function CategoriesPage() {
  const { data: categories = [], isLoading } = useCategories();
  const createMut = useCreateCategory();
  const updateMut = useUpdateCategory();
  const deleteMut = useDeleteCategory();
  const reorderMut = useReorderCategory();
  const [search, setSearch] = reactExports.useState("");
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(DEFAULT_FORM);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [uploading, setUploading] = reactExports.useState(false);
  const [uploadPreview, setUploadPreview] = reactExports.useState("");
  const fileRef = reactExports.useRef(null);
  const sorted = [...categories].sort(
    (a, b) => Number(a.sortOrder) - Number(b.sortOrder)
  );
  const filtered = sorted.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase())
  );
  function openAdd() {
    const maxSort = categories.length ? Math.max(...categories.map((c) => Number(c.sortOrder))) + 1 : 1;
    setForm({ ...DEFAULT_FORM, sortOrder: String(maxSort) });
    setEditTarget(null);
    setUploadPreview("");
    setModalOpen(true);
  }
  function openEdit(cat) {
    setForm({
      name: cat.name,
      slug: cat.slug,
      image: cat.image,
      sortOrder: String(cat.sortOrder),
      seoTitle: cat.seoTitle,
      seoDesc: cat.seoDesc,
      isActive: cat.isActive
    });
    setUploadPreview(cat.image);
    setEditTarget(cat);
    setModalOpen(true);
  }
  function handleNameChange(name) {
    setForm((f) => ({
      ...f,
      name,
      slug: f.slug === toKebab(f.name) || f.slug === "" ? toKebab(name) : f.slug
    }));
  }
  async function handleImageFile(file) {
    setUploading(true);
    try {
      const url = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      setUploadPreview(url);
      setForm((f) => ({ ...f, image: url }));
    } catch {
      ue.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  }
  async function handleSave() {
    if (!form.name.trim()) {
      ue.error("Category name is required");
      return;
    }
    const input = {
      name: form.name.trim(),
      slug: form.slug.trim() || toKebab(form.name),
      image: form.image,
      sortOrder: BigInt(Number(form.sortOrder) || 1),
      seoTitle: form.seoTitle,
      seoDesc: form.seoDesc,
      isActive: form.isActive
    };
    try {
      if (editTarget) {
        await updateMut.mutateAsync({ id: editTarget.id, c: input });
        ue.success("Category updated");
      } else {
        await createMut.mutateAsync(input);
        ue.success("Category created");
      }
      setModalOpen(false);
    } catch {
      ue.error("Failed to save category");
    }
  }
  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      await deleteMut.mutateAsync(deleteTarget.id);
      ue.success("Category deleted");
    } catch {
      ue.error("Failed to delete category");
    } finally {
      setDeleteTarget(null);
    }
  }
  async function handleReorder(id, direction) {
    try {
      await reorderMut.mutateAsync({ id, direction });
      ue.success("Category order updated");
    } catch {
      ue.error("Failed to reorder");
    }
  }
  const isSaving = createMut.isPending || updateMut.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "categories.page", className: "p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage menu categories for SUNDAYS" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "gap-2 self-start sm:self-auto",
          "data-ocid": "categories.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Add Category"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search categories…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "pl-9",
          "data-ocid": "categories.search_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground w-12", children: "Sort#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Image" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Slug" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "SEO Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left font-semibold text-muted-foreground", children: "Created" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-center font-semibold text-muted-foreground", children: "Order" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-semibold text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          isLoading ? Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "tr",
            {
              className: "border-b border-border last:border-0",
              children: Array.from({ length: 9 }).map((__, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full rounded" }) }, j))
            },
            i
          )) : filtered.map((cat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
              "data-ocid": `categories.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold", children: Number(cat.sortOrder) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: cat.image ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: cat.image,
                    alt: cat.name,
                    className: "w-10 h-10 rounded-lg object-cover border border-border"
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryImagePlaceholder, { name: cat.name }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: cat.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: cat.slug }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground max-w-[160px] truncate", children: cat.seoTitle || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 italic", children: "—" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusBadge,
                  {
                    variant: cat.isActive ? "Active" : "Inactive",
                    children: cat.isActive ? "Active" : "Inactive"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs", children: new Date(
                  Number(cat.createdAt) / 1e6
                ).toLocaleDateString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      disabled: idx === 0 || reorderMut.isPending,
                      onClick: () => handleReorder(cat.id, "up"),
                      "aria-label": "Move up",
                      "data-ocid": `categories.reorder_up.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7",
                      disabled: idx === filtered.length - 1 || reorderMut.isPending,
                      onClick: () => handleReorder(cat.id, "down"),
                      "aria-label": "Move down",
                      "data-ocid": `categories.reorder_down.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      className: "h-8 w-8 text-muted-foreground hover:text-primary",
                      onClick: () => openEdit(cat),
                      "aria-label": "Edit category",
                      "data-ocid": `categories.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      className: "h-8 w-8 text-muted-foreground hover:text-destructive",
                      onClick: () => setDeleteTarget(cat),
                      "aria-label": "Delete category",
                      "data-ocid": `categories.delete_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  )
                ] }) })
              ]
            },
            cat.id.toString()
          )),
          !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 9, className: "px-4 py-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center gap-2 text-muted-foreground",
              "data-ocid": "categories.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-10 h-10 opacity-30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: search ? "No categories match your search" : "No categories yet" }),
                !search && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", onClick: openAdd, children: "Add your first category" })
              ]
            }
          ) }) })
        ] })
      ] }) }),
      !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-2 border-t border-border bg-muted/20 text-xs text-muted-foreground", children: [
        filtered.length,
        " of ",
        categories.length,
        " categories"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: modalOpen, onOpenChange: setModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-lg max-h-[90vh] overflow-y-auto",
        "data-ocid": "categories.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editTarget ? "Edit Category" : "Add Category" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-name", children: "Category Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cat-name",
                  value: form.name,
                  onChange: (e) => handleNameChange(e.target.value),
                  placeholder: "e.g. Signature Cookies",
                  "data-ocid": "categories.name_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-slug", children: "Slug" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cat-slug",
                  value: form.slug,
                  onChange: (e) => setForm((f) => ({ ...f, slug: e.target.value })),
                  placeholder: "e.g. photo-frames",
                  className: "font-mono text-sm",
                  "data-ocid": "categories.slug_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Category Image" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "border-2 border-dashed border-border rounded-lg p-4 flex flex-col items-center gap-3 cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors",
                  onClick: () => {
                    var _a;
                    return (_a = fileRef.current) == null ? void 0 : _a.click();
                  },
                  "data-ocid": "categories.dropzone",
                  children: [
                    uploadPreview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: uploadPreview,
                        alt: "Preview",
                        className: "w-20 h-20 object-cover rounded-lg border border-border"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-lg bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-7 h-7 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: uploading ? "Uploading…" : "Click to upload image" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        ref: fileRef,
                        type: "file",
                        accept: "image/*",
                        className: "hidden",
                        onChange: (e) => {
                          var _a;
                          const file = (_a = e.target.files) == null ? void 0 : _a[0];
                          if (file) handleImageFile(file);
                        },
                        "data-ocid": "categories.upload_button"
                      }
                    )
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-sort", children: "Sort Order" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cat-sort",
                  type: "number",
                  min: "1",
                  value: form.sortOrder,
                  onChange: (e) => setForm((f) => ({ ...f, sortOrder: e.target.value })),
                  "data-ocid": "categories.sort_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-seo-title", children: "SEO Title" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "cat-seo-title",
                  value: form.seoTitle,
                  onChange: (e) => setForm((f) => ({ ...f, seoTitle: e.target.value })),
                  placeholder: "Meta title for search engines",
                  "data-ocid": "categories.seo_title_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cat-seo-desc", children: "SEO Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "cat-seo-desc",
                  value: form.seoDesc,
                  onChange: (e) => setForm((f) => ({ ...f, seoDesc: e.target.value })),
                  placeholder: "Brief description for search engines",
                  rows: 3,
                  "data-ocid": "categories.seo_desc_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Active Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Show this category on the store" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: form.isActive,
                  onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                  "data-ocid": "categories.active_switch"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setModalOpen(false),
                "data-ocid": "categories.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleSave,
                disabled: isSaving || uploading,
                "data-ocid": "categories.submit_button",
                children: isSaving ? "Saving…" : editTarget ? "Update Category" : "Create Category"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deleteTarget,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "categories.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Category?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
              "Are you sure you want to delete",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: deleteTarget == null ? void 0 : deleteTarget.name }),
              "? This will also affect products in this category."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "categories.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "categories.confirm_button",
                disabled: deleteMut.isPending,
                children: deleteMut.isPending ? "Deleting…" : "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  CategoriesPage as default
};
