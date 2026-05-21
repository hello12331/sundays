import { StorefrontFooter } from "../components/storefront/StorefrontFooter";
import StorefrontNavbar from "../components/storefront/StorefrontNavbar";

const contactCards = [
  {
    label: "Email Support",
    value: "sundayshyd@gmail.com",
    sub: "Share your order number for faster assistance",
    href: "mailto:sundayshyd@gmail.com",
  },
  {
    label: "Phone",
    value: "6304462787",
    sub: "Call during business hours",
    href: "tel:6304462787",
  },
  {
    label: "Business Address",
    value: "Hyderabad, Telangana, India",
    sub: "Kitchen & fulfillment center",
    href: null,
  },
  {
    label: "Business Hours",
    value: "Mon – Sat, 10:00 AM – 8:00 PM",
    sub: "Sunday support available through email",
    href: null,
  },
];

const infoCards = [
  { label: "Business Name", value: "SUNDAYS" },
  { label: "Business Type", value: "Premium Handcrafted Cookie Brand" },
  { label: "Nature of Business", value: "Online dessert & cookie ecommerce" },
  { label: "Service Coverage", value: "Hyderabad" },
  { label: "Operational Status", value: "Active & Operating Since 2026" },
];

const orderSections = [
  {
    title: "Order Cancellation",
    body: "Contact support immediately after placing your order for cancellation requests. Orders already prepared or dispatched may not be eligible for cancellation.",
  },
  {
    title: "Delivery Issues",
    body: "If your order is delayed or not received, contact us with your order number and contact details. We will assist you as quickly as possible.",
  },
  {
    title: "Wrong or Damaged Orders",
    body: "If you receive a damaged or incorrect order, contact support with clear photos and order details for review.",
  },
];

const standards = [
  {
    title: "Customer Support",
    body: "Friendly and responsive customer assistance for all queries.",
  },
  {
    title: "Fast Resolution",
    body: "Most issues are reviewed and resolved quickly.",
  },
  {
    title: "Customer Satisfaction",
    body: "We aim to provide a premium dessert experience with every order.",
  },
];

export default function ContactUsPage() {
  return (
    <div style={{ background: "#06110D", minHeight: "100vh" }}>
      <StorefrontNavbar />

      {/* Hero */}
      <section
        className="pt-32 pb-16 px-6 text-center"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.15)" }}
      >
        <p
          className="text-xs uppercase tracking-[0.35em] mb-4"
          style={{
            color: "rgba(200,165,91,0.6)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Get In Touch
        </p>
        <h1
          className="text-5xl md:text-7xl font-normal mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            letterSpacing: "0.08em",
          }}
        >
          Contact Us
        </h1>
        <p
          className="text-base mb-6 max-w-2xl mx-auto leading-relaxed"
          style={{
            color: "rgba(244,238,230,0.65)",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.15rem",
          }}
        >
          Reach SUNDAYS support for orders, payments, delivery, and
          product-related questions.
        </p>
        <div className="flex flex-wrap justify-center gap-8 mt-6">
          <span
            className="text-xs uppercase tracking-widest"
            style={{
              color: "rgba(244,238,230,0.4)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Last Updated: May 21, 2026
          </span>
          <a
            href="mailto:sundayshyd@gmail.com"
            data-ocid="contact.email_header.link"
            className="text-xs uppercase tracking-widest"
            style={{
              color: "rgba(200,165,91,0.7)",
              fontFamily: "'Inter', sans-serif",
              textDecoration: "none",
            }}
          >
            sundayshyd@gmail.com
          </a>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 gap-5">
          {contactCards.map((card) => (
            <div
              key={card.label}
              className="rounded-lg p-6"
              style={{
                background: "rgba(200,165,91,0.06)",
                border: "1px solid rgba(200,165,91,0.15)",
              }}
            >
              <p
                className="text-xs uppercase tracking-[0.2em] mb-2"
                style={{
                  color: "rgba(200,165,91,0.6)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {card.label}
              </p>
              {card.href ? (
                <a
                  href={card.href}
                  data-ocid={`contact.${card.label.toLowerCase().replace(/ /g, "_")}.link`}
                  className="block text-lg mb-1 hover:opacity-80 transition-opacity"
                  style={{
                    color: "#C8A55B",
                    fontFamily: "'Cormorant Garamond', serif",
                    textDecoration: "none",
                  }}
                >
                  {card.value}
                </a>
              ) : (
                <p
                  className="text-lg mb-1"
                  style={{
                    color: "#F4EEE6",
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  {card.value}
                </p>
              )}
              <p
                className="text-sm"
                style={{
                  color: "rgba(244,238,230,0.5)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {card.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div
        className="w-24 h-px mx-auto"
        style={{ background: "rgba(200,165,91,0.25)" }}
      />

      {/* Delivery Support */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2
          className="text-2xl md:text-3xl font-normal mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Delivery Support
        </h2>
        <div
          className="rounded-lg p-7"
          style={{
            background: "rgba(200,165,91,0.04)",
            border: "1px solid rgba(200,165,91,0.12)",
          }}
        >
          <p
            className="text-sm mb-4"
            style={{
              color: "rgba(244,238,230,0.7)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            For delivery-related concerns, please include:
          </p>
          {["Order number", "Delivery name", "Contact number"].map((item) => (
            <div key={item} className="flex items-center gap-3 mb-3">
              <span style={{ color: "#C8A55B", fontSize: "0.9rem" }}>✓</span>
              <span
                className="text-sm"
                style={{
                  color: "rgba(244,238,230,0.75)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {item}
              </span>
            </div>
          ))}
          <p
            className="text-sm mt-4"
            style={{
              color: "rgba(244,238,230,0.5)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            This helps us resolve issues faster.
          </p>
        </div>
      </section>

      <div
        className="w-24 h-px mx-auto"
        style={{ background: "rgba(200,165,91,0.25)" }}
      />

      {/* Service Coverage */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h2
          className="text-2xl md:text-3xl font-normal mb-4"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Service Coverage
        </h2>
        <p
          className="text-lg mb-2"
          style={{
            color: "#F4EEE6",
            fontFamily: "'Cormorant Garamond', serif",
          }}
        >
          Hyderabad Only
        </p>
        <p
          className="text-sm"
          style={{
            color: "rgba(244,238,230,0.5)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Currently delivering across serviceable locations within Hyderabad.
        </p>
      </section>

      <div
        className="w-24 h-px mx-auto"
        style={{ background: "rgba(200,165,91,0.25)" }}
      />

      {/* Business Information */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2
          className="text-2xl md:text-3xl font-normal mb-10 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Business Information
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {infoCards.map((card) => (
            <div
              key={card.label}
              className="rounded-lg p-5"
              style={{
                background: "rgba(200,165,91,0.04)",
                border: "1px solid rgba(200,165,91,0.12)",
              }}
            >
              <p
                className="text-xs uppercase tracking-[0.2em] mb-2"
                style={{
                  color: "rgba(200,165,91,0.6)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {card.label}
              </p>
              <p
                className="text-base"
                style={{
                  color: "#F4EEE6",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.1rem",
                }}
              >
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div
        className="w-24 h-px mx-auto"
        style={{ background: "rgba(200,165,91,0.25)" }}
      />

      {/* Order-Related Support */}
      <section
        className="max-w-3xl mx-auto px-6 py-16"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-normal mb-8"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Order-Related Support
        </h2>
        <div className="space-y-6">
          {orderSections.map((sec) => (
            <div
              key={sec.title}
              className="pl-5"
              style={{ borderLeft: "1px solid rgba(200,165,91,0.2)" }}
            >
              <p
                className="text-sm uppercase tracking-widest mb-2"
                style={{
                  color: "rgba(200,165,91,0.7)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {sec.title}
              </p>
              <p
                className="leading-relaxed text-sm"
                style={{
                  color: "rgba(244,238,230,0.7)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Service Standards */}
      <section
        className="max-w-5xl mx-auto px-6 py-16"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-normal mb-8 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Service Standards
        </h2>
        <div className="grid sm:grid-cols-3 gap-5">
          {standards.map((s) => (
            <div
              key={s.title}
              className="rounded-lg p-6 text-center"
              style={{
                background: "rgba(200,165,91,0.04)",
                border: "1px solid rgba(200,165,91,0.12)",
              }}
            >
              <p
                className="text-base font-medium mb-2"
                style={{
                  color: "#C8A55B",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.1rem",
                }}
              >
                {s.title}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "rgba(244,238,230,0.6)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bulk Orders */}
      <section
        className="max-w-3xl mx-auto px-6 py-16"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-normal mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Bulk Orders & Collaborations
        </h2>
        <p
          className="text-sm mb-4"
          style={{
            color: "rgba(244,238,230,0.7)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          For bulk gifting, events, collaborations, and corporate orders, please
          contact us through email with complete details.
        </p>
        <a
          href="mailto:sundayshyd@gmail.com"
          data-ocid="contact.bulk_orders.email_link"
          className="inline-block text-sm uppercase tracking-widest hover:opacity-80 transition-opacity"
          style={{
            color: "#C8A55B",
            fontFamily: "'Inter', sans-serif",
            textDecoration: "none",
          }}
        >
          sundayshyd@gmail.com →
        </a>
      </section>

      {/* Privacy */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2
          className="text-2xl md:text-3xl font-normal mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Privacy & Support Information
        </h2>
        <p
          className="text-sm mb-4"
          style={{
            color: "rgba(244,238,230,0.7)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          When you contact us, we may collect your name, email address, order
          details, and issue description. This information is used only to
          assist and support your requests.
        </p>
      </section>

      <StorefrontFooter />
    </div>
  );
}
