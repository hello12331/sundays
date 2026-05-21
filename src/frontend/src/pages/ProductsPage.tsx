import type { Product, ProductInput } from "@/backend";
import ProductModal from "@/components/ProductModal";
import ProductPreviewModal from "@/components/ProductPreviewModal";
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
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  useCategories,
  useCreateProduct,
  useDeleteProduct,
  useProducts,
  useUpdateProduct,
} from "@/hooks/useBackend";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";

const PAGE_SIZE = 10;

function fmt(n: number) {
  return `₹${n.toFixed(2)}`;
}
function fmtDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function ProductsPage() {
  const { data: products = [], isLoading: prodLoading } = useProducts();
  const { data: categories = [], isLoading: catLoading } = useCategories();
  const createMut = useCreateProduct();
  const updateMut = useUpdateProduct();
  const deleteMut = useDeleteProduct();

  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "inactive"
  >("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
  const [singleDeleteId, setSingleDeleteId] = useState<bigint | null>(null);
  const [modalLoading, setModalLoading] = useState(false);
  const isLoading = prodLoading || catLoading;

  const filtered = useMemo(() => {
    let list = products;
    if (search)
      list = list.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()),
      );
    if (catFilter)
      list = list.filter((p) => p.categoryId.toString() === catFilter);
    if (statusFilter === "active") list = list.filter((p) => p.isActive);
    if (statusFilter === "inactive") list = list.filter((p) => !p.isActive);
    return list;
  }, [products, search, catFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const allSelected =
    paginated.length > 0 &&
    paginated.every((p) => selected.has(p.id.toString()));

  const toggleSelect = (id: string) =>
    setSelected((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });

  const toggleAll = () => {
    if (allSelected)
      setSelected((prev) => {
        const s = new Set(prev);
        for (const p of paginated) {
          s.delete(p.id.toString());
        }
        return s;
      });
    else
      setSelected((prev) => {
        const s = new Set(prev);
        for (const p of paginated) {
          s.add(p.id.toString());
        }
        return s;
      });
  };

  const getCatName = (catId: bigint) =>
    categories.find((c) => c.id === catId)?.name ?? "—";

  const handleAddProduct = async (data: ProductInput) => {
    setModalLoading(true);
    try {
      await createMut.mutateAsync(data);
      toast.success("Product created successfully");
      setAddOpen(false);
    } catch {
      toast.error("Failed to create product");
    } finally {
      setModalLoading(false);
    }
  };

  const handleEditProduct = async (data: ProductInput) => {
    if (!editProduct) return;
    setModalLoading(true);
    try {
      await updateMut.mutateAsync({ id: editProduct.id, p: data });
      toast.success("Product updated");
      setEditProduct(null);
    } catch {
      toast.error("Failed to update product");
    } finally {
      setModalLoading(false);
    }
  };

  const handleToggleActive = async (product: Product) => {
    try {
      await updateMut.mutateAsync({
        id: product.id,
        p: {
          ...product,
          categoryId: product.categoryId,
          isActive: !product.isActive,
          stock: product.stock,
          reserved: product.reserved,
          lowStockThreshold: product.lowStockThreshold,
          minQty: product.minQty,
          maxQty: product.maxQty,
        },
      });
      toast.success(
        `Product ${!product.isActive ? "activated" : "deactivated"}`,
      );
    } catch {
      toast.error("Failed to update product");
    }
  };

  const handleDuplicate = async (product: Product) => {
    try {
      await createMut.mutateAsync({
        ...product,
        name: `Copy of ${product.name}`,
        slug: `copy-of-${product.slug}`,
        isActive: false,
        stock: product.stock,
        reserved: product.reserved,
        lowStockThreshold: product.lowStockThreshold,
        minQty: product.minQty,
        maxQty: product.maxQty,
        categoryId: product.categoryId,
      });
      toast.success("Product duplicated");
    } catch {
      toast.error("Failed to duplicate product");
    }
  };

  const confirmDelete = async (id: bigint) => {
    try {
      await deleteMut.mutateAsync(id);
      setSingleDeleteId(null);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  };

  const handleBulkDelete = async () => {
    try {
      await Promise.all(
        [...selected].map((id) => deleteMut.mutateAsync(BigInt(id))),
      );
      setSelected(new Set());
      setBulkDeleteOpen(false);
      toast.success(`${selected.size} product(s) deleted`);
    } catch {
      toast.error("Bulk delete failed");
    }
  };

  const exportCSV = () => {
    const headers = [
      "ID",
      "Name",
      "Slug",
      "Category",
      "Stock",
      "Reserved",
      "Base Price",
      "Sale Price",
      "Status",
      "Created",
    ];
    const rows = products.map((p) => [
      p.id.toString(),
      p.name,
      p.slug,
      getCatName(p.categoryId),
      p.stock.toString(),
      p.reserved.toString(),
      p.basePrice.toFixed(2),
      p.salePrice.toFixed(2),
      p.isActive ? "Active" : "Inactive",
      fmtDate(p.createdAt),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${v}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported");
  };

  return (
    <div data-ocid="products.page" className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {products.length} total products
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={exportCSV}
            className="flex items-center gap-1.5"
            data-ocid="products.export_button"
          >
            <Download size={14} /> Export CSV
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="products.add_button"
          >
            <Plus size={15} /> Add Product
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-56">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-9"
            data-ocid="products.search_input"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => {
            setCatFilter(e.target.value);
            setPage(1);
          }}
          className="h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-40"
          data-ocid="products.category_filter"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id.toString()} value={c.id.toString()}>
              {c.name}
            </option>
          ))}
        </select>
        <div className="flex items-center rounded-md border border-input overflow-hidden">
          {(["all", "active", "inactive"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setStatusFilter(s);
                setPage(1);
              }}
              className={`px-3 py-1.5 text-sm capitalize transition-colors ${
                statusFilter === s
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
              data-ocid={`products.status_filter_${s}`}
            >
              {s}
            </button>
          ))}
        </div>
        {selected.size > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 ml-auto"
          >
            <span className="text-sm text-muted-foreground">
              {selected.size} selected
            </span>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => setBulkDeleteOpen(true)}
              data-ocid="products.bulk_delete_button"
            >
              <Trash2 size={14} className="mr-1" /> Delete
            </Button>
          </motion.div>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="w-10 px-3 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded border-input accent-primary cursor-pointer"
                    data-ocid="products.select_all_checkbox"
                  />
                </th>
                <th className="px-3 py-3 text-left font-medium text-muted-foreground">
                  Product
                </th>
                <th className="px-3 py-3 text-left font-medium text-muted-foreground">
                  Category
                </th>
                <th className="px-3 py-3 text-right font-medium text-muted-foreground">
                  Stock
                </th>
                <th className="px-3 py-3 text-right font-medium text-muted-foreground">
                  Reserved
                </th>
                <th className="px-3 py-3 text-right font-medium text-muted-foreground">
                  Price
                </th>
                <th className="px-3 py-3 text-center font-medium text-muted-foreground">
                  Status
                </th>
                <th className="px-3 py-3 text-left font-medium text-muted-foreground">
                  Created
                </th>
                <th className="px-3 py-3 text-center font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    {Array.from({ length: 9 }).map((__, j) => (
                      <td key={j} className="px-3 py-3">
                        <Skeleton className="h-5 w-full" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="text-center py-16 text-muted-foreground"
                    data-ocid="products.empty_state"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-4xl">📦</span>
                      <span className="font-medium">No products found</span>
                      <span className="text-xs">
                        Try adjusting your filters or add a new product
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((product, idx) => {
                  const isLowStock =
                    Number(product.stock) <= Number(product.lowStockThreshold);
                  const isSelected = selected.has(product.id.toString());
                  const rowNum = (page - 1) * PAGE_SIZE + idx + 1;
                  return (
                    <motion.tr
                      key={product.id.toString()}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className={`border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${isSelected ? "bg-primary/5" : ""}`}
                      data-ocid={`products.item.${rowNum}`}
                    >
                      <td className="px-3 py-2.5">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(product.id.toString())}
                          className="w-4 h-4 rounded border-input accent-primary cursor-pointer"
                          data-ocid={`products.checkbox.${rowNum}`}
                        />
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg border border-border overflow-hidden bg-muted shrink-0">
                            {product.featuredImage ? (
                              <img
                                src={product.featuredImage}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                                📦
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground truncate max-w-40">
                              {product.name}
                            </p>
                            <p className="text-xs text-muted-foreground truncate max-w-40">
                              /{product.slug}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-muted-foreground text-xs whitespace-nowrap">
                        {getCatName(product.categoryId)}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <span
                          className={`font-medium text-sm ${isLowStock ? "text-destructive" : "text-foreground"}`}
                        >
                          {Number(product.stock)}
                        </span>
                        {isLowStock && (
                          <StatusBadge
                            variant="destructive"
                            className="ml-1.5 text-xs px-1 py-0"
                          >
                            Low
                          </StatusBadge>
                        )}
                      </td>
                      <td className="px-3 py-3 text-right text-sm text-muted-foreground">
                        {Number(product.reserved)}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <div className="text-sm font-medium text-foreground">
                          {fmt(product.salePrice || product.basePrice)}
                        </div>
                        {product.salePrice > 0 &&
                          product.salePrice < product.basePrice && (
                            <div className="text-xs text-muted-foreground line-through">
                              {fmt(product.basePrice)}
                            </div>
                          )}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex justify-center">
                          <Switch
                            checked={product.isActive}
                            onCheckedChange={() => handleToggleActive(product)}
                            data-ocid={`products.status_toggle.${rowNum}`}
                          />
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs text-muted-foreground whitespace-nowrap">
                        {fmtDate(product.createdAt)}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => setPreviewProduct(product)}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                            aria-label="Preview"
                            data-ocid={`products.preview_button.${rowNum}`}
                          >
                            <Eye size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditProduct(product)}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                            aria-label="Edit"
                            data-ocid={`products.edit_button.${rowNum}`}
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDuplicate(product)}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                            aria-label="Duplicate"
                            data-ocid={`products.duplicate_button.${rowNum}`}
                          >
                            <Copy size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSingleDeleteId(product.id)}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            aria-label="Delete"
                            data-ocid={`products.delete_button.${rowNum}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {!isLoading && filtered.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/20">
            <p className="text-xs text-muted-foreground">
              Showing {(page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded-md border border-input text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                data-ocid="products.pagination_prev"
              >
                <ChevronLeft size={15} />
              </button>
              <span className="text-sm text-foreground font-medium min-w-16 text-center">
                Page {page} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded-md border border-input text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                data-ocid="products.pagination_next"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {addOpen && (
          <ProductModal
            open={addOpen}
            onClose={() => setAddOpen(false)}
            onSubmit={handleAddProduct}
            categories={categories}
            isLoading={modalLoading}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editProduct && (
          <ProductModal
            open={!!editProduct}
            onClose={() => setEditProduct(null)}
            onSubmit={handleEditProduct}
            categories={categories}
            product={editProduct}
            isLoading={modalLoading}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {previewProduct && (
          <ProductPreviewModal
            open={!!previewProduct}
            onClose={() => setPreviewProduct(null)}
            product={previewProduct}
            categories={categories}
          />
        )}
      </AnimatePresence>

      <AlertDialog
        open={!!singleDeleteId}
        onOpenChange={(o) => !o && setSingleDeleteId(null)}
      >
        <AlertDialogContent data-ocid="products.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The product will be permanently
              removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="products.delete_cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => singleDeleteId && confirmDelete(singleDeleteId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="products.delete_confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={bulkDeleteOpen} onOpenChange={setBulkDeleteOpen}>
        <AlertDialogContent data-ocid="products.bulk_delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {selected.size} Product(s)?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all selected products. This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="products.bulk_delete_cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="products.bulk_delete_confirm_button"
            >
              Delete All
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
