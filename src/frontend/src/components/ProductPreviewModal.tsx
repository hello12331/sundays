import type { Category, Product } from "@/backend";
import StatusBadge from "@/components/ui/StatusBadge";
import { Package, X } from "lucide-react";
import { motion } from "motion/react";

interface ProductPreviewProps {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  categories: Category[];
}

export default function ProductPreviewModal({
  open,
  onClose,
  product,
  categories,
}: ProductPreviewProps) {
  if (!open || !product) return null;

  const category = categories.find((c) => c.id === product.categoryId);
  const isLowStock = Number(product.stock) <= Number(product.lowStockThreshold);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      data-ocid="product_preview.dialog"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="relative z-10 w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground">Product Preview</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Close"
            data-ocid="product_preview.close_button"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[75vh]">
          <div className="flex gap-5 mb-5">
            <div className="w-36 h-36 rounded-xl border border-border overflow-hidden bg-muted flex items-center justify-center shrink-0">
              {product.featuredImage ? (
                <img
                  src={product.featuredImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package size={32} className="text-muted-foreground" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-2 mb-1 flex-wrap">
                <h3 className="text-xl font-bold text-foreground">
                  {product.name}
                </h3>
                <StatusBadge
                  variant={product.isActive ? "default" : "secondary"}
                >
                  {product.isActive ? "Active" : "Inactive"}
                </StatusBadge>
                {isLowStock && (
                  <StatusBadge variant="destructive">Low Stock</StatusBadge>
                )}
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                /{product.slug}
              </p>
              {category && (
                <p className="text-sm text-primary font-medium mb-2">
                  {category.name}
                </p>
              )}
              <p className="text-sm text-muted-foreground line-clamp-3">
                {product.description || "No description"}
              </p>
            </div>
          </div>

          {product.images.length > 0 && (
            <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <img
                  key={`img-${i}`}
                  src={img}
                  alt=""
                  className="w-16 h-16 rounded-lg object-cover border border-border shrink-0"
                />
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              {
                label: "Base Price",
                value: `₹${product.basePrice.toFixed(2)}`,
              },
              {
                label: "Sale Price",
                value: `₹${product.salePrice.toFixed(2)}`,
              },
              { label: "GST", value: `${product.gst}%` },
              { label: "Stock", value: Number(product.stock).toString() },
              { label: "Reserved", value: Number(product.reserved).toString() },
              {
                label: "Min/Max Qty",
                value: `${Number(product.minQty)} / ${Number(product.maxQty)}`,
              },
            ].map(({ label, value }) => (
              <div key={label} className="bg-muted/50 rounded-lg p-3">
                <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                <p className="text-sm font-semibold text-foreground">{value}</p>
              </div>
            ))}
          </div>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {product.tags.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 bg-muted text-muted-foreground rounded-md text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {product.seoTitle && (
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 mt-3">
              <p className="text-xs font-medium text-primary mb-1">SEO</p>
              <p className="text-sm font-medium text-foreground">
                {product.seoTitle}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {product.seoDesc}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
