import ProductTypes "../types/product";

module {
  public type Product = ProductTypes.Product;
  public type ProductInput = ProductTypes.ProductInput;
  public type Category = ProductTypes.Category;
  public type CategoryInput = ProductTypes.CategoryInput;

  public func newProduct(id : Nat, input : ProductInput, createdAt : Int) : Product {
    {
      id;
      name = input.name;
      slug = input.slug;
      description = input.description;
      categoryId = input.categoryId;
      images = input.images;
      secondImage = input.secondImage;
      featuredImage = input.featuredImage;
      basePrice = input.basePrice;
      salePrice = input.salePrice;
      gst = input.gst;
      shippingEstimate = input.shippingEstimate;
      weight = input.weight;
      stock = input.stock;
      reserved = input.reserved;
      lowStockThreshold = input.lowStockThreshold;
      minQty = input.minQty;
      maxQty = input.maxQty;
      seoTitle = input.seoTitle;
      seoDesc = input.seoDesc;
      seoKeywords = input.seoKeywords;
      tags = input.tags;
      variants = input.variants;
      packVariants = switch (input.packVariants) { case (?pv) pv; case null [] };
      isActive = input.isActive;
      isFeatured = input.isFeatured;
      createdAt;
    };
  };

  public func applyProductInput(existing : Product, input : ProductInput) : Product {
    {
      existing with
      name = input.name;
      slug = input.slug;
      description = input.description;
      categoryId = input.categoryId;
      images = input.images;
      secondImage = input.secondImage;
      featuredImage = input.featuredImage;
      basePrice = input.basePrice;
      salePrice = input.salePrice;
      gst = input.gst;
      shippingEstimate = input.shippingEstimate;
      weight = input.weight;
      stock = input.stock;
      reserved = input.reserved;
      lowStockThreshold = input.lowStockThreshold;
      minQty = input.minQty;
      maxQty = input.maxQty;
      seoTitle = input.seoTitle;
      seoDesc = input.seoDesc;
      seoKeywords = input.seoKeywords;
      tags = input.tags;
      variants = input.variants;
      packVariants = switch (input.packVariants) { case (?pv) pv; case null existing.packVariants };
      isActive = input.isActive;
      isFeatured = input.isFeatured;
    };
  };

  public func newCategory(id : Nat, input : CategoryInput, sortOrder : Nat, createdAt : Int) : Category {
    {
      id;
      name = input.name;
      slug = input.slug;
      image = input.image;
      sortOrder;
      seoTitle = input.seoTitle;
      seoDesc = input.seoDesc;
      isActive = input.isActive;
      createdAt;
    };
  };

  public func applyCategoryInput(existing : Category, input : CategoryInput) : Category {
    {
      existing with
      name = input.name;
      slug = input.slug;
      image = input.image;
      sortOrder = input.sortOrder;
      seoTitle = input.seoTitle;
      seoDesc = input.seoDesc;
      isActive = input.isActive;
    };
  };
}
