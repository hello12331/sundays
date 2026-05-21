module {
  public type PackVariant = {
    id : Text;
    name : Text;
    price : Nat;
    compareAtPrice : ?Nat;
    stock : Nat;
    isEnabled : Bool;
  };

  public type Product = {
    id : Nat;
    name : Text;
    slug : Text;
    description : Text;
    categoryId : Nat;
    images : [Text];
    secondImage : ?Text;
    featuredImage : Text;
    basePrice : Float;
    salePrice : Float;
    gst : Float;
    shippingEstimate : Float;
    weight : Float;
    stock : Nat;
    reserved : Nat;
    lowStockThreshold : Nat;
    minQty : Nat;
    maxQty : Nat;
    seoTitle : Text;
    seoDesc : Text;
    seoKeywords : [Text];
    tags : [Text];
    variants : Text;
    isActive : Bool;
    isFeatured : Bool;
    packVariants : [PackVariant];
    createdAt : Int;
  };

  public type ProductInput = {
    name : Text;
    slug : Text;
    description : Text;
    categoryId : Nat;
    images : [Text];
    secondImage : ?Text;
    featuredImage : Text;
    basePrice : Float;
    salePrice : Float;
    gst : Float;
    shippingEstimate : Float;
    weight : Float;
    stock : Nat;
    reserved : Nat;
    lowStockThreshold : Nat;
    minQty : Nat;
    maxQty : Nat;
    seoTitle : Text;
    seoDesc : Text;
    seoKeywords : [Text];
    tags : [Text];
    variants : Text;
    isActive : Bool;
    isFeatured : Bool;
    packVariants : ?[PackVariant];
  };

  public type Category = {
    id : Nat;
    name : Text;
    slug : Text;
    image : Text;
    sortOrder : Nat;
    seoTitle : Text;
    seoDesc : Text;
    isActive : Bool;
    createdAt : Int;
  };

  public type CategoryInput = {
    name : Text;
    slug : Text;
    image : Text;
    sortOrder : Nat;
    seoTitle : Text;
    seoDesc : Text;
    isActive : Bool;
  };
}
