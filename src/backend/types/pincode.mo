module {
  public type Pincode = {
    id : Nat;
    code : Text;
    area : Text;
    city : Text;
    zone : Text;
    deliveryCharge : Nat;
    isActive : Bool;
    createdAt : Int;
  };

  public type PincodeInput = {
    code : Text;
    area : Text;
    city : Text;
    zone : Text;
    deliveryCharge : Nat;
    isActive : Bool;
  };
}
