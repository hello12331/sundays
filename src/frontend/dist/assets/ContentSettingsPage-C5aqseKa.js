import { b as useContentSettings, f as useUpdateContentSettings, r as reactExports, j as jsxRuntimeExports } from "./index-CC9gGGVM.js";
import { u as ue } from "./index-BbWi0-cc.js";
const gold = "#C8A55B";
const inputCls = "w-full rounded-lg bg-[#0A1A0F] text-[#F4EEE6] placeholder-[#F4EEE6]/30 text-sm px-4 py-2.5 border border-[#C8A55B]/25 focus:outline-none focus:border-[#C8A55B]/70 focus:ring-1 focus:ring-[#C8A55B]/40 transition-colors";
const textareaCls = `${inputCls} resize-y min-h-[120px]`;
const tabs = [
  { id: "website", label: "Website" },
  { id: "footer", label: "Footer Links" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "social", label: "Social Media" },
  { id: "contact", label: "Contact" },
  { id: "policies", label: "Policies" },
  { id: "seo", label: "SEO" }
];
const defaultWebsiteContent = {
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
  footerDescription: ""
};
const defaultSeo = {
  metaTitle: "",
  metaDescription: "",
  ogImage: "",
  socialSharingImage: "",
  keywords: "",
  copyrightText: ""
};
const defaultSocialLink = {
  url: "",
  enabled: false,
  openInNewTab: true
};
const policySlugs = [
  { slug: "privacy-policy", label: "Privacy Policy" },
  { slug: "terms-and-conditions", label: "Terms & Conditions" },
  { slug: "shipping-policy", label: "Shipping Policy" },
  { slug: "refund-policy", label: "Refund Policy" },
  { slug: "about-us", label: "About Us" },
  { slug: "contact-us", label: "Contact Us" }
];
function SectionCard({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-[#C8A55B]/15 bg-[#09180E] p-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "h2",
      {
        className: "text-lg font-semibold",
        style: { color: gold, fontFamily: "'Cormorant Garamond', serif" },
        children: title
      }
    ),
    children
  ] });
}
function FieldRow({
  label,
  htmlFor,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor,
        className: "block text-xs font-medium tracking-wide",
        style: { color: gold },
        children: label
      }
    ),
    children
  ] });
}
function Toggle({
  checked,
  onChange,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onChange(!checked),
      className: "inline-flex items-center gap-2",
      "data-ocid": "content_settings.toggle",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "relative inline-flex h-5 w-9 items-center rounded-full transition-colors",
            style: { background: checked ? gold : "rgba(244,238,230,0.15)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "inline-block h-3.5 w-3.5 rounded-full bg-[#06110D] transition-transform",
                style: {
                  transform: checked ? "translateX(18px)" : "translateX(2px)"
                }
              }
            )
          }
        ),
        label && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#F4EEE6]/70", children: label })
      ]
    }
  );
}
function ContentSettingsPage() {
  const { data: settings, isLoading } = useContentSettings();
  const updateMutation = useUpdateContentSettings();
  const [activeTab, setActiveTab] = reactExports.useState("website");
  const [websiteContent, setWebsiteContent] = reactExports.useState(
    defaultWebsiteContent
  );
  const [footerPages, setFooterPages] = reactExports.useState([]);
  const [showAddPage, setShowAddPage] = reactExports.useState(false);
  const [editingPageId, setEditingPageId] = reactExports.useState(null);
  const [pageForm, setPageForm] = reactExports.useState({
    title: "",
    slug: "",
    content: "",
    published: false
  });
  const [waPhone, setWaPhone] = reactExports.useState("");
  const [waEnabled, setWaEnabled] = reactExports.useState(true);
  const [waDefaultMsg, setWaDefaultMsg] = reactExports.useState("");
  const [waOrderMsg, setWaOrderMsg] = reactExports.useState("");
  const [waSupportMsg, setWaSupportMsg] = reactExports.useState("");
  const [waBulkMsg, setWaBulkMsg] = reactExports.useState("");
  const [social, setSocial] = reactExports.useState({
    instagram: { ...defaultSocialLink },
    facebook: { ...defaultSocialLink },
    youtube: { ...defaultSocialLink },
    twitter: { ...defaultSocialLink },
    threads: { ...defaultSocialLink },
    pinterest: { ...defaultSocialLink }
  });
  const [supportEmail, setSupportEmail] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [address, setAddress] = reactExports.useState("");
  const [businessHours, setBusinessHours] = reactExports.useState("");
  const [deliveryLocations, setDeliveryLocations] = reactExports.useState("");
  const [supportAvailabilityText, setSupportAvailabilityText] = reactExports.useState("");
  const [seo, setSeo] = reactExports.useState(defaultSeo);
  reactExports.useEffect(() => {
    var _a, _b, _c, _d, _e, _f;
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
      instagram: ((_a = settings.socialLinks) == null ? void 0 : _a.instagram) ?? { ...defaultSocialLink },
      facebook: ((_b = settings.socialLinks) == null ? void 0 : _b.facebook) ?? { ...defaultSocialLink },
      youtube: ((_c = settings.socialLinks) == null ? void 0 : _c.youtube) ?? { ...defaultSocialLink },
      twitter: ((_d = settings.socialLinks) == null ? void 0 : _d.twitter) ?? { ...defaultSocialLink },
      threads: ((_e = settings.socialLinks) == null ? void 0 : _e.threads) ?? { ...defaultSocialLink },
      pinterest: ((_f = settings.socialLinks) == null ? void 0 : _f.pinterest) ?? { ...defaultSocialLink }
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
  function startEditPage(page) {
    setPageForm({
      title: page.title,
      slug: page.slug,
      content: page.content,
      published: page.published
    });
    setEditingPageId(page.id);
    setShowAddPage(true);
  }
  function savePage() {
    if (!pageForm.title.trim() || !pageForm.slug.trim()) {
      ue.error("Title and slug are required");
      return;
    }
    const now = BigInt(Date.now());
    if (editingPageId) {
      setFooterPages(
        (prev) => prev.map(
          (p) => p.id === editingPageId ? { ...p, ...pageForm, updatedAt: now } : p
        )
      );
    } else {
      const newPage = {
        id: crypto.randomUUID(),
        title: pageForm.title,
        slug: pageForm.slug,
        content: pageForm.content,
        published: pageForm.published,
        updatedAt: now
      };
      setFooterPages((prev) => [...prev, newPage]);
    }
    resetPageForm();
    ue.success("Page saved locally. Click Save Changes to persist.");
  }
  function deletePage(id) {
    setFooterPages((prev) => prev.filter((p) => p.id !== id));
    ue.success("Page removed locally. Click Save Changes to persist.");
  }
  function updateSocial(key, patch) {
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
        instagram: social.instagram.url ? social.instagram : void 0,
        facebook: social.facebook.url ? social.facebook : void 0,
        youtube: social.youtube.url ? social.youtube : void 0,
        twitter: social.twitter.url ? social.twitter : void 0,
        threads: social.threads.url ? social.threads : void 0,
        pinterest: social.pinterest.url ? social.pinterest : void 0
      },
      supportEmail,
      phone,
      address,
      businessHours,
      deliveryLocations,
      supportAvailabilityText,
      seo
    };
    try {
      await updateMutation.mutateAsync(payload);
      ue.success("Settings saved successfully!");
    } catch {
      ue.error("Failed to save settings.");
    }
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[#06110D] text-[#F4EEE6] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-[#F4EEE6]/50", children: "Loading settings…" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[#06110D] text-[#F4EEE6] px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "text-2xl font-bold tracking-tight",
            style: { color: gold, fontFamily: "'Cormorant Garamond', serif" },
            children: "Content Settings"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#F4EEE6]/50 mt-0.5", children: "Manage website content, links, WhatsApp, social media, and SEO" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: handleSave,
          disabled: updateMutation.isPending,
          "data-ocid": "content_settings.save_button",
          className: "px-6 py-2.5 rounded-lg text-sm font-semibold transition disabled:opacity-50",
          style: { background: gold, color: "#06110D" },
          children: updateMutation.isPending ? "Saving…" : "Save Changes"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-[#C8A55B]/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 overflow-x-auto pb-px", children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setActiveTab(tab.id),
        "data-ocid": `content_settings.${tab.id}_tab`,
        className: "px-4 py-2.5 text-sm font-medium whitespace-nowrap transition relative",
        style: {
          color: activeTab === tab.id ? gold : "rgba(244,238,230,0.55)"
        },
        children: [
          tab.label,
          activeTab === tab.id && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "absolute bottom-0 left-0 right-0 h-0.5 rounded-t",
              style: { background: gold }
            }
          )
        ]
      },
      tab.id
    )) }) }),
    activeTab === "website" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Website Content Management", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Hero Heading", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.heroHeading,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            heroHeading: e.target.value
          })),
          "data-ocid": "content_settings.hero_heading_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Hero Subtitle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.heroSubtitle,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            heroSubtitle: e.target.value
          })),
          "data-ocid": "content_settings.hero_subtitle_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Founder Section Text", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.founderSection,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            founderSection: e.target.value
          })),
          "data-ocid": "content_settings.founder_section_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "About Us Content", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.aboutContent,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            aboutContent: e.target.value
          })),
          "data-ocid": "content_settings.about_content_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Mission Text", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.missionText,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            missionText: e.target.value
          })),
          "data-ocid": "content_settings.mission_text_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Brand Story", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.brandStory,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            brandStory: e.target.value
          })),
          "data-ocid": "content_settings.brand_story_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Contact Section Text", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.contactSection,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            contactSection: e.target.value
          })),
          "data-ocid": "content_settings.contact_section_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Support Text", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.supportText,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            supportText: e.target.value
          })),
          "data-ocid": "content_settings.support_text_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Delivery Notes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.deliveryNotes,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            deliveryNotes: e.target.value
          })),
          "data-ocid": "content_settings.delivery_notes_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Track Order Page Text", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.trackOrderText,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            trackOrderText: e.target.value
          })),
          "data-ocid": "content_settings.track_order_text_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Footer Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: websiteContent.footerDescription,
          onChange: (e) => setWebsiteContent((p) => ({
            ...p,
            footerDescription: e.target.value
          })),
          "data-ocid": "content_settings.footer_description_input"
        }
      ) })
    ] }) }),
    activeTab === "footer" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Footer Links Management", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      footerPages.map((page) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between rounded-lg border border-[#C8A55B]/15 bg-[#0A1A0F] px-4 py-3",
          "data-ocid": `content_settings.footer_page.${page.slug}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium truncate", children: page.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] px-2 py-0.5 rounded-full border",
                  style: {
                    borderColor: page.published ? "rgba(200,165,91,0.4)" : "rgba(244,238,230,0.15)",
                    color: page.published ? gold : "rgba(244,238,230,0.4)"
                  },
                  children: page.published ? "Published" : "Draft"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-[#F4EEE6]/30 hidden sm:inline", children: [
                "/",
                page.slug
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => startEditPage(page),
                  className: "text-xs px-3 py-1.5 rounded-md border border-[#C8A55B]/30 hover:border-[#C8A55B]/60 transition",
                  style: { color: gold },
                  "data-ocid": `content_settings.footer_page.edit_${page.slug}`,
                  children: "Edit"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => deletePage(page.id),
                  className: "text-xs px-3 py-1.5 rounded-md border border-red-500/30 text-red-400 hover:border-red-500/60 transition",
                  "data-ocid": `content_settings.footer_page.delete_${page.slug}`,
                  children: "Delete"
                }
              )
            ] })
          ]
        },
        page.id
      )),
      !showAddPage && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setShowAddPage(true),
          className: "w-full py-2.5 rounded-lg border border-dashed border-[#C8A55B]/30 text-sm hover:border-[#C8A55B]/60 transition",
          style: { color: gold },
          "data-ocid": "content_settings.add_page_button",
          children: "+ Add New Page"
        }
      ),
      showAddPage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-[#C8A55B]/20 bg-[#0A1A0F] p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Page Title", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            className: inputCls,
            value: pageForm.title,
            onChange: (e) => setPageForm((p) => ({ ...p, title: e.target.value })),
            "data-ocid": "content_settings.page_title_input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Slug", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            className: inputCls,
            value: pageForm.slug,
            onChange: (e) => setPageForm((p) => ({ ...p, slug: e.target.value })),
            placeholder: "e.g. about-us",
            "data-ocid": "content_settings.page_slug_input"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Content", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            className: textareaCls,
            value: pageForm.content,
            onChange: (e) => setPageForm((p) => ({ ...p, content: e.target.value })),
            "data-ocid": "content_settings.page_content_textarea"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Toggle,
            {
              checked: pageForm.published,
              onChange: (v) => setPageForm((p) => ({ ...p, published: v })),
              label: pageForm.published ? "Published" : "Draft"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: resetPageForm,
                className: "px-4 py-2 rounded-lg text-xs border border-[#F4EEE6]/15 hover:border-[#F4EEE6]/30 transition",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: savePage,
                className: "px-4 py-2 rounded-lg text-xs font-semibold transition",
                style: { background: gold, color: "#06110D" },
                "data-ocid": "content_settings.page_save_button",
                children: "Save Page"
              }
            )
          ] })
        ] })
      ] })
    ] }) }),
    activeTab === "whatsapp" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "WhatsApp Settings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "WhatsApp Number", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          className: inputCls,
          placeholder: "e.g. 6304462787",
          value: waPhone,
          onChange: (e) => setWaPhone(e.target.value),
          "data-ocid": "content_settings.wa_phone_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Toggle,
        {
          checked: waEnabled,
          onChange: setWaEnabled,
          label: "Floating Button Enabled"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Default Message", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: waDefaultMsg,
          onChange: (e) => setWaDefaultMsg(e.target.value),
          "data-ocid": "content_settings.wa_default_message"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Order Inquiry Message", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: waOrderMsg,
          onChange: (e) => setWaOrderMsg(e.target.value),
          "data-ocid": "content_settings.wa_order_message"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Support Message", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: waSupportMsg,
          onChange: (e) => setWaSupportMsg(e.target.value),
          "data-ocid": "content_settings.wa_support_message"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Bulk Order Message", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: waBulkMsg,
          onChange: (e) => setWaBulkMsg(e.target.value),
          "data-ocid": "content_settings.wa_bulk_message"
        }
      ) })
    ] }) }),
    activeTab === "social" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Social Media Links", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [
      "instagram",
      "facebook",
      "youtube",
      "twitter",
      "threads",
      "pinterest"
    ].map((key) => {
      var _a, _b, _c;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col sm:flex-row sm:items-center gap-3 rounded-lg border border-[#C8A55B]/10 bg-[#0A1A0F] px-4 py-3",
          "data-ocid": `content_settings.social_${key}_row`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-28 shrink-0 text-sm capitalize",
                style: { color: gold },
                children: key === "twitter" ? "X (Twitter)" : key
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "url",
                className: `${inputCls} flex-1`,
                placeholder: `https://${key}.com/sundayscookies`,
                value: ((_a = social[key]) == null ? void 0 : _a.url) ?? "",
                onChange: (e) => updateSocial(key, { url: e.target.value }),
                "data-ocid": `content_settings.social_${key}_input`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Toggle,
                {
                  checked: ((_b = social[key]) == null ? void 0 : _b.enabled) ?? false,
                  onChange: (v) => updateSocial(key, { enabled: v }),
                  label: "Enabled"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Toggle,
                {
                  checked: ((_c = social[key]) == null ? void 0 : _c.openInNewTab) ?? true,
                  onChange: (v) => updateSocial(key, { openInNewTab: v }),
                  label: "New Tab"
                }
              )
            ] })
          ]
        },
        key
      );
    }) }) }),
    activeTab === "contact" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Support & Contact Settings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Support Email", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "email",
          className: inputCls,
          value: supportEmail,
          onChange: (e) => setSupportEmail(e.target.value),
          "data-ocid": "content_settings.support_email_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Phone Number", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          className: inputCls,
          value: phone,
          onChange: (e) => setPhone(e.target.value),
          "data-ocid": "content_settings.phone_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Business Address", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: address,
          onChange: (e) => setAddress(e.target.value),
          "data-ocid": "content_settings.address_textarea"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Business Hours", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          className: inputCls,
          value: businessHours,
          onChange: (e) => setBusinessHours(e.target.value),
          "data-ocid": "content_settings.business_hours_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Delivery Locations", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: deliveryLocations,
          onChange: (e) => setDeliveryLocations(e.target.value),
          "data-ocid": "content_settings.delivery_locations_textarea"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Support Availability Text", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: supportAvailabilityText,
          onChange: (e) => setSupportAvailabilityText(e.target.value),
          "data-ocid": "content_settings.support_availability_textarea"
        }
      ) })
    ] }) }),
    activeTab === "policies" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "Policy Pages Editor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: policySlugs.map(({ slug, label }) => {
      const page = footerPages.find((p) => p.slug === slug);
      const content = (page == null ? void 0 : page.content) ?? "";
      const published = (page == null ? void 0 : page.published) ?? false;
      const updatedAt = (page == null ? void 0 : page.updatedAt) ?? BigInt(0);
      function savePolicy() {
        const now = BigInt(Date.now());
        const existing = footerPages.find((p) => p.slug === slug);
        if (existing) {
          setFooterPages(
            (prev) => prev.map(
              (p) => p.slug === slug ? { ...p, content, published, updatedAt: now } : p
            )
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
              updatedAt: now
            }
          ]);
        }
        ue.success(`${label} saved locally.`);
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg border border-[#C8A55B]/10 bg-[#0A1A0F] p-5 space-y-3",
          "data-ocid": `content_settings.policy_${slug}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "text-sm font-semibold",
                  style: { color: gold },
                  children: label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                updatedAt > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-[#F4EEE6]/30", children: [
                  "Updated",
                  " ",
                  new Date(Number(updatedAt)).toLocaleDateString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Toggle,
                  {
                    checked: published,
                    onChange: (v) => {
                      const existing = footerPages.find(
                        (p) => p.slug === slug
                      );
                      if (existing)
                        setFooterPages(
                          (prev) => prev.map(
                            (p) => p.slug === slug ? { ...p, published: v } : p
                          )
                        );
                    },
                    label: published ? "Published" : "Draft"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                className: textareaCls,
                value: content,
                onChange: (e) => {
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
                        updatedAt: BigInt(0)
                      }
                    ];
                  });
                },
                "data-ocid": `content_settings.policy_${slug}_textarea`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: savePolicy,
                className: "px-4 py-2 rounded-lg text-xs font-semibold transition",
                style: { background: gold, color: "#06110D" },
                "data-ocid": `content_settings.policy_${slug}_save_button`,
                children: [
                  "Save ",
                  label
                ]
              }
            ) })
          ]
        },
        slug
      );
    }) }) }),
    activeTab === "seo" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionCard, { title: "SEO Settings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Meta Title", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          className: inputCls,
          value: seo.metaTitle,
          onChange: (e) => setSeo((p) => ({ ...p, metaTitle: e.target.value })),
          "data-ocid": "content_settings.meta_title_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Meta Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: seo.metaDescription,
          onChange: (e) => setSeo((p) => ({ ...p, metaDescription: e.target.value })),
          "data-ocid": "content_settings.meta_description_textarea"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "OG Image URL", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "url",
          className: inputCls,
          value: seo.ogImage,
          onChange: (e) => setSeo((p) => ({ ...p, ogImage: e.target.value })),
          "data-ocid": "content_settings.og_image_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Social Sharing Image URL", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "url",
          className: inputCls,
          value: seo.socialSharingImage,
          onChange: (e) => setSeo((p) => ({
            ...p,
            socialSharingImage: e.target.value
          })),
          "data-ocid": "content_settings.social_image_input"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Keywords", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          className: textareaCls,
          value: seo.keywords,
          onChange: (e) => setSeo((p) => ({ ...p, keywords: e.target.value })),
          placeholder: "handcrafted cookies, hyderabad, eggless...",
          "data-ocid": "content_settings.keywords_textarea"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: "Copyright Text", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          className: inputCls,
          value: seo.copyrightText,
          onChange: (e) => setSeo((p) => ({ ...p, copyrightText: e.target.value })),
          "data-ocid": "content_settings.copyright_input"
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: handleSave,
        disabled: updateMutation.isPending,
        "data-ocid": "content_settings.save_bottom_button",
        className: "px-8 py-3 rounded-lg text-sm font-semibold transition disabled:opacity-50",
        style: { background: gold, color: "#06110D" },
        children: updateMutation.isPending ? "Saving…" : "Save Changes"
      }
    ) })
  ] }) });
}
export {
  ContentSettingsPage as default
};
