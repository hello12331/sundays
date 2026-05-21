import List "mo:core/List";
import AdminTypes "types/admin";
import ProductTypes "types/product";
import OrderTypes "types/order";
import CouponTypes "types/coupon";
import ReviewTypes "types/review";
import NotifTypes "types/notification";
import AuthMixin "mixins/auth-api";
import ProductMixin "mixins/product-api";
import OrderMixin "mixins/order-api";
import CouponMixin "mixins/coupon-api";
import ReviewMixin "mixins/review-api";
import NotifMixin "mixins/notification-api";
import AnalyticsMixin "mixins/analytics-api";
import SeedMixin "mixins/seed-api";
import PincodeTypes "types/pincode";
import PincodeMixin "mixins/pincode-api";
import ContentTypes "types/content";
import ContentMixin "mixins/content-api";









actor {
  // --- Admin & Settings state ---
  let admins = List.empty<AdminTypes.Admin>();
  let activityLogs = List.empty<AdminTypes.ActivityLog>();
  let adminState = { var nextLogId : Nat = 0 };
  let settingsState = {
    var data : AdminTypes.Settings = {
      storeName = "SUNDAYS";
      storeAddress = "Hyderabad, Telangana, India";
      contactEmail = "admin@sundays.com";
      contactPhone = "+91-9999999999";
      seoTitle = "SUNDAYS - Hyderabad's Handcrafted Cookies";
      seoDesc = "Premium handcrafted cookies baked fresh in Hyderabad. 100% eggless.";
      seoKeywords = "handcrafted cookies, hyderabad cookies, eggless cookies";
      adminPasswordHash = "sundays_sundays123";
      sessionTimeout = 3600;
    };
  };

  // --- Product & Category state ---
  let products = List.empty<ProductTypes.Product>();
  let categories = List.empty<ProductTypes.Category>();
  let productState = { var nextProductId : Nat = 1; var nextCategoryId : Nat = 1 };

  // --- Order & Customer state ---
  let orders = List.empty<OrderTypes.Order>();
  let customers = List.empty<OrderTypes.Customer>();
  let orderState = { var nextOrderId : Nat = 1; var nextCustomerId : Nat = 1; var orderCounter : Nat = 101 };

  // --- Coupon state ---
  let coupons = List.empty<CouponTypes.Coupon>();
  let couponState = { var nextCouponId : Nat = 1 };

  // --- Review state ---
  let reviews = List.empty<ReviewTypes.Review>();
  let reviewState = { var nextReviewId : Nat = 1 };

  // --- Notification state ---
  let notifications = List.empty<NotifTypes.Notification>();
  let notifState = { var nextNotifId : Nat = 1 };

  // --- Pincode state ---
  let pincodes = List.empty<PincodeTypes.Pincode>();
  let pincodeState = { var nextPincodeId : Nat = 1 };

  // --- Content settings state ---
  let contentSettingsState = { var data : ContentTypes.ContentSettings = ContentTypes.defaultContentSettings() };

  // --- Seed guard ---
  let seeded = { var done : Bool = false };

  // Ensure master admin credentials are always correct after deploy
  settingsState.data := { settingsState.data with adminPasswordHash = "sundays_sundays123" };

  // --- Mixin inclusions ---
  include AuthMixin(admins, activityLogs, adminState, settingsState);
  include ProductMixin(products, categories, productState, notifications, notifState);
  include OrderMixin(orders, customers, orderState, notifications, notifState, products);
  include CouponMixin(coupons, couponState);
  include ReviewMixin(reviews, reviewState);
  include NotifMixin(notifications, notifState);
  include AnalyticsMixin(products, categories, orders, customers, coupons, reviews);
  include PincodeMixin(pincodes, pincodeState);
  include ContentMixin(contentSettingsState);
  include SeedMixin(
    products, categories, orders, customers,
    coupons, reviews, notifications, activityLogs,
    productState, orderState, couponState, reviewState,
    notifState, adminState, seeded, settingsState,
    pincodes, pincodeState
  );
}
