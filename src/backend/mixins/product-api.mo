import ProductTypes "../types/product";
import ProductLib "../lib/product";
import NotifLib "../lib/notification";
import NotifTypes "../types/notification";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  products : List.List<ProductTypes.Product>,
  categories : List.List<ProductTypes.Category>,
  state : { var nextProductId : Nat; var nextCategoryId : Nat },
  notifications : List.List<NotifTypes.Notification>,
  notifState : { var nextNotifId : Nat }
) {
  public query func getPublicProducts() : async [ProductTypes.Product] {
    products.filter(func(p) { p.isActive }).toArray();
  };

  public query func getPublicCategories() : async [ProductTypes.Category] {
    categories.filter(func(c) { c.isActive }).toArray();
  };

public query func getProducts() : async [ProductTypes.Product] {
    products.toArray();
  };

  public query func getProduct(id : Nat) : async ?ProductTypes.Product {
    products.find(func(p) { p.id == id });
  };

  public shared func createProduct(p : ProductTypes.ProductInput) : async ProductTypes.Product {
    let id = state.nextProductId;
    state.nextProductId += 1;
    let product = ProductLib.newProduct(id, p, Time.now());
    products.add(product);
    if (product.stock <= product.lowStockThreshold) {
      let nid = notifState.nextNotifId;
      notifState.nextNotifId += 1;
      notifications.add(NotifLib.newNotification(nid, "stock", "Low Stock Alert", "Product " # product.name # " has low stock (" # product.stock.toText() # ")", Time.now()));
    };
    product;
  };

  public shared func updateProduct(id : Nat, p : ProductTypes.ProductInput) : async ?ProductTypes.Product {
    var updated : ?ProductTypes.Product = null;
    products.mapInPlace(func(prod) {
      if (prod.id == id) {
        let u = ProductLib.applyProductInput(prod, p);
        updated := ?u;
        if (u.stock <= u.lowStockThreshold) {
          let nid = notifState.nextNotifId;
          notifState.nextNotifId += 1;
          notifications.add(NotifLib.newNotification(nid, "stock", "Low Stock Alert", "Product " # u.name # " has low stock (" # u.stock.toText() # ")", Time.now()));
        };
        u;
      } else prod;
    });
    updated;
  };

  public shared func deleteProduct(id : Nat) : async Bool {
    let before = products.size();
    let filtered = products.filter(func(p) { p.id != id });
    products.clear();
    products.append(filtered);
    products.size() < before;
  };

  public query func getCategories() : async [ProductTypes.Category] {
    categories.toArray();
  };

  public shared func createCategory(c : ProductTypes.CategoryInput) : async ProductTypes.Category {
    let id = state.nextCategoryId;
    state.nextCategoryId += 1;
    let cat = ProductLib.newCategory(id, c, c.sortOrder, Time.now());
    categories.add(cat);
    cat;
  };

  public shared func updateCategory(id : Nat, c : ProductTypes.CategoryInput) : async ?ProductTypes.Category {
    var updated : ?ProductTypes.Category = null;
    categories.mapInPlace(func(cat) {
      if (cat.id == id) {
        let u = ProductLib.applyCategoryInput(cat, c);
        updated := ?u;
        u;
      } else cat;
    });
    updated;
  };

  public shared func deleteCategory(id : Nat) : async Bool {
    let before = categories.size();
    let filtered = categories.filter(func(c) { c.id != id });
    categories.clear();
    categories.append(filtered);
    categories.size() < before;
  };

  public shared func reorderCategory(id : Nat, direction : Text) : async Bool {
    switch (categories.find(func(c) { c.id == id })) {
      case null { false };
      case (?target) {
        let adjacentOrder : Nat = if (direction == "up") {
          if (target.sortOrder == 0) return false;
          target.sortOrder - 1;
        } else {
          target.sortOrder + 1;
        };
        switch (categories.find(func(c) { c.sortOrder == adjacentOrder })) {
          case null { false };
          case (?adjacent) {
            categories.mapInPlace(func(c) {
              if (c.id == target.id) { { c with sortOrder = adjacentOrder } }
              else if (c.id == adjacent.id) { { c with sortOrder = target.sortOrder } }
              else c;
            });
            true;
          };
        };
      };
    };
  };
}
