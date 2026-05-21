import { d as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, A as AnimatePresence, P as Package, s as useProducts, t as useCategories, v as useCreateProduct, w as useUpdateProduct, x as useDeleteProduct, S as Search } from "./index-BO44T8fc.js";
import { B as Button, S as Skeleton } from "./skeleton-CK2c2xlN.js";
import { I as Input } from "./input-zUxMP7Gj.js";
import { L as Label } from "./label-C2zpo0H3.js";
import { S as Switch } from "./switch-BJRREj36.js";
import { T as Textarea } from "./textarea-DG5InAH6.js";
import { u as useForm } from "./index.esm-D5m3GBlo.js";
import { X } from "./x-U2fWvOQS.js";
import { U as Upload } from "./upload-BLQDhHgw.js";
import { T as Trash2 } from "./trash-2-BnII6gJG.js";
import { P as Plus } from "./plus-Bz_rjb_G.js";
import { S as StatusBadge } from "./StatusBadge-CO9MgQsZ.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-Ciqsd2Cx.js";
import { u as ue } from "./index-BFAYH_1t.js";
import { D as Download } from "./download-Pm3b57mu.js";
import { E as Eye } from "./eye-nh8J_Bf2.js";
import { P as Pencil } from "./pencil-DcHTJ9dB.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-5EYEdd7s.js";
import "./index-BrjqR_sy.js";
import "./utils-CsKD3u3Z.js";
import "./clsx-DgYk2OaC.js";
import "./index-BEDqZYOP.js";
import "./index-DnxU2jRO.js";
import "./index-BwCPD_qH.js";
import "./index-DwrhSv3u.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const GST_OPTIONS = [0, 5, 12, 18, 28];
function ProductModal({
  open,
  onClose,
  onSubmit,
  categories,
  product,
  isLoading
}) {
  const [activeTab, setActiveTab] = reactExports.useState("basic");
  const [featuredImage, setFeaturedImage] = reactExports.useState("");
  const [secondaryImage, setSecondaryImage] = reactExports.useState("");
  const [images, setImages] = reactExports.useState([]);
  const [packVariants, setPackVariants] = reactExports.useState([]);
  const [showPackForm, setShowPackForm] = reactExports.useState(false);
  const [packFormError, setPackFormError] = reactExports.useState("");
  const featuredRef = reactExports.useRef(null);
  const secondaryRef = reactExports.useRef(null);
  const imagesRef = reactExports.useRef(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm({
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
      isActive: true
    }
  });
  const watchName = watch("name");
  const watchSalePrice = watch("salePrice");
  const watchGst = watch("gst");
  const finalPrice = Number(watchSalePrice) * (1 + Number(watchGst) / 100);
  reactExports.useEffect(() => {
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
          isActive: product.isActive
        });
        setFeaturedImage(product.featuredImage);
        setSecondaryImage(product.images[0] ?? "");
        setImages(product.images.slice(1));
        setPackVariants(
          product.packVariants ?? []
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
  reactExports.useEffect(() => {
    if (!product) {
      const slug = watchName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      setValue("slug", slug);
    }
  }, [watchName, product, setValue]);
  const handleFeaturedUpload = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        var _a2;
        return setFeaturedImage((_a2 = ev.target) == null ? void 0 : _a2.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSecondaryUpload = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        var _a2;
        return setSecondaryImage((_a2 = ev.target) == null ? void 0 : _a2.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleImagesUpload = (e) => {
    const files = Array.from(e.target.files || []);
    for (const file of files.slice(0, 5 - images.length)) {
      const reader = new FileReader();
      reader.onload = (ev) => setImages((prev) => {
        var _a;
        return [...prev.slice(0, 4), (_a = ev.target) == null ? void 0 : _a.result];
      });
      reader.readAsDataURL(file);
    }
  };
  const fillAiSeo = () => {
    const n = watch("name") || "Product";
    setValue("seoTitle", `Buy ${n} - SUNDAYS | Handcrafted Cookies`);
    setValue(
      "seoDesc",
      `Shop ${n} at SUNDAYS. Premium handcrafted cookies from Hyderabad.`
    );
    setValue(
      "seoKeywords",
      `${n}, handcrafted cookie, artisan bakery, SUNDAYS, Hyderabad`
    );
    setActiveTab("seo");
  };
  const onFormSubmit = async (values) => {
    const payload = {
      name: values.name,
      slug: values.slug,
      description: values.description,
      categoryId: BigInt(values.categoryId || 0),
      tags: values.tags.split(",").map((t) => t.trim()).filter(Boolean),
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
      seoKeywords: values.seoKeywords.split(",").map((k) => k.trim()).filter(Boolean),
      variants: values.variants,
      packVariants: packVariants.map((pv) => ({
        ...pv,
        stock: BigInt(pv.stock),
        price: BigInt(pv.price),
        compareAtPrice: pv.compareAtPrice ? BigInt(pv.compareAtPrice) : void 0
      })),
      isActive: values.isActive,
      isFeatured: values.tags.split(",").map((t) => t.trim().toLowerCase()).includes("featured")
    };
    await onSubmit(payload);
  };
  const tabs = [
    { id: "basic", label: "Basic Info" },
    { id: "pricing", label: "Pricing & Shipping" },
    { id: "inventory", label: "Inventory" },
    { id: "seo", label: "SEO" }
  ];
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      role: "dialog",
      "aria-modal": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "absolute inset-0 bg-black/60 backdrop-blur-sm",
            onClick: onClose
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95, y: 16 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95, y: 16 },
            transition: { duration: 0.22 },
            className: "relative z-10 w-full max-w-4xl bg-card border border-border rounded-2xl shadow-2xl flex flex-col max-h-[92vh]",
            "data-ocid": "product_modal.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground", children: product ? "Edit Product" : "Add Product" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      variant: "outline",
                      onClick: fillAiSeo,
                      className: "text-xs flex items-center gap-1.5 border-primary/30 text-primary hover:bg-primary/10",
                      "data-ocid": "product_modal.ai_seo_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 12 }),
                        " AI SEO"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    className: "p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                    "aria-label": "Close",
                    "data-ocid": "product_modal.close_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 px-6 pt-4 border-b border-border shrink-0", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(t.id),
                  className: `px-4 py-2 text-sm font-medium rounded-t-lg transition-colors -mb-px ${activeTab === t.id ? "bg-card border border-border border-b-card text-primary" : "text-muted-foreground hover:text-foreground"}`,
                  "data-ocid": `product_modal.${t.id}_tab`,
                  children: t.label
                },
                t.id
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "form",
                {
                  onSubmit: handleSubmit(onFormSubmit),
                  className: "flex flex-col flex-1 min-h-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-6 py-5 space-y-5", children: [
                      activeTab === "basic" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "pm-name", children: [
                              "Product Name ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-name",
                                ...register("name", { required: "Name is required" }),
                                placeholder: "e.g. The Legend – Classic Choco Chip",
                                "data-ocid": "product_modal.name_input"
                              }
                            ),
                            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.name.message })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-slug", children: "Slug" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-slug",
                                ...register("slug"),
                                placeholder: "auto-generated",
                                "data-ocid": "product_modal.slug_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "pm-cat", children: [
                              "Category ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "select",
                              {
                                id: "pm-cat",
                                ...register("categoryId", {
                                  required: "Category is required"
                                }),
                                className: "w-full h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                                "data-ocid": "product_modal.category_select",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select category" }),
                                  categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
                                ]
                              }
                            ),
                            errors.categoryId && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.categoryId.message })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-desc", children: "Description" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Textarea,
                              {
                                id: "pm-desc",
                                ...register("description"),
                                rows: 4,
                                placeholder: "Describe the product...",
                                "data-ocid": "product_modal.description_textarea"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "pm-tags", children: [
                              "Tags",
                              " ",
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(comma separated)" })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-tags",
                                ...register("tags"),
                                placeholder: "chocolate-chip, nutella, bestseller, seasonal, signature",
                                "data-ocid": "product_modal.tags_input"
                              }
                            )
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "Media" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 grid grid-cols-2 gap-4", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Featured Image" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    className: "relative border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-colors",
                                    style: { height: 120 },
                                    onClick: () => {
                                      var _a;
                                      return (_a = featuredRef.current) == null ? void 0 : _a.click();
                                    },
                                    "data-ocid": "product_modal.featured_image_dropzone",
                                    children: featuredImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "img",
                                      {
                                        src: featuredImage,
                                        alt: "featured",
                                        className: "w-full h-full object-cover"
                                      }
                                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full text-muted-foreground gap-2", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 20 }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Upload featured image" })
                                    ] })
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "input",
                                  {
                                    ref: featuredRef,
                                    type: "file",
                                    accept: "image/*",
                                    className: "hidden",
                                    onChange: handleFeaturedUpload
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                                  "Secondary Image",
                                  " ",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(customers tap to reveal)" })
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "div",
                                  {
                                    className: "relative border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary/50 transition-colors",
                                    style: { height: 120 },
                                    onClick: () => {
                                      var _a;
                                      return (_a = secondaryRef.current) == null ? void 0 : _a.click();
                                    },
                                    "data-ocid": "product_modal.secondary_image_dropzone",
                                    children: secondaryImage ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "img",
                                        {
                                          src: secondaryImage,
                                          alt: "secondary",
                                          className: "w-full h-full object-cover"
                                        }
                                      ),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "button",
                                        {
                                          type: "button",
                                          onClick: (e) => {
                                            e.stopPropagation();
                                            setSecondaryImage("");
                                          },
                                          className: "absolute top-1.5 right-1.5 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-colors",
                                          "aria-label": "Remove secondary image",
                                          "data-ocid": "product_modal.remove_secondary_image_button",
                                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                                        }
                                      )
                                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full text-muted-foreground gap-2", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 20 }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Upload secondary image" })
                                    ] })
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "input",
                                  {
                                    ref: secondaryRef,
                                    type: "file",
                                    accept: "image/*",
                                    className: "hidden",
                                    onChange: handleSecondaryUpload
                                  }
                                )
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                                "Additional Images",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(up to 5)" })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
                                images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "div",
                                  {
                                    className: "relative w-16 h-16 rounded-lg overflow-hidden border border-border group",
                                    children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "img",
                                        {
                                          src: img,
                                          alt: "",
                                          className: "w-full h-full object-cover"
                                        }
                                      ),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "button",
                                        {
                                          type: "button",
                                          onClick: () => setImages(
                                            (prev) => prev.filter((_, idx) => idx !== i)
                                          ),
                                          className: "absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity",
                                          "data-ocid": `product_modal.remove_image_button.${i + 1}`,
                                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14, className: "text-white" })
                                        }
                                      )
                                    ]
                                  },
                                  `img-${i}`
                                )),
                                images.length < 5 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => {
                                      var _a;
                                      return (_a = imagesRef.current) == null ? void 0 : _a.click();
                                    },
                                    className: "w-16 h-16 rounded-lg border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors",
                                    "data-ocid": "product_modal.add_images_button",
                                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 18 })
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "input",
                                {
                                  ref: imagesRef,
                                  type: "file",
                                  accept: "image/*",
                                  multiple: true,
                                  className: "hidden",
                                  onChange: handleImagesUpload
                                }
                              )
                            ] })
                          ] })
                        ] })
                      ] }),
                      activeTab === "pricing" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "Pricing" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "pm-base", children: [
                                "Base Price (₹)",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Input,
                                {
                                  id: "pm-base",
                                  type: "number",
                                  step: "0.01",
                                  ...register("basePrice", { required: true, min: 0 }),
                                  "data-ocid": "product_modal.base_price_input"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-sale", children: "Sale Price (₹)" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Input,
                                {
                                  id: "pm-sale",
                                  type: "number",
                                  step: "0.01",
                                  ...register("salePrice", { min: 0 }),
                                  "data-ocid": "product_modal.sale_price_input"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-gst", children: "GST %" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "select",
                                {
                                  id: "pm-gst",
                                  ...register("gst"),
                                  className: "w-full h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                                  "data-ocid": "product_modal.gst_select",
                                  children: GST_OPTIONS.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: g, children: [
                                    g,
                                    "%"
                                  ] }, g))
                                }
                              )
                            ] })
                          ] }),
                          Number(watchSalePrice) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-lg px-4 py-2 text-sm", children: [
                            "Final Price (incl. GST):",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-primary", children: [
                              "₹",
                              finalPrice.toFixed(2)
                            ] })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "Shipping" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-ship", children: "Shipping Estimate (₹)" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Input,
                                {
                                  id: "pm-ship",
                                  type: "number",
                                  step: "0.01",
                                  ...register("shippingEstimate"),
                                  "data-ocid": "product_modal.shipping_estimate_input"
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-weight", children: "Weight (kg)" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Input,
                                {
                                  id: "pm-weight",
                                  type: "number",
                                  step: "0.01",
                                  ...register("weight"),
                                  "data-ocid": "product_modal.weight_input"
                                }
                              )
                            ] })
                          ] })
                        ] })
                      ] }),
                      activeTab === "inventory" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "Inventory" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-stock", children: "Stock Quantity" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-stock",
                                type: "number",
                                ...register("stock", { min: 0 }),
                                "data-ocid": "product_modal.stock_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-res", children: "Reserved Stock" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-res",
                                type: "number",
                                ...register("reserved", { min: 0 }),
                                "data-ocid": "product_modal.reserved_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-low", children: "Low Stock Threshold" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-low",
                                type: "number",
                                ...register("lowStockThreshold", { min: 0 }),
                                "data-ocid": "product_modal.low_stock_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-min", children: "Min Order Qty" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-min",
                                type: "number",
                                ...register("minQty", { min: 1 }),
                                "data-ocid": "product_modal.min_qty_input"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-max", children: "Max Order Qty" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "pm-max",
                                type: "number",
                                ...register("maxQty", { min: 1 }),
                                "data-ocid": "product_modal.max_qty_input"
                              }
                            )
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "Variants" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Textarea,
                            {
                              ...register("variants"),
                              placeholder: "e.g. Size: S,M,L | Color: Red,Blue",
                              rows: 3,
                              "data-ocid": "product_modal.variants_textarea"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Switch,
                            {
                              id: "pm-active",
                              checked: watch("isActive"),
                              onCheckedChange: (v) => setValue("isActive", v),
                              "data-ocid": "product_modal.active_toggle"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-active", className: "cursor-pointer", children: "Active (visible in store)" })
                        ] })
                      ] }),
                      activeTab === "seo" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground border-b border-border pb-2", children: "SEO Settings" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-seo-title", children: "SEO Title" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "pm-seo-title",
                              ...register("seoTitle"),
                              placeholder: "Buy Product Name - SUNDAYS | Handcrafted Cookies",
                              "data-ocid": "product_modal.seo_title_input"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pm-seo-desc", children: "SEO Description" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Textarea,
                            {
                              id: "pm-seo-desc",
                              ...register("seoDesc"),
                              rows: 3,
                              placeholder: "Descriptive text for search engines...",
                              "data-ocid": "product_modal.seo_desc_textarea"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "pm-seo-kw", children: [
                            "SEO Keywords",
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(comma separated)" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "pm-seo-kw",
                              ...register("seoKeywords"),
                              placeholder: "handcrafted cookie, artisan bakery, SUNDAYS, Hyderabad",
                              "data-ocid": "product_modal.seo_keywords_input"
                            }
                          )
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 border-t border-border space-y-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: "Pack Size Variants" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          Button,
                          {
                            type: "button",
                            size: "sm",
                            variant: "outline",
                            onClick: () => {
                              setShowPackForm((v) => !v);
                              setPackFormError("");
                            },
                            className: "text-xs flex items-center gap-1.5 border-primary/30 text-primary hover:bg-primary/10",
                            "data-ocid": "product_modal.add_pack_button",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                              " Add Pack Size"
                            ]
                          }
                        )
                      ] }),
                      packVariants.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: packVariants.map((pv, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-border bg-background",
                          "data-ocid": `product_modal.pack_variant.${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground truncate", children: pv.name }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-primary font-semibold", children: [
                                "₹",
                                pv.price
                              ] }),
                              pv.compareAtPrice ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground line-through", children: [
                                "₹",
                                pv.compareAtPrice
                              ] }) : null,
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                                "Stock: ",
                                pv.stock
                              ] }),
                              !pv.isEnabled && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground", children: "Disabled" })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Switch,
                                {
                                  checked: pv.isEnabled,
                                  onCheckedChange: (v) => setPackVariants(
                                    (prev) => prev.map(
                                      (p) => p.id === pv.id ? { ...p, isEnabled: v } : p
                                    )
                                  ),
                                  "data-ocid": `product_modal.pack_toggle.${idx + 1}`
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => setPackVariants(
                                    (prev) => prev.filter((p) => p.id !== pv.id)
                                  ),
                                  className: "p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors",
                                  "aria-label": "Remove pack variant",
                                  "data-ocid": `product_modal.pack_delete.${idx + 1}`,
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                                }
                              )
                            ] })
                          ]
                        },
                        pv.id
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showPackForm && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { opacity: 0, height: 0 },
                          animate: { opacity: 1, height: "auto" },
                          exit: { opacity: 0, height: 0 },
                          className: "overflow-hidden",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            PackVariantForm,
                            {
                              existingNames: packVariants.map(
                                (p) => p.name.toLowerCase()
                              ),
                              onSave: (pv) => {
                                setPackVariants((prev) => [...prev, pv]);
                                setShowPackForm(false);
                                setPackFormError("");
                              },
                              onCancel: () => {
                                setShowPackForm(false);
                                setPackFormError("");
                              },
                              error: packFormError,
                              setError: setPackFormError
                            }
                          )
                        }
                      ) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 px-6 py-4 border-t border-border shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "outline",
                          onClick: onClose,
                          "data-ocid": "product_modal.cancel_button",
                          children: "Cancel"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "submit",
                          disabled: isLoading,
                          className: "bg-primary text-primary-foreground hover:bg-primary/90",
                          "data-ocid": "product_modal.submit_button",
                          children: isLoading ? "Saving..." : product ? "Update Product" : "Add Product"
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function PackVariantForm({
  existingNames,
  onSave,
  onCancel,
  error,
  setError
}) {
  const [name, setName] = reactExports.useState("");
  const [price, setPrice] = reactExports.useState("");
  const [compareAtPrice, setCompareAtPrice] = reactExports.useState("");
  const [stock, setStock] = reactExports.useState("");
  const [isEnabled, setIsEnabled] = reactExports.useState(true);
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
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : void 0,
      stock: Math.floor(s),
      isEnabled
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 p-4 rounded-xl border border-primary/20 bg-primary/5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Pack Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: "e.g. 5 Cookies",
            "data-ocid": "product_modal.pack_name_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Price (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: 0,
            step: "0.01",
            value: price,
            onChange: (e) => setPrice(e.target.value),
            placeholder: "500",
            "data-ocid": "product_modal.pack_price_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Compare-at Price (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: 0,
            step: "0.01",
            value: compareAtPrice,
            onChange: (e) => setCompareAtPrice(e.target.value),
            placeholder: "Original price",
            "data-ocid": "product_modal.pack_compare_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Stock" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: 0,
            value: stock,
            onChange: (e) => setStock(e.target.value),
            placeholder: "50",
            "data-ocid": "product_modal.pack_stock_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: isEnabled,
            onCheckedChange: setIsEnabled,
            "data-ocid": "product_modal.pack_enabled_toggle"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs cursor-pointer", children: "Enabled" })
      ] })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          variant: "outline",
          onClick: onCancel,
          "data-ocid": "product_modal.pack_cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "sm",
          onClick: handleSave,
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          "data-ocid": "product_modal.pack_save_button",
          children: "Save Pack"
        }
      )
    ] })
  ] });
}
function ProductPreviewModal({
  open,
  onClose,
  product,
  categories
}) {
  if (!open || !product) return null;
  const category = categories.find((c) => c.id === product.categoryId);
  const isLowStock = Number(product.stock) <= Number(product.lowStockThreshold);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      role: "dialog",
      "aria-modal": "true",
      "data-ocid": "product_preview.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "absolute inset-0 bg-black/60 backdrop-blur-sm",
            onClick: onClose
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.95, y: 10 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.95, y: 10 },
            transition: { duration: 0.2 },
            className: "relative z-10 w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Product Preview" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    className: "p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                    "aria-label": "Close",
                    "data-ocid": "product_preview.close_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 overflow-y-auto max-h-[75vh]", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-5 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-36 h-36 rounded-xl border border-border overflow-hidden bg-muted flex items-center justify-center shrink-0", children: product.featuredImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: product.featuredImage,
                      alt: product.name,
                      className: "w-full h-full object-cover"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 32, className: "text-muted-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 mb-1 flex-wrap", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold text-foreground", children: product.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        StatusBadge,
                        {
                          variant: product.isActive ? "default" : "secondary",
                          children: product.isActive ? "Active" : "Inactive"
                        }
                      ),
                      isLowStock && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: "destructive", children: "Low Stock" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-2", children: [
                      "/",
                      product.slug
                    ] }),
                    category && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary font-medium mb-2", children: category.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-3", children: product.description || "No description" })
                  ] })
                ] }),
                product.images.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-5 overflow-x-auto pb-1", children: product.images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: img,
                    alt: "",
                    className: "w-16 h-16 rounded-lg object-cover border border-border shrink-0"
                  },
                  `img-${i}`
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3 mb-5", children: [
                  {
                    label: "Base Price",
                    value: `₹${product.basePrice.toFixed(2)}`
                  },
                  {
                    label: "Sale Price",
                    value: `₹${product.salePrice.toFixed(2)}`
                  },
                  { label: "GST", value: `${product.gst}%` },
                  { label: "Stock", value: Number(product.stock).toString() },
                  { label: "Reserved", value: Number(product.reserved).toString() },
                  {
                    label: "Min/Max Qty",
                    value: `${Number(product.minQty)} / ${Number(product.maxQty)}`
                  }
                ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-lg p-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: value })
                ] }, label)) }),
                product.tags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-3", children: product.tags.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "px-2 py-0.5 bg-muted text-muted-foreground rounded-md text-xs",
                    children: t
                  },
                  t
                )) }),
                product.seoTitle && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-lg p-3 mt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-primary mb-1", children: "SEO" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: product.seoTitle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: product.seoDesc })
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
const PAGE_SIZE = 10;
function fmt(n) {
  return `₹${n.toFixed(2)}`;
}
function fmtDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function ProductsPage() {
  const { data: products = [], isLoading: prodLoading } = useProducts();
  const { data: categories = [], isLoading: catLoading } = useCategories();
  const createMut = useCreateProduct();
  const updateMut = useUpdateProduct();
  const deleteMut = useDeleteProduct();
  const [search, setSearch] = reactExports.useState("");
  const [catFilter, setCatFilter] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [page, setPage] = reactExports.useState(1);
  const [selected, setSelected] = reactExports.useState(/* @__PURE__ */ new Set());
  const [editProduct, setEditProduct] = reactExports.useState(null);
  const [previewProduct, setPreviewProduct] = reactExports.useState(null);
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [bulkDeleteOpen, setBulkDeleteOpen] = reactExports.useState(false);
  const [singleDeleteId, setSingleDeleteId] = reactExports.useState(null);
  const [modalLoading, setModalLoading] = reactExports.useState(false);
  const isLoading = prodLoading || catLoading;
  const filtered = reactExports.useMemo(() => {
    let list = products;
    if (search)
      list = list.filter(
        (p) => p.name.toLowerCase().includes(search.toLowerCase())
      );
    if (catFilter)
      list = list.filter((p) => p.categoryId.toString() === catFilter);
    if (statusFilter === "active") list = list.filter((p) => p.isActive);
    if (statusFilter === "inactive") list = list.filter((p) => !p.isActive);
    return list;
  }, [products, search, catFilter, statusFilter]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const allSelected = paginated.length > 0 && paginated.every((p) => selected.has(p.id.toString()));
  const toggleSelect = (id) => setSelected((prev) => {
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
  const getCatName = (catId) => {
    var _a;
    return ((_a = categories.find((c) => c.id === catId)) == null ? void 0 : _a.name) ?? "—";
  };
  const handleAddProduct = async (data) => {
    setModalLoading(true);
    try {
      await createMut.mutateAsync(data);
      ue.success("Product created successfully");
      setAddOpen(false);
    } catch {
      ue.error("Failed to create product");
    } finally {
      setModalLoading(false);
    }
  };
  const handleEditProduct = async (data) => {
    if (!editProduct) return;
    setModalLoading(true);
    try {
      await updateMut.mutateAsync({ id: editProduct.id, p: data });
      ue.success("Product updated");
      setEditProduct(null);
    } catch {
      ue.error("Failed to update product");
    } finally {
      setModalLoading(false);
    }
  };
  const handleToggleActive = async (product) => {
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
          maxQty: product.maxQty
        }
      });
      ue.success(
        `Product ${!product.isActive ? "activated" : "deactivated"}`
      );
    } catch {
      ue.error("Failed to update product");
    }
  };
  const handleDuplicate = async (product) => {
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
        categoryId: product.categoryId
      });
      ue.success("Product duplicated");
    } catch {
      ue.error("Failed to duplicate product");
    }
  };
  const confirmDelete = async (id) => {
    try {
      await deleteMut.mutateAsync(id);
      setSingleDeleteId(null);
      ue.success("Product deleted");
    } catch {
      ue.error("Failed to delete product");
    }
  };
  const handleBulkDelete = async () => {
    try {
      await Promise.all(
        [...selected].map((id) => deleteMut.mutateAsync(BigInt(id)))
      );
      setSelected(/* @__PURE__ */ new Set());
      setBulkDeleteOpen(false);
      ue.success(`${selected.size} product(s) deleted`);
    } catch {
      ue.error("Bulk delete failed");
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
      "Created"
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
      fmtDate(p.createdAt)
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products.csv";
    a.click();
    URL.revokeObjectURL(url);
    ue.success("CSV exported");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "products.page", className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Products" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          products.length,
          " total products"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: exportCSV,
            className: "flex items-center gap-1.5",
            "data-ocid": "products.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
              " Export CSV"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            onClick: () => setAddOpen(true),
            className: "flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90",
            "data-ocid": "products.add_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
              " Add Product"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-56", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 15,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search products...",
            value: search,
            onChange: (e) => {
              setSearch(e.target.value);
              setPage(1);
            },
            className: "pl-9",
            "data-ocid": "products.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: catFilter,
          onChange: (e) => {
            setCatFilter(e.target.value);
            setPage(1);
          },
          className: "h-9 px-3 rounded-md border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring min-w-40",
          "data-ocid": "products.category_filter",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Categories" }),
            categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center rounded-md border border-input overflow-hidden", children: ["all", "active", "inactive"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            setStatusFilter(s);
            setPage(1);
          },
          className: `px-3 py-1.5 text-sm capitalize transition-colors ${statusFilter === s ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"}`,
          "data-ocid": `products.status_filter_${s}`,
          children: s
        },
        s
      )) }),
      selected.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          className: "flex items-center gap-2 ml-auto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
              selected.size,
              " selected"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "destructive",
                size: "sm",
                onClick: () => setBulkDeleteOpen(true),
                "data-ocid": "products.bulk_delete_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14, className: "mr-1" }),
                  " Delete"
                ]
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10 px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: allSelected,
              onChange: toggleAll,
              className: "w-4 h-4 rounded border-input accent-primary cursor-pointer",
              "data-ocid": "products.select_all_checkbox"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-left font-medium text-muted-foreground", children: "Product" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-left font-medium text-muted-foreground", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right font-medium text-muted-foreground", children: "Stock" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right font-medium text-muted-foreground", children: "Reserved" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-right font-medium text-muted-foreground", children: "Price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-center font-medium text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-left font-medium text-muted-foreground", children: "Created" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-3 text-center font-medium text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border last:border-0", children: Array.from({ length: 9 }).map((__, j) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }, j)) }, i)) : paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 9,
            className: "text-center py-16 text-muted-foreground",
            "data-ocid": "products.empty_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "📦" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "No products found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: "Try adjusting your filters or add a new product" })
            ] })
          }
        ) }) : paginated.map((product, idx) => {
          const isLowStock = Number(product.stock) <= Number(product.lowStockThreshold);
          const isSelected = selected.has(product.id.toString());
          const rowNum = (page - 1) * PAGE_SIZE + idx + 1;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.tr,
            {
              initial: { opacity: 0, y: 4 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: idx * 0.03 },
              className: `border-b border-border last:border-0 hover:bg-muted/20 transition-colors ${isSelected ? "bg-primary/5" : ""}`,
              "data-ocid": `products.item.${rowNum}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: isSelected,
                    onChange: () => toggleSelect(product.id.toString()),
                    className: "w-4 h-4 rounded border-input accent-primary cursor-pointer",
                    "data-ocid": `products.checkbox.${rowNum}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg border border-border overflow-hidden bg-muted shrink-0", children: product.featuredImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: product.featuredImage,
                      alt: "",
                      className: "w-full h-full object-cover"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-muted-foreground text-xs", children: "📦" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate max-w-40", children: product.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate max-w-40", children: [
                      "/",
                      product.slug
                    ] })
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-muted-foreground text-xs whitespace-nowrap", children: getCatName(product.categoryId) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3 text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-medium text-sm ${isLowStock ? "text-destructive" : "text-foreground"}`,
                      children: Number(product.stock)
                    }
                  ),
                  isLowStock && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatusBadge,
                    {
                      variant: "destructive",
                      className: "ml-1.5 text-xs px-1 py-0",
                      children: "Low"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right text-sm text-muted-foreground", children: Number(product.reserved) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-3 py-3 text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground", children: fmt(product.salePrice || product.basePrice) }),
                  product.salePrice > 0 && product.salePrice < product.basePrice && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground line-through", children: fmt(product.basePrice) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: product.isActive,
                    onCheckedChange: () => handleToggleActive(product),
                    "data-ocid": `products.status_toggle.${rowNum}`
                  }
                ) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-xs text-muted-foreground whitespace-nowrap", children: fmtDate(product.createdAt) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPreviewProduct(product),
                      className: "p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors",
                      "aria-label": "Preview",
                      "data-ocid": `products.preview_button.${rowNum}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setEditProduct(product),
                      className: "p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors",
                      "aria-label": "Edit",
                      "data-ocid": `products.edit_button.${rowNum}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleDuplicate(product),
                      className: "p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
                      "aria-label": "Duplicate",
                      "data-ocid": `products.duplicate_button.${rowNum}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSingleDeleteId(product.id),
                      className: "p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors",
                      "aria-label": "Delete",
                      "data-ocid": `products.delete_button.${rowNum}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                    }
                  )
                ] }) })
              ]
            },
            product.id.toString()
          );
        }) })
      ] }) }),
      !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-t border-border bg-muted/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Showing ",
          (page - 1) * PAGE_SIZE + 1,
          "–",
          Math.min(page * PAGE_SIZE, filtered.length),
          " of ",
          filtered.length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPage((p) => Math.max(1, p - 1)),
              disabled: page === 1,
              className: "p-1.5 rounded-md border border-input text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
              "data-ocid": "products.pagination_prev",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 15 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground font-medium min-w-16 text-center", children: [
            "Page ",
            page,
            " / ",
            totalPages
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
              disabled: page === totalPages,
              className: "p-1.5 rounded-md border border-input text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors",
              "data-ocid": "products.pagination_next",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 15 })
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: addOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductModal,
      {
        open: addOpen,
        onClose: () => setAddOpen(false),
        onSubmit: handleAddProduct,
        categories,
        isLoading: modalLoading
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: editProduct && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductModal,
      {
        open: !!editProduct,
        onClose: () => setEditProduct(null),
        onSubmit: handleEditProduct,
        categories,
        product: editProduct,
        isLoading: modalLoading
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: previewProduct && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProductPreviewModal,
      {
        open: !!previewProduct,
        onClose: () => setPreviewProduct(null),
        product: previewProduct,
        categories
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!singleDeleteId,
        onOpenChange: (o) => !o && setSingleDeleteId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "products.delete_dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Product?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone. The product will be permanently removed." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "products.delete_cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: () => singleDeleteId && confirmDelete(singleDeleteId),
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "products.delete_confirm_button",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: bulkDeleteOpen, onOpenChange: setBulkDeleteOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "products.bulk_delete_dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
          "Delete ",
          selected.size,
          " Product(s)?"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This will permanently delete all selected products. This cannot be undone." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "products.bulk_delete_cancel_button", children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlertDialogAction,
          {
            onClick: handleBulkDelete,
            className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            "data-ocid": "products.bulk_delete_confirm_button",
            children: "Delete All"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  ProductsPage as default
};
