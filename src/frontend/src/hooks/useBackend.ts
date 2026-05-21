import { ContentSettings, ContentSettingsInput, createActor } from "@/backend";
import type {
  AnalyticsData,
  Category,
  Coupon,
  Customer,
  Notification,
  Order,
  Product,
  Review,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useAct() {
  return useActor(createActor);
}

export function useProducts() {
  const { actor, isFetching } = useAct();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCategories() {
  const { actor, isFetching } = useAct();
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export interface OrderFilters {
  statusFilter?: string;
  paymentStatusFilter?: string;
  searchQuery?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}

export function useOrders(filters?: OrderFilters) {
  const { actor, isFetching } = useAct();
  // Note: backend getOrders() takes no params — filtering done client-side
  void filters; // filters applied client-side until backend supports params
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOrders(null, null, null, null, null, null, null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useOrder(id: bigint) {
  const { actor, isFetching } = useAct();
  return useQuery<Order | null>({
    queryKey: ["order", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getOrder(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCustomers() {
  const { actor, isFetching } = useAct();
  return useQuery<Customer[]>({
    queryKey: ["customers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCustomers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCustomer(id: bigint) {
  const { actor, isFetching } = useAct();
  return useQuery<Customer | null>({
    queryKey: ["customer", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCustomer(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCoupons() {
  const { actor, isFetching } = useAct();
  return useQuery<Coupon[]>({
    queryKey: ["coupons"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCoupons();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useReviews() {
  const { actor, isFetching } = useAct();
  return useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReviews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useNotifications() {
  const { actor, isFetching } = useAct();
  return useQuery<Notification[]>({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotifications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAnalytics() {
  const { actor, isFetching } = useAct();
  return useQuery<AnalyticsData | null>({
    queryKey: ["analytics"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAnalyticsSummary();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTopProducts() {
  const { actor, isFetching } = useAct();
  return useQuery<
    Array<{
      revenue: number;
      productId: bigint;
      productName: string;
      orderCount: bigint;
    }>
  >({
    queryKey: ["top-products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCategoryPerformance() {
  const { actor, isFetching } = useAct();
  return useQuery<
    Array<{
      categoryId: bigint;
      revenue: number;
      categoryName: string;
      orderCount: bigint;
    }>
  >({
    queryKey: ["category-performance"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategoryPerformance();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useActivityLogs() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["activity-logs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActivityLogs();
    },
    enabled: !!actor && !isFetching,
  });
}

// Category mutation hooks
export function useCreateCategory() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (c: import("@/backend").CategoryInput) =>
      actor!.createCategory(c),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useUpdateCategory() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      c,
    }: { id: bigint; c: import("@/backend").CategoryInput }) =>
      actor!.updateCategory(id, c),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useDeleteCategory() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteCategory(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useReorderCategory() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, direction }: { id: bigint; direction: string }) =>
      actor!.reorderCategory(id, direction),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useCreateProduct() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: import("@/backend").ProductInput) =>
      actor!.createProduct(p),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      p,
    }: { id: bigint; p: import("@/backend").ProductInput }) =>
      actor!.updateProduct(id, p),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

// Mutation hooks
export function useUpdateOrderStatus() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: bigint; status: string }) =>
      actor!.updateOrderStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}
export function useUpdateOrderNotes() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, adminNotes }: { id: bigint; adminNotes: string }) =>
      actor!.updateOrderNotes(id, adminNotes),
    onSuccess: (_, v) => {
      qc.invalidateQueries({ queryKey: ["order", v.id.toString()] });
    },
  });
}

export function useDeleteOrder() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteOrder(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

export function useDeleteProduct() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteProduct(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteCoupon() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteCoupon(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coupons"] }),
  });
}

export function useToggleCoupon() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.toggleCoupon(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coupons"] }),
  });
}

export function useUpdateReviewStatus() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: bigint; status: string }) =>
      actor!.updateReviewStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reviews"] }),
  });
}

export function useAddAdminReply() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reply }: { id: bigint; reply: string }) =>
      actor!.addAdminReply(id, reply),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reviews"] }),
  });
}

export function useDeleteReview() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteReview(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reviews"] }),
  });
}

export function useCreateCoupon() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (c: import("@/backend").CouponInput) => actor!.createCoupon(c),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coupons"] }),
  });
}

export function useUpdateCoupon() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      c,
    }: { id: bigint; c: import("@/backend").CouponInput }) =>
      actor!.updateCoupon(id, c),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coupons"] }),
  });
}

export function useUpdateCustomerStatus() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: bigint; status: string }) =>
      actor!.updateCustomerStatus(id, status),
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ["customers"] });
      qc.invalidateQueries({ queryKey: ["customer", variables.id.toString()] });
    },
  });
}

export function useUpdateCustomerNotes() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: bigint; notes: string }) =>
      actor!.updateCustomerNotes(id, notes),
    onSuccess: (_, v) => {
      qc.invalidateQueries({ queryKey: ["customers"] });
      qc.invalidateQueries({ queryKey: ["customer", v.id.toString()] });
    },
  });
}

export function useMarkNotificationRead() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.markNotificationRead(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useMarkAllNotificationsRead() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => actor!.markAllNotificationsRead(),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}
export function useDeleteNotification() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deleteNotification(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useSettings() {
  const { actor, isFetching } = useAct();
  return useQuery<import("@/backend").Settings | null>({
    queryKey: ["settings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSettings() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (s: import("@/backend").SettingsInput) =>
      actor!.updateSettings(s),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["settings"] }),
  });
}

export function useChangeAdminPassword() {
  const { actor } = useAct();
  return useMutation({
    mutationFn: ({ oldPwd, newPwd }: { oldPwd: string; newPwd: string }) =>
      actor!.changeAdminPassword(oldPwd, newPwd),
  });
}

// Storefront-specific hooks
export function useApprovedReviews() {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["approved-reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getApprovedReviews();
    },
    enabled: !!actor && !isFetching,
  });
}

/** Validates pincode against active serviceable pincodes */
export function useValidatePincode(code: string) {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["validate-pincode", code],
    queryFn: async () => {
      if (!actor || !code) return null;
      return actor.validatePincode(code);
    },
    enabled: !!actor && !isFetching && code.length >= 6,
  });
}

/** Fetch invoice data for a given order ID */
export function useGetInvoice(orderId: bigint | null) {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["invoice", orderId?.toString()],
    queryFn: async () => {
      if (!actor || !orderId) return null;
      return actor.getOrder(orderId);
    },
    enabled: !!actor && !isFetching && orderId !== null,
  });
}

/** Validates a coupon code against the current order total */
export function useValidateCoupon(code: string, subtotal: number) {
  const { actor, isFetching } = useAct();
  return useQuery({
    queryKey: ["validate-coupon", code, subtotal],
    queryFn: async () => {
      if (!actor || !code) return null;
      return actor.validateCouponCode(code, subtotal, subtotal, "");
    },
    enabled: !!actor && !isFetching && code.length > 0,
  });
}

export function useTrackOrder() {
  const { actor } = useAct();
  return useMutation({
    mutationFn: async ({
      orderId,
      email,
      phone,
    }: {
      orderId: string;
      email: string | null;
      phone: string | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.trackOrder(orderId, email, phone);
    },
  });
}

export function useContentSettings() {
  const { actor, isFetching } = useAct();
  return useQuery<import("@/backend").ContentSettings | null>({
    queryKey: ["content-settings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getContentSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateContentSettings() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: import("@/backend").ContentSettingsInput) =>
      actor!.updateContentSettings(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content-settings"] }),
  });
}

export function useCreateReview() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (r: {
      customerName: string;
      productId: bigint;
      productName: string;
      rating: bigint;
      reviewText: string;
      images: string[];
    }) =>
      actor!.submitPublicReview(
        r.customerName,
        r.productId,
        r.productName,
        r.rating,
        r.reviewText,
        r.images,
        null,
      ),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
      qc.invalidateQueries({ queryKey: ["approved-reviews"] });
    },
  });
}

// Pincode hooks
export function usePincodes() {
  const { actor, isFetching } = useAct();
  return useQuery<import("@/backend").Pincode[]>({
    queryKey: ["pincodes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPincodes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatePincode() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: import("@/backend").PincodeInput) =>
      actor!.createPincode(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["pincodes"] }),
  });
}

export function useUpdatePincode() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      input,
    }: { id: bigint; input: import("@/backend").PincodeInput }) =>
      actor!.updatePincode(id, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["pincodes"] }),
  });
}

export function useDeletePincode() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => actor!.deletePincode(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["pincodes"] }),
  });
}

export function useTogglePincode() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: bigint; isActive: boolean }) =>
      actor!.togglePincode(id, isActive),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["pincodes"] }),
  });
}

export function useUpdateReviewProfileImage() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, imageUrl }: { id: bigint; imageUrl: string }) => {
      // Backend method will be available after bindgen when updateReviewProfileImage is added
      if (
        actor &&
        typeof (actor as unknown as Record<string, unknown>)[
          "updateReviewProfileImage"
        ] === "function"
      ) {
        return (
          actor as unknown as Record<
            string,
            (id: bigint, url: string) => Promise<unknown>
          >
        )["updateReviewProfileImage"](id, imageUrl);
      }
      return null;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
      qc.invalidateQueries({ queryKey: ["approved-reviews"] });
    },
  });
}
