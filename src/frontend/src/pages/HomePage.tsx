// Placeholder — full SUNDAYS storefront homepage (implemented in page task)
import AnnouncementBar from "@/components/storefront/AnnouncementBar";
import { CartDrawer } from "@/components/storefront/CartDrawer";
import { CraftSection } from "@/components/storefront/CraftSection";
import { FounderSection } from "@/components/storefront/FounderSection";
import HeroSection from "@/components/storefront/HeroSection";
import { HowItWorksSection } from "@/components/storefront/HowItWorksSection";
import { LifestyleSection } from "@/components/storefront/LifestyleSection";
import { ProductShowcase } from "@/components/storefront/ProductShowcase";
import { ReviewsSection } from "@/components/storefront/ReviewsSection";
import { StorefrontFooter } from "@/components/storefront/StorefrontFooter";
import StorefrontNavbar from "@/components/storefront/StorefrontNavbar";
import { WhatsAppButton } from "@/components/storefront/WhatsAppButton";
import { usePublicProducts } from "@/hooks/useStorefront";

export default function HomePage() {
  const { products, loading } = usePublicProducts();

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#06110D",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 16,
        }}
        data-ocid="homepage.loading_state"
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            fontSize: "2rem",
            fontWeight: 400,
            letterSpacing: "0.12em",
            fontStyle: "italic",
          }}
        >
          Sundays
        </p>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            color: "#8A847A",
            fontSize: "0.75rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Loading…
        </p>
      </div>
    );
  }

  return (
    <div
      data-ocid="homepage.page"
      style={{ background: "#06110D", minHeight: "100vh" }}
    >
      {/* Announcement bar */}
      <AnnouncementBar />

      {/* Sticky navbar */}
      <StorefrontNavbar />

      {/* Hero */}
      <HeroSection />

      {/* Dynamic menu grid — fetches from backend every 30s */}
      <ProductShowcase products={products} loading={loading} />

      {/* Craft / story sections */}
      <CraftSection />
      <LifestyleSection />
      <FounderSection />
      <HowItWorksSection />
      <ReviewsSection />
      <StorefrontFooter />

      {/* Global overlays */}
      <CartDrawer />
      <WhatsAppButton />
    </div>
  );
}
