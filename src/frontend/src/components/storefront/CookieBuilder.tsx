import { useCartStore } from "@/store/cart";
import type { StorefrontProduct } from "@/types/storefront";
import { useState } from "react";

interface CookieBuilderProps {
  packType: "3-pack" | "6-pack";
  price: number;
  products: StorefrontProduct[];
}

const MAX_COUNT = { "3-pack": 3, "6-pack": 6 };

function CookieArtCircle() {
  return (
    <div
      className="relative flex-shrink-0"
      style={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: "radial-gradient(circle at 40% 40%, #7A3D1A, #4A200E)",
        boxShadow:
          "inset -2px -2px 4px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.4)",
      }}
    >
      {/* Chocolate chips */}
      {[
        { top: "22%", left: "28%", w: 8, h: 6 },
        { top: "50%", left: "15%", w: 7, h: 5 },
        { top: "38%", left: "55%", w: 9, h: 6 },
        { top: "65%", left: "48%", w: 7, h: 5 },
      ].map((c, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: c.top,
            left: c.left,
            width: c.w,
            height: c.h,
            background: "#1a0a04",
            borderRadius: 2,
            transform: `rotate(${i * 18 - 15}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export function CookieBuilder({
  packType,
  price,
  products: _products,
}: CookieBuilderProps) {
  const [legendCount, setLegendCount] = useState(0);
  const [nutellaCount, setNutellaCount] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const max = MAX_COUNT[packType];
  const selected = legendCount + nutellaCount;
  const isComplete = selected === max;
  const packName = packType === "3-pack" ? "3-Cookie Pack" : "6-Cookie Pack";
  const subtitle =
    packType === "3-pack"
      ? "Mix any 3 cookies you love"
      : "Mix any 6 cookies you love";

  const adjustLegend = (delta: number) => {
    const next = legendCount + delta;
    if (next < 0) return;
    if (delta > 0 && selected >= max) return;
    setLegendCount(next);
  };

  const adjustNutella = (delta: number) => {
    const next = nutellaCount + delta;
    if (next < 0) return;
    if (delta > 0 && selected >= max) return;
    setNutellaCount(next);
  };

  const handleAdd = () => {
    if (!isComplete) return;
    const id = `${packType}-${Date.now()}`;
    addItem({
      id,
      productId: packType,
      name: packName,
      price,
      quantity: 1,
      packType,
      selections: { legendCount, nutellaCount },
    });
    setLegendCount(0);
    setNutellaCount(0);
    openCart();
  };

  const cookies = [
    {
      name: "The Legend",
      type: "Classic Choco-Chip",
      desc: "Hand-chopped dark chocolate, sea salt finish",
      count: legendCount,
      onInc: () => adjustLegend(1),
      onDec: () => adjustLegend(-1),
      ocidPrefix: `builder_${packType}_legend`,
    },
    {
      name: "The Naughty Nutella",
      type: "Nutella Stuffed",
      desc: "Molten hazelnut core, creamy Belgian base",
      count: nutellaCount,
      onInc: () => adjustNutella(1),
      onDec: () => adjustNutella(-1),
      ocidPrefix: `builder_${packType}_nutella`,
    },
  ];

  return (
    <div
      data-ocid={`cookie_builder.${packType}.card`}
      className="flex flex-col"
      style={{
        background: "#0A1511",
        border: "1px solid rgba(200,165,91,0.2)",
        borderRadius: 16,
        padding: "28px 24px",
        gap: 0,
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            fontSize: "clamp(1.4rem, 3vw, 1.8rem)",
            fontWeight: 400,
            lineHeight: 1.1,
          }}
        >
          {packName}
        </h3>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            fontSize: "1.6rem",
            fontWeight: 600,
            letterSpacing: "0.02em",
            flexShrink: 0,
            marginLeft: 12,
          }}
        >
          ₹{price}
        </span>
      </div>
      <p
        className="mb-6"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#8A847A",
          fontSize: "0.8rem",
          letterSpacing: "0.04em",
        }}
      >
        {subtitle}
      </p>

      {/* Cookie rows */}
      <div className="space-y-4 mb-6">
        {cookies.map((cookie) => (
          <div
            key={cookie.name}
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{
              background: "rgba(10,21,17,0.9)",
              border: "1px solid rgba(200,165,91,0.1)",
            }}
          >
            <CookieArtCircle />
            <div className="flex-1 min-w-0">
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#F4EEE6",
                  fontSize: "1.05rem",
                  fontWeight: 400,
                  lineHeight: 1.2,
                }}
              >
                {cookie.name}
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "#C8A55B",
                  fontSize: "0.65rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginTop: 1,
                }}
              >
                {cookie.type}
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "#8A847A",
                  fontSize: "0.72rem",
                  marginTop: 2,
                }}
                className="truncate"
              >
                {cookie.desc}
              </p>
            </div>
            {/* Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={cookie.onDec}
                data-ocid={`${cookie.ocidPrefix}.dec_button`}
                className="flex items-center justify-center transition-all"
                style={{
                  width: 28,
                  height: 28,
                  border: "1px solid rgba(200,165,91,0.4)",
                  background: "transparent",
                  color: "#C8A55B",
                  borderRadius: 6,
                  cursor: cookie.count === 0 ? "not-allowed" : "pointer",
                  opacity: cookie.count === 0 ? 0.4 : 1,
                  fontSize: 16,
                  lineHeight: 1,
                }}
              >
                −
              </button>
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#F4EEE6",
                  fontSize: "1.1rem",
                  minWidth: 18,
                  textAlign: "center",
                }}
              >
                {cookie.count}
              </span>
              <button
                type="button"
                onClick={cookie.onInc}
                data-ocid={`${cookie.ocidPrefix}.inc_button`}
                className="flex items-center justify-center transition-all"
                style={{
                  width: 28,
                  height: 28,
                  border: "1px solid rgba(200,165,91,0.4)",
                  background: "transparent",
                  color: "#C8A55B",
                  borderRadius: 6,
                  cursor: selected >= max ? "not-allowed" : "pointer",
                  opacity: selected >= max ? 0.4 : 1,
                  fontSize: 16,
                  lineHeight: 1,
                }}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="mb-6">
        <p
          className="mb-2"
          style={{
            fontFamily: "'Inter', sans-serif",
            color: "#C8A55B",
            fontSize: "0.75rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {selected} of {max} selected
        </p>
        <div className="flex gap-2">
          {Array.from({ length: max }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: i < selected ? "#C8A55B" : "transparent",
                border:
                  i < selected ? "none" : "1.5px solid rgba(200,165,91,0.35)",
                transition: "background 0.2s, border 0.2s",
              }}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <button
        type="button"
        onClick={handleAdd}
        disabled={!isComplete}
        data-ocid={`cookie_builder.${packType}.add_button`}
        className="w-full py-3.5 rounded-lg text-xs font-semibold tracking-[0.18em] uppercase transition-all"
        style={{
          background: isComplete ? "#C8A55B" : "rgba(200,165,91,0.3)",
          color: isComplete ? "#06110D" : "#8A847A",
          fontFamily: "'Inter', sans-serif",
          cursor: isComplete ? "pointer" : "not-allowed",
          opacity: isComplete ? 1 : 0.7,
          transform: "translateY(0)",
          transition: "background 0.2s, color 0.2s, transform 0.15s",
        }}
        onMouseEnter={(e) => {
          if (isComplete)
            (e.currentTarget as HTMLButtonElement).style.background = "#D8B56C";
        }}
        onMouseLeave={(e) => {
          if (isComplete)
            (e.currentTarget as HTMLButtonElement).style.background = "#C8A55B";
        }}
      >
        Seal &amp; Add Box
      </button>
    </div>
  );
}
