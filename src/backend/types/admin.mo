module {
  public type Admin = {
    id : Nat;
    email : Text;
    passwordHash : Text;
    role : Text;
    lastLogin : Int;
    activityLogs : [Text];
  };

  public type ActivityLog = {
    id : Nat;
    action : Text;
    admin : Text;
    timestamp : Int;
    details : Text;
  };

  public type Settings = {
    storeName : Text;
    storeAddress : Text;
    contactEmail : Text;
    contactPhone : Text;
    seoTitle : Text;
    seoDesc : Text;
    seoKeywords : Text;
    adminPasswordHash : Text;
    sessionTimeout : Nat;
  };

  public type SettingsInput = {
    storeName : Text;
    storeAddress : Text;
    contactEmail : Text;
    contactPhone : Text;
    seoTitle : Text;
    seoDesc : Text;
    seoKeywords : Text;
    sessionTimeout : Nat;
  };
}
