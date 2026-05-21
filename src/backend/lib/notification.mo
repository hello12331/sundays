import NotifTypes "../types/notification";

module {
  public type Notification = NotifTypes.Notification;
  public type AnalyticsData = NotifTypes.AnalyticsData;

  public func newNotification(id : Nat, notifType : Text, title : Text, message : Text, createdAt : Int) : Notification {
    { id; notifType; title; message; isRead = false; createdAt };
  };
}
