import type { Category, Product, ProductInput } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { PackVariant } from "@/types/storefront";
import { Plus, Sparkles, Trash2, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

const GST_OPTIONS = [0, 5, 12, 18, 28];

interface ProductModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ProductInput) => Promise<void>;
  categories: Category[];
  product?: Product | null;
  isLoading?: boolean;
}

type FormValues = {
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  tags: string;
  basePrice: number;
  salePrice: number;
  gst: number;
  shippingEstimate: number;
  weight: number;
  stock: number;
  reserved: number;
  lowStockThreshold: number;
  minQty: number;
  maxQty: number;
  seoTitle: string;
  seoDesc: string;
  seoKeywords: string;
  variants: string;
  isActive: boolean;
};

type TabId = "basic" | "pricing" | "inventory" | "seo";

export default function ProductModal({
  open,
  onClose,
  onSubmit,
  categories,
  product,
  isLoading,
}: ProductModalProps) {
  const [activeTab, setActiveTab] = useState<TabId>("basic");
  const [featuredImage, setFeaturedImage] = useState("");
  const [secondaryImage, setSecondaryImage] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [packVariants, setPackVariants] = useState<PackVariant[]>([]);
  const [showPackForm, setShowPackForm] = useState(false);
  const [packFormError, setPackFormError] = useState("");
  const featuredRef = useRef<HTMLInputElement>(null);
  const secondaryRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      categoryId: "",
      tags: "",
      basePrice: 0,
      salePrice: 0,
      gst: 0,
      shippingEstimate: 0,
      weight: 0,
      stock: 0,
      reserved: 0,
      lowStockThreshold: 5,
      minQty: 1,
      maxQty: 100,
      seoTitle: "",
      seoDesc: "",
      seoKeywords: "",
      variants: "",
      isActive: true,
    },
  });

  const watchName = watch("name");
  const watchSalePrice = watch("salePrice");
  const watchGst = watch("gst");

  const finalPrice = Number(watchSalePrice) * (1 + Number(watchGst) / 100);

  useEffect(() => {
    if (open) {
      setActiveTab("basic");
      if (product) {
        reset({
          name: product.name,
          slug: product.slug,
          description: product.description,
          categoryId: product.categoryId.toString(),
          tags: product.tags.join(", "),
          basePrice: product.basePrice,
          salePrice: product.salePrice,
          gst: product.gst,
          shippingEstimate: product.shippingEstimate,
          weight: product.weight,
          stock: Number(product.stock),
          reserved: Number(product.reserved),
          lowStockThreshold: Number(product.lowStockThreshold),
          minQty: Number(product.minQty),
          maxQty: Number(product.maxQty),
          seoTitle: product.seoTitle,
          seoDesc: product.seoDesc,
          seoKeywords: product.seoKeywords.join(", "),
          variants: product.variants,
          isActive: product.isActive,
        });
        setFeaturedImage(product.featuredImage);
        // Secondary image is stored as first element of images array by convention
        setSecondaryImage(product.images[0] ?? "");
        setImages(product.images.slice(1));
        setPackVariants(
          (product as unknown as { packVariants?: PackVariant[] })
            .packVariants ?? [],
        );
      } else {
        reset();
        setFeaturedImage("");
        setSecondaryImage("");
        setImages([]);
        setPackVariants([]);
        setShowPackForm(false);
        setPackFormError("");
      }
    }
  }, [open, product, reset]);

  // Auto-slug from name
  useEffect(() => {
    if (!product) {
      const slug = watchName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setValue("slug", slug);
    }
  }, [watchName, product, setValue]);

  const handleFeaturedUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setFeaturedImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSecondaryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setSecondaryImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleImagesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    for (const file of files.slice(0, 5 - images.length)) {
      const reader = new FileReader();
      reader.onload = (ev) =>
        setImages((prev) => [...prev.slice(0, 4), ev.target?.result as string]);
      reader.readAsDataURL(file);
    }
  };

  const fillAiSeo = () => {
    const n = watch("name") || "Product";
    setValue("seoTitle", `Buy ${n} - SUNDAYS | Handcrafted Cookies`);
    setValue(
      "seoDesc",
      `Shop ${n} at SUNDAYS. Premium handcrafted cookies from Hyderabad.`,
    );
    setValue(
      "seoKeywords",
      `${n}, handcrafted cookie, artisan bakery, SUNDAYS, Hyderabad`,
    );
    setActiveTab("seo");
  };

  const onFormSubmit = async (values: FormValues) => {
    const payload: ProductInput = {
      name: values.name,
      slug: values.slug,
      description: values.description,
      categoryId: BigInt(values.categoryId || 0),
      tags: values.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featuredImage,
      // Secondary image stored as images[0], rest follow
      images: secondaryImage ? [secondaryImage, ...images] : images,
      basePrice: Number(values.basePrice),
      salePrice: Number(values.salePrice),
      gst: Number(values.gst),
      shippingEstimate: Number(values.shippingEstimate),
      weight: Number(values.weight),
      stock: BigInt(values.stock),
      reserved: BigInt(values.reserved),
      lowStockThreshold: BigInt(values.lowStockThreshold),
      minQty: BigInt(values.minQty),
      maxQty: BigInt(values.maxQty),
      seoTitle: values.seoTitle,
      seoDesc: values.seoDesc,
      seoKeywords: values.seoKeywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean),
      variants: values.variants,
      packVariants: packVariants.map((pv) => ({
        ...pv,
        stock: BigInt(pv.stock),
        price: BigInt(pv.price),
        compareAtPrice: pv.compareAtPrice
          ? BigInt(pv.compareAtPrice)
          : undefined,
      })),
      isActive: values.isActive,
      isFeatured: values.tags
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .includes("featured"),
    };
    await onSubmit(payload);
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: "basic", label: "Basic Info" },
    { id: "pricing", label: "Pricing & Shipping" },
    { id: "inventory", label: "Inventory" },
    { id: "seo", label: "SEO" },
  ];

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.22 }}
        className="relative z-10 w-full max-w-4xl bg-card border border-border rounded-2xl shadow-2xl flex flex-col max-h-[92vh]"
        data-ocid="product_modal.dialog"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-foreground">
              {product ? "Edit Product" : "Add Product"}
            </h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={fillAiSeo}
              className="text-xs flex items-center gap-1.5 border-primary/30 text-primary hover:bg-primary/10"
              data-ocid="product_modal.ai_seo_button"
            >
              <Sparkles size={12} /> AI SEO
            </Button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Close"
            data-ocid="product_modal.close_button"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4 border-b border-border shrink-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors -mb-px ${
                activeTab === t.id
                  ? "bg-card border border-border border-b-card text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`product_modal.${t.id}_tab`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col flex-1 min-h-0"
        >
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {activeTab === "basic" && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 space-y-1.5">
                    <Label htmlFor="pm-name">
                      Product Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="pm-name"
                      {...register("name", { required: "Name is required" })}
                      placeholder="e.g. The Legend – Classic Choco Chip"
                      data-ocid="product_modal.name_input"
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pm-slug">Slug</Label>
                    <Input
                      id="pm-slug"
                      {...register("slug")}
                      placeholder="auto-generated"
                      data-ocid="product_modal.slug_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pm-cat">
                      Category <span className="text-destructive">*</span>
                    </Label>
                    <select
                      id="pm-cat"
                      {...register("categoryId", {
                        required: "Category is required",
                      })}
                      className="w-full h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      data-ocid="product_modal.category_select"
                    >
                      <option value="">Select category</option>
                      {categories.map((c) => (
                        <option key={c.id.toString()} value={c.id.toString()}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    {errors.categoryId && (
                      <p className="text-xs text-destructive">
                        {errors.categoryId.message}
                      </p>
                    )}
                  </div>
                  <div className="col-span-2 space-y-1.5">
                    <Label htmlFor="pm-desc">Description</Label>
                    <Textarea
                      id="pm-desc"
                      {...register("description")}
                      rows={4}
                      placeholder="Describe the product..."
                      data-ocid="product_modal.description_textarea"
                    />
                  </div>
                  <div className="col-span-2 space-y-1.5">
                    <Label htmlFor="pm-tags">
                      Tags{" "}
                      <span className="text-xs text-muted-foreground">
                        (comma separated)
                      </span>
                    </Label>
                    <Input
                      id="pm-tags"
                      {...register("tags")}
                      placeholder="chocolate-chip, nutella, bestseller, seasonal, signature"
                      data-ocid="product_modal.tags_input"
                    />
                  </div>
                </div>
                {/* Media */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
                    Media
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Featured Image</Label>
                        <div
                          className="relative border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-colors"
                          style={{ height: 120 }}
                          onClick={() => featuredRef.current?.click()}
                          data-ocid="product_modal.featured_image_dropzone"
                        >
                          {featuredImage ? (
                            <img
                              src={featuredImage}
                              alt="featured"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                              <Upload size={20} />
                              <span className="text-xs">
                                Upload featured image
                              </span>
                            </div>
                          )}
                        </div>
                        <input
                          ref={featuredRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleFeaturedUpload}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>
                          Secondary Image{" "}
                          <span className="text-xs text-muted-foreground">
                            (customers tap to reveal)
                          </span>
                        </Label>
                        <div
                          className="relative border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-colors"
                          style={{ height: 120 }}
                          onClick={() => secondaryRef.current?.click()}
                          data-ocid="product_modal.secondary_image_dropzone"
                        >
                          {secondaryImage ? (
                            <>
                              <img
                                src={secondaryImage}
                                alt="secondary"
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSecondaryImage("");
                                }}
                                className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                                aria-label="Remove secondary image"
                                data-ocid="product_modal.remove_secondary_image_button"
                              >
                                <X size={12} />
                              </button>
                            </>
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-2">
                              <Upload size={20} />
                              <span className="text-xs">
                                Upload secondary image
                              </span>
                            </div>
                          )}
                        </div>
                        <input
                          ref={secondaryRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleSecondaryUpload}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>
                        Additional Images{" "}
                        <span className="text-xs text-muted-foreground">
                          (up to 5)
                        </span>
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {images.map((img, i) => (
                          <div
                            key={`img-${i}`}
                            className="relative w-16 h-16 rounded-lg overflow-hidden border border-border group"
                          >
                            <img
                              src={img}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setImages((prev) =>
                                  prev.filter((_, idx) => idx !== i),
                                )
                              }
                              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                              data-ocid={`product_modal.remove_image_button.${i + 1}`}
                            >
                              <Trash2 size={14} className="text-white" />
                            </button>
                          </div>
                        ))}
                        {images.length < 5 && (
                          <button
                            type="button"
                            onClick={() => imagesRef.current?.click()}
                            className="w-16 h-16 rounded-lg border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                            data-ocid="product_modal.add_images_button"
                          >
                            <Plus size={18} />
                          </button>
                        )}
                      </div>
                      <input
                        ref={imagesRef}
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={handleImagesUpload}
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "pricing" && (
              <>
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
                    Pricing
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="pm-base">
                        Base Price (₹){" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="pm-base"
                        type="number"
                        step="0.01"
                        {...register("basePrice", { required: true, min: 0 })}
                        data-ocid="product_modal.base_price_input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="pm-sale">Sale Price (₹)</Label>
                      <Input
                        id="pm-sale"
                        type="number"
                        step="0.01"
                        {...register("salePrice", { min: 0 })}
                        data-ocid="product_modal.sale_price_input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="pm-gst">GST %</Label>
                      <select
                        id="pm-gst"
                        {...register("gst")}
                        className="w-full h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        data-ocid="product_modal.gst_select"
                      >
                        {GST_OPTIONS.map((g) => (
                          <option key={g} value={g}>
                            {g}%
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  {Number(watchSalePrice) > 0 && (
                    <div className="bg-primary/5 border border-primary/20 rounded-lg px-4 py-2 text-sm">
                      Final Price (incl. GST):{" "}
                      <span className="font-semibold text-primary">
                        ₹{finalPrice.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
                    Shipping
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="pm-ship">Shipping Estimate (₹)</Label>
                      <Input
                        id="pm-ship"
                        type="number"
                        step="0.01"
                        {...register("shippingEstimate")}
                        data-ocid="product_modal.shipping_estimate_input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="pm-weight">Weight (kg)</Label>
                      <Input
                        id="pm-weight"
                        type="number"
                        step="0.01"
                        {...register("weight")}
                        data-ocid="product_modal.weight_input"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "inventory" && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
                  Inventory
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="pm-stock">Stock Quantity</Label>
                    <Input
                      id="pm-stock"
                      type="number"
                      {...register("stock", { min: 0 })}
                      data-ocid="product_modal.stock_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pm-res">Reserved Stock</Label>
                    <Input
                      id="pm-res"
                      type="number"
                      {...register("reserved", { min: 0 })}
                      data-ocid="product_modal.reserved_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pm-low">Low Stock Threshold</Label>
                    <Input
                      id="pm-low"
                      type="number"
                      {...register("lowStockThreshold", { min: 0 })}
                      data-ocid="product_modal.low_stock_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pm-min">Min Order Qty</Label>
                    <Input
                      id="pm-min"
                      type="number"
                      {...register("minQty", { min: 1 })}
                      data-ocid="product_modal.min_qty_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pm-max">Max Order Qty</Label>
                    <Input
                      id="pm-max"
                      type="number"
                      {...register("maxQty", { min: 1 })}
                      data-ocid="product_modal.max_qty_input"
                    />
                  </div>
                </div>
                <div className="space-y-3 pt-3">
                  <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
                    Variants
                  </h3>
                  <Textarea
                    {...register("variants")}
                    placeholder="e.g. Size: S,M,L | Color: Red,Blue"
                    rows={3}
                    data-ocid="product_modal.variants_textarea"
                  />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <Switch
                    id="pm-active"
                    checked={watch("isActive")}
                    onCheckedChange={(v) => setValue("isActive", v)}
                    data-ocid="product_modal.active_toggle"
                  />
                  <Label htmlFor="pm-active" className="cursor-pointer">
                    Active (visible in store)
                  </Label>
                </div>
              </div>
            )}

            {activeTab === "seo" && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-foreground border-b border-border pb-2">
                  SEO Settings
                </h3>
                <div className="space-y-1.5">
                  <Label htmlFor="pm-seo-title">SEO Title</Label>
                  <Input
                    id="pm-seo-title"
                    {...register("seoTitle")}
                    placeholder="Buy Product Name - SUNDAYS | Handcrafted Cookies"
                    data-ocid="product_modal.seo_title_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="pm-seo-desc">SEO Description</Label>
                  <Textarea
                    id="pm-seo-desc"
                    {...register("seoDesc")}
                    rows={3}
                    placeholder="Descriptive text for search engines..."
                    data-ocid="product_modal.seo_desc_textarea"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="pm-seo-kw">
                    SEO Keywords{" "}
                    <span className="text-xs text-muted-foreground">
                      (comma separated)
                    </span>
                  </Label>
                  <Input
                    id="pm-seo-kw"
                    {...register("seoKeywords")}
                    placeholder="handcrafted cookie, artisan bakery, SUNDAYS, Hyderabad"
                    data-ocid="product_modal.seo_keywords_input"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Pack Size Variants */}
          <div className="px-6 py-5 border-t border-border space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                Pack Size Variants
              </h3>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setShowPackForm((v) => !v);
                  setPackFormError("");
                }}
                className="text-xs flex items-center gap-1.5 border-primary/30 text-primary hover:bg-primary/10"
                data-ocid="product_modal.add_pack_button"
              >
                <Plus size={12} /> Add Pack Size
              </Button>
            </div>

            {packVariants.length > 0 && (
              <div className="space-y-2">
                {packVariants.map((pv, idx) => (
                  <div
                    key={pv.id}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-border bg-background"
                    data-ocid={`product_modal.pack_variant.${idx + 1}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-sm font-medium text-foreground truncate">
                        {pv.name}
                      </span>
                      <span className="text-xs text-primary font-semibold">
                        ₹{pv.price}
                      </span>
                      {pv.compareAtPrice ? (
                        <span className="text-xs text-muted-foreground line-through">
                          ₹{pv.compareAtPrice}
                        </span>
                      ) : null}
                      <span className="text-xs text-muted-foreground">
                        Stock: {pv.stock}
                      </span>
                      {!pv.isEnabled && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                          Disabled
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Switch
                        checked={pv.isEnabled}
                        onCheckedChange={(v) =>
                          setPackVariants((prev) =>
                            prev.map((p) =>
                              p.id === pv.id ? { ...p, isEnabled: v } : p,
                            ),
                          )
                        }
                        data-ocid={`product_modal.pack_toggle.${idx + 1}`}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPackVariants((prev) =>
                            prev.filter((p) => p.id !== pv.id),
                          )
                        }
                        className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        aria-label="Remove pack variant"
                        data-ocid={`product_modal.pack_delete.${idx + 1}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <AnimatePresence>
              {showPackForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <PackVariantForm
                    existingNames={packVariants.map((p) =>
                      p.name.toLowerCase(),
                    )}
                    onSave={(pv) => {
                      setPackVariants((prev) => [...prev, pv]);
                      setShowPackForm(false);
                      setPackFormError("");
                    }}
                    onCancel={() => {
                      setShowPackForm(false);
                      setPackFormError("");
                    }}
                    error={packFormError}
                    setError={setPackFormError}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border shrink-0">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="product_modal.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="product_modal.submit_button"
            >
              {isLoading
                ? "Saving..."
                : product
                  ? "Update Product"
                  : "Add Product"}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// ─── Inline Pack Variant Form ────────────────────────────────────────────────
function PackVariantForm({
  existingNames,
  onSave,
  onCancel,
  error,
  setError,
}: {
  existingNames: string[];
  onSave: (pv: PackVariant) => void;
  onCancel: () => void;
  error: string;
  setError: (msg: string) => void;
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [compareAtPrice, setCompareAtPrice] = useState("");
  const [stock, setStock] = useState("");
  const [isEnabled, setIsEnabled] = useState(true);

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Pack name is required.");
      return;
    }
    if (existingNames.includes(trimmed.toLowerCase())) {
      setError("A pack with this name already exists.");
      return;
    }
    const p = Number(price);
    if (Number.isNaN(p) || p < 0) {
      setError("Price must be a non-negative number.");
      return;
    }
    const s = Number(stock);
    if (Number.isNaN(s) || s < 0) {
      setError("Stock must be a non-negative number.");
      return;
    }
    onSave({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: trimmed,
      price: p,
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : undefined,
      stock: Math.floor(s),
      isEnabled,
    });
  };

  return (
    <div className="space-y-3 p-4 rounded-xl border border-primary/20 bg-primary/5">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 space-y-1">
          <Label className="text-xs">Pack Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. 5 Cookies"
            data-ocid="product_modal.pack_name_input"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Price (₹)</Label>
          <Input
            type="number"
            min={0}
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="500"
            data-ocid="product_modal.pack_price_input"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Compare-at Price (₹)</Label>
          <Input
            type="number"
            min={0}
            step="0.01"
            value={compareAtPrice}
            onChange={(e) => setCompareAtPrice(e.target.value)}
            placeholder="Original price"
            data-ocid="product_modal.pack_compare_input"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Stock</Label>
          <Input
            type="number"
            min={0}
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="50"
            data-ocid="product_modal.pack_stock_input"
          />
        </div>
        <div className="flex items-center gap-2">
          <Switch
            checked={isEnabled}
            onCheckedChange={setIsEnabled}
            data-ocid="product_modal.pack_enabled_toggle"
          />
          <Label className="text-xs cursor-pointer">Enabled</Label>
        </div>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <div className="flex items-center justify-end gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onCancel}
          data-ocid="product_modal.pack_cancel_button"
        >
          Cancel
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={handleSave}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-ocid="product_modal.pack_save_button"
        >
          Save Pack
        </Button>
      </div>
    </div>
  );
}
