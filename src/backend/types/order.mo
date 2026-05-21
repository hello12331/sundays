module {
  public type OrderItem = {
    productId : Nat;
    productName : Text;
    qty : Nat;
    price : Float;
  };

  public type Order = {
    id : Nat;
    orderNumber : Nat;
    customerId : Nat;
    customerName : Text;
    customerEmail : Text;
    customerPhone : Text;
    billingAddress : Text;
    shippingAddress : Text;
    deliveryPincode : Text;
    items : [OrderItem];
    subtotal : Float;
    totalAmount : Float;
    shippingCharge : Float;
    couponCode : Text;
    couponDiscount : Float;
    paymentStatus : Text;
    paymentMethod : Text;
    orderStatus : Text;
    adminNotes : Text;
    customerNotes : Text;
    createdAt : Int;
  };

  public type OrderInput = {
    customerId : Nat;
    customerName : Text;
    customerEmail : Text;
    customerPhone : Text;
    billingAddress : Text;
    shippingAddress : Text;
    deliveryPincode : Text;
    items : [OrderItem];
    subtotal : Float;
    totalAmount : Float;
    shippingCharge : Float;
    couponCode : Text;
    couponDiscount : Float;
    paymentStatus : Text;
    paymentMethod : Text;
    customerNotes : Text;
  };

  public type InvoiceItem = {
    productName : Text;
    qty : Nat;
    unitPrice : Float;
    total : Float;
  };

  public type Invoice = {
    orderId : Nat;
    orderNumber : Nat;
    invoiceDate : Int;
    customerName : Text;
    customerEmail : Text;
    customerPhone : Text;
    billingAddress : Text;
    deliveryAddress : Text;
    items : [InvoiceItem];
    subtotal : Float;
    deliveryCharge : Float;
    couponCode : Text;
    couponDiscount : Float;
    finalTotal : Float;
    paymentStatus : Text;
    paymentMethod : Text;
    brandName : Text;
    brandTagline : Text;
  };

  public type StatusEntry = {
    status : Text;
    timestamp : Int;
    description : Text;
  };

  public type OrderTrackingResult = {
    orderId : Text;
    orderNumber : Text;
    customerName : Text;
    status : Text;
    statusHistory : [StatusEntry];
  };

  public type Customer = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    addresses : [Text];
    status : Text;
    notes : Text;
    createdAt : Int;
  };
}
