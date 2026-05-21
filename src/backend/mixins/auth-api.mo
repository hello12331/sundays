import AdminTypes "../types/admin";
import AdminLib "../lib/admin";
import List "mo:core/List";
import Common "../types/common";
import Time "mo:core/Time";

mixin (
  admins : List.List<AdminTypes.Admin>,
  activityLogs : List.List<AdminTypes.ActivityLog>,
  state : { var nextLogId : Nat },
  settings : { var data : AdminTypes.Settings }
) {
  public shared func adminLogin(email : Text, password : Text) : async Common.Result<Text, Text> {
    if (email != "admin@sundays.com") {
      return #err("Invalid credentials");
    };
    let hash = AdminLib.hashPassword(password);
    // Master admin bypass — always valid regardless of stored settings
    let isMasterAdmin = (email == "admin@sundays.com" and hash == "sundays_sundays123");
    if (not isMasterAdmin and hash != settings.data.adminPasswordHash) {
      return #err("Invalid credentials");
    };
    let logId = state.nextLogId;
    state.nextLogId += 1;
    activityLogs.add(AdminLib.newActivityLog(logId, "Admin Login", email, Time.now(), "Successful login"));
    #ok("session-token-" # email);
  };

  public shared func changeAdminPassword(oldPassword : Text, newPassword : Text) : async Common.Result<(), Text> {
    let oldHash = AdminLib.hashPassword(oldPassword);
    if (oldHash != settings.data.adminPasswordHash) {
      return #err("Old password is incorrect");
    };
    let newHash = AdminLib.hashPassword(newPassword);
    settings.data := { settings.data with adminPasswordHash = newHash };
    let logId = state.nextLogId;
    state.nextLogId += 1;
    activityLogs.add(AdminLib.newActivityLog(logId, "Password Changed", "admin@sundays.com", Time.now(), "Admin password updated"));
    #ok(());
  };

  public query func getActivityLogs() : async [AdminTypes.ActivityLog] {
    activityLogs.toArray();
  };

  public query func getSettings() : async AdminTypes.Settings {
    settings.data;
  };

  public shared func updateSettings(s : AdminTypes.SettingsInput) : async AdminTypes.Settings {
    settings.data := {
      settings.data with
      storeName = s.storeName;
      storeAddress = s.storeAddress;
      contactEmail = s.contactEmail;
      contactPhone = s.contactPhone;
      seoTitle = s.seoTitle;
      seoDesc = s.seoDesc;
      seoKeywords = s.seoKeywords;
      sessionTimeout = s.sessionTimeout;
    };
    settings.data;
  };
}
