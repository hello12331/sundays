import type {
  FooterPage,
  SeoSettings,
  SocialLink,
  WebsiteContent,
} from "@/backend";
import {
  useContentSettings,
  useUpdateContentSettings,
} from "@/hooks/useBackend";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const gold = "#C8A55B";

const inputCls =
  "w-full rounded-lg bg-[#0A1A0F] text-[#F4EEE6] placeholder-[#F4EEE6]/30 text-sm px-4 py-2.5 border border-[#C8A55B]/25 focus:outline-none focus:border-[#C8A55B]/70 focus:ring-1 focus:ring-[#C8A55B]/40 transition-colors";

const textareaCls = `${inputCls} resize-y min-h-[120px]`;

const tabs = [
  { id: "website" as const, label: "Website" },
  { id: "footer" as const, label: "Footer Links" },
  { id: "whatsapp" as const, label: "WhatsApp" },
  { id: "social" as const, label: "Social Media" },
  { id: "contact" as const, label: "Contact" },
  { id: "policies" as const, label: "Policies" },
  { id: "seo" as const, label: "SEO" },
];

type TabId = (typeof tabs)[number]["id"];

const defaultWebsiteContent: WebsiteContent = {
  heroHeading: "",
  heroSubtitle: "",
  founderSection: "",
  aboutContent: "",
  missionText: "",
  brandStory: "",
  contactSection: "",
  supportText: "",
  deliveryNotes: "",
  trackOrderText: "",
  footerDescription: "",
};

const defaultSeo: SeoSettings = {
  metaTitle: "",
  metaDescription: "",
  ogImage: "",
  socialSharingImage: "",
  keywords: "",
  copyrightText: "",
};

const defaultSocialLink: SocialLink = {
  url: "",
  enabled: false,
  openInNewTab: true,
};

const policySlugs = [
  { slug: "privacy-policy", label: "Privacy Policy" },
  { slug: "terms-and-conditions", label: "Terms & Conditions" },
  { slug: "shipping-policy", label: "Shipping Policy" },
  { slug: "refund-policy", label: "Refund Policy" },
  { slug: "about-us", label: "About Us" },
  { slug: "contact-us", label: "Contact Us" },
] as const;

function SectionCard({
  title,
  children,
}: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-[#C8A55B]/15 bg-[#09180E] p-6 space-y-5">
      <h2
        className="text-lg font-semibold"
        style={{ color: gold, fontFamily: "'Cormorant Garamond', serif" }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

function FieldRow({
  label,
  htmlFor,
  children,
}: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={htmlFor}
        className="block text-xs font-medium tracking-wide"
        style={{ color: gold }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2"
      data-ocid="content_settings.toggle"
    >
      <span
        className="relative inline-flex h-5 w-9 items-center rounded-full transition-colors"
        style={{ background: checked ? gold : "rgba(244,238,230,0.15)" }}
      >
        <span
          className="inline-block h-3.5 w-3.5 rounded-full bg-[#06110D] transition-transform"
          style={{
            transform: checked ? "translateX(18px)" : "translateX(2px)",
          }}
        />
      </span>
      {label && <span className="text-xs text-[#F4EEE6]/70">{label}</span>}
    </button>
  );
}

export default function ContentSettingsPage() {
  const { data: settings, isLoading } = useContentSettings();
  const updateMutation = useUpdateContentSettings();

  const [activeTab, setActiveTab] = useState<TabId>("website");

  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(
    defaultWebsiteContent,
  );
  const [footerPages, setFooterPages] = useState<FooterPage[]>([]);
  const [showAddPage, setShowAddPage] = useState(false);
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [pageForm, setPageForm] = useState({
    title: "",
    slug: "",
    content: "",
    published: false,
  });

  const [waPhone, setWaPhone] = useState("");
  const [waEnabled, setWaEnabled] = useState(true);
  const [waDefaultMsg, setWaDefaultMsg] = useState("");
  const [waOrderMsg, setWaOrderMsg] = useState("");
  const [waSupportMsg, setWaSupportMsg] = useState("");
  const [waBulkMsg, setWaBulkMsg] = useState("");

  const [social, setSocial] = useState<Record<string, SocialLink>>({
    instagram: { ...defaultSocialLink },
    facebook: { ...defaultSocialLink },
    youtube: { ...defaultSocialLink },
    twitter: { ...defaultSocialLink },
    threads: { ...defaultSocialLink },
    pinterest: { ...defaultSocialLink },
  });

  const [supportEmail, setSupportEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [businessHours, setBusinessHours] = useState("");
  const [deliveryLocations, setDeliveryLocations] = useState("");
  const [supportAvailabilityText, setSupportAvailabilityText] = useState("");

  const [seo, setSeo] = useState<SeoSettings>(defaultSeo);

  useEffect(() => {
    if (!settings) return;
    setWebsiteContent(settings.websiteContent ?? defaultWebsiteContent);
    setFooterPages(settings.footerPages ?? []);
    setWaPhone(settings.whatsappNumber ?? "");
    setWaEnabled(settings.whatsappEnabled ?? true);
    setWaDefaultMsg(settings.whatsappDefaultMessage ?? "");
    setWaOrderMsg(settings.whatsappOrderMessage ?? "");
    setWaSupportMsg(settings.whatsappSupportMessage ?? "");
    setWaBulkMsg(settings.whatsappBulkMessage ?? "");
    setSocial({
      instagram: settings.socialLinks?.instagram ?? { ...defaultSocialLink },
      facebook: settings.socialLinks?.facebook ?? { ...defaultSocialLink },
      youtube: settings.socialLinks?.youtube ?? { ...defaultSocialLink },
      twitter: settings.socialLinks?.twitter ?? { ...defaultSocialLink },
      threads: settings.socialLinks?.threads ?? { ...defaultSocialLink },
      pinterest: settings.socialLinks?.pinterest ?? { ...defaultSocialLink },
    });
    setSupportEmail(settings.supportEmail ?? "");
    setPhone(settings.phone ?? "");
    setAddress(settings.address ?? "");
    setBusinessHours(settings.businessHours ?? "");
    setDeliveryLocations(settings.deliveryLocations ?? "");
    setSupportAvailabilityText(settings.supportAvailabilityText ?? "");
    setSeo(settings.seo ?? defaultSeo);
  }, [settings]);

  function resetPageForm() {
    setPageForm({ title: "", slug: "", content: "", published: false });
    setShowAddPage(false);
    setEditingPageId(null);
  }

  function startEditPage(page: FooterPage) {
    setPageForm({
      title: page.title,
      slug: page.slug,
      content: page.content,
      published: page.published,
    });
    setEditingPageId(page.id);
    setShowAddPage(true);
  }

  function savePage() {
    if (!pageForm.title.trim() || !pageForm.slug.trim()) {
      toast.error("Title and slug are required");
      return;
    }
    const now = BigInt(Date.now());
    if (editingPageId) {
      setFooterPages((prev) =>
        prev.map((p) =>
          p.id === editingPageId ? { ...p, ...pageForm, updatedAt: now } : p,
        ),
      );
    } else {
      const newPage: FooterPage = {
        id: crypto.randomUUID(),
        title: pageForm.title,
        slug: pageForm.slug,
        content: pageForm.content,
        published: pageForm.published,
        updatedAt: now,
      };
      setFooterPages((prev) => [...prev, newPage]);
    }
    resetPageForm();
    toast.success("Page saved locally. Click Save Changes to persist.");
  }

  function deletePage(id: string) {
    setFooterPages((prev) => prev.filter((p) => p.id !== id));
    toast.success("Page removed locally. Click Save Changes to persist.");
  }

  function updateSocial(key: string, patch: Partial<SocialLink>) {
    setSocial((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  }

  async function handleSave() {
    const payload = {
      websiteContent,
      footerPages,
      whatsappNumber: waPhone,
      whatsappEnabled: waEnabled,
      whatsappDefaultMessage: waDefaultMsg,
      whatsappOrderMessage: waOrderMsg,
      whatsappSupportMessage: waSupportMsg,
      whatsappBulkMessage: waBulkMsg,
      socialLinks: {
        instagram: social.instagram.url ? social.instagram : undefined,
        facebook: social.facebook.url ? social.facebook : undefined,
        youtube: social.youtube.url ? social.youtube : undefined,
        twitter: social.twitter.url ? social.twitter : undefined,
        threads: social.threads.url ? social.threads : undefined,
        pinterest: social.pinterest.url ? social.pinterest : undefined,
      },
      supportEmail,
      phone,
      address,
      businessHours,
      deliveryLocations,
      supportAvailabilityText,
      seo,
    };
    try {
      await updateMutation.mutateAsync(payload);
      toast.success("Settings saved successfully!");
    } catch {
      toast.error("Failed to save settings.");
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#06110D] text-[#F4EEE6] flex items-center justify-center">
        <div className="text-sm text-[#F4EEE6]/50">Loading settings…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06110D] text-[#F4EEE6] px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1
              className="text-2xl font-bold tracking-tight"
              style={{ color: gold, fontFamily: "'Cormorant Garamond', serif" }}
            >
              Content Settings
            </h1>
            <p className="text-sm text-[#F4EEE6]/50 mt-0.5">
              Manage website content, links, WhatsApp, social media, and SEO
            </p>
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={updateMutation.isPending}
            data-ocid="content_settings.save_button"
            className="px-6 py-2.5 rounded-lg text-sm font-semibold transition disabled:opacity-50"
            style={{ background: gold, color: "#06110D" }}
          >
            {updateMutation.isPending ? "Saving…" : "Save Changes"}
          </button>
        </div>

        <div className="border-b border-[#C8A55B]/20">
          <div className="flex gap-1 overflow-x-auto pb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                data-ocid={`content_settings.${tab.id}_tab`}
                className="px-4 py-2.5 text-sm font-medium whitespace-nowrap transition relative"
                style={{
                  color: activeTab === tab.id ? gold : "rgba(244,238,230,0.55)",
                }}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t"
                    style={{ background: gold }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "website" && (
          <SectionCard title="Website Content Management">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FieldRow label="Hero Heading">
                <textarea
                  className={textareaCls}
                  value={websiteContent.heroHeading}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      heroHeading: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.hero_heading_input"
                />
              </FieldRow>
              <FieldRow label="Hero Subtitle">
                <textarea
                  className={textareaCls}
                  value={websiteContent.heroSubtitle}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      heroSubtitle: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.hero_subtitle_input"
                />
              </FieldRow>
              <FieldRow label="Founder Section Text">
                <textarea
                  className={textareaCls}
                  value={websiteContent.founderSection}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      founderSection: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.founder_section_input"
                />
              </FieldRow>
              <FieldRow label="About Us Content">
                <textarea
                  className={textareaCls}
                  value={websiteContent.aboutContent}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      aboutContent: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.about_content_input"
                />
              </FieldRow>
              <FieldRow label="Mission Text">
                <textarea
                  className={textareaCls}
                  value={websiteContent.missionText}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      missionText: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.mission_text_input"
                />
              </FieldRow>
              <FieldRow label="Brand Story">
                <textarea
                  className={textareaCls}
                  value={websiteContent.brandStory}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      brandStory: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.brand_story_input"
                />
              </FieldRow>
              <FieldRow label="Contact Section Text">
                <textarea
                  className={textareaCls}
                  value={websiteContent.contactSection}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      contactSection: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.contact_section_input"
                />
              </FieldRow>
              <FieldRow label="Support Text">
                <textarea
                  className={textareaCls}
                  value={websiteContent.supportText}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      supportText: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.support_text_input"
                />
              </FieldRow>
              <FieldRow label="Delivery Notes">
                <textarea
                  className={textareaCls}
                  value={websiteContent.deliveryNotes}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      deliveryNotes: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.delivery_notes_input"
                />
              </FieldRow>
              <FieldRow label="Track Order Page Text">
                <textarea
                  className={textareaCls}
                  value={websiteContent.trackOrderText}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      trackOrderText: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.track_order_text_input"
                />
              </FieldRow>
              <FieldRow label="Footer Description">
                <textarea
                  className={textareaCls}
                  value={websiteContent.footerDescription}
                  onChange={(e) =>
                    setWebsiteContent((p) => ({
                      ...p,
                      footerDescription: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.footer_description_input"
                />
              </FieldRow>
            </div>
          </SectionCard>
        )}

        {activeTab === "footer" && (
          <SectionCard title="Footer Links Management">
            <div className="space-y-3">
              {footerPages.map((page) => (
                <div
                  key={page.id}
                  className="flex items-center justify-between rounded-lg border border-[#C8A55B]/15 bg-[#0A1A0F] px-4 py-3"
                  data-ocid={`content_settings.footer_page.${page.slug}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-sm font-medium truncate">
                      {page.title}
                    </span>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full border"
                      style={{
                        borderColor: page.published
                          ? "rgba(200,165,91,0.4)"
                          : "rgba(244,238,230,0.15)",
                        color: page.published ? gold : "rgba(244,238,230,0.4)",
                      }}
                    >
                      {page.published ? "Published" : "Draft"}
                    </span>
                    <span className="text-[10px] text-[#F4EEE6]/30 hidden sm:inline">
                      /{page.slug}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditPage(page)}
                      className="text-xs px-3 py-1.5 rounded-md border border-[#C8A55B]/30 hover:border-[#C8A55B]/60 transition"
                      style={{ color: gold }}
                      data-ocid={`content_settings.footer_page.edit_${page.slug}`}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePage(page.id)}
                      className="text-xs px-3 py-1.5 rounded-md border border-red-500/30 text-red-400 hover:border-red-500/60 transition"
                      data-ocid={`content_settings.footer_page.delete_${page.slug}`}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {!showAddPage && (
                <button
                  type="button"
                  onClick={() => setShowAddPage(true)}
                  className="w-full py-2.5 rounded-lg border border-dashed border-[#C8A55B]/30 text-sm hover:border-[#C8A55B]/60 transition"
                  style={{ color: gold }}
                  data-ocid="content_settings.add_page_button"
                >
                  + Add New Page
                </button>
              )}

              {showAddPage && (
                <div className="rounded-xl border border-[#C8A55B]/20 bg-[#0A1A0F] p-5 space-y-4">
                  <FieldRow label="Page Title">
                    <input
                      type="text"
                      className={inputCls}
                      value={pageForm.title}
                      onChange={(e) =>
                        setPageForm((p) => ({ ...p, title: e.target.value }))
                      }
                      data-ocid="content_settings.page_title_input"
                    />
                  </FieldRow>
                  <FieldRow label="Slug">
                    <input
                      type="text"
                      className={inputCls}
                      value={pageForm.slug}
                      onChange={(e) =>
                        setPageForm((p) => ({ ...p, slug: e.target.value }))
                      }
                      placeholder="e.g. about-us"
                      data-ocid="content_settings.page_slug_input"
                    />
                  </FieldRow>
                  <FieldRow label="Content">
                    <textarea
                      className={textareaCls}
                      value={pageForm.content}
                      onChange={(e) =>
                        setPageForm((p) => ({ ...p, content: e.target.value }))
                      }
                      data-ocid="content_settings.page_content_textarea"
                    />
                  </FieldRow>
                  <div className="flex items-center justify-between">
                    <Toggle
                      checked={pageForm.published}
                      onChange={(v) =>
                        setPageForm((p) => ({ ...p, published: v }))
                      }
                      label={pageForm.published ? "Published" : "Draft"}
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={resetPageForm}
                        className="px-4 py-2 rounded-lg text-xs border border-[#F4EEE6]/15 hover:border-[#F4EEE6]/30 transition"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={savePage}
                        className="px-4 py-2 rounded-lg text-xs font-semibold transition"
                        style={{ background: gold, color: "#06110D" }}
                        data-ocid="content_settings.page_save_button"
                      >
                        Save Page
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </SectionCard>
        )}

        {activeTab === "whatsapp" && (
          <SectionCard title="WhatsApp Settings">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FieldRow label="WhatsApp Number">
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. 6304462787"
                  value={waPhone}
                  onChange={(e) => setWaPhone(e.target.value)}
                  data-ocid="content_settings.wa_phone_input"
                />
              </FieldRow>
              <div className="flex items-end pb-2">
                <Toggle
                  checked={waEnabled}
                  onChange={setWaEnabled}
                  label="Floating Button Enabled"
                />
              </div>
              <FieldRow label="Default Message">
                <textarea
                  className={textareaCls}
                  value={waDefaultMsg}
                  onChange={(e) => setWaDefaultMsg(e.target.value)}
                  data-ocid="content_settings.wa_default_message"
                />
              </FieldRow>
              <FieldRow label="Order Inquiry Message">
                <textarea
                  className={textareaCls}
                  value={waOrderMsg}
                  onChange={(e) => setWaOrderMsg(e.target.value)}
                  data-ocid="content_settings.wa_order_message"
                />
              </FieldRow>
              <FieldRow label="Support Message">
                <textarea
                  className={textareaCls}
                  value={waSupportMsg}
                  onChange={(e) => setWaSupportMsg(e.target.value)}
                  data-ocid="content_settings.wa_support_message"
                />
              </FieldRow>
              <FieldRow label="Bulk Order Message">
                <textarea
                  className={textareaCls}
                  value={waBulkMsg}
                  onChange={(e) => setWaBulkMsg(e.target.value)}
                  data-ocid="content_settings.wa_bulk_message"
                />
              </FieldRow>
            </div>
          </SectionCard>
        )}

        {activeTab === "social" && (
          <SectionCard title="Social Media Links">
            <div className="space-y-4">
              {[
                "instagram",
                "facebook",
                "youtube",
                "twitter",
                "threads",
                "pinterest",
              ].map((key) => (
                <div
                  key={key}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-lg border border-[#C8A55B]/10 bg-[#0A1A0F] px-4 py-3"
                  data-ocid={`content_settings.social_${key}_row`}
                >
                  <div
                    className="w-28 shrink-0 text-sm capitalize"
                    style={{ color: gold }}
                  >
                    {key === "twitter" ? "X (Twitter)" : key}
                  </div>
                  <input
                    type="url"
                    className={`${inputCls} flex-1`}
                    placeholder={`https://${key}.com/sundayscookies`}
                    value={social[key]?.url ?? ""}
                    onChange={(e) => updateSocial(key, { url: e.target.value })}
                    data-ocid={`content_settings.social_${key}_input`}
                  />
                  <div className="flex items-center gap-4 shrink-0">
                    <Toggle
                      checked={social[key]?.enabled ?? false}
                      onChange={(v) => updateSocial(key, { enabled: v })}
                      label="Enabled"
                    />
                    <Toggle
                      checked={social[key]?.openInNewTab ?? true}
                      onChange={(v) => updateSocial(key, { openInNewTab: v })}
                      label="New Tab"
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        )}

        {activeTab === "contact" && (
          <SectionCard title="Support & Contact Settings">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FieldRow label="Support Email">
                <input
                  type="email"
                  className={inputCls}
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  data-ocid="content_settings.support_email_input"
                />
              </FieldRow>
              <FieldRow label="Phone Number">
                <input
                  type="text"
                  className={inputCls}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  data-ocid="content_settings.phone_input"
                />
              </FieldRow>
              <FieldRow label="Business Address">
                <textarea
                  className={textareaCls}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  data-ocid="content_settings.address_textarea"
                />
              </FieldRow>
              <FieldRow label="Business Hours">
                <input
                  type="text"
                  className={inputCls}
                  value={businessHours}
                  onChange={(e) => setBusinessHours(e.target.value)}
                  data-ocid="content_settings.business_hours_input"
                />
              </FieldRow>
              <FieldRow label="Delivery Locations">
                <textarea
                  className={textareaCls}
                  value={deliveryLocations}
                  onChange={(e) => setDeliveryLocations(e.target.value)}
                  data-ocid="content_settings.delivery_locations_textarea"
                />
              </FieldRow>
              <FieldRow label="Support Availability Text">
                <textarea
                  className={textareaCls}
                  value={supportAvailabilityText}
                  onChange={(e) => setSupportAvailabilityText(e.target.value)}
                  data-ocid="content_settings.support_availability_textarea"
                />
              </FieldRow>
            </div>
          </SectionCard>
        )}

        {activeTab === "policies" && (
          <SectionCard title="Policy Pages Editor">
            <div className="space-y-6">
              {policySlugs.map(({ slug, label }) => {
                const page = footerPages.find((p) => p.slug === slug);
                const content = page?.content ?? "";
                const published = page?.published ?? false;
                const updatedAt = page?.updatedAt ?? BigInt(0);

                function savePolicy() {
                  const now = BigInt(Date.now());
                  const existing = footerPages.find((p) => p.slug === slug);
                  if (existing) {
                    setFooterPages((prev) =>
                      prev.map((p) =>
                        p.slug === slug
                          ? { ...p, content, published, updatedAt: now }
                          : p,
                      ),
                    );
                  } else {
                    setFooterPages((prev) => [
                      ...prev,
                      {
                        id: crypto.randomUUID(),
                        title: label,
                        slug,
                        content,
                        published,
                        updatedAt: now,
                      },
                    ]);
                  }
                  toast.success(`${label} saved locally.`);
                }

                return (
                  <div
                    key={slug}
                    className="rounded-lg border border-[#C8A55B]/10 bg-[#0A1A0F] p-5 space-y-3"
                    data-ocid={`content_settings.policy_${slug}`}
                  >
                    <div className="flex items-center justify-between">
                      <h3
                        className="text-sm font-semibold"
                        style={{ color: gold }}
                      >
                        {label}
                      </h3>
                      <div className="flex items-center gap-3">
                        {updatedAt > 0 && (
                          <span className="text-[10px] text-[#F4EEE6]/30">
                            Updated{" "}
                            {new Date(Number(updatedAt)).toLocaleDateString()}
                          </span>
                        )}
                        <Toggle
                          checked={published}
                          onChange={(v) => {
                            const existing = footerPages.find(
                              (p) => p.slug === slug,
                            );
                            if (existing)
                              setFooterPages((prev) =>
                                prev.map((p) =>
                                  p.slug === slug ? { ...p, published: v } : p,
                                ),
                              );
                          }}
                          label={published ? "Published" : "Draft"}
                        />
                      </div>
                    </div>
                    <textarea
                      className={textareaCls}
                      value={content}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFooterPages((prev) => {
                          const idx = prev.findIndex((p) => p.slug === slug);
                          if (idx >= 0) {
                            const copy = [...prev];
                            copy[idx] = { ...copy[idx], content: val };
                            return copy;
                          }
                          return [
                            ...prev,
                            {
                              id: crypto.randomUUID(),
                              title: label,
                              slug,
                              content: val,
                              published: false,
                              updatedAt: BigInt(0),
                            },
                          ];
                        });
                      }}
                      data-ocid={`content_settings.policy_${slug}_textarea`}
                    />
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={savePolicy}
                        className="px-4 py-2 rounded-lg text-xs font-semibold transition"
                        style={{ background: gold, color: "#06110D" }}
                        data-ocid={`content_settings.policy_${slug}_save_button`}
                      >
                        Save {label}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        )}

        {activeTab === "seo" && (
          <SectionCard title="SEO Settings">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FieldRow label="Meta Title">
                <input
                  type="text"
                  className={inputCls}
                  value={seo.metaTitle}
                  onChange={(e) =>
                    setSeo((p) => ({ ...p, metaTitle: e.target.value }))
                  }
                  data-ocid="content_settings.meta_title_input"
                />
              </FieldRow>
              <FieldRow label="Meta Description">
                <textarea
                  className={textareaCls}
                  value={seo.metaDescription}
                  onChange={(e) =>
                    setSeo((p) => ({ ...p, metaDescription: e.target.value }))
                  }
                  data-ocid="content_settings.meta_description_textarea"
                />
              </FieldRow>
              <FieldRow label="OG Image URL">
                <input
                  type="url"
                  className={inputCls}
                  value={seo.ogImage}
                  onChange={(e) =>
                    setSeo((p) => ({ ...p, ogImage: e.target.value }))
                  }
                  data-ocid="content_settings.og_image_input"
                />
              </FieldRow>
              <FieldRow label="Social Sharing Image URL">
                <input
                  type="url"
                  className={inputCls}
                  value={seo.socialSharingImage}
                  onChange={(e) =>
                    setSeo((p) => ({
                      ...p,
                      socialSharingImage: e.target.value,
                    }))
                  }
                  data-ocid="content_settings.social_image_input"
                />
              </FieldRow>
              <FieldRow label="Keywords">
                <textarea
                  className={textareaCls}
                  value={seo.keywords}
                  onChange={(e) =>
                    setSeo((p) => ({ ...p, keywords: e.target.value }))
                  }
                  placeholder="handcrafted cookies, hyderabad, eggless..."
                  data-ocid="content_settings.keywords_textarea"
                />
              </FieldRow>
              <FieldRow label="Copyright Text">
                <input
                  type="text"
                  className={inputCls}
                  value={seo.copyrightText}
                  onChange={(e) =>
                    setSeo((p) => ({ ...p, copyrightText: e.target.value }))
                  }
                  data-ocid="content_settings.copyright_input"
                />
              </FieldRow>
            </div>
          </SectionCard>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={updateMutation.isPending}
            data-ocid="content_settings.save_bottom_button"
            className="px-8 py-3 rounded-lg text-sm font-semibold transition disabled:opacity-50"
            style={{ background: gold, color: "#06110D" }}
          >
            {updateMutation.isPending ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
