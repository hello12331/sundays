import Time "mo:core/Time";
import ContentTypes "../types/content";
import Common "../types/common";

mixin (
  contentSettingsState : { var data : ContentTypes.ContentSettings }
) {
  public query func getContentSettings() : async ContentTypes.ContentSettings {
    contentSettingsState.data;
  };

  public shared func updateContentSettings(input : ContentTypes.ContentSettingsInput) : async Common.Result<ContentTypes.ContentSettings, Text> {
    let cur = contentSettingsState.data;
    contentSettingsState.data := {
      siteName = switch (input.siteName) { case (?v) v; case null cur.siteName };
      whatsappNumber = switch (input.whatsappNumber) { case (?v) v; case null cur.whatsappNumber };
      whatsappEnabled = switch (input.whatsappEnabled) { case (?v) v; case null cur.whatsappEnabled };
      whatsappDefaultMessage = switch (input.whatsappDefaultMessage) { case (?v) v; case null cur.whatsappDefaultMessage };
      whatsappOrderMessage = switch (input.whatsappOrderMessage) { case (?v) v; case null cur.whatsappOrderMessage };
      whatsappSupportMessage = switch (input.whatsappSupportMessage) { case (?v) v; case null cur.whatsappSupportMessage };
      whatsappBulkMessage = switch (input.whatsappBulkMessage) { case (?v) v; case null cur.whatsappBulkMessage };
      supportEmail = switch (input.supportEmail) { case (?v) v; case null cur.supportEmail };
      phone = switch (input.phone) { case (?v) v; case null cur.phone };
      address = switch (input.address) { case (?v) v; case null cur.address };
      businessHours = switch (input.businessHours) { case (?v) v; case null cur.businessHours };
      deliveryLocations = switch (input.deliveryLocations) { case (?v) v; case null cur.deliveryLocations };
      supportAvailabilityText = switch (input.supportAvailabilityText) { case (?v) v; case null cur.supportAvailabilityText };
      socialLinks = switch (input.socialLinks) { case (?v) v; case null cur.socialLinks };
      footerPages = switch (input.footerPages) { case (?v) v; case null cur.footerPages };
      websiteContent = switch (input.websiteContent) { case (?v) v; case null cur.websiteContent };
      seo = switch (input.seo) { case (?v) v; case null cur.seo };
      updatedAt = Time.now();
    };
    #ok(contentSettingsState.data);
  };
}
