import type { Category, CategoryInput } from "@/backend";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  useCategories,
  useCreateCategory,
  useDeleteCategory,
  useReorderCategory,
  useUpdateCategory,
} from "@/hooks/useBackend";
import {
  ChevronDown,
  ChevronUp,
  ImageIcon,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const CATEGORY_COLORS: Record<string, string> = {
  Cookies:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  Signature:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  Seasonal:
    "bg-stone-100 text-stone-600 dark:bg-stone-900/40 dark:text-stone-300",
  Gifting:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  "Bite-Size":
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  Menu: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
};

function toKebab(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function CategoryImagePlaceholder({ name }: { name: string }) {
  const colorClass = CATEGORY_COLORS[name] || "bg-primary/10 text-primary";
  return (
    <div
      className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold ${colorClass}`}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}

interface FormState {
  name: string;
  slug: string;
  image: string;
  sortOrder: string;
  seoTitle: string;
  seoDesc: string;
  isActive: boolean;
}

const DEFAULT_FORM: FormState = {
  name: "",
  slug: "",
  image: "",
  sortOrder: "1",
  seoTitle: "",
  seoDesc: "",
  isActive: true,
};

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useCategories();
  const createMut = useCreateCategory();
  const updateMut = useUpdateCategory();
  const deleteMut = useDeleteCategory();
  const reorderMut = useReorderCategory();

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Category | null>(null);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadPreview, setUploadPreview] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const sorted = [...categories].sort(
    (a, b) => Number(a.sortOrder) - Number(b.sortOrder),
  );
  const filtered = sorted.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  function openAdd() {
    const maxSort = categories.length
      ? Math.max(...categories.map((c) => Number(c.sortOrder))) + 1
      : 1;
    setForm({ ...DEFAULT_FORM, sortOrder: String(maxSort) });
    setEditTarget(null);
    setUploadPreview("");
    setModalOpen(true);
  }

  function openEdit(cat: Category) {
    setForm({
      name: cat.name,
      slug: cat.slug,
      image: cat.image,
      sortOrder: String(cat.sortOrder),
      seoTitle: cat.seoTitle,
      seoDesc: cat.seoDesc,
      isActive: cat.isActive,
    });
    setUploadPreview(cat.image);
    setEditTarget(cat);
    setModalOpen(true);
  }

  function handleNameChange(name: string) {
    setForm((f) => ({
      ...f,
      name,
      slug:
        f.slug === toKebab(f.name) || f.slug === "" ? toKebab(name) : f.slug,
    }));
  }

  async function handleImageFile(file: File) {
    setUploading(true);
    try {
      const url = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      setUploadPreview(url);
      setForm((f) => ({ ...f, image: url }));
    } catch {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    if (!form.name.trim()) {
      toast.error("Category name is required");
      return;
    }
    const input: CategoryInput = {
      name: form.name.trim(),
      slug: form.slug.trim() || toKebab(form.name),
      image: form.image,
      sortOrder: BigInt(Number(form.sortOrder) || 1),
      seoTitle: form.seoTitle,
      seoDesc: form.seoDesc,
      isActive: form.isActive,
    };
    try {
      if (editTarget) {
        await updateMut.mutateAsync({ id: editTarget.id, c: input });
        toast.success("Category updated");
      } else {
        await createMut.mutateAsync(input);
        toast.success("Category created");
      }
      setModalOpen(false);
    } catch {
      toast.error("Failed to save category");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      await deleteMut.mutateAsync(deleteTarget.id);
      toast.success("Category deleted");
    } catch {
      toast.error("Failed to delete category");
    } finally {
      setDeleteTarget(null);
    }
  }

  async function handleReorder(id: bigint, direction: "up" | "down") {
    try {
      await reorderMut.mutateAsync({ id, direction });
      toast.success("Category order updated");
    } catch {
      toast.error("Failed to reorder");
    }
  }

  const isSaving = createMut.isPending || updateMut.isPending;

  return (
    <div data-ocid="categories.page" className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage menu categories for SUNDAYS
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="gap-2 self-start sm:self-auto"
          data-ocid="categories.add_button"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search categories…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
          data-ocid="categories.search_input"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground w-12">
                  Sort#
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Image
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Name
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Slug
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  SEO Title
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Status
                </th>
                <th className="px-4 py-3 text-left font-semibold text-muted-foreground">
                  Created
                </th>
                <th className="px-4 py-3 text-center font-semibold text-muted-foreground">
                  Order
                </th>
                <th className="px-4 py-3 text-right font-semibold text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr
                      key={i}
                      className="border-b border-border last:border-0"
                    >
                      {Array.from({ length: 9 }).map((__, j) => (
                        <td key={j} className="px-4 py-3">
                          <Skeleton className="h-5 w-full rounded" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((cat, idx) => (
                    <tr
                      key={cat.id.toString()}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                      data-ocid={`categories.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold">
                          {Number(cat.sortOrder)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {cat.image ? (
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="w-10 h-10 rounded-lg object-cover border border-border"
                          />
                        ) : (
                          <CategoryImagePlaceholder name={cat.name} />
                        )}
                      </td>
                      <td className="px-4 py-3 font-medium text-foreground">
                        {cat.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                        {cat.slug}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground max-w-[160px] truncate">
                        {cat.seoTitle || (
                          <span className="text-muted-foreground/40 italic">
                            —
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge
                          variant={cat.isActive ? "Active" : "Inactive"}
                        >
                          {cat.isActive ? "Active" : "Inactive"}
                        </StatusBadge>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground text-xs">
                        {new Date(
                          Number(cat.createdAt) / 1_000_000,
                        ).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            disabled={idx === 0 || reorderMut.isPending}
                            onClick={() => handleReorder(cat.id, "up")}
                            aria-label="Move up"
                            data-ocid={`categories.reorder_up.${idx + 1}`}
                          >
                            <ChevronUp className="w-4 h-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            disabled={
                              idx === filtered.length - 1 ||
                              reorderMut.isPending
                            }
                            onClick={() => handleReorder(cat.id, "down")}
                            aria-label="Move down"
                            data-ocid={`categories.reorder_down.${idx + 1}`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-primary"
                            onClick={() => openEdit(cat)}
                            aria-label="Edit category"
                            data-ocid={`categories.edit_button.${idx + 1}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => setDeleteTarget(cat)}
                            aria-label="Delete category"
                            data-ocid={`categories.delete_button.${idx + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
              {!isLoading && filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center">
                    <div
                      className="flex flex-col items-center gap-2 text-muted-foreground"
                      data-ocid="categories.empty_state"
                    >
                      <ImageIcon className="w-10 h-10 opacity-30" />
                      <p className="font-medium">
                        {search
                          ? "No categories match your search"
                          : "No categories yet"}
                      </p>
                      {!search && (
                        <Button variant="outline" size="sm" onClick={openAdd}>
                          Add your first category
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {!isLoading && (
          <div className="px-4 py-2 border-t border-border bg-muted/20 text-xs text-muted-foreground">
            {filtered.length} of {categories.length} categories
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="categories.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editTarget ? "Edit Category" : "Add Category"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-name">Category Name *</Label>
              <Input
                id="cat-name"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Signature Cookies"
                data-ocid="categories.name_input"
              />
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-slug">Slug</Label>
              <Input
                id="cat-slug"
                value={form.slug}
                onChange={(e) =>
                  setForm((f) => ({ ...f, slug: e.target.value }))
                }
                placeholder="e.g. photo-frames"
                className="font-mono text-sm"
                data-ocid="categories.slug_input"
              />
            </div>

            {/* Image Upload */}
            <div className="space-y-1.5">
              <Label>Category Image</Label>
              <div
                className="border-2 border-dashed border-border rounded-lg p-4 flex flex-col items-center gap-3 cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors"
                onClick={() => fileRef.current?.click()}
                data-ocid="categories.dropzone"
              >
                {uploadPreview ? (
                  <img
                    src={uploadPreview}
                    alt="Preview"
                    className="w-20 h-20 object-cover rounded-lg border border-border"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                    <ImageIcon className="w-7 h-7 text-muted-foreground" />
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Upload className="w-4 h-4" />
                  <span>
                    {uploading ? "Uploading…" : "Click to upload image"}
                  </span>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageFile(file);
                  }}
                  data-ocid="categories.upload_button"
                />
              </div>
            </div>

            {/* Sort Order */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-sort">Sort Order</Label>
              <Input
                id="cat-sort"
                type="number"
                min="1"
                value={form.sortOrder}
                onChange={(e) =>
                  setForm((f) => ({ ...f, sortOrder: e.target.value }))
                }
                data-ocid="categories.sort_input"
              />
            </div>

            {/* SEO Title */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-seo-title">SEO Title</Label>
              <Input
                id="cat-seo-title"
                value={form.seoTitle}
                onChange={(e) =>
                  setForm((f) => ({ ...f, seoTitle: e.target.value }))
                }
                placeholder="Meta title for search engines"
                data-ocid="categories.seo_title_input"
              />
            </div>

            {/* SEO Description */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-seo-desc">SEO Description</Label>
              <Textarea
                id="cat-seo-desc"
                value={form.seoDesc}
                onChange={(e) =>
                  setForm((f) => ({ ...f, seoDesc: e.target.value }))
                }
                placeholder="Brief description for search engines"
                rows={3}
                data-ocid="categories.seo_desc_input"
              />
            </div>

            {/* Active Toggle */}
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Active Status
                </p>
                <p className="text-xs text-muted-foreground">
                  Show this category on the store
                </p>
              </div>
              <Switch
                checked={form.isActive}
                onCheckedChange={(v) => setForm((f) => ({ ...f, isActive: v }))}
                data-ocid="categories.active_switch"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="categories.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={isSaving || uploading}
              data-ocid="categories.submit_button"
            >
              {isSaving
                ? "Saving…"
                : editTarget
                  ? "Update Category"
                  : "Create Category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="categories.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.name}
              </span>
              ? This will also affect products in this category.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="categories.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="categories.confirm_button"
              disabled={deleteMut.isPending}
            >
              {deleteMut.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
