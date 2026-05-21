import Debug "mo:core/Debug";

module {
  public type Result<T, E> = { #ok : T; #err : E };

  public type AdminId = Nat;
  public type ProductId = Nat;
  public type CategoryId = Nat;
  public type OrderId = Nat;
  public type CustomerId = Nat;
  public type CouponId = Nat;
  public type ReviewId = Nat;
  public type NotificationId = Nat;
  public type ActivityLogId = Nat;
  public type Timestamp = Int;
}
