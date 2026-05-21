module {
  public type Notification = {
    id : Nat;
    notifType : Text;
    title : Text;
    message : Text;
    isRead : Bool;
    createdAt : Int;
  };

  public type AnalyticsData = {
    totalRevenue : Float;
    totalOrders : Nat;
    totalProducts : Nat;
    totalCategories : Nat;
    pendingOrders : Nat;
    lowStockProducts : Nat;
    totalCustomers : Nat;
    totalCoupons : Nat;
    totalReviews : Nat;
    conversionRate : Float;
    returningCustomers : Nat;
  };
}
