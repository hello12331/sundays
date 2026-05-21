import { useCartStore } from "@/store/cart";
import type { StorefrontProduct } from "@/types/storefront";
import { useState } from "react";

interface BiteSizeSectionProps {
  products: StorefrontProduct[];
}

// NOTE: BiteSizeSection is a static fallback for when no products exist in the backend.
// Once bite-size products are added via the admin panel, they will appear in the
// dynamic DynamicMenuGrid above, and this section should be hidden (controlled by
// ProductShowcase — it renders this only when products.length === 0).

const BITE_SIZE_PRODUCTS = [
  {
    id: "bite-12",
    name: "12 Bite-Size Box",
    price: 219,
    count: 12,
    label: "12 cookies",
  },
  {
    id: "bite-24",
    name: "24 Bite-Size Box",
    price: 399,
    count: 24,
    label: "24 cookies",
  },
];

const CHIP_POSITIONS = [
  { top: "18%", left: "22%", size: 18 },
  { top: "12%", left: "48%", size: 16 },
  { top: "32%", left: "68%", size: 20 },
  { top: "55%", left: "55%", size: 17 },
  { top: "65%", left: "24%", size: 19 },
  { top: "48%", left: "10%", size: 15 },
  { top: "70%", left: "72%", size: 16 },
  { top: "30%", left: "38%", size: 14 },
  { top: "80%", left: "44%", size: 18 },
  { top: "22%", left: "82%", size: 15 },
];

function BiteSizeArt({ count }: { count: number }) {
  const chips = count === 12 ? CHIP_POSITIONS.slice(0, 6) : CHIP_POSITIONS;
  return (
    <div className="relative w-full" style={{ height: 160 }}>
      {chips.map((c, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            top: c.top,
            left: c.left,
            width: c.size,
            height: c.size,
            background: "radial-gradient(circle at 38% 35%, #7A3D1A, #3a1a08)",
            boxShadow:
              "inset -1px -1px 3px rgba(0,0,0,0.45), 0 1px 4px rgba(0,0,0,0.35)",
          }}
        />
      ))}
    </div>
  );
}

function BiteSizeCard({
  item,
  _products,
}: { item: (typeof BITE_SIZE_PRODUCTS)[0]; _products: StorefrontProduct[] }) {
  const [qty, setQty] = useState(1);
  const [hovered, setHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAdd = () => {
    addItem({
      id: `${item.id}-${Date.now()}`,
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: qty,
    });
    openCart();
  };

  return (
    <div
      data-ocid={`bite_size.${item.id}.card`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0A1511",
        border: `1px solid ${hovered ? "rgba(200,165,91,0.6)" : "rgba(200,165,91,0.2)"}`,
        borderRadius: 16,
        padding: "24px 20px",
        display: "flex",
        flexDirection: "column",
        transition:
          "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 12px 40px rgba(200,165,91,0.12), 0 4px 16px rgba(0,0,0,0.4)"
          : "0 4px 12px rgba(0,0,0,0.25)",
      }}
    >
      {/* CSS Art */}
      <BiteSizeArt count={item.count} />

      {/* Badge */}
      <span
        className="self-start mb-3 px-3 py-1 rounded-full text-xs font-medium"
        style={{
          background: "rgba(22,101,52,0.4)",
          color: "#86efac",
          fontFamily: "'Inter', sans-serif",
          letterSpacing: "0.05em",
          border: "1px solid rgba(134,239,172,0.2)",
        }}
      >
        100% Eggless
      </span>

      {/* Name */}
      <h3
        className="mb-1"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: "#F4EEE6",
          fontSize: "1.4rem",
          fontWeight: 400,
          lineHeight: 1.2,
        }}
      >
        {item.name}
      </h3>

      {/* Count label */}
      <p
        className="mb-3"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#8A847A",
          fontSize: "0.78rem",
          letterSpacing: "0.05em",
        }}
      >
        {item.label} · Classic Chocolate Chip
      </p>

      {/* Price */}
      <p
        className="mb-4"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          color: "#C8A55B",
          fontSize: "1.6rem",
          fontWeight: 600,
        }}
      >
        ₹{item.price}
      </p>

      {/* Quantity + Add */}
      <div className="flex items-center gap-3 mt-auto">
        <div
          className="flex items-center gap-2"
          style={{
            border: "1px solid rgba(200,165,91,0.35)",
            borderRadius: 8,
            padding: "4px 8px",
          }}
        >
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            data-ocid={`bite_size.${item.id}.dec_button`}
            style={{
              color: "#C8A55B",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 18,
              lineHeight: 1,
              width: 24,
            }}
          >
            −
          </button>
          <span
            style={{
              color: "#1A2E1F",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.9rem",
              minWidth: 16,
              textAlign: "center",
            }}
          >
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            data-ocid={`bite_size.${item.id}.inc_button`}
            style={{
              color: "#C8A55B",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 18,
              lineHeight: 1,
              width: 24,
            }}
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          data-ocid={`bite_size.${item.id}.add_button`}
          className="flex-1 py-2.5 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all"
          style={{
            border: "1px solid #C8A55B",
            background: hovered ? "#C8A55B" : "transparent",
            color: hovered ? "#06110D" : "#C8A55B",
            fontFamily: "'Inter', sans-serif",
            cursor: "pointer",
            transition: "background 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "#C8A55B";
            (e.currentTarget as HTMLButtonElement).style.color = "#06110D";
          }}
          onMouseLeave={(e) => {
            if (!hovered) {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "#C8A55B";
            }
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export function BiteSizeSection({ products }: BiteSizeSectionProps) {
  return (
    <div
      data-ocid="bite_size.section"
      style={{
        background: "#F4EEE6",
        padding: "64px 24px",
        marginTop: 48,
      }}
    >
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        {/* Header */}
        <div className="text-center mb-10">
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#06110D",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              marginBottom: 12,
            }}
          >
            Bite-Size Chocolate Chip
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#8A847A",
              fontSize: "0.9rem",
              letterSpacing: "0.03em",
            }}
          >
            Classic Sundays chocolate chip, baked bite-sized for easy sharing
          </p>
        </div>

        {/* Cards */}
        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {BITE_SIZE_PRODUCTS.map((item) => (
            <BiteSizeCard key={item.id} item={item} _products={products} />
          ))}
        </div>
      </div>
    </div>
  );
}
