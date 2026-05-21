import { useCartStore } from "@/store/cart";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";

function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export default function StorefrontNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prevent body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: "MENU", action: () => smoothScrollTo("menu"), href: null },
    { label: "THE CRAFT", action: null, href: "/the-craft" },
    {
      label: "OUR STORY",
      action: () => smoothScrollTo("our-story"),
      href: null,
    },
    { label: "TRACK ORDER", action: null, href: "/track-order" },
  ];

  return (
    <>
      <style>{`
        .nav-link {
          position: relative;
          color: #F4EEE6;
          font-size: 11px;
          letter-spacing: 0.2em;
          font-weight: 500;
          text-transform: uppercase;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
          padding-bottom: 2px;
          transition: color 0.2s ease;
          background: none;
          border: none;
          text-decoration: none;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: #C8A55B;
          transition: width 0.3s ease;
        }
        .nav-link:hover { color: #C8A55B; }
        .nav-link:hover::after { width: 100%; }
        .cart-badge {
          position: absolute;
          top: -7px;
          right: -9px;
          background: #C8A55B;
          color: #06110D;
          font-size: 9px;
          font-weight: 700;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
        }
        .mobile-drawer {
          position: absolute;
          top: 0;
          left: 0;
          width: 280px;
          height: 100%;
          background: #0A1511;
          border-right: 1px solid rgba(200,165,91,0.15);
          padding: 0;
          display: flex;
          flex-direction: column;
          transform: translateX(-100%);
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .mobile-drawer.open {
          transform: translateX(0);
        }
        .mobile-nav-link {
          background: none;
          border: none;
          cursor: pointer;
          color: #F4EEE6;
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-weight: 400;
          letter-spacing: 0.08em;
          text-align: left;
          transition: color 0.2s;
          text-decoration: none;
          display: block;
          min-height: 44px;
          padding: 10px 0;
          width: 100%;
        }
        .mobile-nav-link:hover,
        .mobile-nav-link:focus { color: #C8A55B; outline: none; }
      `}</style>

      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          transition:
            "background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease",
          background: scrolled ? "rgba(6,17,13,0.92)" : "rgba(6,17,13,0.08)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(200,165,91,0.12)" : "none",
        }}
        data-ocid="storefront.navbar"
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 16px",
            height: "64px",
            display: "flex",
            alignItems: "center",
            gap: "0",
          }}
        >
          {/* Mobile: Hamburger LEFT */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex md:hidden"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#F4EEE6",
              padding: "10px",
              marginLeft: "-10px",
              minWidth: "44px",
              minHeight: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Open menu"
            data-ocid="storefront.hamburger_button"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <button
            type="button"
            onClick={() => smoothScrollTo("hero")}
            data-ocid="storefront.logo_link"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "26px",
              fontWeight: 400,
              color: "#F4EEE6",
              letterSpacing: "0.18em",
              background: "none",
              border: "none",
              cursor: "pointer",
              textTransform: "uppercase",
              transition: "color 0.2s",
              flexShrink: 0,
              marginRight: "32px",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#C8A55B";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#F4EEE6";
            }}
          >
            Sundays
          </button>

          {/* Desktop Nav Links — LEFT beside logo */}
          <div className="hidden md:flex items-center gap-8 flex-1">
            {navLinks.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="nav-link"
                  data-ocid={`storefront.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  type="button"
                  key={link.label}
                  className="nav-link"
                  onClick={link.action ?? undefined}
                  data-ocid={`storefront.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                >
                  {link.label}
                </button>
              ),
            )}
          </div>

          {/* Spacer for mobile */}
          <div className="flex md:hidden flex-1" />

          {/* Cart — always RIGHT */}
          <button
            type="button"
            onClick={openCart}
            data-ocid="storefront.cart_button"
            style={{
              position: "relative",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#F4EEE6",
              transition: "color 0.2s",
              minWidth: "44px",
              minHeight: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#C8A55B";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#F4EEE6";
            }}
            aria-label="Open cart"
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer — slide from LEFT */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(4px)",
            opacity: mobileOpen ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
        {/* Drawer */}
        <div
          className={`mobile-drawer ${mobileOpen ? "open" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "20px 24px",
              borderBottom: "1px solid rgba(200,165,91,0.12)",
            }}
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                color: "#C8A55B",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Sundays
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#F4EEE6",
                minWidth: "44px",
                minHeight: "44px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label="Close menu"
              data-ocid="storefront.mobile_menu_close_button"
            >
              <X size={20} />
            </button>
          </div>

          {/* Nav Items */}
          <nav
            style={{
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {navLinks.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                  data-ocid={`storefront.mobile_nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  type="button"
                  key={link.label}
                  className="mobile-nav-link"
                  onClick={() => {
                    setMobileOpen(false);
                    setTimeout(() => link.action?.(), 300);
                  }}
                  data-ocid={`storefront.mobile_nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                >
                  {link.label}
                </button>
              ),
            )}
          </nav>

          {/* Footer tag */}
          <div
            style={{
              marginTop: "auto",
              padding: "24px",
              borderTop: "1px solid rgba(200,165,91,0.1)",
            }}
          >
            <p
              style={{
                color: "#8A847A",
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Hyderabad's Handcrafted Cookie
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
