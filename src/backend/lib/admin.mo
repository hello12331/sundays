import AdminTypes "../types/admin";

module {
  public type Admin = AdminTypes.Admin;
  public type ActivityLog = AdminTypes.ActivityLog;
  public type Settings = AdminTypes.Settings;
  public type SettingsInput = AdminTypes.SettingsInput;

  public func verifyPassword(plain : Text, hash : Text) : Bool {
    hashPassword(plain) == hash;
  };

  public func hashPassword(plain : Text) : Text {
    "sundays_" # plain;
  };

  public func newActivityLog(id : Nat, action : Text, admin : Text, timestamp : Int, details : Text) : ActivityLog {
    { id; action; admin; timestamp; details };
  };

  public func defaultSettings(passwordHash : Text) : Settings {
    {
      storeName = "SUNDAYS";
      storeAddress = "Hyderabad, Telangana, India";
      contactEmail = "admin@sundays.com";
      contactPhone = "+91-9999999999";
      seoTitle = "SUNDAYS - Hyderabad's Handcrafted Cookies";
      seoDesc = "Premium handcrafted cookies baked fresh in Hyderabad. 100% eggless.";
      seoKeywords = "handcrafted cookies, hyderabad cookies, eggless cookies, premium bakery";
      adminPasswordHash = passwordHash;
      sessionTimeout = 3600;
    };
  };
}
