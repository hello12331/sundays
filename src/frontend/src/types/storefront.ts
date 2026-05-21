// Storefront-specific types for the SUNDAYS public-facing experience

export interface StorefrontProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Category display name (e.g. "Menu") */
  category: string;
  /** Raw category ID for internal use */
  categoryId: string;
  images: string[];
  featuredImage: string;
  /** Alias for featuredImage / first image — used by dynamic menu grid */
  price: number;
  basePrice: number;
  salePrice?: number;
  gst: number;
  stock?: number;
  isEggless: boolean;
  isBestseller: boolean;
  isActive: boolean;
  /** Whether this product is pinned to the top of the menu grid */
  isFeatured: boolean;
  tags: string[];
  /** Secondary image shown on tap/hover — dual-image toggle */
  secondImage?: string;
  /** Minimum order quantity enforced in cart and checkout */
  minQty?: number;
  /** Pack size variants with individual pricing */
  packVariants?: PackVariant[];
}

export interface PackVariant {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  isEnabled: boolean;
}

export interface StorefrontCategory {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
}

export interface StorefrontReview {
  id: string;
  customerName: string;
  productId: string;
  productName: string;
  rating: number;
  reviewText: string;
  images: string[];
  isVerifiedPurchase: boolean;
  createdAt: string;
  /** Reviewer profile image URL — uploaded by admin or customer */
  profileImage?: string;
  /** Reviewer role or company for display in review card */
  reviewerRole?: string;
}

export interface StorefrontOrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface StorefrontOrderInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    line1: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: StorefrontOrderItem[];
  subtotal: number;
  shippingCharge: number;
  tax: number;
  total: number;
  couponCode?: string;
  couponDiscount?: number;
}

export interface Pincode {
  id: string;
  code: string;
  zone: string;
  deliveryCharge: number;
  isActive: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "flat" | "percentage" | "free_shipping";
  discountValue: number;
  minSubtotal?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  startDate?: string;
  expiryDate?: string;
  isActive: boolean;
  couponCategory?: string;
  pincodes?: string[];
  freeDelivery?: boolean;
}

export interface OrderSummary {
  orderNumber?: number;
  orderId: string;
  status: string;
  paymentStatus: string;
  total: number;
  createdAt: string;
}

export interface CookieSelection {
  legendCount: number;
  nutellaCount: number;
  total: number;
  packType: "3-pack" | "6-pack";
}
