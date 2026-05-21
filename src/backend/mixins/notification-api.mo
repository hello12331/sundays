import NotifTypes "../types/notification";
import NotifLib "../lib/notification";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  notifications : List.List<NotifTypes.Notification>,
  state : { var nextNotifId : Nat }
) {
  public query func getNotifications() : async [NotifTypes.Notification] {
    notifications.toArray();
  };

  public shared func createNotification(notifType : Text, title : Text, message : Text) : async NotifTypes.Notification {
    let id = state.nextNotifId;
    state.nextNotifId += 1;
    let n = NotifLib.newNotification(id, notifType, title, message, Time.now());
    notifications.add(n);
    n;
  };

  public shared func markNotificationRead(id : Nat) : async Bool {
    var found = false;
    notifications.mapInPlace(func(n) {
      if (n.id == id) {
        found := true;
        { n with isRead = true };
      } else n;
    });
    found;
  };

  public shared func markAllNotificationsRead() : async Bool {
    notifications.mapInPlace(func(n) { { n with isRead = true } });
    true;
  };

  public shared func deleteNotification(id : Nat) : async Bool {
    let before = notifications.size();
    let filtered = notifications.filter(func(n) { n.id != id });
    notifications.clear();
    notifications.append(filtered);
    notifications.size() < before;
  };

  public query func getUnreadNotificationCount() : async Nat {
    notifications.filter(func(n) { not n.isRead }).size();
  };
}
