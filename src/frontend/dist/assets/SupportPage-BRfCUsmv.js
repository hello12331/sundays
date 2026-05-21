import { j as jsxRuntimeExports } from "./index-BO44T8fc.js";
import { S as StorefrontNavbar, b as StorefrontFooter } from "./StorefrontNavbar-DOGer4_A.js";
import "./shopping-bag-SX9CdJg2.js";
import "./x-U2fWvOQS.js";
const contactCards = [
  {
    label: "Email Support",
    value: "sundayshyd@gmail.com",
    sub: "Share your order number for faster support",
    href: "mailto:sundayshyd@gmail.com"
  },
  {
    label: "Phone",
    value: "6304462787",
    sub: "Call during business hours",
    href: "tel:6304462787"
  },
  {
    label: "Business Address",
    value: "Hyderabad, Telangana, India",
    sub: "Kitchen & fulfillment center",
    href: null
  },
  {
    label: "Business Hours",
    value: "Mon – Sat, 10:00 AM – 8:00 PM",
    sub: "Sunday support available through email",
    href: null
  }
];
const deliverySupportItems = [
  "Delivery delays",
  "Wrong items received",
  "Missing items",
  "Payment issues",
  "Order updates"
];
const infoCards = [
  { label: "Business Name", value: "SUNDAYS" },
  { label: "Business Type", value: "Premium Handcrafted Cookie Brand" },
  { label: "Nature of Business", value: "Online dessert & cookie ecommerce" },
  { label: "Service Coverage", value: "Hyderabad" },
  { label: "Operational Status", value: "Active & Operating Since 2026" }
];
const orderSupport = [
  {
    title: "Order Cancellation",
    body: "Contact support immediately after placing your order for cancellation requests. Orders already prepared or dispatched may not be eligible for cancellation."
  },
  {
    title: "Damaged or Wrong Orders",
    body: "If you receive a damaged or incorrect order: contact support immediately, share clear photos of the package and products, and include your order number. Our support team will review the issue and assist accordingly."
  },
  {
    title: "Delivery & Shipping Issues",
    body: "Most orders are prepared and delivered within the estimated timeline. If your order is delayed or not received, contact us with your order details for assistance."
  }
];
const standards = [
  {
    title: "Customer Support",
    body: "Friendly and responsive customer assistance."
  },
  {
    title: "Fast Resolution",
    body: "Most customer concerns are reviewed and resolved quickly."
  },
  {
    title: "Customer Satisfaction",
    body: "We aim to provide a premium dessert experience with every order."
  }
];
function SupportPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { background: "#06110D", minHeight: "100vh" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(StorefrontNavbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "pt-32 pb-16 px-6 text-center",
        style: { borderBottom: "1px solid rgba(200,165,91,0.15)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs uppercase tracking-[0.35em] mb-4",
              style: {
                color: "rgba(200,165,91,0.6)",
                fontFamily: "'Inter', sans-serif"
              },
              children: "Support"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-5xl md:text-7xl font-normal mb-6",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B",
                letterSpacing: "0.08em"
              },
              children: "Contact Us"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-base mb-6 max-w-2xl mx-auto leading-relaxed",
              style: {
                color: "rgba(244,238,230,0.65)",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.1rem"
              },
              children: "Reach SUNDAYS support for orders, payments, delivery, and cookie-related questions. Please include your order number for quicker resolution."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-8 mt-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs uppercase tracking-widest",
                style: {
                  color: "rgba(244,238,230,0.4)",
                  fontFamily: "'Inter', sans-serif"
                },
                children: "Last Updated: May 21, 2026"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "mailto:sundayshyd@gmail.com",
                "data-ocid": "support.contact_header.link",
                className: "text-xs uppercase tracking-widest",
                style: {
                  color: "rgba(200,165,91,0.7)",
                  fontFamily: "'Inter', sans-serif",
                  textDecoration: "none"
                },
                children: "sundayshyd@gmail.com"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-4xl mx-auto px-6 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-5", children: contactCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg p-6",
        style: {
          background: "rgba(200,165,91,0.06)",
          border: "1px solid rgba(200,165,91,0.15)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs uppercase tracking-[0.2em] mb-2",
              style: {
                color: "rgba(200,165,91,0.6)",
                fontFamily: "'Inter', sans-serif"
              },
              children: card.label
            }
          ),
          card.href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: card.href,
              "data-ocid": `support.${card.label.toLowerCase().replace(/ /g, "_")}.link`,
              className: "block text-lg mb-1 hover:opacity-80 transition-opacity",
              style: {
                color: "#C8A55B",
                fontFamily: "'Cormorant Garamond', serif",
                textDecoration: "none"
              },
              children: card.value
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-lg mb-1",
              style: {
                color: "#F4EEE6",
                fontFamily: "'Cormorant Garamond', serif"
              },
              children: card.value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm",
              style: {
                color: "rgba(244,238,230,0.5)",
                fontFamily: "'Inter', sans-serif"
              },
              children: card.sub
            }
          )
        ]
      },
      card.label
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-24 h-px mx-auto",
        style: { background: "rgba(200,165,91,0.25)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-3xl mx-auto px-6 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "text-2xl md:text-3xl font-normal mb-6",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B"
          },
          children: "Delivery & Order Support"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg p-7",
          style: {
            background: "rgba(200,165,91,0.04)",
            border: "1px solid rgba(200,165,91,0.12)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm mb-4",
                style: {
                  color: "rgba(244,238,230,0.65)",
                  fontFamily: "'Inter', sans-serif"
                },
                children: "For faster assistance regarding:"
              }
            ),
            deliverySupportItems.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#C8A55B", fontSize: "0.9rem" }, children: "✓" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-sm",
                  style: {
                    color: "rgba(244,238,230,0.75)",
                    fontFamily: "'Inter', sans-serif"
                  },
                  children: item
                }
              )
            ] }, item)),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm mt-4",
                style: {
                  color: "rgba(244,238,230,0.5)",
                  fontFamily: "'Inter', sans-serif"
                },
                children: "Please include your order number while contacting support."
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-24 h-px mx-auto",
        style: { background: "rgba(200,165,91,0.25)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-3xl mx-auto px-6 py-16 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "text-2xl md:text-3xl font-normal mb-4",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B"
          },
          children: "Service Coverage"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-lg mb-2",
          style: {
            color: "#F4EEE6",
            fontFamily: "'Cormorant Garamond', serif"
          },
          children: "Hyderabad Only"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-sm",
          style: {
            color: "rgba(244,238,230,0.5)",
            fontFamily: "'Inter', sans-serif"
          },
          children: "Currently delivering across serviceable locations within Hyderabad."
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-24 h-px mx-auto",
        style: { background: "rgba(200,165,91,0.25)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-5xl mx-auto px-6 py-16",
        style: { borderBottom: "1px solid rgba(200,165,91,0.1)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-2xl md:text-3xl font-normal mb-10 text-center",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B"
              },
              children: "Business Information"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 gap-5", children: infoCards.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg p-5",
              style: {
                background: "rgba(200,165,91,0.04)",
                border: "1px solid rgba(200,165,91,0.12)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs uppercase tracking-[0.2em] mb-2",
                    style: {
                      color: "rgba(200,165,91,0.6)",
                      fontFamily: "'Inter', sans-serif"
                    },
                    children: card.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-base",
                    style: {
                      color: "#F4EEE6",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.1rem"
                    },
                    children: card.value
                  }
                )
              ]
            },
            card.label
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-3xl mx-auto px-6 py-16",
        style: { borderBottom: "1px solid rgba(200,165,91,0.1)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-2xl md:text-3xl font-normal mb-8",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B"
              },
              children: "Order-Related Support"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: orderSupport.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "pl-5",
              style: { borderLeft: "1px solid rgba(200,165,91,0.2)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs uppercase tracking-widest mb-2",
                    style: {
                      color: "rgba(200,165,91,0.7)",
                      fontFamily: "'Inter', sans-serif"
                    },
                    children: sec.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "leading-relaxed text-sm",
                    style: {
                      color: "rgba(244,238,230,0.7)",
                      fontFamily: "'Inter', sans-serif"
                    },
                    children: sec.body
                  }
                )
              ]
            },
            sec.title
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-5xl mx-auto px-6 py-16",
        style: { borderBottom: "1px solid rgba(200,165,91,0.1)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-2xl md:text-3xl font-normal mb-8 text-center",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B"
              },
              children: "Service Standards"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-5", children: standards.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg p-6 text-center",
              style: {
                background: "rgba(200,165,91,0.04)",
                border: "1px solid rgba(200,165,91,0.12)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-base font-medium mb-2",
                    style: {
                      color: "#C8A55B",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.1rem"
                    },
                    children: s.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm leading-relaxed",
                    style: {
                      color: "rgba(244,238,230,0.6)",
                      fontFamily: "'Inter', sans-serif"
                    },
                    children: s.body
                  }
                )
              ]
            },
            s.title
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "max-w-3xl mx-auto px-6 py-16",
        style: { borderBottom: "1px solid rgba(200,165,91,0.1)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-2xl md:text-3xl font-normal mb-8",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B"
              },
              children: "Additional Information"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "pl-5",
                style: { borderLeft: "1px solid rgba(200,165,91,0.2)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs uppercase tracking-widest mb-2",
                      style: {
                        color: "rgba(200,165,91,0.7)",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "Bulk Orders & Events"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "leading-relaxed text-sm",
                      style: {
                        color: "rgba(244,238,230,0.7)",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "For parties, corporate gifting, bulk dessert orders, and events & celebrations, please contact us in advance through email."
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "pl-5",
                style: { borderLeft: "1px solid rgba(200,165,91,0.2)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs uppercase tracking-widest mb-2",
                      style: {
                        color: "rgba(200,165,91,0.7)",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "Collaborations & Partnerships"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "leading-relaxed text-sm",
                      style: {
                        color: "rgba(244,238,230,0.7)",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "For collaboration or business inquiries, contact us with complete details through email."
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-3xl mx-auto px-6 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "text-2xl md:text-3xl font-normal mb-6",
          style: {
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B"
          },
          children: "Privacy & Support Information"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-sm mb-4",
          style: {
            color: "rgba(244,238,230,0.7)",
            fontFamily: "'Inter', sans-serif"
          },
          children: "When you contact us, we may collect your name, email address, order details, and issue description. This information is used only to assist and support your requests."
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StorefrontFooter, {})
  ] });
}
export {
  SupportPage as default
};
