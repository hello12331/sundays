import CouponTypes "../types/coupon";
import CouponLib "../lib/coupon";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  coupons : List.List<CouponTypes.Coupon>,
  state : { var nextCouponId : Nat }
) {
  public query func validateCouponCode(code : Text, orderTotal : Float, subtotal : Float, pincode : Text) : async ?Float {
    let now = Time.now();
    switch (coupons.find(func(c) { c.code == code and c.isActive and c.startDate <= now and c.expiryDate >= now and c.usedCount < c.usageLimit })) {
      case null { null };
      case (?coupon) {
        if (orderTotal < coupon.minOrderValue) return null;
        // check category-specific rules
        let catOk = if (coupon.couponCategory == "pincode") {
          switch (coupon.pincodes) {
            case (?pins) { pins.find(func(p) { p == pincode }) != null };
            case null { false };
          };
        } else if (coupon.couponCategory == "subtotal") {
          switch (coupon.minSubtotal) {
            case (?minSub) { subtotal >= minSub.toFloat() };
            case null { true };
          };
        } else {
          true; // cart, delivery, or unrecognised
        };
        if (not catOk) return null;
        // freeDelivery coupon type — return the shipping amount as discount
        if (coupon.couponCategory == "delivery") {
          return ?coupon.maxDiscount;
        };
        if (coupon.couponType == "free_shipping") {
          ?coupon.maxDiscount;
        } else if (coupon.couponType == "percentage") {
          let disc = orderTotal * coupon.value / 100.0;
          ?(if (disc > coupon.maxDiscount) coupon.maxDiscount else disc);
        } else {
          // flat
          ?(if (coupon.value > coupon.maxDiscount) coupon.maxDiscount else coupon.value);
        };
      };
    };
  };

  public shared func applyCouponUsage(code : Text) : async Bool {
    var found = false;
    coupons.mapInPlace(func(coupon) {
      if (coupon.code == code) {
        found := true;
        { coupon with usedCount = coupon.usedCount + 1 };
      } else coupon;
    });
    found;
  };

  public query func getCoupons() : async [CouponTypes.Coupon] {
    coupons.toArray();
  };

  public shared func createCoupon(c : CouponTypes.CouponInput) : async CouponTypes.Coupon {
    let id = state.nextCouponId;
    state.nextCouponId += 1;
    let coupon = CouponLib.newCoupon(id, c, Time.now());
    coupons.add(coupon);
    coupon;
  };

  public shared func updateCoupon(id : Nat, c : CouponTypes.CouponInput) : async ?CouponTypes.Coupon {
    var updated : ?CouponTypes.Coupon = null;
    coupons.mapInPlace(func(coupon) {
      if (coupon.id == id) {
        let u = CouponLib.applyCouponInput(coupon, c);
        updated := ?u;
        u;
      } else coupon;
    });
    updated;
  };

  public shared func deleteCoupon(id : Nat) : async Bool {
    let before = coupons.size();
    let filtered = coupons.filter(func(c) { c.id != id });
    coupons.clear();
    coupons.append(filtered);
    coupons.size() < before;
  };

  public shared func toggleCoupon(id : Nat) : async ?CouponTypes.Coupon {
    var updated : ?CouponTypes.Coupon = null;
    coupons.mapInPlace(func(coupon) {
      if (coupon.id == id) {
        let u = { coupon with isActive = not coupon.isActive };
        updated := ?u;
        u;
      } else coupon;
    });
    updated;
  };
}
