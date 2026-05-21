import PincodeTypes "../types/pincode";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  pincodes : List.List<PincodeTypes.Pincode>,
  state : { var nextPincodeId : Nat }
) {
  public query func getPincodes() : async [PincodeTypes.Pincode] {
    pincodes.toArray();
  };

  public shared func createPincode(input : PincodeTypes.PincodeInput) : async CommonTypes.Result<PincodeTypes.Pincode, Text> {
    let id = state.nextPincodeId;
    state.nextPincodeId += 1;
    let pincode : PincodeTypes.Pincode = {
      id;
      code = input.code;
      area = input.area;
      city = input.city;
      zone = input.zone;
      deliveryCharge = input.deliveryCharge;
      isActive = input.isActive;
      createdAt = Time.now();
    };
    pincodes.add(pincode);
    #ok(pincode);
  };

  public shared func updatePincode(id : Nat, input : PincodeTypes.PincodeInput) : async CommonTypes.Result<PincodeTypes.Pincode, Text> {
    var updated : ?PincodeTypes.Pincode = null;
    pincodes.mapInPlace(func(p) {
      if (p.id == id) {
        let u : PincodeTypes.Pincode = {
          p with
          code = input.code;
          area = input.area;
          city = input.city;
          zone = input.zone;
          deliveryCharge = input.deliveryCharge;
          isActive = input.isActive;
        };
        updated := ?u;
        u;
      } else p;
    });
    switch (updated) {
      case (?p) { #ok(p) };
      case null { #err("Pincode not found") };
    };
  };

  public shared func deletePincode(id : Nat) : async CommonTypes.Result<Bool, Text> {
    let before = pincodes.size();
    let filtered = pincodes.filter(func(p) { p.id != id });
    pincodes.clear();
    pincodes.append(filtered);
    if (pincodes.size() < before) { #ok(true) }
    else { #err("Pincode not found") };
  };

  public shared func togglePincode(id : Nat, isActive : Bool) : async CommonTypes.Result<PincodeTypes.Pincode, Text> {
    var updated : ?PincodeTypes.Pincode = null;
    pincodes.mapInPlace(func(p) {
      if (p.id == id) {
        let u : PincodeTypes.Pincode = { p with isActive };
        updated := ?u;
        u;
      } else p;
    });
    switch (updated) {
      case (?p) { #ok(p) };
      case null { #err("Pincode not found") };
    };
  };

  public query func validatePincode(code : Text) : async Bool {
    switch (pincodes.find(func(p) { p.code == code and p.isActive })) {
      case (?_) { true };
      case null { false };
    };
  };

  public query func getDeliveryCharge(code : Text) : async ?Nat {
    switch (pincodes.find(func(p) { p.code == code and p.isActive })) {
      case (?p) { ?p.deliveryCharge };
      case null { null };
    };
  };

  public query func validatePincodeWithZone(code : Text, subtotal : Nat) : async {
    valid : Bool;
    zone : Text;
    deliveryCharge : Nat;
    isFreeDelivery : Bool;
  } {
    switch (pincodes.find(func(p) { p.code == code and p.isActive })) {
      case (?p) {
        let isFree = subtotal >= 799;
        {
          valid = true;
          zone = p.zone;
          deliveryCharge = if (isFree) 0 else p.deliveryCharge;
          isFreeDelivery = isFree;
        };
      };
      case null {
        { valid = false; zone = ""; deliveryCharge = 0; isFreeDelivery = false };
      };
    };
  };
}
