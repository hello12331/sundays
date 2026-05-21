import { createActor } from "@/backend";
import type { Product, Review } from "@/backend";
import type { StorefrontProduct, StorefrontReview } from "@/types/storefront";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

function useAct() {
  return useActor(createActor);
}

function mapProduct(p: Product): StorefrontProduct {
  return {
    id: p.id.toString(),
    name: p.name,
    slug: p.slug,
    description: p.description,
    category: "Menu",
    categoryId: p.categoryId.toString(),
    images: p.images,
    featuredImage: p.featuredImage,
    price: p.salePrice > 0 ? p.salePrice : p.basePrice,
    basePrice: p.basePrice,
    salePrice: p.salePrice > 0 ? p.salePrice : undefined,
    gst: p.gst,
    stock: Number(p.stock),
    isEggless: p.tags.some((t) => t.toLowerCase().includes("eggless")),
    isBestseller: p.tags.some((t) => t.toLowerCase().includes("bestseller")),
    isActive: p.isActive,
    isFeatured: p.tags.some((t) => t.toLowerCase().includes("featured")),
    tags: p.tags,
    // secondImage: if featuredImage is set, secondary is images[0]; otherwise secondary is images[1]
    secondImage: p.featuredImage
      ? p.images.length > 0
        ? p.images[0]
        : undefined
      : p.images.length > 1
        ? p.images[1]
        : undefined,
    minQty: Number(p.minQty) > 1 ? Number(p.minQty) : undefined,
  };
}

function mapReview(r: Review): StorefrontReview {
  return {
    id: r.id.toString(),
    customerName: r.customerName,
    productId: r.productId.toString(),
    productName: r.productName,
    rating: Number(r.rating),
    reviewText: r.reviewText,
    images: r.images,
    isVerifiedPurchase: r.isVerifiedPurchase,
    createdAt: new Date(Number(r.createdAt) / 1_000_000).toISOString(),
  };
}

export function usePublicProducts() {
  const { actor, isFetching } = useAct();
  const query = useQuery<StorefrontProduct[]>({
    queryKey: ["public-products"],
    queryFn: async () => {
      if (!actor) return [];
      const products = await actor.getPublicProducts();
      return products.map(mapProduct);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
    refetchInterval: 30_000,
  });

  return {
    products: query.data ?? [],
    loading: query.isLoading,
    error: query.error ? String(query.error) : null,
  };
}

export function useApprovedReviews() {
  const { actor, isFetching } = useAct();
  const query = useQuery<StorefrontReview[]>({
    queryKey: ["approved-reviews"],
    queryFn: async () => {
      if (!actor) return [];
      const reviews = await actor.getApprovedReviews();
      return reviews.map(mapReview);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });

  return {
    reviews: query.data ?? [],
    loading: query.isLoading,
  };
}
