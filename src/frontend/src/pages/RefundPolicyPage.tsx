import { StorefrontFooter } from "../components/storefront/StorefrontFooter";
import StorefrontNavbar from "../components/storefront/StorefrontNavbar";

const sections = [
  {
    number: "1",
    title: "Refund Policy",
    items: [
      {
        heading: "General Policy",
        body: "Because all cookies are freshly baked and prepared to order, refunds are generally not available once preparation has started.",
      },
      {
        heading: "Exceptions May Be Considered For",
        body: "Damaged orders, wrong products delivered, missing items, and serious quality issues.",
      },
    ],
  },
  {
    number: "2",
    title: "Non-Refundable Situations",
    items: [
      {
        heading: "Refunds Are NOT Available For",
        body: "Change of mind, wrong address provided by customer, failed delivery due to customer unavailability, minor variations in handmade products, personal taste preferences, and orders already consumed or partially consumed.",
      },
    ],
  },
  {
    number: "3",
    title: "Damaged or Wrong Orders",
    items: [
      {
        heading: "What To Do",
        body: "If your order arrives damaged or incorrect: Contact support immediately, share clear photos of the package and products, and include your order number. Our team will review the issue and assist with an appropriate resolution.",
      },
    ],
  },
  {
    number: "4",
    title: "Missing Items",
    items: [
      {
        heading: "How To Report",
        body: "If an item is missing from your order, contact support within 24 hours of delivery. Share your order details and photos if possible. We will verify and resolve the issue accordingly.",
      },
    ],
  },
  {
    number: "5",
    title: "Cancellation Policy",
    items: [
      {
        heading: "Before Preparation",
        body: "Orders may be cancelled shortly after placing the order if preparation has not started.",
      },
      {
        heading: "After Preparation Begins",
        body: "Once baking and preparation begin, cancellations may not be possible. This is because products are freshly prepared specifically for your order.",
      },
    ],
  },
  {
    number: "6",
    title: "Refund Processing",
    items: [
      {
        heading: "If a Refund Is Approved",
        body: "Refunds are processed to the original payment method. Processing time may vary depending on your bank or payment provider.",
      },
    ],
  },
  {
    number: "7",
    title: "Delivery-Related Issues",
    items: [
      {
        heading: "Not Responsible For",
        body: "SUNDAYS is not responsible for delays caused by weather conditions, traffic issues, incorrect customer information, delivery partner delays, or public holidays.",
      },
    ],
  },
  {
    number: "8",
    title: "Quality Commitment",
    items: [
      {
        heading: "Our Standards",
        body: "We aim to provide freshly baked cookies, secure packaging, premium ingredients, and careful handling. Customer satisfaction is important to us, and we review all genuine concerns carefully.",
      },
    ],
  },
];

export default function RefundPolicyPage() {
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
          Legal
        </p>
        <h1
          className="text-5xl md:text-7xl font-normal mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            letterSpacing: "0.08em",
          }}
        >
          Refund & Cancellation Policy
        </h1>
        <p
          className="text-base mb-6 max-w-2xl mx-auto leading-relaxed"
          style={{
            color: "rgba(244,238,230,0.65)",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
          }}
        >
          SUNDAYS follows a quality-focused customer policy for all handcrafted
          cookie orders. Please read this policy carefully before placing your
          order.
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
            data-ocid="refund.contact_header.link"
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

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="space-y-14">
          {sections.map((sec) => (
            <div key={sec.number}>
              <h2
                className="text-2xl md:text-3xl font-normal mb-7"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#C8A55B",
                }}
              >
                <span style={{ opacity: 0.5, marginRight: "0.5em" }}>
                  {sec.number}.
                </span>
                {sec.title}
              </h2>
              <div className="space-y-6">
                {sec.items.map((block) => (
                  <div
                    key={block.heading}
                    className="pl-5"
                    style={{ borderLeft: "1px solid rgba(200,165,91,0.2)" }}
                  >
                    <p
                      className="text-xs uppercase tracking-widest mb-2"
                      style={{
                        color: "rgba(200,165,91,0.7)",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {block.heading}
                    </p>
                    <p
                      className="leading-relaxed text-sm"
                      style={{
                        color: "rgba(244,238,230,0.7)",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {block.body}
                    </p>
                  </div>
                ))}
              </div>
              <div
                className="mt-10 h-px"
                style={{ background: "rgba(200,165,91,0.08)" }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Footer Contact */}
      <section
        className="max-w-3xl mx-auto px-6 pb-20 text-center"
        style={{
          borderTop: "1px solid rgba(200,165,91,0.1)",
          paddingTop: "3rem",
        }}
      >
        <h3
          className="text-2xl font-normal mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          9. Contact Us
        </h3>
        <p
          className="text-sm mb-3"
          style={{
            color: "rgba(244,238,230,0.5)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          For refund or cancellation support:
        </p>
        <a
          href="mailto:sundayshyd@gmail.com"
          data-ocid="refund.footer_contact.link"
          className="block text-lg mb-2 hover:opacity-80 transition-opacity"
          style={{
            color: "#C8A55B",
            fontFamily: "'Cormorant Garamond', serif",
            textDecoration: "none",
          }}
        >
          sundayshyd@gmail.com
        </a>
        <p
          className="text-sm mb-2"
          style={{
            color: "rgba(244,238,230,0.5)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Hyderabad, Telangana, India
        </p>
        <p
          className="text-xs uppercase tracking-widest mt-4"
          style={{
            color: "rgba(244,238,230,0.3)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Last Updated: May 21, 2026
        </p>
      </section>

      <StorefrontFooter />
    </div>
  );
}
