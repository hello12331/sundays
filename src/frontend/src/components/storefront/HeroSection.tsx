import { useCartStore } from "@/store/cart";
import { useEffect, useState } from "react";

function smoothScrollToMenu() {
  const el = document.getElementById("menu-section");
  if (!el) return;
  const offset = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      data-ocid="storefront.hero_section"
    >
      <style>{`
        @keyframes hero-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.07); }
        }
        @keyframes fade-up {
          0% { opacity: 0; transform: translateY(28px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .hero-bg {
          animation: hero-zoom 9s ease-in-out infinite alternate;
          will-change: transform;
        }
        .fade-up-1 { animation: fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.1s both; }
        .fade-up-2 { animation: fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.25s both; }
        .fade-up-3 { animation: fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.4s both; }
        .fade-up-4 { animation: fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.55s both; }
        .fade-up-5 { animation: fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.7s both; }
        .hero-cta-primary {
          background: #C8A55B;
          color: #1A2E1F;
          border: none;
          padding: 14px 36px;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          cursor: pointer;
          border-radius: 3px;
          transition: background 0.25s, transform 0.2s;
        }
        .hero-cta-primary:hover {
          background: #D8B56C;
          transform: scale(1.03);
        }
        .hero-cta-menu {
          background: linear-gradient(135deg, #C8A55B 0%, #D8B56C 50%, #C8A55B 100%);
          background-size: 200% 200%;
          color: #06110D;
          border: none;
          padding: 14px 36px;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          cursor: pointer;
          border-radius: 3px;
          box-shadow: inset 0 1px 1px rgba(255,255,255,0.35), 0 4px 18px rgba(200,165,91,0.45), 0 1px 3px rgba(0,0,0,0.3);
          transition: background-position 0.4s ease, transform 0.2s, box-shadow 0.25s;
          position: relative;
          overflow: hidden;
        }
        .hero-cta-menu:hover {
          background-position: 100% 100%;
          transform: scale(1.04);
          box-shadow: inset 0 1px 1px rgba(255,255,255,0.4), 0 6px 28px rgba(200,165,91,0.65), 0 2px 6px rgba(0,0,0,0.35);
        }
        .hero-cta-menu::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 60%);
          pointer-events: none;
          border-radius: inherit;
        }
        @media (max-width: 768px) {
          #hero {
            min-height: 60vh !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            align-items: center;
          }
        }
      `}</style>

      {/* Background — CSS-only cinematic gradient (no external image required) */}
      <div
        className="hero-bg"
        style={{
          position: "absolute",
          inset: "-8%",
          background:
            "radial-gradient(ellipse at 60% 40%, #3D1A0A 0%, #2A1205 30%, #1A2E1F 70%, #1A2E1F 100%)",
          zIndex: 0,
        }}
      />
      {/* Noise texture overlay for depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.07'/%3E%3C/svg%3E\")",
          zIndex: 1,
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />

      {/* Overlays */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, rgba(61,26,10,0.35) 0%, rgba(26,46,31,0.75) 60%, rgba(26,46,31,0.9) 100%)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      {visible && (
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            padding: "0 24px",
            maxWidth: "700px",
          }}
        >
          <p
            className="fade-up-1"
            style={{
              color: "#C8A55B",
              fontSize: "10px",
              letterSpacing: "0.35em",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Hyderabad's Handcrafted Cookie
          </p>

          <h1
            className="fade-up-2"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(80px, 14vw, 148px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "#F4EEE6",
              lineHeight: 0.92,
              marginBottom: "24px",
              letterSpacing: "-0.01em",
            }}
          >
            Sundays
          </h1>

          <p
            className="fade-up-3"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px, 2.5vw, 24px)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "rgba(244,238,230,0.72)",
              marginBottom: "44px",
              letterSpacing: "0.02em",
            }}
          >
            Calories don't count on Sundays.
          </p>

          <div
            className="fade-up-4"
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              className="hero-cta-primary"
              onClick={openCart}
              data-ocid="storefront.hero_order_now_button"
            >
              Order Now
            </button>
            <button
              type="button"
              className="hero-cta-menu"
              onClick={smoothScrollToMenu}
              data-ocid="storefront.hero_see_menu_button"
            >
              See the Menu
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
