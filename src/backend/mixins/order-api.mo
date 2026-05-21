import Debug "mo:core/Debug";
import OrderTypes "../types/order";
import ProductTypes "../types/product";
import OrderLib "../lib/order";
import NotifLib "../lib/notification";
import NotifTypes "../types/notification";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  orders : List.List<OrderTypes.Order>,
  customers : List.List<OrderTypes.Customer>,
  state : { var nextOrderId : Nat; var nextCustomerId : Nat; var orderCounter : Nat },
  notifications : List.List<NotifTypes.Notification>,
  notifState : { var nextNotifId : Nat },
  products : List.List<ProductTypes.Product>
) {
  public query func trackOrder(orderId : Text, email : ?Text, phone : ?Text) : async Common.Result<OrderTypes.OrderTrackingResult, Text> {
    let found = orders.find(func(o) {
      let matchId = o.orderNumber.toText() == orderId or o.id.toText() == orderId;
      let matchContact = switch (email) {
        case (?e) { o.customerEmail.toLower() == e.toLower() };
        case null {
          switch (phone) {
            case (?ph) { o.customerPhone == ph };
            case null { false };
          };
        };
      };
      matchId and matchContact;
    });
    switch (found) {
      case null { #err("Order not found. Please check your Order ID and contact details.") };
      case (?o) {
        let history : [OrderTypes.StatusEntry] = [{
          status = o.orderStatus;
          timestamp = o.createdAt;
          description = switch (o.orderStatus) {
            case "Confirmed" { "Your order has been received successfully." };
            case "Baking" { "Your cookies are being freshly prepared." };
            case "Packed" { "Your order has been packed securely." };
            case "Shipped" { "Your order is on the way." };
            case "Delivered" { "Your SUNDAYS box has been delivered successfully." };
            case "Cancelled" { "Your order has been cancelled." };
            case _ { "Status updated." };
          };
        }];
        #ok({
          orderId = o.id.toText();
          orderNumber = "#" # o.orderNumber.toText();
          customerName = o.customerName;
          status = o.orderStatus;
          statusHistory = history;
        });
      };
    };
  };

  public shared func createPublicOrder(o : OrderTypes.OrderInput) : async OrderTypes.Order {
    // Validate min-qty per item
    for (item in o.items.vals()) {
      switch (products.find(func(p) { p.id == item.productId })) {
        case (?p) {
          if (item.qty < p.minQty) {
            assert false; // trap: minimum quantity not met
          };
        };
        case null {};
      };
    };
    let id = state.nextOrderId;
    state.nextOrderId += 1;
    let orderNum = state.orderCounter;
    state.orderCounter += 1;
    switch (customers.find(func(c) { c.email == o.customerEmail })) {
      case null {
        let cid = state.nextCustomerId;
        state.nextCustomerId += 1;
        customers.add(OrderLib.newCustomer(cid, o.customerName, o.customerEmail, o.customerPhone, Time.now()));
      };
      case _ {};
    };
    let order = OrderLib.newOrder(id, orderNum, o, Time.now());
    let nid = notifState.nextNotifId;
    notifState.nextNotifId += 1;
    notifications.add(NotifLib.newNotification(nid, "order", "New Order Received", "Order #" # orderNum.toText() # " from " # o.customerName, Time.now()));
    orders.add(order);
    order;
  };

  public query func getOrders(
    statusFilter : ?Text,
    paymentStatusFilter : ?Text,
    searchQuery : ?Text,
    startDate : ?Int,
    endDate : ?Int,
    page : ?Nat,
    pageSize : ?Nat
  ) : async [OrderTypes.Order] {
    let all = orders.filter(func(o) {
      let matchStatus = switch (statusFilter) {
        case (?s) { o.orderStatus == s };
        case null { true };
      };
      let matchPayment = switch (paymentStatusFilter) {
        case (?s) { o.paymentStatus == s };
        case null { true };
      };
      let matchSearch = switch (searchQuery) {
        case (?q) {
          let ql = q.toLower();
          o.customerName.toLower().contains(#text ql) or
          o.customerEmail.toLower().contains(#text ql) or
          o.orderNumber.toText().contains(#text ql);
        };
        case null { true };
      };
      let matchStart = switch (startDate) {
        case (?d) { o.createdAt >= d };
        case null { true };
      };
      let matchEnd = switch (endDate) {
        case (?d) { o.createdAt <= d };
        case null { true };
      };
      matchStatus and matchPayment and matchSearch and matchStart and matchEnd;
    });
    let arr = all.toArray();
    let pg = switch (page) { case (?p) { p }; case null { 0 } };
    let ps = switch (pageSize) { case (?s) { s }; case null { 50 } };
    let start = pg * ps;
    if (start >= arr.size()) { return [] };
    let end = if (start + ps > arr.size()) { arr.size() } else { start + ps };
    arr.sliceToArray(start, end);
  };

  public query func getOrder(id : Nat) : async ?OrderTypes.Order {
    orders.find(func(o) { o.id == id });
  };

  public query func getOrderByNumber(orderNumber : Nat) : async ?OrderTypes.Order {
    orders.find(func(o) { o.orderNumber == orderNumber });
  };

  public query func getInvoice(orderId : Nat) : async ?OrderTypes.Invoice {
    switch (orders.find(func(o) { o.id == orderId })) {
      case (?o) { ?OrderLib.buildInvoice(o) };
      case null { null };
    };
  };

  public shared func createOrder(o : OrderTypes.OrderInput) : async OrderTypes.Order {
    let id = state.nextOrderId;
    state.nextOrderId += 1;
    let orderNum = state.orderCounter;
    state.orderCounter += 1;
    // auto-create customer if email is new
    switch (customers.find(func(c) { c.email == o.customerEmail })) {
      case null {
        let cid = state.nextCustomerId;
        state.nextCustomerId += 1;
        customers.add(OrderLib.newCustomer(cid, o.customerName, o.customerEmail, o.customerPhone, Time.now()));
      };
      case _ {};
    };
    let order = OrderLib.newOrder(id, orderNum, o, Time.now());
    orders.add(order);
    order;
  };

  public shared func updateOrderStatus(id : Nat, status : Text) : async ?OrderTypes.Order {
    var updated : ?OrderTypes.Order = null;
    orders.mapInPlace(func(o) {
      if (o.id == id) {
        let u = OrderLib.applyOrderStatus(o, status);
        updated := ?u;
        // auto-notify on significant status changes
        if (status == "Shipped" or status == "Delivered") {
          let nid = notifState.nextNotifId;
          notifState.nextNotifId += 1;
          notifications.add(NotifLib.newNotification(nid, "order", "Order " # status, "Order #" # id.toText() # " is now " # status, Time.now()));
        };
        u;
      } else o;
    });
    updated;
  };

  public shared func updateOrderNotes(id : Nat, adminNotes : Text) : async ?OrderTypes.Order {
    var updated : ?OrderTypes.Order = null;
    orders.mapInPlace(func(o) {
      if (o.id == id) {
        let u = OrderLib.applyAdminNotes(o, adminNotes);
        updated := ?u;
        u;
      } else o;
    });
    updated;
  };

  public shared func deleteOrder(id : Nat) : async Bool {
    let before = orders.size();
    let filtered = orders.filter(func(o) { o.id != id });
    orders.clear();
    orders.append(filtered);
    orders.size() < before;
  };

  public query func getCustomers() : async [OrderTypes.Customer] {
    customers.toArray();
  };

  public query func getCustomer(id : Nat) : async ?OrderTypes.Customer {
    customers.find(func(c) { c.id == id });
  };

  public shared func updateCustomerStatus(id : Nat, status : Text) : async ?OrderTypes.Customer {
    var updated : ?OrderTypes.Customer = null;
    customers.mapInPlace(func(c) {
      if (c.id == id) {
        let u = { c with status };
        updated := ?u;
        u;
      } else c;
    });
    updated;
  };

  public shared func updateCustomerNotes(id : Nat, notes : Text) : async ?OrderTypes.Customer {
    var updated : ?OrderTypes.Customer = null;
    customers.mapInPlace(func(c) {
      if (c.id == id) {
        let u = { c with notes };
        updated := ?u;
        u;
      } else c;
    });
    updated;
  };
}
