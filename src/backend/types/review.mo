module {
  public type Review = {
    id : Nat;
    customerId : Nat;
    customerName : Text;
    productId : Nat;
    productName : Text;
    rating : Nat;
    reviewText : Text;
    images : [Text];
    profileImage : ?Text;
    status : Text;
    adminReply : Text;
    isVerifiedPurchase : Bool;
    createdAt : Int;
  };

  public type ReviewInput = {
    customerId : Nat;
    customerName : Text;
    productId : Nat;
    productName : Text;
    rating : Nat;
    reviewText : Text;
    images : [Text];
    profileImage : ?Text;
  };
}
