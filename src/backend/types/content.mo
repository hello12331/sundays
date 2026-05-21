import Debug "mo:core/Debug";

module {
  public type SocialLink = {
    url : Text;
    enabled : Bool;
    openInNewTab : Bool;
  };

  public type SocialLinks = {
    instagram : ?SocialLink;
    facebook : ?SocialLink;
    youtube : ?SocialLink;
    twitter : ?SocialLink;
    threads : ?SocialLink;
    pinterest : ?SocialLink;
  };

  public type FooterPage = {
    id : Text;
    title : Text;
    slug : Text;
    content : Text;
    published : Bool;
    updatedAt : Int;
  };

  public type WebsiteContent = {
    heroHeading : Text;
    heroSubtitle : Text;
    founderSection : Text;
    aboutContent : Text;
    missionText : Text;
    brandStory : Text;
    contactSection : Text;
    supportText : Text;
    deliveryNotes : Text;
    trackOrderText : Text;
    footerDescription : Text;
  };

  public type SeoSettings = {
    metaTitle : Text;
    metaDescription : Text;
    ogImage : Text;
    socialSharingImage : Text;
    keywords : Text;
    copyrightText : Text;
  };

  public type ContentSettings = {
    siteName : Text;
    whatsappNumber : Text;
    whatsappEnabled : Bool;
    whatsappDefaultMessage : Text;
    whatsappOrderMessage : Text;
    whatsappSupportMessage : Text;
    whatsappBulkMessage : Text;
    supportEmail : Text;
    phone : Text;
    address : Text;
    businessHours : Text;
    deliveryLocations : Text;
    supportAvailabilityText : Text;
    socialLinks : SocialLinks;
    footerPages : [FooterPage];
    websiteContent : WebsiteContent;
    seo : SeoSettings;
    updatedAt : Int;
  };

  public type ContentSettingsInput = {
    siteName : ?Text;
    whatsappNumber : ?Text;
    whatsappEnabled : ?Bool;
    whatsappDefaultMessage : ?Text;
    whatsappOrderMessage : ?Text;
    whatsappSupportMessage : ?Text;
    whatsappBulkMessage : ?Text;
    supportEmail : ?Text;
    phone : ?Text;
    address : ?Text;
    businessHours : ?Text;
    deliveryLocations : ?Text;
    supportAvailabilityText : ?Text;
    socialLinks : ?SocialLinks;
    footerPages : ?[FooterPage];
    websiteContent : ?WebsiteContent;
    seo : ?SeoSettings;
  };

  public func defaultSocialLink(url : Text) : SocialLink {
    { url; enabled = false; openInNewTab = true };
  };

  public func defaultContentSettings() : ContentSettings = {
    siteName = "SUNDAYS";
    whatsappNumber = "6304462787";
    whatsappEnabled = true;
    whatsappDefaultMessage = "Hello SUNDAYS \u{1F44B}\nI need cookies like the ones shown on your website \u{1F36A}\n\nPlease share:\n* Menu & prices\n* Available flavors\n* Minimum order quantity\n\nThank you \u{1F642}";
    whatsappOrderMessage = "Hello SUNDAYS \u{1F44B}\nI would like to place an order. Please share the details.";
    whatsappSupportMessage = "Hello SUNDAYS, I need help with my order.";
    whatsappBulkMessage = "Hello SUNDAYS \u{1F44B}\nI am interested in a bulk order. Please share bulk pricing and availability.";
    supportEmail = "sundayshyd@gmail.com";
    phone = "6304462787";
    address = "Hyderabad, Telangana, India";
    businessHours = "Mon - Sat, 10:00 AM - 8:00 PM";
    deliveryLocations = "Hyderabad Only";
    supportAvailabilityText = "Mon - Sat, 10:00 AM - 8:00 PM. Sunday support via email.";
    socialLinks = {
      instagram = ?{ url = "https://instagram.com/sundayshyd"; enabled = true; openInNewTab = true };
      facebook = ?{ url = "https://facebook.com/sundayshyd"; enabled = true; openInNewTab = true };
      youtube = ?{ url = "https://youtube.com/@sundayshyd"; enabled = false; openInNewTab = true };
      twitter = ?{ url = "https://x.com/sundayshyd"; enabled = false; openInNewTab = true };
      threads = ?{ url = "https://threads.net/@sundayshyd"; enabled = false; openInNewTab = true };
      pinterest = null;
    };
    footerPages = [];
    websiteContent = {
      heroHeading = "Handcrafted Cookies, Delivered Fresh";
      heroSubtitle = "Premium small-batch cookies baked fresh in Hyderabad. 100% eggless.";
      founderSection = "Vishnu \u{2013} Founder, Sundays Hyderabad";
      aboutContent = "SUNDAYS is a premium handcrafted cookie brand based in Hyderabad, Telangana.";
      missionText = "To turn ordinary moments into warm, comforting experiences through handcrafted cookies baked with premium ingredients and genuine care.";
      brandStory = "Born out of a love for cookies and a desire to bring premium bakery quality to your doorstep.";
      contactSection = "Reach us at sundayshyd@gmail.com or call 6304462787";
      supportText = "Our support team is available Mon-Sat, 10AM-8PM.";
      deliveryNotes = "Currently delivering across Hyderabad. Free delivery above \u{20B9}799.";
      trackOrderText = "Track your freshly baked SUNDAYS order using your Order ID and the email or phone number used during checkout.";
      footerDescription = "Premium handcrafted cookies baked fresh daily in Hyderabad. 100% Eggless & Vegetarian.";
    };
    seo = {
      metaTitle = "SUNDAYS - Hyderabad\u{2019}s Handcrafted Cookies";
      metaDescription = "Premium handcrafted cookies baked fresh in Hyderabad. 100% eggless. Order online for same-day delivery.";
      ogImage = "";
      socialSharingImage = "";
      keywords = "handcrafted cookies, hyderabad cookies, eggless cookies, premium cookies, fresh baked cookies";
      copyrightText = "\u{00A9} 2026 SUNDAYS. All rights reserved.";
    };
    updatedAt = 0;
  };
}
