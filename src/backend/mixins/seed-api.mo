import ProductTypes "../types/product";
import AdminTypes "../types/admin";
import ProductLib "../lib/product";
import AdminLib "../lib/admin";
import List "mo:core/List";
import Time "mo:core/Time";
import OrderTypes "../types/order";
import CouponTypes "../types/coupon";
import ReviewTypes "../types/review";
import NotifTypes "../types/notification";
import PincodeTypes "../types/pincode";

mixin (
  products : List.List<ProductTypes.Product>,
  categories : List.List<ProductTypes.Category>,
  orders : List.List<OrderTypes.Order>,
  customers : List.List<OrderTypes.Customer>,
  coupons : List.List<CouponTypes.Coupon>,
  reviews : List.List<ReviewTypes.Review>,
  notifications : List.List<NotifTypes.Notification>,
  activityLogs : List.List<AdminTypes.ActivityLog>,
  productState : { var nextProductId : Nat; var nextCategoryId : Nat },
  orderState : { var nextOrderId : Nat; var nextCustomerId : Nat; var orderCounter : Nat },
  couponState : { var nextCouponId : Nat },
  reviewState : { var nextReviewId : Nat },
  notifState : { var nextNotifId : Nat },
  logState : { var nextLogId : Nat },
  seeded : { var done : Bool },
  settings : { var data : AdminTypes.Settings },
  pincodes : List.List<PincodeTypes.Pincode>,
  pincodeState : { var nextPincodeId : Nat }
) {
  public shared func initSeedData() : async Bool {
    // Always reset admin password regardless of seeded state
    settings.data := { settings.data with adminPasswordHash = AdminLib.hashPassword("sundays123") };

    // Clear all collections first
    products.clear();
    categories.clear();
    orders.clear();
    customers.clear();
    coupons.clear();
    reviews.clear();
    notifications.clear();
    activityLogs.clear();

    // Reset all ID counters
    productState.nextProductId := 1;
    productState.nextCategoryId := 1;
    orderState.nextOrderId := 1;
    orderState.nextCustomerId := 1;
    orderState.orderCounter := 101;
    couponState.nextCouponId := 1;
    reviewState.nextReviewId := 1;
    notifState.nextNotifId := 1;
    logState.nextLogId := 1;
    pincodeState.nextPincodeId := 1;
    pincodes.clear();

    // Mark as seeded
    seeded.done := true;

    let now = Time.now();

    // ---- SEED: ONE category only ----
    let id = productState.nextCategoryId;
    productState.nextCategoryId += 1;
    categories.add(ProductLib.newCategory(id, {
      name = "Menu";
      slug = "menu";
      image = "";
      sortOrder = 0;
      seoTitle = "SUNDAYS Menu";
      seoDesc = "Handcrafted cookies from SUNDAYS Hyderabad";
      isActive = true;
    }, 0, now));

    // ---- SEED: Hyderabad Pincodes ----
    // Zone 1 pincodes -> ₹49 delivery
    let zone1 = ["500049", "500050", "500072", "500085", "500090"];
    for (code in zone1.vals()) {
      let pid = pincodeState.nextPincodeId;
      pincodeState.nextPincodeId += 1;
      pincodes.add({
        id = pid;
        code;
        area = "Hyderabad";
        city = "Hyderabad";
        zone = "zone1";
        deliveryCharge = 49;
        isActive = true;
        createdAt = now;
      });
    };

    // Zone 2 pincodes -> ₹79 delivery
    let zone2 = ["500016", "500018", "500032", "500037", "500038", "500081", "500084", "500089"];
    for (code in zone2.vals()) {
      let pid = pincodeState.nextPincodeId;
      pincodeState.nextPincodeId += 1;
      pincodes.add({
        id = pid;
        code;
        area = "Hyderabad";
        city = "Hyderabad";
        zone = "zone2";
        deliveryCharge = 79;
        isActive = true;
        createdAt = now;
      });
    };

    // Zone 3: remaining 500001-500118 not in zone1 or zone2 -> ₹99 delivery
    let zone1Set = ["500049", "500050", "500072", "500085", "500090"];
    let zone2Set = ["500016", "500018", "500032", "500037", "500038", "500081", "500084", "500089"];
    var n : Nat = 500001;
    label z3loop while (n <= 500118) {
      let code = n.toText();
      let inZ1 = zone1Set.find(func(c) { c == code }) != null;
      let inZ2 = zone2Set.find(func(c) { c == code }) != null;
      if (not inZ1 and not inZ2) {
        let pid = pincodeState.nextPincodeId;
        pincodeState.nextPincodeId += 1;
        pincodes.add({
          id = pid;
          code;
          area = "Hyderabad";
          city = "Hyderabad";
          zone = "zone3";
          deliveryCharge = 99;
          isActive = true;
          createdAt = now;
        });
      };
      n += 1;
    };

    true;
  };
}
