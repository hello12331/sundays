module {
  public type Coupon = {
    id : Nat;
    code : Text;
    couponType : Text;
    couponCategory : Text;
    pincodes : ?[Text];
    minSubtotal : ?Nat;
    freeDelivery : ?Bool;
    value : Float;
    minOrderValue : Float;
    maxDiscount : Float;
    usageLimit : Nat;
    usedCount : Nat;
    startDate : Int;
    expiryDate : Int;
    isActive : Bool;
    createdAt : Int;
  };

  public type CouponInput = {
    code : Text;
    couponType : Text;
    couponCategory : Text;
    pincodes : ?[Text];
    minSubtotal : ?Nat;
    freeDelivery : ?Bool;
    value : Float;
    minOrderValue : Float;
    maxDiscount : Float;
    usageLimit : Nat;
    startDate : Int;
    expiryDate : Int;
    isActive : Bool;
  };
}
