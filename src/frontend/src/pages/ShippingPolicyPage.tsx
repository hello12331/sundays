import { StorefrontFooter } from "../components/storefront/StorefrontFooter";
import StorefrontNavbar from "../components/storefront/StorefrontNavbar";

const zone1 = ["500049", "500050", "500072", "500085", "500090"];
const zone2 = [
  "500016",
  "500018",
  "500032",
  "500037",
  "500038",
  "500081",
  "500084",
  "500089",
];
const zone3 = [
  "500001",
  "500002",
  "500003",
  "500004",
  "500005",
  "500006",
  "500007",
  "500008",
  "500009",
  "500010",
  "500011",
  "500012",
  "500013",
  "500014",
  "500015",
  "500017",
  "500019",
  "500020",
  "500021",
  "500022",
  "500023",
  "500024",
  "500025",
  "500026",
  "500027",
  "500028",
  "500029",
  "500030",
  "500031",
  "500033",
  "500034",
  "500035",
  "500036",
  "500039",
  "500040",
  "500041",
  "500042",
  "500043",
  "500044",
  "500045",
  "500046",
  "500047",
  "500048",
  "500051",
  "500052",
  "500053",
  "500054",
  "500055",
  "500056",
  "500057",
  "500058",
  "500059",
  "500060",
  "500061",
  "500062",
  "500063",
  "500064",
  "500065",
  "500066",
  "500067",
  "500068",
  "500069",
  "500070",
  "500071",
  "500073",
  "500074",
  "500075",
  "500076",
  "500077",
  "500078",
  "500079",
  "500080",
  "500082",
  "500083",
  "500086",
  "500087",
  "500088",
  "500091",
  "500092",
  "500093",
  "500094",
  "500095",
  "500096",
  "500097",
  "500098",
  "500099",
  "500100",
  "500101",
  "500102",
  "500103",
  "500104",
  "500105",
  "500106",
  "500107",
  "500108",
  "500109",
  "500110",
  "500111",
  "500112",
  "500113",
  "500114",
  "500115",
  "500116",
  "500117",
  "500118",
];

const deliveryZones = [
  {
    zone: "Zone 1",
    charge: "₹49",
    pincodes: zone1,
    color: "rgba(100,200,100,0.15)",
    border: "rgba(100,200,100,0.3)",
  },
  {
    zone: "Zone 2",
    charge: "₹79",
    pincodes: zone2,
    color: "rgba(200,165,91,0.1)",
    border: "rgba(200,165,91,0.25)",
  },
  {
    zone: "Zone 3",
    charge: "₹99",
    pincodes: zone3,
    color: "rgba(200,100,100,0.08)",
    border: "rgba(200,100,100,0.2)",
  },
];

const processingSteps = [
  {
    title: "Order Confirmation",
    body: "Your order details and payment are verified.",
  },
  {
    title: "Fresh Preparation",
    body: "Cookies are freshly baked in small batches to maintain premium quality and freshness.",
  },
  {
    title: "Quality Check",
    body: "Every order is checked for freshness, packaging quality, and product accuracy.",
  },
  {
    title: "Packing & Dispatch",
    body: "Orders are securely packed and prepared for delivery.",
  },
];

const sections = [
  {
    number: "2",
    title: "Dispatch Timeline",
    items: [
      {
        heading: "Standard Dispatch",
        body: "Most orders are prepared and dispatched within 24–48 hours after successful payment.",
      },
      {
        heading: "High Demand Periods",
        body: "During weekends, festivals, or special occasions, dispatch timelines may be slightly longer due to high order volume.",
      },
    ],
  },
  {
    number: "3",
    title: "Delivery Timelines",
    items: [
      {
        heading: "Delivery Coverage",
        body: "Currently, SUNDAYS delivers only within Hyderabad.",
      },
      {
        heading: "Estimated Delivery Time",
        body: "Most orders are delivered within 1–3 business days after dispatch depending on location and delivery conditions.",
      },
      {
        heading: "Factors Affecting Delivery",
        body: "Delivery timing may vary due to weather conditions, traffic delays, high order volume, public holidays, and delivery partner availability.",
      },
    ],
  },
  {
    number: "4",
    title: "Delivery Responsibility",
    items: [
      {
        heading: "Customer Responsibility",
        body: "You are responsible for providing a correct delivery address, accurate contact number, and being available during delivery timing. Incorrect details may result in delivery delays or failed deliveries.",
      },
      {
        heading: "Our Responsibility",
        body: "SUNDAYS is responsible for fresh preparation, secure packaging, timely dispatch, and delivery coordination.",
      },
    ],
  },
  {
    number: "5",
    title: "Incorrect Address or Contact Information",
    items: [
      {
        heading: "Impact",
        body: "Delivery may fail or be delayed. Additional delivery attempts may not be possible. Support must be contacted immediately for corrections. If your order has not been dispatched, we may be able to update the delivery details.",
      },
    ],
  },
  {
    number: "6",
    title: "Tracking Your Order",
    items: [
      {
        heading: "Delivery Updates",
        body: "Once your order is dispatched, delivery updates may be shared through SMS, WhatsApp, Email, or phone call updates.",
      },
    ],
  },
  {
    number: "7",
    title: "Failed Deliveries",
    items: [
      {
        heading: "Reasons",
        body: "Delivery may fail if the customer is unavailable, address is incorrect, or contact number is unreachable. If delivery fails, our team may contact you for rescheduling when possible.",
      },
    ],
  },
  {
    number: "8",
    title: "Damaged or Incorrect Orders",
    items: [
      {
        heading: "What To Do",
        body: "Contact support immediately. Share clear photos of the package and products. Include your order number. Our team will review the issue and assist accordingly.",
      },
    ],
  },
  {
    number: "9",
    title: "Refunds & Delivery Issues",
    items: [
      {
        heading: "Refund Policy Reference",
        body: "Please refer to our Refund Policy for complete details regarding refund eligibility, cancellation requests, damaged orders, and delivery-related issues.",
      },
    ],
  },
  {
    number: "10",
    title: "Shipping Charges",
    items: [
      {
        heading: "Variable Charges",
        body: "Shipping charges may vary based on delivery location, order value, and ongoing offers. Any applicable delivery charges will be shown during checkout.",
      },
    ],
  },
  {
    number: "11",
    title: "Delivery Delays Disclaimer",
    items: [
      {
        heading: "Disclaimer",
        body: "Estimated delivery times are approximate and may change due to weather conditions, traffic disruptions, public holidays, operational delays, or high order demand. SUNDAYS is not responsible for delays beyond our reasonable control.",
      },
    ],
  },
];

export default function ShippingPolicyPage() {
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
          Shipping Policy
        </h1>
        <p
          className="text-base mb-6 max-w-2xl mx-auto leading-relaxed"
          style={{
            color: "rgba(244,238,230,0.65)",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem",
          }}
        >
          SUNDAYS delivers freshly baked handcrafted cookies across Hyderabad
          with secure packaging and reliable delivery timelines.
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
            data-ocid="shipping.contact_header.link"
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

      {/* Delivery Zones */}
      <section
        className="max-w-5xl mx-auto px-6 py-16"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-normal mb-3 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Delivery Zones — Hyderabad
        </h2>
        <p
          className="text-center text-sm mb-10"
          style={{
            color: "rgba(244,238,230,0.5)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Free delivery on orders above ₹799 for all supported pincodes.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {deliveryZones.map((z) => (
            <div
              key={z.zone}
              className="rounded-lg p-6"
              style={{ background: z.color, border: `1px solid ${z.border}` }}
            >
              <div className="flex items-center justify-between mb-4">
                <p
                  className="text-sm uppercase tracking-widest"
                  style={{
                    color: "#C8A55B",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {z.zone}
                </p>
                <span
                  className="text-2xl font-normal"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#C8A55B",
                  }}
                >
                  {z.charge}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {z.pincodes
                  .slice(0, z.pincodes.length > 20 ? 20 : z.pincodes.length)
                  .map((pin) => (
                    <span
                      key={pin}
                      className="text-xs px-2 py-0.5 rounded"
                      style={{
                        background: "rgba(244,238,230,0.06)",
                        color: "rgba(244,238,230,0.65)",
                        fontFamily: "'Inter', sans-serif",
                        border: "1px solid rgba(244,238,230,0.1)",
                      }}
                    >
                      {pin}
                    </span>
                  ))}
                {z.pincodes.length > 20 && (
                  <span
                    className="text-xs px-2 py-0.5 rounded"
                    style={{
                      background: "rgba(200,165,91,0.1)",
                      color: "rgba(200,165,91,0.7)",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    +{z.pincodes.length - 20} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div
          className="mt-6 rounded-lg p-5 text-center"
          style={{
            background: "rgba(200,165,91,0.06)",
            border: "1px solid rgba(200,165,91,0.15)",
          }}
        >
          <p
            className="text-sm"
            style={{
              color: "rgba(244,238,230,0.6)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Pincodes outside these zones are currently not serviceable.
          </p>
        </div>
      </section>

      {/* Order Processing */}
      <section
        className="max-w-3xl mx-auto px-6 py-16"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-2xl md:text-3xl font-normal mb-3"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          <span style={{ opacity: 0.5, marginRight: "0.5em" }}>1.</span>Order
          Processing
        </h2>
        <p
          className="text-sm mb-8"
          style={{
            color: "rgba(244,238,230,0.5)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          After successful payment, your order goes through the following
          process:
        </p>
        <div className="space-y-4">
          {processingSteps.map((step, i) => (
            <div
              key={step.title}
              className="flex gap-4 p-5 rounded-lg"
              style={{
                background: "rgba(200,165,91,0.04)",
                border: "1px solid rgba(200,165,91,0.1)",
              }}
            >
              <span
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs"
                style={{
                  background: "rgba(200,165,91,0.2)",
                  color: "#C8A55B",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {i + 1}
              </span>
              <div>
                <p
                  className="text-sm font-medium mb-1"
                  style={{
                    color: "#C8A55B",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1rem",
                  }}
                >
                  {step.title}
                </p>
                <p
                  className="text-sm"
                  style={{
                    color: "rgba(244,238,230,0.65)",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Remaining Sections */}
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
          12. Contact Us
        </h3>
        <a
          href="mailto:sundayshyd@gmail.com"
          data-ocid="shipping.footer_contact.link"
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
