import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SeoSettings {
    metaDescription: string;
    copyrightText: string;
    keywords: string;
    ogImage: string;
    metaTitle: string;
    socialSharingImage: string;
}
export type Result_2 = {
    __kind__: "ok";
    ok: OrderTrackingResult;
} | {
    __kind__: "err";
    err: string;
};
export interface PincodeInput {
    deliveryCharge: bigint;
    area: string;
    city: string;
    code: string;
    zone: string;
    isActive: boolean;
}
export interface CategoryInput {
    seoTitle: string;
    seoDesc: string;
    sortOrder: bigint;
    name: string;
    slug: string;
    isActive: boolean;
    image: string;
}
export interface Pincode {
    id: bigint;
    deliveryCharge: bigint;
    area: string;
    city: string;
    code: string;
    createdAt: bigint;
    zone: string;
    isActive: boolean;
}
export interface SocialLink {
    url: string;
    openInNewTab: boolean;
    enabled: boolean;
}
export interface SocialLinks {
    twitter?: SocialLink;
    instagram?: SocialLink;
    threads?: SocialLink;
    pinterest?: SocialLink;
    facebook?: SocialLink;
    youtube?: SocialLink;
}
export interface StatusEntry {
    status: string;
    description: string;
    timestamp: bigint;
}
export interface OrderItem {
    qty: bigint;
    productId: bigint;
    productName: string;
    price: number;
}
export type Result_5 = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface OrderInput {
    shippingCharge: number;
    customerName: string;
    customerNotes: string;
    couponCode: string;
    paymentStatus: string;
    paymentMethod: string;
    billingAddress: string;
    customerPhone: string;
    deliveryPincode: string;
    couponDiscount: number;
    totalAmount: number;
    shippingAddress: string;
    customerId: bigint;
    items: Array<OrderItem>;
    customerEmail: string;
    subtotal: number;
}
export type Result_1 = {
    __kind__: "ok";
    ok: ContentSettings;
} | {
    __kind__: "err";
    err: string;
};
export interface OrderTrackingResult {
    customerName: string;
    status: string;
    statusHistory: Array<StatusEntry>;
    orderId: string;
    orderNumber: string;
}
export interface ContentSettingsInput {
    seo?: SeoSettings;
    whatsappBulkMessage?: string;
    businessHours?: string;
    deliveryLocations?: string;
    socialLinks?: SocialLinks;
    footerPages?: Array<FooterPage>;
    whatsappOrderMessage?: string;
    siteName?: string;
    whatsappNumber?: string;
    supportEmail?: string;
    address?: string;
    whatsappDefaultMessage?: string;
    phone?: string;
    supportAvailabilityText?: string;
    whatsappEnabled?: boolean;
    websiteContent?: WebsiteContent;
    whatsappSupportMessage?: string;
}
export type Result_4 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface SettingsInput {
    seoTitle: string;
    seoDesc: string;
    storeAddress: string;
    seoKeywords: string;
    storeName: string;
    contactEmail: string;
    sessionTimeout: bigint;
    contactPhone: string;
}
export interface Review {
    id: bigint;
    customerName: string;
    status: string;
    adminReply: string;
    profileImage?: string;
    createdAt: bigint;
    reviewText: string;
    productId: bigint;
    productName: string;
    isVerifiedPurchase: boolean;
    customerId: bigint;
    rating: bigint;
    images: Array<string>;
}
export interface Category {
    id: bigint;
    seoTitle: string;
    seoDesc: string;
    sortOrder: bigint;
    name: string;
    createdAt: bigint;
    slug: string;
    isActive: boolean;
    image: string;
}
export interface ProductInput {
    gst: number;
    categoryId: bigint;
    weight: number;
    seoTitle: string;
    lowStockThreshold: bigint;
    seoDesc: string;
    featuredImage: string;
    name: string;
    secondImage?: string;
    slug: string;
    tags: Array<string>;
    reserved: bigint;
    minQty: bigint;
    description: string;
    packVariants?: Array<PackVariant>;
    variants: string;
    isActive: boolean;
    stock: bigint;
    isFeatured: boolean;
    seoKeywords: Array<string>;
    shippingEstimate: number;
    salePrice: number;
    maxQty: bigint;
    basePrice: number;
    images: Array<string>;
}
export interface InvoiceItem {
    qty: bigint;
    total: number;
    productName: string;
    unitPrice: number;
}
export interface Coupon {
    id: bigint;
    couponType: string;
    maxDiscount: number;
    minSubtotal?: bigint;
    value: number;
    freeDelivery?: boolean;
    expiryDate: bigint;
    code: string;
    createdAt: bigint;
    pincodes?: Array<string>;
    usedCount: bigint;
    minOrderValue: number;
    isActive: boolean;
    usageLimit: bigint;
    couponCategory: string;
    startDate: bigint;
}
export interface ActivityLog {
    id: bigint;
    action: string;
    admin: string;
    timestamp: bigint;
    details: string;
}
export interface Invoice {
    customerName: string;
    deliveryAddress: string;
    couponCode: string;
    deliveryCharge: number;
    paymentStatus: string;
    paymentMethod: string;
    billingAddress: string;
    customerPhone: string;
    finalTotal: number;
    brandTagline: string;
    orderId: bigint;
    invoiceDate: bigint;
    couponDiscount: number;
    brandName: string;
    items: Array<InvoiceItem>;
    orderNumber: bigint;
    customerEmail: string;
    subtotal: number;
}
export interface PackVariant {
    id: string;
    name: string;
    isEnabled: boolean;
    stock: bigint;
    compareAtPrice?: bigint;
    price: bigint;
}
export interface Order {
    id: bigint;
    shippingCharge: number;
    customerName: string;
    customerNotes: string;
    couponCode: string;
    paymentStatus: string;
    paymentMethod: string;
    billingAddress: string;
    customerPhone: string;
    deliveryPincode: string;
    orderStatus: string;
    createdAt: bigint;
    couponDiscount: number;
    totalAmount: number;
    shippingAddress: string;
    customerId: bigint;
    items: Array<OrderItem>;
    orderNumber: bigint;
    adminNotes: string;
    customerEmail: string;
    subtotal: number;
}
export interface Customer {
    id: bigint;
    status: string;
    name: string;
    createdAt: bigint;
    email: string;
    addresses: Array<string>;
    notes: string;
    phone: string;
}
export interface ContentSettings {
    seo: SeoSettings;
    whatsappBulkMessage: string;
    businessHours: string;
    deliveryLocations: string;
    socialLinks: SocialLinks;
    footerPages: Array<FooterPage>;
    whatsappOrderMessage: string;
    siteName: string;
    whatsappNumber: string;
    updatedAt: bigint;
    supportEmail: string;
    address: string;
    whatsappDefaultMessage: string;
    phone: string;
    supportAvailabilityText: string;
    whatsappEnabled: boolean;
    websiteContent: WebsiteContent;
    whatsappSupportMessage: string;
}
export interface Settings {
    seoTitle: string;
    seoDesc: string;
    adminPasswordHash: string;
    storeAddress: string;
    seoKeywords: string;
    storeName: string;
    contactEmail: string;
    sessionTimeout: bigint;
    contactPhone: string;
}
export type Result = {
    __kind__: "ok";
    ok: Pincode;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: boolean;
} | {
    __kind__: "err";
    err: string;
};
export interface FooterPage {
    id: string;
    title: string;
    content: string;
    published: boolean;
    slug: string;
    updatedAt: bigint;
}
export interface Notification {
    id: bigint;
    title: string;
    notifType: string;
    createdAt: bigint;
    isRead: boolean;
    message: string;
}
export interface CouponInput {
    couponType: string;
    maxDiscount: number;
    minSubtotal?: bigint;
    value: number;
    freeDelivery?: boolean;
    expiryDate: bigint;
    code: string;
    pincodes?: Array<string>;
    minOrderValue: number;
    isActive: boolean;
    usageLimit: bigint;
    couponCategory: string;
    startDate: bigint;
}
export interface WebsiteContent {
    heroHeading: string;
    brandStory: string;
    missionText: string;
    founderSection: string;
    deliveryNotes: string;
    footerDescription: string;
    heroSubtitle: string;
    trackOrderText: string;
    contactSection: string;
    supportText: string;
    aboutContent: string;
}
export interface Product {
    id: bigint;
    gst: number;
    categoryId: bigint;
    weight: number;
    seoTitle: string;
    lowStockThreshold: bigint;
    seoDesc: string;
    featuredImage: string;
    name: string;
    createdAt: bigint;
    secondImage?: string;
    slug: string;
    tags: Array<string>;
    reserved: bigint;
    minQty: bigint;
    description: string;
    packVariants: Array<PackVariant>;
    variants: string;
    isActive: boolean;
    stock: bigint;
    isFeatured: boolean;
    seoKeywords: Array<string>;
    shippingEstimate: number;
    salePrice: number;
    maxQty: bigint;
    basePrice: number;
    images: Array<string>;
}
export interface AnalyticsData {
    totalProducts: bigint;
    totalOrders: bigint;
    returningCustomers: bigint;
    pendingOrders: bigint;
    lowStockProducts: bigint;
    conversionRate: number;
    totalRevenue: number;
    totalCategories: bigint;
    totalReviews: bigint;
    totalCoupons: bigint;
    totalCustomers: bigint;
}
export interface backendInterface {
    addAdminReply(id: bigint, reply: string): Promise<Review | null>;
    adminLogin(email: string, password: string): Promise<Result_5>;
    applyCouponUsage(code: string): Promise<boolean>;
    changeAdminPassword(oldPassword: string, newPassword: string): Promise<Result_4>;
    createCategory(c: CategoryInput): Promise<Category>;
    createCoupon(c: CouponInput): Promise<Coupon>;
    createNotification(notifType: string, title: string, message: string): Promise<Notification>;
    createOrder(o: OrderInput): Promise<Order>;
    createPincode(input: PincodeInput): Promise<Result>;
    createProduct(p: ProductInput): Promise<Product>;
    createPublicOrder(o: OrderInput): Promise<Order>;
    deleteCategory(id: bigint): Promise<boolean>;
    deleteCoupon(id: bigint): Promise<boolean>;
    deleteNotification(id: bigint): Promise<boolean>;
    deleteOrder(id: bigint): Promise<boolean>;
    deletePincode(id: bigint): Promise<Result_3>;
    deleteProduct(id: bigint): Promise<boolean>;
    deleteReview(id: bigint): Promise<boolean>;
    getActivityLogs(): Promise<Array<ActivityLog>>;
    getAnalyticsSummary(): Promise<AnalyticsData>;
    getApprovedReviews(): Promise<Array<Review>>;
    getCategories(): Promise<Array<Category>>;
    getCategoryPerformance(): Promise<Array<{
        categoryId: bigint;
        revenue: number;
        categoryName: string;
        orderCount: bigint;
    }>>;
    getContentSettings(): Promise<ContentSettings>;
    getCoupons(): Promise<Array<Coupon>>;
    getCustomer(id: bigint): Promise<Customer | null>;
    getCustomers(): Promise<Array<Customer>>;
    getDeliveryCharge(code: string): Promise<bigint | null>;
    getInvoice(orderId: bigint): Promise<Invoice | null>;
    getNotifications(): Promise<Array<Notification>>;
    getOrder(id: bigint): Promise<Order | null>;
    getOrderByNumber(orderNumber: bigint): Promise<Order | null>;
    getOrders(statusFilter: string | null, paymentStatusFilter: string | null, searchQuery: string | null, startDate: bigint | null, endDate: bigint | null, page: bigint | null, pageSize: bigint | null): Promise<Array<Order>>;
    getPincodes(): Promise<Array<Pincode>>;
    getProduct(id: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getPublicCategories(): Promise<Array<Category>>;
    getPublicProducts(): Promise<Array<Product>>;
    getReviews(): Promise<Array<Review>>;
    getSettings(): Promise<Settings>;
    getTopProducts(): Promise<Array<{
        revenue: number;
        productId: bigint;
        productName: string;
        orderCount: bigint;
    }>>;
    getUnreadNotificationCount(): Promise<bigint>;
    initSeedData(): Promise<boolean>;
    markAllNotificationsRead(): Promise<boolean>;
    markNotificationRead(id: bigint): Promise<boolean>;
    reorderCategory(id: bigint, direction: string): Promise<boolean>;
    submitPublicReview(customerName: string, productId: bigint, productName: string, rating: bigint, reviewText: string, images: Array<string>, profileImage: string | null): Promise<Review>;
    toggleCoupon(id: bigint): Promise<Coupon | null>;
    togglePincode(id: bigint, isActive: boolean): Promise<Result>;
    trackOrder(orderId: string, email: string | null, phone: string | null): Promise<Result_2>;
    updateCategory(id: bigint, c: CategoryInput): Promise<Category | null>;
    updateContentSettings(input: ContentSettingsInput): Promise<Result_1>;
    updateCoupon(id: bigint, c: CouponInput): Promise<Coupon | null>;
    updateCustomerNotes(id: bigint, notes: string): Promise<Customer | null>;
    updateCustomerStatus(id: bigint, status: string): Promise<Customer | null>;
    updateOrderNotes(id: bigint, adminNotes: string): Promise<Order | null>;
    updateOrderStatus(id: bigint, status: string): Promise<Order | null>;
    updatePincode(id: bigint, input: PincodeInput): Promise<Result>;
    updateProduct(id: bigint, p: ProductInput): Promise<Product | null>;
    updateReviewProfileImage(id: bigint, profileImage: string | null): Promise<Review | null>;
    updateReviewStatus(id: bigint, status: string): Promise<Review | null>;
    updateSettings(s: SettingsInput): Promise<Settings>;
    validateCouponCode(code: string, orderTotal: number, subtotal: number, pincode: string): Promise<number | null>;
    validatePincode(code: string): Promise<boolean>;
    validatePincodeWithZone(code: string, subtotal: bigint): Promise<{
        deliveryCharge: bigint;
        isFreeDelivery: boolean;
        valid: boolean;
        zone: string;
    }>;
}
