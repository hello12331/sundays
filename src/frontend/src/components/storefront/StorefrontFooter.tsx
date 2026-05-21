import { Link } from "@tanstack/react-router";

const year = new Date().getFullYear();

function FooterRouterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      to={href}
      data-ocid={`footer.about.${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.link`}
      style={{
        color: "rgba(245,240,232,0.55)",
        fontFamily: "'Inter', sans-serif",
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color = "#C8A55B";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color =
          "rgba(245,240,232,0.55)";
      }}
    >
      {label}
    </Link>
  );
}

export function StorefrontFooter() {
  return (
    <footer
      id="footer"
      style={{
        background: "#06110D",
        borderTop: "1px solid rgba(200,165,91,0.2)",
      }}
    >
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        {/* Brand logo — centered */}
        <div className="flex justify-center">
          <img
            src="/assets/sundays-footer-logo.png"
            alt="SUNDAYS"
            style={{
              maxWidth: "180px",
              width: "100%",
              margin: "0 auto",
              display: "block",
            }}
          />
        </div>

        {/* Thin gold divider */}
        <div
          className="w-24 h-px mx-auto my-14"
          style={{ background: "rgba(200,165,91,0.25)" }}
        />

        {/* About section */}
        <div className="text-center">
          <p
            className="text-xs uppercase tracking-[0.25em] mb-5"
            style={{ color: "#C8A55B", fontFamily: "'Inter', sans-serif" }}
          >
            About
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {(
              [
                { label: "About Us", href: "/about-us" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms-and-conditions" },
                { label: "Contact Us", href: "/contact-us" },
                { label: "Help", href: "/help" },
                { label: "Shipping Policy", href: "/shipping-policy" },
                { label: "Refund & Cancellation", href: "/refund-policy" },
                { label: "Support", href: "/support" },
              ] as { label: string; href: string }[]
            ).map((item) => (
              <FooterRouterLink
                key={item.label}
                href={item.href}
                label={item.label}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t" style={{ borderColor: "rgba(200,165,91,0.1)" }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="text-xs text-center md:text-left"
            style={{ color: "#8A847A", fontFamily: "'Inter', sans-serif" }}
          >
            © {year} SUNDAYS · 100% Eggless &amp; Vegetarian · Made in Hyderabad
            with love.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "sundays")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs"
            style={{
              color: "rgba(138,132,122,0.5)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
