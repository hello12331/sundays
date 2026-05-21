import OrderTypes "../types/order";
import Array "mo:core/Array";

module {
  public type Order = OrderTypes.Order;
  public type OrderInput = OrderTypes.OrderInput;
  public type Customer = OrderTypes.Customer;
  public type Invoice = OrderTypes.Invoice;
  public type InvoiceItem = OrderTypes.InvoiceItem;

  public func newOrder(id : Nat, orderNumber : Nat, input : OrderInput, createdAt : Int) : Order {
    {
      id;
      orderNumber;
      customerId = input.customerId;
      customerName = input.customerName;
      customerEmail = input.customerEmail;
      customerPhone = input.customerPhone;
      billingAddress = input.billingAddress;
      shippingAddress = input.shippingAddress;
      deliveryPincode = input.deliveryPincode;
      items = input.items;
      subtotal = input.subtotal;
      totalAmount = input.totalAmount;
      shippingCharge = input.shippingCharge;
      couponCode = input.couponCode;
      couponDiscount = input.couponDiscount;
      paymentStatus = input.paymentStatus;
      paymentMethod = input.paymentMethod;
      orderStatus = "pending";
      adminNotes = "";
      customerNotes = input.customerNotes;
      createdAt;
    };
  };

  public func applyOrderStatus(existing : Order, status : Text) : Order {
    { existing with paymentStatus = status; orderStatus = status };
  };

  public func applyAdminNotes(existing : Order, adminNotes : Text) : Order {
    { existing with adminNotes };
  };

  public func newCustomer(id : Nat, name : Text, email : Text, phone : Text, createdAt : Int) : Customer {
    { id; name; email; phone; addresses = []; status = "active"; notes = ""; createdAt };
  };

  public func buildInvoice(order : Order) : Invoice {
    let items : [InvoiceItem] = order.items.map<OrderTypes.OrderItem, InvoiceItem>(
      func(item) { { productName = item.productName; qty = item.qty; unitPrice = item.price; total = item.price * item.qty.toFloat() } }
    );
    {
      orderId = order.id;
      orderNumber = order.orderNumber;
      invoiceDate = order.createdAt;
      customerName = order.customerName;
      customerEmail = order.customerEmail;
      customerPhone = order.customerPhone;
      billingAddress = order.billingAddress;
      deliveryAddress = order.shippingAddress;
      items;
      subtotal = order.subtotal;
      deliveryCharge = order.shippingCharge;
      couponCode = order.couponCode;
      couponDiscount = order.couponDiscount;
      finalTotal = order.totalAmount;
      paymentStatus = order.paymentStatus;
      paymentMethod = order.paymentMethod;
      brandName = "SUNDAYS";
      brandTagline = "Hyderabads Handcrafted Cookie";
    };
  };
}
