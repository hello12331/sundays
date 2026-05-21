import CouponTypes "../types/coupon";

module {
  public type Coupon = CouponTypes.Coupon;
  public type CouponInput = CouponTypes.CouponInput;

  public func newCoupon(id : Nat, input : CouponInput, createdAt : Int) : Coupon {
    {
      id;
      code = input.code;
      couponType = input.couponType;
      couponCategory = input.couponCategory;
      pincodes = input.pincodes;
      minSubtotal = input.minSubtotal;
      freeDelivery = input.freeDelivery;
      value = input.value;
      minOrderValue = input.minOrderValue;
      maxDiscount = input.maxDiscount;
      usageLimit = input.usageLimit;
      usedCount = 0;
      startDate = input.startDate;
      expiryDate = input.expiryDate;
      isActive = input.isActive;
      createdAt;
    };
  };

  public func applyCouponInput(existing : Coupon, input : CouponInput) : Coupon {
    {
      existing with
      code = input.code;
      couponType = input.couponType;
      couponCategory = input.couponCategory;
      pincodes = input.pincodes;
      minSubtotal = input.minSubtotal;
      freeDelivery = input.freeDelivery;
      value = input.value;
      minOrderValue = input.minOrderValue;
      maxDiscount = input.maxDiscount;
      usageLimit = input.usageLimit;
      startDate = input.startDate;
      expiryDate = input.expiryDate;
      isActive = input.isActive;
    };
  };
}
