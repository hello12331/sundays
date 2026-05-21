import { useCartStore } from "@/store/cart";
import type { StorefrontProduct } from "@/types/storefront";
import { useState } from "react";

interface ProductShowcaseProps {
  products: StorefrontProduct[];
  loading?: boolean;
}

// ─── Shimmer skeleton card ────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div
      style={{
        background: "#0A1511",
        border: "1px solid rgba(200,165,91,0.12)",
        borderRadius: 24,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: 260,
          background:
            "linear-gradient(90deg, #0d1f18 25%, #152b22 50%, #0d1f18 75%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 1.6s infinite",
        }}
      />
      <div style={{ padding: "20px 20px 24px" }}>
        {[72, "65%", "90%", "70%", 60].map((w, i) => (
          <div
            key={i}
            style={{
              width: w,
              height: i === 0 ? 22 : i === 1 ? 28 : i === 4 ? 26 : 14,
              borderRadius: i === 0 ? 99 : 6,
              background:
                "linear-gradient(90deg, #0d1f18 25%, #152b22 50%, #0d1f18 75%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.6s infinite",
              marginBottom: i === 4 ? 0 : 10,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Single dynamic product card ─────────────────────────────────────────────
function MenuItemCard({ product }: { product: StorefrontProduct }) {
  const [hovered, setHovered] = useState(false);
  const [showSecond, setShowSecond] = useState(false);
  const enabledPacks = product.packVariants?.filter((p) => p.isEnabled) ?? [];
  const hasPacks = enabledPacks.length > 0;
  const [selectedPack, setSelectedPack] = useState(
    hasPacks ? enabledPacks[0] : null,
  );
  const [quantity, setQuantity] = useState(
    product.minQty && product.minQty > 1 ? product.minQty : 1,
  );
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const mainImage =
    product.featuredImage ||
    product.images?.[0] ||
    "/assets/images/placeholder.svg";
  const secondImage = product.secondImage ?? null;
  const hasSecond = !!secondImage;

  const displayedPrice = selectedPack ? selectedPack.price : product.price;

  const handleAdd = () => {
    addItem({
      id: `${product.id}-${selectedPack?.id ?? "base"}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: displayedPrice,
      quantity,
      minQty: product.minQty,
      selectedPackVariant: selectedPack
        ? {
            id: selectedPack.id,
            name: selectedPack.name,
            price: selectedPack.price,
          }
        : undefined,
    });
    openCart();
  };

  const handleImageToggle = () => {
    if (hasSecond) setShowSecond((v) => !v);
  };

  const incQty = () => setQuantity((q) => q + 1);
  const decQty = () =>
    setQuantity((q) => {
      const next = q - 1;
      const min = product.minQty && product.minQty > 1 ? product.minQty : 1;
      return next < min ? min : next;
    });

  return (
    <div
      data-ocid="menu.item.card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0A1511",
        border: `1px solid ${
          hovered ? "rgba(200,165,91,0.55)" : "rgba(200,165,91,0.15)"
        }`,
        borderRadius: 24,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition:
          "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 16px 48px rgba(200,165,91,0.12), 0 4px 20px rgba(0,0,0,0.5)"
          : "0 4px 14px rgba(0,0,0,0.3)",
        cursor: "pointer",
      }}
    >
      {/* Image area with dual-image toggle */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          cursor: hasSecond ? "pointer" : "default",
          height: 260,
        }}
        onClick={handleImageToggle}
        aria-label={hasSecond ? "Toggle product image" : undefined}
      >
        <img
          src={mainImage}
          alt={product.name}
          loading="lazy"
          style={{
            width: "100%",
            height: 260,
            objectFit: "cover",
            display: "block",
            position: "absolute",
            inset: 0,
            transition: "opacity 0.35s ease, transform 0.5s ease",
            opacity: showSecond ? 0 : 1,
            transform: hovered ? "scale(1.05)" : "scale(1)",
          }}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {hasSecond && (
          <img
            src={secondImage!}
            alt={`${product.name} alternate`}
            loading="lazy"
            style={{
              width: "100%",
              height: 260,
              objectFit: "cover",
              display: "block",
              position: "absolute",
              inset: 0,
              transition: "opacity 0.35s ease, transform 0.5s ease",
              opacity: showSecond ? 1 : 0,
              transform: hovered ? "scale(1.05)" : "scale(1)",
            }}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/assets/images/placeholder.svg";
            }}
          />
        )}

        {/* Glassmorphism rating/bestseller badge top-right */}
        {product.isBestseller && (
          <span
            data-ocid="menu.item.rating_badge"
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              background: "rgba(6,17,13,0.55)",
              border: "1px solid rgba(200,165,91,0.35)",
              borderRadius: 99,
              padding: "5px 10px",
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: "0.7rem",
              color: "#D4AF37",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.05em",
              zIndex: 2,
            }}
          >
            ★ Bestseller
          </span>
        )}

        {product.isFeatured && !product.isBestseller && (
          <span
            data-ocid="menu.item.featured_badge"
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              background: "rgba(200,165,91,0.85)",
              color: "#06110D",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.65rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "4px 10px",
              borderRadius: 99,
              zIndex: 2,
            }}
          >
            Featured
          </span>
        )}

        {product.isEggless && (
          <span
            style={{
              position: "absolute",
              top: product.isFeatured || product.isBestseller ? 44 : 12,
              left: 12,
              background: "rgba(22,101,52,0.85)",
              color: "#86efac",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.6rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "3px 8px",
              borderRadius: 99,
              border: "1px solid rgba(134,239,172,0.25)",
              zIndex: 2,
            }}
          >
            Eggless
          </span>
        )}
      </div>

      {/* Dot indicators shown only when second image exists */}
      {hasSecond && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            padding: "8px 0 0",
            background: "#0A1511",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: !showSecond ? "#D4AF37" : "rgba(200,165,91,0.25)",
              transition: "background 0.25s",
            }}
          />
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: showSecond ? "#D4AF37" : "rgba(200,165,91,0.25)",
              transition: "background 0.25s",
            }}
          />
        </div>
      )}

      {/* Content */}
      <div
        style={{
          padding: hasSecond ? "12px 20px 20px" : "20px 20px 24px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#F4EEE6",
            fontSize: "1.45rem",
            fontWeight: 400,
            lineHeight: 1.2,
            marginBottom: 6,
          }}
        >
          {product.name}
        </h3>
        {product.description && (
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#8A847A",
              fontSize: "0.8rem",
              lineHeight: 1.6,
              marginBottom: 14,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.description}
          </p>
        )}
        {product.minQty && product.minQty > 1 && (
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "rgba(200,165,91,0.65)",
              fontSize: "0.7rem",
              letterSpacing: "0.06em",
              marginBottom: 10,
            }}
          >
            Min. order: {product.minQty}
          </p>
        )}
        {/* Pack Size Selector */}
        {hasPacks && (
          <div style={{ marginTop: 12, marginBottom: 12 }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "#C8A55B",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 8,
                fontWeight: 600,
              }}
            >
              Pack Size
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              {enabledPacks.map((pv) => {
                const isSelected = selectedPack?.id === pv.id;
                return (
                  <button
                    key={pv.id}
                    type="button"
                    onClick={() => {
                      setSelectedPack(pv);
                      setQuantity(
                        product.minQty && product.minQty > 1
                          ? product.minQty
                          : 1,
                      );
                    }}
                    data-ocid={`menu.item.pack_button.${pv.id}`}
                    style={{
                      height: 46,
                      padding: "0 20px",
                      borderRadius: 9999,
                      border: "1.5px solid #C8A55B",
                      background: isSelected ? "#C8A55B" : "transparent",
                      color: isSelected ? "#06110D" : "#C8A55B",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      boxShadow: isSelected
                        ? "0 0 16px rgba(200,165,91,0.45)"
                        : "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        const b = e.currentTarget;
                        b.style.background = "rgba(200,165,91,0.12)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        const b = e.currentTarget;
                        b.style.background = "transparent";
                      }
                    }}
                  >
                    {pv.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity Selector */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 14,
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#C8A55B",
              fontSize: "0.7rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginRight: 4,
            }}
          >
            Quantity
          </p>
          <button
            type="button"
            onClick={decQty}
            aria-label="Decrease quantity"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1.5px solid #C8A55B",
              background: "transparent",
              color: "#C8A55B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 700,
              transition: "all 0.2s ease",
            }}
          >
            −
          </button>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#F4EEE6",
              fontSize: "0.95rem",
              fontWeight: 600,
              minWidth: 28,
              textAlign: "center",
            }}
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={incQty}
            aria-label="Increase quantity"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "1.5px solid #C8A55B",
              background: "transparent",
              color: "#C8A55B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 700,
              transition: "all 0.2s ease",
            }}
          >
            +
          </button>
        </div>

        {/* Price + Add to Cart */}
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#D4AF37",
                fontSize: "1.5rem",
                fontWeight: 600,
              }}
            >
              ₹{displayedPrice}
            </span>
            {selectedPack?.compareAtPrice &&
              selectedPack.compareAtPrice > selectedPack.price && (
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "rgba(138,132,122,0.55)",
                    fontSize: "0.78rem",
                    textDecoration: "line-through",
                    marginLeft: 8,
                  }}
                >
                  ₹{selectedPack.compareAtPrice}
                </span>
              )}
            {!selectedPack &&
              product.salePrice &&
              product.basePrice > product.price && (
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "rgba(138,132,122,0.55)",
                    fontSize: "0.78rem",
                    textDecoration: "line-through",
                    marginLeft: 8,
                  }}
                >
                  ₹{product.basePrice}
                </span>
              )}
          </div>

          {/* Circular luxury add-to-cart button */}
          <button
            type="button"
            onClick={handleAdd}
            data-ocid="menu.item.add_button"
            aria-label={`Add ${product.name} to cart`}
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "1.5px solid #C8A55B",
              background: "#06110D",
              color: "#C8A55B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
              transition:
                "background 0.25s, border-color 0.25s, color 0.25s, box-shadow 0.25s",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = "#D4AF37";
              b.style.borderColor = "#D4AF37";
              b.style.color = "#06110D";
              b.style.boxShadow = "0 0 20px rgba(212,175,55,0.55)";
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = "#06110D";
              b.style.borderColor = "#C8A55B";
              b.style.color = "#C8A55B";
              b.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Dynamic menu grid (empty state + skeletons + real cards) ─────────────────
function DynamicMenuGrid({
  products,
  loading,
}: {
  products: StorefrontProduct[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <div
        data-ocid="menu.loading_state"
        className="grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}
      >
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div
        data-ocid="menu.empty_state"
        style={{
          textAlign: "center",
          padding: "64px 24px",
          border: "1px solid rgba(200,165,91,0.18)",
          borderRadius: 20,
          background: "rgba(10,21,17,0.6)",
        }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
            fontWeight: 400,
            fontStyle: "italic",
            marginBottom: 12,
            letterSpacing: "0.02em",
          }}
        >
          Coming soon...
        </p>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            color: "#8A847A",
            fontSize: "0.9rem",
            letterSpacing: "0.04em",
            lineHeight: 1.7,
          }}
        >
          Our menu is being crafted. Check back soon.
        </p>
      </div>
    );
  }

  // Sort: featured items first
  const sorted = [...products].sort((a, b) =>
    a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1,
  );

  return (
    <div
      data-ocid="menu.list"
      className="grid gap-6"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}
    >
      {sorted.map((p, i) => (
        <div key={p.id} data-ocid={`menu.item.${i + 1}`}>
          <MenuItemCard product={p} />
        </div>
      ))}
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function ProductShowcase({
  products,
  loading = false,
}: ProductShowcaseProps) {
  const _hasBackendProducts = !loading && products.length > 0;

  return (
    <section
      id="menu-section"
      data-ocid="product_showcase.section"
      style={{
        background: "#06110D",
        padding: "60px 0 0 0",
        scrollMarginTop: 80,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {/* Section header */}
        <div className="text-center mb-12">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#C8A55B",
              fontSize: "0.68rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            Our Menu
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F4EEE6",
              fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
              fontWeight: 400,
              lineHeight: 1.05,
              marginBottom: 16,
            }}
          >
            Pick. Mix. Devour.
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#8A847A",
              fontSize: "0.9rem",
              letterSpacing: "0.04em",
              marginBottom: 24,
              maxWidth: 520,
              margin: "0 auto 24px",
            }}
          >
            Choose your big-cookie mix, or add bite-size chocolate chip boxes
            for sharing and gifting.
          </p>
          {/* Fresh badge */}
          <span
            data-ocid="product_showcase.fresh_badge"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(200,165,91,0.08)",
              border: "1px solid rgba(200,165,91,0.2)",
              color: "#C8A55B",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.06em",
            }}
          >
            <span
              className="rounded-full"
              style={{
                width: 6,
                height: 6,
                background: "#22c55e",
                display: "inline-block",
              }}
            />
            Batch: Baked Fresh Today
          </span>
        </div>

        {/* ── Dynamic menu grid (primary) ── */}
        <DynamicMenuGrid products={products} loading={loading} />
      </div>
    </section>
  );
}

/* Inject shimmer keyframe globally once */
if (
  typeof document !== "undefined" &&
  !document.getElementById("sundays-shimmer")
) {
  const style = document.createElement("style");
  style.id = "sundays-shimmer";
  style.textContent = `
    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `;
  document.head.appendChild(style);
}
