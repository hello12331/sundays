import NotifTypes "../types/notification";
import Map "mo:core/Map";
import List "mo:core/List";
import ProductTypes "../types/product";
import OrderTypes "../types/order";
import CouponTypes "../types/coupon";
import ReviewTypes "../types/review";

mixin (
  products : List.List<ProductTypes.Product>,
  categories : List.List<ProductTypes.Category>,
  orders : List.List<OrderTypes.Order>,
  customers : List.List<OrderTypes.Customer>,
  coupons : List.List<CouponTypes.Coupon>,
  reviews : List.List<ReviewTypes.Review>
) {
  public query func getAnalyticsSummary() : async NotifTypes.AnalyticsData {
    let totalRevenue = orders.foldLeft(0.0, func(acc, o) { acc + o.totalAmount });
    let totalOrders = orders.size();
    let totalProducts = products.size();
    let totalCategories = categories.size();
    let pendingOrders = orders.filter(func(o) { o.paymentStatus == "Pending" }).size();
    let lowStockProducts = products.filter(func(p) { p.stock <= p.lowStockThreshold }).size();
    let totalCustomers = customers.size();
    let totalCoupons = coupons.size();
    let totalReviews = reviews.size();
    let conversionRate : Float = if (totalCustomers == 0) 0.0 else {
      (totalOrders.toFloat() / totalCustomers.toFloat()) * 100.0
    };
    let returningCustomers = customers.filter(func(c) {
      orders.filter(func(o) { o.customerId == c.id }).size() > 1
    }).size();
    {
      totalRevenue;
      totalOrders;
      totalProducts;
      totalCategories;
      pendingOrders;
      lowStockProducts;
      totalCustomers;
      totalCoupons;
      totalReviews;
      conversionRate;
      returningCustomers;
    };
  };

  public query func getTopProducts() : async [{ productId : Nat; productName : Text; revenue : Float; orderCount : Nat }] {
    // Accumulate using immutable records; re-insert updated value into Map
    type ProdEntry = { name : Text; revenue : Float; count : Nat };
    let accMap = Map.empty<Nat, ProdEntry>();
    orders.forEach(func(o) {
      o.items.forEach(func(item) {
        let itemRev = item.price * item.qty.toFloat();
        switch (accMap.get(item.productId)) {
          case (?entry) {
            accMap.add(item.productId, { name = entry.name; revenue = entry.revenue + itemRev; count = entry.count + 1 });
          };
          case null {
            accMap.add(item.productId, { name = item.productName; revenue = itemRev; count = 1 });
          };
        };
      });
    });
    let arr = accMap.entries().map(func((pid, e)) {
      { productId = pid; productName = e.name; revenue = e.revenue; orderCount = e.count }
    }).toArray();
    let sorted = arr.sort(func(a, b) {
      if (a.revenue > b.revenue) #less
      else if (a.revenue < b.revenue) #greater
      else #equal
    });
    if (sorted.size() <= 5) sorted
    else sorted.sliceToArray(0, 5);
  };

  public query func getCategoryPerformance() : async [{ categoryId : Nat; categoryName : Text; revenue : Float; orderCount : Nat }] {
    type CatEntry = { name : Text; revenue : Float; count : Nat };
    let catMap = Map.empty<Nat, CatEntry>();
    orders.forEach(func(o) {
      o.items.forEach(func(item) {
        switch (products.find(func(p) { p.id == item.productId })) {
          case (?prod) {
            let catName = switch (categories.find(func(c) { c.id == prod.categoryId })) {
              case (?cat) cat.name;
              case null "Unknown";
            };
            let itemRev = item.price * item.qty.toFloat();
            switch (catMap.get(prod.categoryId)) {
              case (?entry) {
                catMap.add(prod.categoryId, { name = entry.name; revenue = entry.revenue + itemRev; count = entry.count + 1 });
              };
              case null {
                catMap.add(prod.categoryId, { name = catName; revenue = itemRev; count = 1 });
              };
            };
          };
          case null {};
        };
      });
    });
    catMap.entries().map<(Nat, CatEntry), { categoryId : Nat; categoryName : Text; revenue : Float; orderCount : Nat }>(func((cid, e)) {
      { categoryId = cid; categoryName = e.name; revenue = e.revenue; orderCount = e.count }
    }).toArray();
  };
}
