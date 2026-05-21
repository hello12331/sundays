import { Link } from "@tanstack/react-router";
import { StorefrontFooter } from "../components/storefront/StorefrontFooter";
import StorefrontNavbar from "../components/storefront/StorefrontNavbar";

const pillars = [
  {
    title: "Premium Quality",
    desc: "Crafting small-batch cookies using premium chocolate, browned butter, and carefully selected ingredients with strict quality checks.",
  },
  {
    title: "Freshly Baked",
    desc: "Every order is baked fresh daily to maintain rich flavor, soft texture, and premium quality.",
  },
  {
    title: "Fast & Reliable",
    desc: "Freshly baked cookies delivered securely across Hyderabad.",
  },
  {
    title: "Customer Support",
    desc: "Providing responsive support, transparent communication, and smooth order assistance.",
  },
  {
    title: "Transparent Operations",
    desc: "Clear pricing, honest policies, and no hidden charges.",
  },
  {
    title: "Safe Payments",
    desc: "Trusted and secure online payment experience.",
  },
];

const whyChoose = [
  {
    title: "Handcrafted Fresh Daily",
    desc: "Every cookie is baked in small batches for maximum freshness, flavor, and texture.",
  },
  {
    title: "Premium Ingredients",
    desc: "Made with real chocolate, browned butter, premium fillings, and high-quality ingredients.",
  },
  {
    title: "100% Eggless",
    desc: "Specially crafted eggless recipes that deliver rich taste and soft texture without compromise.",
  },
  {
    title: "Freshly Baked & Delivered",
    desc: "Cookies are baked to order and packed carefully to preserve warmth and freshness.",
  },
  {
    title: "Secure Payments",
    desc: "Safe and secure checkout experience for every order.",
  },
  {
    title: "Transparent Policies",
    desc: "Clear delivery, refund, and cancellation policies with customer-first service.",
  },
];

const identityCards = [
  { label: "Business Name", value: "SUNDAYS" },
  { label: "Business Type", value: "Artisan Handcrafted Cookie Brand" },
  { label: "Operating Since", value: "2026" },
  {
    label: "Primary Service",
    value: "Premium Handcrafted Cookies & Dessert Ecommerce",
  },
  { label: "Service Coverage", value: "Hyderabad Only" },
  { label: "Operational Status", value: "Active & Growing" },
];

export default function AboutUsPage() {
  return (
    <div style={{ background: "#06110D", minHeight: "100vh" }}>
      <StorefrontNavbar />

      {/* Hero */}
      <section
        className="pt-32 pb-20 px-6 text-center"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.15)" }}
      >
        <p
          className="text-xs uppercase tracking-[0.35em] mb-4"
          style={{
            color: "rgba(200,165,91,0.6)",
            fontFamily: "'Inter', sans-serif",
          }}
        >
          Who We Are
        </p>
        <h1
          className="text-6xl md:text-8xl font-normal mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            letterSpacing: "0.08em",
          }}
        >
          About Us
        </h1>
        <p
          className="text-lg md:text-xl italic"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "rgba(244,238,230,0.7)",
          }}
        >
          SUNDAYS — Artisan Handcrafted Cookie Brand
        </p>
      </section>

      {/* Business Identity */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2
          className="text-3xl md:text-4xl font-normal mb-12 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Business Identity
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {identityCards.map((card) => (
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
              <p
                className="text-base font-medium"
                style={{
                  color: "#F4EEE6",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.15rem",
                }}
              >
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div
        className="w-24 h-px mx-auto"
        style={{ background: "rgba(200,165,91,0.25)" }}
      />

      {/* Get in Touch */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2
          className="text-3xl md:text-4xl font-normal mb-12"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Get in Touch
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          <div
            className="rounded-lg p-7"
            style={{
              background: "rgba(200,165,91,0.06)",
              border: "1px solid rgba(200,165,91,0.15)",
            }}
          >
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{
                color: "rgba(200,165,91,0.6)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Email
            </p>
            <a
              href="mailto:sundayshyd@gmail.com"
              data-ocid="about.email.link"
              className="block text-lg mb-1"
              style={{
                color: "#C8A55B",
                fontFamily: "'Cormorant Garamond', serif",
                textDecoration: "none",
              }}
            >
              sundayshyd@gmail.com
            </a>
            <a
              href="tel:6304462787"
              data-ocid="about.phone.link"
              className="block text-base mb-1 hover:opacity-80 transition-opacity"
              style={{
                color: "rgba(200,165,91,0.75)",
                fontFamily: "'Cormorant Garamond', serif",
                textDecoration: "none",
              }}
            >
              +91 6304462787
            </a>
            <p
              className="text-sm"
              style={{
                color: "rgba(244,238,230,0.5)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Available 24/7
            </p>
          </div>
          <div
            className="rounded-lg p-7"
            style={{
              background: "rgba(200,165,91,0.06)",
              border: "1px solid rgba(200,165,91,0.15)",
            }}
          >
            <p
              className="text-xs uppercase tracking-[0.2em] mb-3"
              style={{
                color: "rgba(200,165,91,0.6)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Address
            </p>
            <p
              className="text-lg mb-1"
              style={{
                color: "#F4EEE6",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Hyderabad, Telangana, India
            </p>
            <p
              className="text-sm"
              style={{
                color: "rgba(244,238,230,0.5)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Kitchen & fulfillment center
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div
        className="w-24 h-px mx-auto"
        style={{ background: "rgba(200,165,91,0.25)" }}
      />

      {/* Our Mission */}
      <section
        className="max-w-3xl mx-auto px-6 py-20 text-center"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-3xl md:text-4xl font-normal mb-8"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Our Mission
        </h2>
        <p
          className="text-lg leading-relaxed"
          style={{
            color: "rgba(244,238,230,0.8)",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.2rem",
          }}
        >
          At SUNDAYS, our mission is to turn ordinary moments into warm,
          comforting experiences through handcrafted cookies baked with premium
          ingredients and genuine care. We believe desserts should feel
          personal, memorable, and indulgent.
        </p>
      </section>

      {/* Pillars */}
      <section
        className="max-w-5xl mx-auto px-6 py-20"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-3xl md:text-4xl font-normal mb-12 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          What We Stand For
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-lg p-6"
              style={{
                background: "rgba(200,165,91,0.04)",
                border: "1px solid rgba(200,165,91,0.12)",
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <span
                  style={{
                    color: "#C8A55B",
                    fontSize: "1.2rem",
                    lineHeight: 1,
                  }}
                >
                  ✓
                </span>
                <p
                  className="font-medium"
                  style={{
                    color: "#C8A55B",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.15rem",
                  }}
                >
                  {p.title}
                </p>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "rgba(244,238,230,0.65)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose SUNDAYS */}
      <section
        className="max-w-5xl mx-auto px-6 py-20"
        style={{ borderBottom: "1px solid rgba(200,165,91,0.1)" }}
      >
        <h2
          className="text-3xl md:text-4xl font-normal mb-12 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
          }}
        >
          Why Choose SUNDAYS?
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {whyChoose.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 p-5 rounded-lg"
              style={{
                background: "rgba(200,165,91,0.04)",
                border: "1px solid rgba(200,165,91,0.12)",
              }}
            >
              <span
                className="flex-shrink-0 text-lg"
                style={{ color: "#C8A55B", lineHeight: 1.5 }}
              >
                ✓
              </span>
              <div>
                <p
                  className="font-medium mb-1"
                  style={{
                    color: "#F4EEE6",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.15rem",
                  }}
                >
                  {item.title}
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "rgba(244,238,230,0.6)",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Promise */}
      <section
        className="px-6 py-20 text-center"
        style={{
          background: "rgba(200,165,91,0.04)",
          borderTop: "1px solid rgba(200,165,91,0.1)",
          borderBottom: "1px solid rgba(200,165,91,0.1)",
        }}
      >
        <div className="max-w-2xl mx-auto">
          <h2
            className="text-3xl md:text-4xl font-normal mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#C8A55B",
            }}
          >
            Our Promise
          </h2>
          <p
            className="text-xl leading-relaxed italic"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "rgba(244,238,230,0.85)",
              fontSize: "1.35rem",
            }}
          >
            We don&rsquo;t just bake cookies. We create slow moments, comfort
            cravings, and memorable Sunday experiences — one box at a time.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <div className="max-w-xl mx-auto">
          <h2
            className="text-3xl md:text-5xl font-normal mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#C8A55B",
            }}
          >
            Ready to Order Your Sunday Box?
          </h2>
          <p
            className="text-sm mb-10"
            style={{
              color: "rgba(244,238,230,0.55)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Join Hyderabad&rsquo;s dessert lovers enjoying handcrafted premium
            cookies baked fresh every day.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              data-ocid="about.order_now.primary_button"
              className="px-8 py-3 text-sm uppercase tracking-widest transition-opacity hover:opacity-80"
              style={{
                background: "linear-gradient(135deg, #C8A55B 0%, #a8873e 100%)",
                color: "#06110D",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                letterSpacing: "0.15em",
                borderRadius: "2px",
                textDecoration: "none",
              }}
            >
              Order Now
            </Link>
            <Link
              to="/"
              data-ocid="about.explore_menu.secondary_button"
              className="px-8 py-3 text-sm uppercase tracking-widest transition-opacity hover:opacity-80"
              style={{
                border: "1px solid rgba(200,165,91,0.5)",
                color: "#C8A55B",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: "0.15em",
                borderRadius: "2px",
                textDecoration: "none",
              }}
            >
              Explore Menu
            </Link>
            <a
              href="mailto:sundayshyd@gmail.com"
              data-ocid="about.contact_us.button"
              className="px-8 py-3 text-sm uppercase tracking-widest transition-opacity hover:opacity-80"
              style={{
                border: "1px solid rgba(200,165,91,0.25)",
                color: "rgba(244,238,230,0.7)",
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: "0.15em",
                borderRadius: "2px",
                textDecoration: "none",
              }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <StorefrontFooter />
    </div>
  );
}
