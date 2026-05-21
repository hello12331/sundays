import { StorefrontFooter } from "../components/storefront/StorefrontFooter";
import StorefrontNavbar from "../components/storefront/StorefrontNavbar";

const sections = [
  {
    number: "1",
    title: "Acceptance of Terms",
    body: "By accessing or using the SUNDAYS website and placing an order, you agree to comply with these Terms & Conditions. If you do not agree with any part of these terms, please do not use our website or services. We reserve the right to update these terms at any time. Continued use of the website means acceptance of updated terms.",
  },
  {
    number: "2",
    title: "Use of the Website",
    body: "You agree to use the SUNDAYS website only for lawful purposes. You must not: attempt unauthorized access to our systems, upload harmful software or malicious code, misuse the website or disrupt services, copy or reproduce website content without permission, or use the website for fraudulent activities.",
  },
  {
    number: "3",
    title: "Orders & Customer Responsibility",
    body: "By placing an order, you agree that all delivery information provided is accurate, contact details are valid and reachable, and you are responsible for reviewing your order before payment. Incorrect delivery information may result in failed deliveries or delays.",
  },
  {
    number: "4",
    title: "Product Information",
    body: "SUNDAYS specializes in handcrafted cookies and desserts. Because products are handmade, slight variations in appearance, texture, or packaging may occur. Product images are for reference purposes. Colors and presentation may vary slightly from photographs. We continuously maintain quality and consistency across all products.",
  },
  {
    number: "5",
    title: "Pricing & Availability",
    body: "All prices are listed in Indian Rupees (₹). We reserve the right to change prices without prior notice, modify offers or discounts, limit product quantities, and discontinue products at any time.",
  },
  {
    number: "6",
    title: "Order Acceptance",
    body: "Placing an order does not guarantee acceptance. SUNDAYS may cancel or refuse orders due to payment issues, product unavailability, suspicious activity, incorrect customer information, or technical errors. Order confirmation will be sent after successful payment verification.",
  },
  {
    number: "7",
    title: "Payments",
    body: "Payments are processed securely through trusted payment providers. Accepted methods may include UPI, Credit/Debit Cards, Net Banking, and Wallets. SUNDAYS does not store complete card details on its servers.",
  },
  {
    number: "8",
    title: "Shipping & Delivery",
    body: "Currently, SUNDAYS delivers only within Hyderabad. Most orders are prepared and dispatched within 24–48 hours. Delivery timelines may vary due to weather conditions, high order volume, public holidays, or delivery partner delays. We are not responsible for delays outside our control.",
  },
  {
    number: "9",
    title: "Refunds & Cancellations",
    body: "Please refer to our Refund Policy for detailed information. In general: orders once prepared may not be cancelled, refunds may be considered for damaged or incorrect orders, and valid proof may be required for claims.",
  },
  {
    number: "10",
    title: "Product Quality",
    body: "We maintain strict quality standards for all products. However, we are not responsible for customer taste preferences, minor visual differences in handmade products, or damage caused after delivery.",
  },
  {
    number: "11",
    title: "Website Availability",
    body: "We aim to keep the website available at all times. However, temporary downtime may occur during maintenance, updates, or technical issues. We are not liable for losses caused by temporary unavailability.",
  },
  {
    number: "12",
    title: "Limitation of Liability",
    body: "To the maximum extent permitted by law, SUNDAYS shall not be liable for indirect losses, business interruptions, delivery delays beyond control, or technical website issues. Our maximum liability shall not exceed the order value paid by the customer.",
  },
  {
    number: "13",
    title: "Governing Law",
    body: "These Terms & Conditions are governed by the laws of India. Any disputes shall fall under the jurisdiction of courts located in Hyderabad, Telangana.",
  },
  {
    number: "14",
    title: "Contact Us",
    body: "",
  },
];

export default function TermsAndConditionsPage() {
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
          Terms &amp; Conditions
        </h1>
        <p
          className="text-base mb-6 max-w-xl mx-auto"
          style={{
            color: "rgba(244,238,230,0.65)",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
          }}
        >
          By using SUNDAYS, you agree to these Terms &amp; Conditions governing
          your use of our website, products, and services.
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
            data-ocid="terms.contact.link"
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
        <div className="space-y-12">
          {sections.map((sec) =>
            sec.number === "14" ? (
              <div key={sec.number}>
                <h2
                  className="text-2xl md:text-3xl font-normal mb-7"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#C8A55B",
                  }}
                >
                  <span style={{ opacity: 0.5, marginRight: "0.5em" }}>
                    14.
                  </span>
                  Contact Us
                </h2>
                <div
                  className="pl-5 space-y-2"
                  style={{ borderLeft: "1px solid rgba(200,165,91,0.2)" }}
                >
                  <p
                    className="text-sm"
                    style={{
                      color: "rgba(244,238,230,0.6)",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    For questions regarding these Terms &amp; Conditions,
                    contact us:
                  </p>
                  <a
                    href="mailto:sundayshyd@gmail.com"
                    data-ocid="terms.contact_email.link"
                    className="block"
                    style={{
                      color: "#C8A55B",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.1rem",
                      textDecoration: "none",
                    }}
                  >
                    sundayshyd@gmail.com
                  </a>
                  <p
                    className="text-sm"
                    style={{
                      color: "rgba(244,238,230,0.45)",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Hyderabad, Telangana, India
                  </p>
                  <p
                    className="text-xs uppercase tracking-widest"
                    style={{
                      color: "rgba(244,238,230,0.3)",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    Last Updated: May 21, 2026
                  </p>
                </div>
              </div>
            ) : (
              <div key={sec.number}>
                <h2
                  className="text-2xl md:text-3xl font-normal mb-5"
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
                <p
                  className="leading-relaxed pl-5"
                  style={{
                    color: "rgba(244,238,230,0.7)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.9rem",
                    borderLeft: "1px solid rgba(200,165,91,0.15)",
                  }}
                >
                  {sec.body}
                </p>
                <div
                  className="mt-10 h-px"
                  style={{ background: "rgba(200,165,91,0.07)" }}
                />
              </div>
            ),
          )}
        </div>
      </section>

      <StorefrontFooter />
    </div>
  );
}
