import type { OrderInput } from "@/backend";
import { useBackendActor } from "@/lib/backend-client";
import { useApplyCoupon, useCartStore } from "@/store/cart";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Hyderabad delivery zone config ───────────────────────────────────────────
const SHIPPING_THRESHOLD = 799; // free delivery above this subtotal

const ZONE1_PINCODES = new Set([500049, 500050, 500072, 500085, 500090]);
const ZONE2_PINCODES = new Set([
  500016, 500018, 500032, 500037, 500038, 500081, 500084, 500089,
]);

const MIN_HYD_PINCODE = 500001;
const MAX_HYD_PINCODE = 500118;

type ZoneResult =
  | { serviceable: true; charge: number; zone: 1 | 2 | 3; free: boolean }
  | { serviceable: false; charge: 0; zone: null; free: false };

function getDeliveryZone(pincode: string, subtotal: number): ZoneResult {
  const code = Number.parseInt(pincode, 10);
  if (Number.isNaN(code) || code < MIN_HYD_PINCODE || code > MAX_HYD_PINCODE) {
    return { serviceable: false, charge: 0, zone: null, free: false };
  }
  const zone: 1 | 2 | 3 = ZONE1_PINCODES.has(code)
    ? 1
    : ZONE2_PINCODES.has(code)
      ? 2
      : 3;
  const baseCharge = zone === 1 ? 49 : zone === 2 ? 79 : 99;
  const free = subtotal >= SHIPPING_THRESHOLD;
  return { serviceable: true, charge: free ? 0 : baseCharge, zone, free };
}

function CheckoutModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { actor } = useBackendActor();
  const {
    items,
    getSubtotal,
    couponDiscount,
    couponCode,
    validateMinQuantities,
  } = useCartStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    line1: "",
    city: "",
    pincode: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [minQtyErrors, setMinQtyErrors] = useState<string[]>([]);
  const [pincodeValidating, setPincodeValidating] = useState(false);
  const [pincodeValid, setPincodeValid] = useState<boolean | null>(null);
  const pincodeDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const subtotal = getSubtotal();
  const zoneInfo = getDeliveryZone(form.pincode.trim(), subtotal);
  const shipping = zoneInfo.serviceable ? zoneInfo.charge : 0;
  const total = Math.max(0, subtotal - couponDiscount) + shipping;

  const handleChange = (field: string, val: string) => {
    setForm((f) => ({ ...f, [field]: val }));
    if (field === "pincode") {
      setPincodeValid(null);
      if (pincodeDebounceRef.current) clearTimeout(pincodeDebounceRef.current);
      const trimmed = val.trim();
      if (trimmed.length === 6) {
        pincodeDebounceRef.current = setTimeout(
          () => validatePincode(trimmed),
          400,
        );
      }
    }
  };

  const validatePincode = useCallback(
    async (code: string) => {
      const localZone = getDeliveryZone(code, subtotal);
      if (!localZone.serviceable) {
        setPincodeValid(false);
        return;
      }
      if (!actor) {
        setPincodeValid(true);
        return;
      }
      setPincodeValidating(true);
      setPincodeValid(null);
      try {
        const result = await actor.validatePincode(code);
        setPincodeValid(result);
      } catch {
        // fall back to local zone check
        setPincodeValid(localZone.serviceable);
      } finally {
        setPincodeValidating(false);
      }
    },
    [actor, subtotal],
  );

  const handlePincodeBlur = () => {
    const code = form.pincode.trim();
    if (code.length === 6 && pincodeValid === null && !pincodeValidating) {
      validatePincode(code);
    }
  };

  // cleanup debounce on unmount
  useEffect(
    () => () => {
      if (pincodeDebounceRef.current) clearTimeout(pincodeDebounceRef.current);
    },
    [],
  );

  const isNotServiceable =
    form.pincode.trim().length === 6 &&
    !getDeliveryZone(form.pincode.trim(), subtotal).serviceable;
  const canPlaceOrder =
    pincodeValid === true && !submitting && !isNotServiceable;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMinQtyErrors([]);
    setError("");

    // Min quantity validation
    if (typeof validateMinQuantities === "function") {
      const violations = validateMinQuantities();
      if (violations.length > 0) {
        setMinQtyErrors(
          violations.map(
            (v: { name: string; minQty: number; currentQty: number }) =>
              `Minimum ${v.minQty} unit${v.minQty > 1 ? "s" : ""} required for ${v.name}`,
          ),
        );
        return;
      }
    }

    if (!actor) {
      setError("Service unavailable. Try again.");
      return;
    }

    const currentPincode = form.pincode.trim();
    const zoneCheck = getDeliveryZone(currentPincode, subtotal);
    if (!zoneCheck.serviceable) {
      setError(
        "Currently not serviceable — please enter a valid Hyderabad pincode.",
      );
      return;
    }

    if (pincodeValid !== true) {
      if (currentPincode.length === 6) {
        await validatePincode(currentPincode);
      }
      setError("Please enter a valid delivery pincode to continue.");
      return;
    }

    setSubmitting(true);
    try {
      const orderItems = items.map((item) => ({
        productId: BigInt(0),
        productName: item.name,
        price: item.price,
        qty: BigInt(item.quantity),
      }));
      const address = `${form.line1}, ${form.city} - ${currentPincode}`;
      const orderInput: OrderInput = {
        customerName: form.name,
        customerEmail: form.email,
        customerPhone: form.phone,
        shippingAddress: address,
        billingAddress: address,
        customerId: BigInt(0),
        items: orderItems,
        shippingCharge: zoneCheck.charge,
        totalAmount: total,
        subtotal,
        paymentStatus: "pending",
        paymentMethod: "cod",
        couponCode: couponCode ?? "",
        couponDiscount,
        deliveryPincode: currentPincode,
        customerNotes: [
          couponCode ? `Coupon: ${couponCode}` : "",
          `Zone ${zoneCheck.zone} delivery`,
        ]
          .filter(Boolean)
          .join(" | "),
      };
      await actor.createPublicOrder(orderInput);
      onSuccess();
    } catch {
      setError("Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    background: "#061108",
    border: "1px solid rgba(200,165,91,0.3)",
    color: "#F4EEE6",
    fontFamily: "'Inter', sans-serif",
    borderRadius: 8,
    padding: "10px 14px",
    width: "100%",
    outline: "none",
    fontSize: "0.85rem",
    minHeight: 44,
    boxSizing: "border-box",
  };

  return (
    <div
      data-ocid="cart.checkout_modal"
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(6,17,13,0.97)",
        zIndex: 10,
        overflowY: "auto",
        padding: "24px 20px",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#C8A55B",
            fontSize: "1.5rem",
            fontWeight: 400,
          }}
        >
          Your Details
        </h3>
        <button
          type="button"
          onClick={onClose}
          data-ocid="cart.checkout_close_button"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#8A847A",
            fontSize: 20,
            minWidth: 44,
            minHeight: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-label="Close checkout"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {(
          [
            {
              key: "name",
              label: "Full Name",
              placeholder: "Riya Sharma",
              type: "text",
              autoComplete: "name",
            },
            {
              key: "email",
              label: "Email",
              placeholder: "riya@example.com",
              type: "email",
              autoComplete: "email",
            },
            {
              key: "phone",
              label: "Phone",
              placeholder: "+91 9000000000",
              type: "tel",
              autoComplete: "tel",
            },
            {
              key: "line1",
              label: "Address Line 1",
              placeholder: "Flat 4B, Banjara Hills",
              type: "text",
              autoComplete: "street-address",
            },
            {
              key: "city",
              label: "City",
              placeholder: "Hyderabad",
              type: "text",
              autoComplete: "address-level2",
            },
          ] as {
            key: keyof typeof form;
            label: string;
            placeholder: string;
            type: string;
            autoComplete: string;
          }[]
        ).map((f) => (
          <div key={f.key}>
            <label
              htmlFor={`checkout-${f.key}`}
              style={{
                color: "#8A847A",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: 4,
              }}
            >
              {f.label}
            </label>
            <input
              id={`checkout-${f.key}`}
              type={f.type}
              required
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              value={form[f.key]}
              onChange={(e) => handleChange(f.key, e.target.value)}
              data-ocid={`cart.checkout_${f.key}_input`}
              style={inputStyle}
              onFocus={(e) => {
                e.target.style.borderColor = "#C8A55B";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(200,165,91,0.3)";
              }}
            />
          </div>
        ))}

        {/* Pincode field with live zone validation */}
        <div>
          <label
            htmlFor="checkout-pincode"
            style={{
              color: "#8A847A",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 4,
            }}
          >
            Pincode
          </label>
          <div style={{ position: "relative" }}>
            <input
              id="checkout-pincode"
              type="text"
              inputMode="numeric"
              required
              maxLength={6}
              placeholder="500034"
              autoComplete="postal-code"
              value={form.pincode}
              onChange={(e) =>
                handleChange("pincode", e.target.value.replace(/\D/g, ""))
              }
              onBlur={handlePincodeBlur}
              data-ocid="cart.checkout_pincode_input"
              style={{
                ...inputStyle,
                border: `1px solid ${
                  isNotServiceable
                    ? "rgba(224,100,80,0.7)"
                    : pincodeValid === true
                      ? "rgba(74,222,128,0.5)"
                      : "rgba(200,165,91,0.3)"
                }`,
                paddingRight: 36,
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#C8A55B";
              }}
            />
            {(pincodeValidating || pincodeValid !== null) && (
              <span
                style={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "0.75rem",
                  pointerEvents: "none",
                }}
              >
                {pincodeValidating ? (
                  <span style={{ color: "#8A847A", letterSpacing: "0.05em" }}>
                    ⋯
                  </span>
                ) : pincodeValid === true ? (
                  <span style={{ color: "#4ade80" }}>✓</span>
                ) : (
                  <span style={{ color: "#e06450" }}>✕</span>
                )}
              </span>
            )}
          </div>

          {/* Validation feedback */}
          {pincodeValidating && (
            <p
              data-ocid="cart.pincode_loading_state"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "#8A847A",
                fontSize: "0.72rem",
                marginTop: 5,
                letterSpacing: "0.04em",
              }}
            >
              Checking delivery availability…
            </p>
          )}
          {!pincodeValidating &&
            pincodeValid === true &&
            zoneInfo.serviceable && (
              <p
                data-ocid="cart.pincode_success_state"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "#4ade80",
                  fontSize: "0.72rem",
                  marginTop: 5,
                  lineHeight: 1.6,
                }}
              >
                ✓ Delivery available —{" "}
                {zoneInfo.free ? (
                  <strong style={{ color: "#86efac" }}>FREE delivery 🎉</strong>
                ) : (
                  <span>
                    Zone {zoneInfo.zone} · ₹{zoneInfo.charge}
                  </span>
                )}
              </p>
            )}
          {!pincodeValidating && isNotServiceable && (
            <p
              data-ocid="cart.pincode_error_state"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "#e06450",
                fontSize: "0.72rem",
                marginTop: 5,
                lineHeight: 1.5,
              }}
            >
              Currently not serviceable. We deliver only within Hyderabad
              (pincodes 500001–500118).
            </p>
          )}
        </div>

        {/* Order summary mini */}
        <div
          className="rounded-xl p-4 mt-2"
          style={{
            background: "rgba(200,165,91,0.06)",
            border: "1px solid rgba(200,165,91,0.15)",
          }}
        >
          <div
            className="flex justify-between text-sm mb-1"
            style={{ fontFamily: "'Inter', sans-serif", color: "#8A847A" }}
          >
            <span>Subtotal</span>
            <span style={{ color: "#F4EEE6" }}>₹{subtotal}</span>
          </div>
          {couponDiscount > 0 && (
            <div
              className="flex justify-between text-sm mb-1"
              style={{ fontFamily: "'Inter', sans-serif", color: "#8A847A" }}
            >
              <span>Coupon</span>
              <span style={{ color: "#86efac" }}>−₹{couponDiscount}</span>
            </div>
          )}
          <div
            className="flex justify-between text-sm mb-2"
            style={{ fontFamily: "'Inter', sans-serif", color: "#8A847A" }}
          >
            <span>Delivery</span>
            <span>
              {isNotServiceable ? (
                <span style={{ color: "#e06450", fontSize: "0.7rem" }}>
                  Not serviceable
                </span>
              ) : zoneInfo.serviceable && zoneInfo.free ? (
                <span style={{ color: "#86efac", fontWeight: 600 }}>FREE</span>
              ) : zoneInfo.serviceable ? (
                <span>₹{zoneInfo.charge}</span>
              ) : (
                <span style={{ color: "rgba(138,132,122,0.6)" }}>
                  — enter pincode
                </span>
              )}
            </span>
          </div>
          <div
            className="flex justify-between pt-2"
            style={{
              borderTop: "1px solid rgba(200,165,91,0.12)",
              fontFamily: "'Cormorant Garamond', serif",
              color: "#C8A55B",
              fontSize: "1.1rem",
              fontWeight: 600,
            }}
          >
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        {/* Min quantity errors */}
        {minQtyErrors.length > 0 && (
          <div
            data-ocid="cart.min_qty_error_state"
            style={{
              background: "rgba(224,80,80,0.08)",
              border: "1px solid rgba(224,80,80,0.3)",
              borderRadius: 8,
              padding: "10px 14px",
            }}
          >
            {minQtyErrors.map((msg, i) => (
              <p
                key={i}
                style={{
                  color: "#e05050",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.78rem",
                  lineHeight: 1.6,
                }}
              >
                ⚠ {msg}
              </p>
            ))}
          </div>
        )}

        {error && (
          <p
            data-ocid="cart.checkout_error_state"
            style={{
              color: "#e05050",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8rem",
            }}
          >
            {error}
          </p>
        )}

        {isNotServiceable && (
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "rgba(224,100,80,0.9)",
              fontSize: "0.72rem",
              textAlign: "center",
            }}
          >
            Currently not serviceable — please enter a Hyderabad pincode
          </p>
        )}
        {!isNotServiceable &&
          pincodeValid !== true &&
          !pincodeValidating &&
          form.pincode.length > 0 && (
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "rgba(138,132,122,0.8)",
                fontSize: "0.72rem",
                textAlign: "center",
              }}
            >
              Enter a valid delivery pincode to place your order
            </p>
          )}

        {/* Sticky submit bar */}
        <div
          style={{
            position: "sticky",
            bottom: 0,
            paddingBottom: 8,
            paddingTop: 4,
            background: "rgba(6,17,13,0.97)",
          }}
        >
          <button
            type="submit"
            disabled={!canPlaceOrder}
            data-ocid="cart.place_order_button"
            className="w-full rounded-lg text-xs font-semibold tracking-[0.18em] uppercase"
            style={{
              minHeight: 52,
              background: canPlaceOrder ? "#C8A55B" : "rgba(200,165,91,0.3)",
              color: canPlaceOrder ? "#06110D" : "rgba(6,17,13,0.5)",
              fontFamily: "'Inter', sans-serif",
              cursor: canPlaceOrder ? "pointer" : "not-allowed",
              border: "none",
              marginTop: 8,
              transition: "background 0.2s ease, color 0.2s ease",
            }}
            title={
              isNotServiceable
                ? "Currently not serviceable"
                : canPlaceOrder
                  ? undefined
                  : "Enter a valid delivery pincode to place your order"
            }
          >
            {submitting ? "Placing Order…" : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    couponCode,
    couponDiscount,
    couponError,
    setCouponCode,
    getSubtotal,
  } = useCartStore();
  const applyCoupon = useApplyCoupon();

  const [couponInput, setCouponInput] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const subtotal = getSubtotal();
  // drawer shows estimated delivery before zone is known
  const drawerShipping =
    subtotal >= SHIPPING_THRESHOLD ? 0 : subtotal > 0 ? 49 : 0;
  const total = Math.max(0, subtotal - couponDiscount) + drawerShipping;

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponCode(couponInput.trim().toUpperCase());
    await applyCoupon(couponInput.trim().toUpperCase());
  };

  const handleOrderSuccess = () => {
    setOrderSuccess(true);
    clearCart();
    setShowCheckout(false);
    setTimeout(() => {
      setOrderSuccess(false);
      closeCart();
    }, 4000);
  };

  const scrollToMenu = () => {
    closeCart();
    setTimeout(() => {
      const el =
        document.getElementById("menu-section") ??
        document.getElementById("menu");
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 300);
  };

  return (
    <>
      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .cart-drawer-panel {
          animation: slide-in-right 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Backdrop */}
      {isOpen && (
        <div
          data-ocid="cart.backdrop"
          onClick={closeCart}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            zIndex: 49,
          }}
        />
      )}

      {/* Drawer */}
      {isOpen && (
        <div
          data-ocid="cart.drawer"
          className="cart-drawer-panel"
          style={{
            position: "fixed",
            right: 0,
            top: 0,
            height: "100%",
            width: "min(384px, 100vw)",
            maxWidth: "100vw",
            background: "#0A1511",
            boxShadow: "-8px 0 40px rgba(0,0,0,0.5)",
            zIndex: 50,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Checkout modal overlay */}
          {showCheckout && (
            <CheckoutModal
              onClose={() => setShowCheckout(false)}
              onSuccess={handleOrderSuccess}
            />
          )}

          {/* Header */}
          <div
            className="flex items-center justify-between flex-shrink-0"
            style={{
              padding: "16px 16px 12px",
              borderBottom: "1px solid rgba(200,165,91,0.15)",
            }}
          >
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B",
                fontSize: "1.5rem",
                fontWeight: 400,
                letterSpacing: "0.05em",
              }}
            >
              Your Cart
            </h2>
            <button
              type="button"
              onClick={closeCart}
              data-ocid="cart.close_button"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#8A847A",
                fontSize: 20,
              }}
              aria-label="Close cart"
            >
              ✕
            </button>
          </div>

          {/* Order success */}
          {orderSuccess && (
            <div
              data-ocid="cart.success_state"
              className="flex-1 flex flex-col items-center justify-center px-6 text-center"
            >
              <div style={{ fontSize: 48, marginBottom: 16 }}>🍪</div>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#C8A55B",
                  fontSize: "1.6rem",
                  fontWeight: 400,
                  marginBottom: 12,
                }}
              >
                Order Placed!
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "#8A847A",
                  fontSize: "0.85rem",
                  lineHeight: 1.7,
                }}
              >
                We'll reach out on WhatsApp to confirm your order. Fresh cookies
                incoming! 🎉
              </p>
            </div>
          )}

          {/* Empty state */}
          {!orderSuccess && items.length === 0 && (
            <div
              data-ocid="cart.empty_state"
              className="flex-1 flex flex-col items-center justify-center px-6 text-center"
            >
              <div style={{ fontSize: 52, marginBottom: 16, opacity: 0.5 }}>
                🛒
              </div>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#8A847A",
                  fontSize: "1.2rem",
                  marginBottom: 8,
                }}
              >
                Your cart is empty
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "rgba(138,132,122,0.6)",
                  fontSize: "0.8rem",
                  marginBottom: 20,
                }}
              >
                Add some cookies!
              </p>
              <button
                type="button"
                onClick={scrollToMenu}
                data-ocid="cart.empty_order_now_button"
                className="px-6 py-2.5 text-xs font-semibold tracking-widest uppercase rounded-lg transition-all"
                style={{
                  border: "1px solid #C8A55B",
                  background: "transparent",
                  color: "#C8A55B",
                  fontFamily: "'Inter', sans-serif",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "#C8A55B";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#06110D";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "#C8A55B";
                }}
              >
                Order Now
              </button>
            </div>
          )}

          {/* Items + coupon (scrollable) */}
          {!orderSuccess && items.length > 0 && (
            <div
              className="flex-1 overflow-y-auto"
              style={{ padding: "12px 16px" }}
            >
              {/* Items */}
              <div className="space-y-3 mb-6">
                {items.map((item, i) => (
                  <div
                    key={item.id}
                    data-ocid={`cart.item.${i + 1}`}
                    className="rounded-xl p-3"
                    style={{
                      background: "rgba(6,17,13,0.7)",
                      border: "1px solid rgba(200,165,91,0.12)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            color: "#F4EEE6",
                            fontSize: "1rem",
                          }}
                        >
                          {item.name}
                        </p>
                        {item.selections && (
                          <p
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              color: "#8A847A",
                              fontSize: "0.7rem",
                              marginTop: 2,
                            }}
                          >
                            Legend ×{item.selections.legendCount} · Nutella ×
                            {item.selections.nutellaCount}
                          </p>
                        )}
                        <p
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            color: "#C8A55B",
                            fontSize: "0.95rem",
                            marginTop: 2,
                          }}
                        >
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        data-ocid={`cart.remove_button.${i + 1}`}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "#8A847A",
                          fontSize: 14,
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "#e05050";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.color =
                            "#8A847A";
                        }}
                        aria-label="Remove item"
                      >
                        ✕
                      </button>
                    </div>
                    {/* Qty controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        data-ocid={`cart.qty_dec.${i + 1}`}
                        aria-label={`Decrease quantity of ${item.name}`}
                        style={{
                          width: 44,
                          height: 44,
                          border: "1px solid rgba(200,165,91,0.3)",
                          background: "none",
                          color: "#C8A55B",
                          borderRadius: 6,
                          cursor: "pointer",
                          fontSize: 18,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        −
                      </button>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          color: "#F4EEE6",
                          fontSize: "0.85rem",
                          minWidth: 24,
                          textAlign: "center",
                        }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        data-ocid={`cart.qty_inc.${i + 1}`}
                        aria-label={`Increase quantity of ${item.name}`}
                        style={{
                          width: 44,
                          height: 44,
                          border: "1px solid rgba(200,165,91,0.3)",
                          background: "none",
                          color: "#C8A55B",
                          borderRadius: 6,
                          cursor: "pointer",
                          fontSize: 18,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div
                className="rounded-xl p-4"
                style={{
                  background: "rgba(6,17,13,0.5)",
                  border: "1px solid rgba(200,165,91,0.12)",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "#8A847A",
                    fontSize: "0.72rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  Have a coupon?
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) =>
                      setCouponInput(e.target.value.toUpperCase())
                    }
                    placeholder="SUNDAY10"
                    data-ocid="cart.coupon_input"
                    style={{
                      flex: 1,
                      background: "#061108",
                      border: "1px solid rgba(200,165,91,0.25)",
                      color: "#F4EEE6",
                      fontFamily: "'Inter', sans-serif",
                      borderRadius: 8,
                      padding: "8px 12px",
                      outline: "none",
                      fontSize: "0.82rem",
                      letterSpacing: "0.06em",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "#C8A55B";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(200,165,91,0.25)";
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    data-ocid="cart.coupon_apply_button"
                    className="w-full sm:w-auto"
                    style={{
                      padding: "8px 14px",
                      background: "transparent",
                      border: "1px solid #C8A55B",
                      color: "#C8A55B",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.72rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      borderRadius: 8,
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    Apply
                  </button>
                </div>
                {couponCode && couponDiscount > 0 && (
                  <p
                    data-ocid="cart.coupon_success_state"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: "#86efac",
                      fontSize: "0.75rem",
                      marginTop: 6,
                    }}
                  >
                    ✓ {couponCode} applied — ₹{couponDiscount} off
                  </p>
                )}
                {couponError && (
                  <p
                    data-ocid="cart.coupon_error_state"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: "#e05050",
                      fontSize: "0.75rem",
                      marginTop: 6,
                    }}
                  >
                    {couponError}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Order summary */}
          {!orderSuccess && items.length > 0 && (
            <div
              className="flex-shrink-0"
              style={{
                padding: "12px 16px 16px",
                borderTop: "1px solid rgba(200,165,91,0.15)",
                background: "rgba(6,17,13,0.5)",
              }}
            >
              <div className="space-y-1.5 mb-4">
                <div
                  className="flex justify-between text-sm"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "#8A847A",
                  }}
                >
                  <span>Subtotal</span>
                  <span style={{ color: "#F4EEE6" }}>₹{subtotal}</span>
                </div>
                {couponDiscount > 0 && (
                  <div
                    className="flex justify-between text-sm"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: "#8A847A",
                    }}
                  >
                    <span>Coupon discount</span>
                    <span style={{ color: "#86efac" }}>−₹{couponDiscount}</span>
                  </div>
                )}
                <div
                  className="flex justify-between text-sm"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "#8A847A",
                  }}
                >
                  <span>Delivery</span>
                  <span>
                    {drawerShipping === 0 ? (
                      <span style={{ color: "#86efac" }}>FREE</span>
                    ) : (
                      `₹${drawerShipping}`
                    )}
                  </span>
                </div>
                <div
                  className="flex justify-between pt-2"
                  style={{
                    borderTop: "1px solid rgba(200,165,91,0.12)",
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#C8A55B",
                    fontSize: "1.25rem",
                    fontWeight: 600,
                  }}
                >
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: "rgba(138,132,122,0.7)",
                    fontSize: "0.68rem",
                    marginTop: 4,
                    letterSpacing: "0.04em",
                  }}
                >
                  {subtotal >= SHIPPING_THRESHOLD
                    ? "🎉 Free delivery applied"
                    : `Free delivery on orders ₹${SHIPPING_THRESHOLD}+`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCheckout(true)}
                data-ocid="cart.checkout_button"
                className="w-full rounded-lg text-xs font-semibold tracking-[0.18em] uppercase transition-all"
                style={{
                  background: "#C8A55B",
                  color: "#06110D",
                  fontFamily: "'Inter', sans-serif",
                  border: "none",
                  cursor: "pointer",
                  minHeight: 52,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "#D8B56C";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "#C8A55B";
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
