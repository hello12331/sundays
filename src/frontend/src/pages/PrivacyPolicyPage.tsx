import { StorefrontFooter } from "../components/storefront/StorefrontFooter";
import StorefrontNavbar from "../components/storefront/StorefrontNavbar";

const sections = [
  {
    number: "1",
    title: "Information We Collect",
    content: [
      {
        heading: "Information You Provide Directly",
        body: "We collect information you provide directly when placing orders or contacting support. You may provide: Full name, Email address, Phone number, Delivery address, Billing address, and Payment details (processed securely through payment gateways). This information is necessary to process and deliver your orders.",
      },
    ],
  },
  {
    number: "2",
    title: "Specific Data Categories",
    content: [
      {
        heading: "Account & Customer Data",
        body: "We may collect your name, email address, phone number, saved preferences, and order history. This information helps us manage orders and customer support.",
      },
      {
        heading: "Order & Delivery Data",
        body: "To deliver your cookies successfully, we collect delivery address, contact number, order details, and delivery preferences. This information is shared only with delivery partners for order fulfillment.",
      },
      {
        heading: "Payment Information",
        body: "Payments are processed securely through trusted third-party gateways such as Razorpay, PhonePe, UPI providers, and Credit/Debit card processors. We do not store complete card details on our servers.",
      },
      {
        heading: "Communication Data",
        body: "Support emails, chats, and customer service interactions may be stored for support assistance, order issue resolution, and service quality improvement.",
      },
    ],
  },
  {
    number: "3",
    title: "How We Use Your Information",
    content: [
      {
        heading: "Order Processing",
        body: "To prepare, pack, and deliver your cookie orders.",
      },
      {
        heading: "Payment Processing",
        body: "To securely complete online transactions.",
      },
      {
        heading: "Customer Support",
        body: "To answer questions, handle refunds, and resolve issues.",
      },
      {
        heading: "Communication",
        body: "To send order confirmations, delivery updates, support responses, and important service notifications.",
      },
      {
        heading: "Service Improvement",
        body: "To improve our products, website experience, packaging, and delivery quality.",
      },
      {
        heading: "Marketing (Only with Consent)",
        body: "If you choose to subscribe, we may send new product launches, offers, seasonal collections, and discounts. You can unsubscribe anytime.",
      },
    ],
  },
  {
    number: "4",
    title: "Data Sharing & Third Parties",
    content: [
      {
        heading: "Our Commitment",
        body: "We never sell your personal information.",
      },
      {
        heading: "Delivery Partners",
        body: "To deliver your orders across Hyderabad. Shared information may include name, phone number, and delivery address.",
      },
      {
        heading: "Payment Providers",
        body: "To process payments securely.",
      },
      {
        heading: "Service Providers",
        body: "We may use trusted third-party services for website hosting, analytics, customer support, and email services. All providers are required to protect your information.",
      },
      {
        heading: "Legal Requirements",
        body: "Information may be disclosed if required by law.",
      },
    ],
  },
  {
    number: "5",
    title: "Data Storage & Security",
    content: [
      {
        heading: "Security Measures",
        body: "Your information is stored securely using encrypted systems, secure cloud servers, firewalls, and restricted access controls. While we use industry-standard security measures, no online platform can guarantee 100% security.",
      },
    ],
  },
  {
    number: "6",
    title: "Your Rights & Choices",
    content: [
      {
        heading: "Access Your Information",
        body: "You may request a copy of your personal data by contacting us.",
      },
      {
        heading: "Correct Information",
        body: "You may update incorrect details by contacting support.",
      },
      {
        heading: "Opt Out of Marketing",
        body: "You may unsubscribe from promotional emails anytime. Transactional updates related to orders will still be sent.",
      },
    ],
  },
  {
    number: "7",
    title: "Cookies & Tracking Technologies",
    content: [
      {
        heading: "Website Cookies",
        body: "Our website may use cookies to improve browsing experience, remember preferences, analyze website traffic, and improve performance. Disabling cookies may affect certain website features.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p
          className="text-base mb-6 max-w-xl mx-auto leading-relaxed"
          style={{
            color: "rgba(244,238,230,0.65)",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
          }}
        >
          Your personal information is safe, private, and used only to process
          your cookie orders and improve your experience with SUNDAYS.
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
            data-ocid="privacy.contact.link"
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
                {sec.content.map((block) => (
                  <div
                    key={block.heading}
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
                      {block.heading}
                    </p>
                    <p
                      className="leading-relaxed"
                      style={{
                        color: "rgba(244,238,230,0.7)",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.9rem",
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

      {/* Bottom Contact */}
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
          Contact Us
        </h3>
        <p
          className="text-sm mb-2"
          style={{
            color: "rgba(244,238,230,0.5)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          For privacy-related questions or concerns:
        </p>
        <a
          href="mailto:sundayshyd@gmail.com"
          data-ocid="privacy.footer_contact.link"
          className="block text-lg mb-1"
          style={{
            color: "#C8A55B",
            fontFamily: "'Cormorant Garamond', serif",
            textDecoration: "none",
          }}
        >
          sundayshyd@gmail.com
        </a>
        <p
          className="text-sm mb-4"
          style={{
            color: "rgba(244,238,230,0.4)",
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
      </section>

      <StorefrontFooter />
    </div>
  );
}
