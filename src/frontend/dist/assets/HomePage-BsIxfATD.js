import { j as jsxRuntimeExports, r as reactExports, u as useQuery, a as useActor, c as createActor, b as useContentSettings } from "./index-CC9gGGVM.js";
import { u as useBackendActor } from "./backend-client-_MYQD9W9.js";
import { u as useCartStore, a as useApplyCoupon, S as StorefrontNavbar, b as StorefrontFooter } from "./StorefrontNavbar-C5qgkWIv.js";
import "./shopping-bag-CZO5pRze.js";
import "./x-kaafl6SB.js";
function AnnouncementBar() {
  const items = [
    "DELIVERY FROM ₹49",
    "FREE DELIVERY ABOVE ₹799",
    "HYDERABAD ONLY",
    "100% EGGLESS & VEGETARIAN"
  ];
  const repeated = [...items, ...items, ...items, ...items];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: { backgroundColor: "#1A2E1F", height: "36px" },
      className: "overflow-hidden flex items-center relative",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee-scroll 28s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      ` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex marquee-track whitespace-nowrap", children: repeated.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                color: "#C8A55B",
                fontSize: "10px",
                letterSpacing: "0.2em",
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                textTransform: "uppercase",
                padding: "0 24px"
              },
              children: item
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#C8A55B", opacity: 0.4, fontSize: "10px" }, children: "✦" })
        ] }, i)) })
      ]
    }
  );
}
const SHIPPING_THRESHOLD = 799;
const ZONE1_PINCODES = /* @__PURE__ */ new Set([500049, 500050, 500072, 500085, 500090]);
const ZONE2_PINCODES = /* @__PURE__ */ new Set([
  500016,
  500018,
  500032,
  500037,
  500038,
  500081,
  500084,
  500089
]);
const MIN_HYD_PINCODE = 500001;
const MAX_HYD_PINCODE = 500118;
function getDeliveryZone(pincode, subtotal) {
  const code = Number.parseInt(pincode, 10);
  if (Number.isNaN(code) || code < MIN_HYD_PINCODE || code > MAX_HYD_PINCODE) {
    return { serviceable: false, charge: 0, zone: null, free: false };
  }
  const zone = ZONE1_PINCODES.has(code) ? 1 : ZONE2_PINCODES.has(code) ? 2 : 3;
  const baseCharge = zone === 1 ? 49 : zone === 2 ? 79 : 99;
  const free = subtotal >= SHIPPING_THRESHOLD;
  return { serviceable: true, charge: free ? 0 : baseCharge, zone, free };
}
function CheckoutModal({
  onClose,
  onSuccess
}) {
  const { actor } = useBackendActor();
  const {
    items,
    getSubtotal,
    couponDiscount,
    couponCode,
    validateMinQuantities
  } = useCartStore();
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    phone: "",
    line1: "",
    city: "",
    pincode: ""
  });
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [minQtyErrors, setMinQtyErrors] = reactExports.useState([]);
  const [pincodeValidating, setPincodeValidating] = reactExports.useState(false);
  const [pincodeValid, setPincodeValid] = reactExports.useState(null);
  const pincodeDebounceRef = reactExports.useRef(null);
  const subtotal = getSubtotal();
  const zoneInfo = getDeliveryZone(form.pincode.trim(), subtotal);
  const shipping = zoneInfo.serviceable ? zoneInfo.charge : 0;
  const total = Math.max(0, subtotal - couponDiscount) + shipping;
  const handleChange = (field, val) => {
    setForm((f) => ({ ...f, [field]: val }));
    if (field === "pincode") {
      setPincodeValid(null);
      if (pincodeDebounceRef.current) clearTimeout(pincodeDebounceRef.current);
      const trimmed = val.trim();
      if (trimmed.length === 6) {
        pincodeDebounceRef.current = setTimeout(
          () => validatePincode(trimmed),
          400
        );
      }
    }
  };
  const validatePincode = reactExports.useCallback(
    async (code) => {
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
        setPincodeValid(localZone.serviceable);
      } finally {
        setPincodeValidating(false);
      }
    },
    [actor, subtotal]
  );
  const handlePincodeBlur = () => {
    const code = form.pincode.trim();
    if (code.length === 6 && pincodeValid === null && !pincodeValidating) {
      validatePincode(code);
    }
  };
  reactExports.useEffect(
    () => () => {
      if (pincodeDebounceRef.current) clearTimeout(pincodeDebounceRef.current);
    },
    []
  );
  const isNotServiceable = form.pincode.trim().length === 6 && !getDeliveryZone(form.pincode.trim(), subtotal).serviceable;
  const canPlaceOrder = pincodeValid === true && !submitting && !isNotServiceable;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMinQtyErrors([]);
    setError("");
    if (typeof validateMinQuantities === "function") {
      const violations = validateMinQuantities();
      if (violations.length > 0) {
        setMinQtyErrors(
          violations.map(
            (v) => `Minimum ${v.minQty} unit${v.minQty > 1 ? "s" : ""} required for ${v.name}`
          )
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
        "Currently not serviceable — please enter a valid Hyderabad pincode."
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
        qty: BigInt(item.quantity)
      }));
      const address = `${form.line1}, ${form.city} - ${currentPincode}`;
      const orderInput = {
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
          `Zone ${zoneCheck.zone} delivery`
        ].filter(Boolean).join(" | ")
      };
      await actor.createPublicOrder(orderInput);
      onSuccess();
    } catch {
      setError("Failed to place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  const inputStyle = {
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
    boxSizing: "border-box"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "cart.checkout_modal",
      style: {
        position: "absolute",
        inset: 0,
        background: "rgba(6,17,13,0.97)",
        zIndex: 10,
        overflowY: "auto",
        padding: "24px 20px",
        WebkitOverflowScrolling: "touch"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B",
                fontSize: "1.5rem",
                fontWeight: 400
              },
              children: "Your Details"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              "data-ocid": "cart.checkout_close_button",
              style: {
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#8A847A",
                fontSize: 20,
                minWidth: 44,
                minHeight: 44,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              "aria-label": "Close checkout",
              children: "✕"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
          [
            {
              key: "name",
              label: "Full Name",
              placeholder: "Riya Sharma",
              type: "text",
              autoComplete: "name"
            },
            {
              key: "email",
              label: "Email",
              placeholder: "riya@example.com",
              type: "email",
              autoComplete: "email"
            },
            {
              key: "phone",
              label: "Phone",
              placeholder: "+91 9000000000",
              type: "tel",
              autoComplete: "tel"
            },
            {
              key: "line1",
              label: "Address Line 1",
              placeholder: "Flat 4B, Banjara Hills",
              type: "text",
              autoComplete: "street-address"
            },
            {
              key: "city",
              label: "City",
              placeholder: "Hyderabad",
              type: "text",
              autoComplete: "address-level2"
            }
          ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: `checkout-${f.key}`,
                style: {
                  color: "#8A847A",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: 4
                },
                children: f.label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: `checkout-${f.key}`,
                type: f.type,
                required: true,
                placeholder: f.placeholder,
                autoComplete: f.autoComplete,
                value: form[f.key],
                onChange: (e) => handleChange(f.key, e.target.value),
                "data-ocid": `cart.checkout_${f.key}_input`,
                style: inputStyle,
                onFocus: (e) => {
                  e.target.style.borderColor = "#C8A55B";
                },
                onBlur: (e) => {
                  e.target.style.borderColor = "rgba(200,165,91,0.3)";
                }
              }
            )
          ] }, f.key)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "checkout-pincode",
                style: {
                  color: "#8A847A",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: 4
                },
                children: "Pincode"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "checkout-pincode",
                  type: "text",
                  inputMode: "numeric",
                  required: true,
                  maxLength: 6,
                  placeholder: "500034",
                  autoComplete: "postal-code",
                  value: form.pincode,
                  onChange: (e) => handleChange("pincode", e.target.value.replace(/\D/g, "")),
                  onBlur: handlePincodeBlur,
                  "data-ocid": "cart.checkout_pincode_input",
                  style: {
                    ...inputStyle,
                    border: `1px solid ${isNotServiceable ? "rgba(224,100,80,0.7)" : pincodeValid === true ? "rgba(74,222,128,0.5)" : "rgba(200,165,91,0.3)"}`,
                    paddingRight: 36
                  },
                  onFocus: (e) => {
                    e.target.style.borderColor = "#C8A55B";
                  }
                }
              ),
              (pincodeValidating || pincodeValid !== null) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    position: "absolute",
                    right: 10,
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontSize: "0.75rem",
                    pointerEvents: "none"
                  },
                  children: pincodeValidating ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#8A847A", letterSpacing: "0.05em" }, children: "⋯" }) : pincodeValid === true ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#4ade80" }, children: "✓" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#e06450" }, children: "✕" })
                }
              )
            ] }),
            pincodeValidating && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                "data-ocid": "cart.pincode_loading_state",
                style: {
                  fontFamily: "'Inter', sans-serif",
                  color: "#8A847A",
                  fontSize: "0.72rem",
                  marginTop: 5,
                  letterSpacing: "0.04em"
                },
                children: "Checking delivery availability…"
              }
            ),
            !pincodeValidating && pincodeValid === true && zoneInfo.serviceable && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                "data-ocid": "cart.pincode_success_state",
                style: {
                  fontFamily: "'Inter', sans-serif",
                  color: "#4ade80",
                  fontSize: "0.72rem",
                  marginTop: 5,
                  lineHeight: 1.6
                },
                children: [
                  "✓ Delivery available —",
                  " ",
                  zoneInfo.free ? /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: "#86efac" }, children: "FREE delivery 🎉" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Zone ",
                    zoneInfo.zone,
                    " · ₹",
                    zoneInfo.charge
                  ] })
                ]
              }
            ),
            !pincodeValidating && isNotServiceable && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                "data-ocid": "cart.pincode_error_state",
                style: {
                  fontFamily: "'Inter', sans-serif",
                  color: "#e06450",
                  fontSize: "0.72rem",
                  marginTop: 5,
                  lineHeight: 1.5
                },
                children: "Currently not serviceable. We deliver only within Hyderabad (pincodes 500001–500118)."
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-xl p-4 mt-2",
              style: {
                background: "rgba(200,165,91,0.06)",
                border: "1px solid rgba(200,165,91,0.15)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex justify-between text-sm mb-1",
                    style: { fontFamily: "'Inter', sans-serif", color: "#8A847A" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#F4EEE6" }, children: [
                        "₹",
                        subtotal
                      ] })
                    ]
                  }
                ),
                couponDiscount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex justify-between text-sm mb-1",
                    style: { fontFamily: "'Inter', sans-serif", color: "#8A847A" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Coupon" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#86efac" }, children: [
                        "−₹",
                        couponDiscount
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex justify-between text-sm mb-2",
                    style: { fontFamily: "'Inter', sans-serif", color: "#8A847A" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delivery" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: isNotServiceable ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#e06450", fontSize: "0.7rem" }, children: "Not serviceable" }) : zoneInfo.serviceable && zoneInfo.free ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#86efac", fontWeight: 600 }, children: "FREE" }) : zoneInfo.serviceable ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                        "₹",
                        zoneInfo.charge
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "rgba(138,132,122,0.6)" }, children: "— enter pincode" }) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex justify-between pt-2",
                    style: {
                      borderTop: "1px solid rgba(200,165,91,0.12)",
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#C8A55B",
                      fontSize: "1.1rem",
                      fontWeight: 600
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                        "₹",
                        total
                      ] })
                    ]
                  }
                )
              ]
            }
          ),
          minQtyErrors.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "cart.min_qty_error_state",
              style: {
                background: "rgba(224,80,80,0.08)",
                border: "1px solid rgba(224,80,80,0.3)",
                borderRadius: 8,
                padding: "10px 14px"
              },
              children: minQtyErrors.map((msg, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  style: {
                    color: "#e05050",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.78rem",
                    lineHeight: 1.6
                  },
                  children: [
                    "⚠ ",
                    msg
                  ]
                },
                i
              ))
            }
          ),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "cart.checkout_error_state",
              style: {
                color: "#e05050",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8rem"
              },
              children: error
            }
          ),
          isNotServiceable && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Inter', sans-serif",
                color: "rgba(224,100,80,0.9)",
                fontSize: "0.72rem",
                textAlign: "center"
              },
              children: "Currently not serviceable — please enter a Hyderabad pincode"
            }
          ),
          !isNotServiceable && pincodeValid !== true && !pincodeValidating && form.pincode.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Inter', sans-serif",
                color: "rgba(138,132,122,0.8)",
                fontSize: "0.72rem",
                textAlign: "center"
              },
              children: "Enter a valid delivery pincode to place your order"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                position: "sticky",
                bottom: 0,
                paddingBottom: 8,
                paddingTop: 4,
                background: "rgba(6,17,13,0.97)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: !canPlaceOrder,
                  "data-ocid": "cart.place_order_button",
                  className: "w-full rounded-lg text-xs font-semibold tracking-[0.18em] uppercase",
                  style: {
                    minHeight: 52,
                    background: canPlaceOrder ? "#C8A55B" : "rgba(200,165,91,0.3)",
                    color: canPlaceOrder ? "#06110D" : "rgba(6,17,13,0.5)",
                    fontFamily: "'Inter', sans-serif",
                    cursor: canPlaceOrder ? "pointer" : "not-allowed",
                    border: "none",
                    marginTop: 8,
                    transition: "background 0.2s ease, color 0.2s ease"
                  },
                  title: isNotServiceable ? "Currently not serviceable" : canPlaceOrder ? void 0 : "Enter a valid delivery pincode to place your order",
                  children: submitting ? "Placing Order…" : "Place Order"
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function CartDrawer() {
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
    getSubtotal
  } = useCartStore();
  const applyCoupon = useApplyCoupon();
  const [couponInput, setCouponInput] = reactExports.useState("");
  const [showCheckout, setShowCheckout] = reactExports.useState(false);
  const [orderSuccess, setOrderSuccess] = reactExports.useState(false);
  const subtotal = getSubtotal();
  const drawerShipping = subtotal >= SHIPPING_THRESHOLD ? 0 : subtotal > 0 ? 49 : 0;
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
    }, 4e3);
  };
  const scrollToMenu = () => {
    closeCart();
    setTimeout(() => {
      const el = document.getElementById("menu-section") ?? document.getElementById("menu");
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 300);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .cart-drawer-panel {
          animation: slide-in-right 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      ` }),
    isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "cart.backdrop",
        onClick: closeCart,
        style: {
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.6)",
          zIndex: 49
        }
      }
    ),
    isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "cart.drawer",
        className: "cart-drawer-panel",
        style: {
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
          overflow: "hidden"
        },
        children: [
          showCheckout && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckoutModal,
            {
              onClose: () => setShowCheckout(false),
              onSuccess: handleOrderSuccess
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between flex-shrink-0",
              style: {
                padding: "16px 16px 12px",
                borderBottom: "1px solid rgba(200,165,91,0.15)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    style: {
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#C8A55B",
                      fontSize: "1.5rem",
                      fontWeight: 400,
                      letterSpacing: "0.05em"
                    },
                    children: "Your Cart"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: closeCart,
                    "data-ocid": "cart.close_button",
                    style: {
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#8A847A",
                      fontSize: 20
                    },
                    "aria-label": "Close cart",
                    children: "✕"
                  }
                )
              ]
            }
          ),
          orderSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "cart.success_state",
              className: "flex-1 flex flex-col items-center justify-center px-6 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 48, marginBottom: 16 }, children: "🍪" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    style: {
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#C8A55B",
                      fontSize: "1.6rem",
                      fontWeight: 400,
                      marginBottom: 12
                    },
                    children: "Order Placed!"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontFamily: "'Inter', sans-serif",
                      color: "#8A847A",
                      fontSize: "0.85rem",
                      lineHeight: 1.7
                    },
                    children: "We'll reach out on WhatsApp to confirm your order. Fresh cookies incoming! 🎉"
                  }
                )
              ]
            }
          ),
          !orderSuccess && items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "cart.empty_state",
              className: "flex-1 flex flex-col items-center justify-center px-6 text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 52, marginBottom: 16, opacity: 0.5 }, children: "🛒" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#8A847A",
                      fontSize: "1.2rem",
                      marginBottom: 8
                    },
                    children: "Your cart is empty"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontFamily: "'Inter', sans-serif",
                      color: "rgba(138,132,122,0.6)",
                      fontSize: "0.8rem",
                      marginBottom: 20
                    },
                    children: "Add some cookies!"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: scrollToMenu,
                    "data-ocid": "cart.empty_order_now_button",
                    className: "px-6 py-2.5 text-xs font-semibold tracking-widest uppercase rounded-lg transition-all",
                    style: {
                      border: "1px solid #C8A55B",
                      background: "transparent",
                      color: "#C8A55B",
                      fontFamily: "'Inter', sans-serif",
                      cursor: "pointer"
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.background = "#C8A55B";
                      e.currentTarget.style.color = "#06110D";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#C8A55B";
                    },
                    children: "Order Now"
                  }
                )
              ]
            }
          ),
          !orderSuccess && items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex-1 overflow-y-auto",
              style: { padding: "12px 16px" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-6", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    "data-ocid": `cart.item.${i + 1}`,
                    className: "rounded-xl p-3",
                    style: {
                      background: "rgba(6,17,13,0.7)",
                      border: "1px solid rgba(200,165,91,0.12)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              style: {
                                fontFamily: "'Cormorant Garamond', serif",
                                color: "#F4EEE6",
                                fontSize: "1rem"
                              },
                              children: item.name
                            }
                          ),
                          item.selections && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              style: {
                                fontFamily: "'Inter', sans-serif",
                                color: "#8A847A",
                                fontSize: "0.7rem",
                                marginTop: 2
                              },
                              children: [
                                "Legend ×",
                                item.selections.legendCount,
                                " · Nutella ×",
                                item.selections.nutellaCount
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              style: {
                                fontFamily: "'Cormorant Garamond', serif",
                                color: "#C8A55B",
                                fontSize: "0.95rem",
                                marginTop: 2
                              },
                              children: [
                                "₹",
                                item.price * item.quantity
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => removeItem(item.id),
                            "data-ocid": `cart.remove_button.${i + 1}`,
                            style: {
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              color: "#8A847A",
                              fontSize: 14,
                              flexShrink: 0,
                              marginTop: 2
                            },
                            onMouseEnter: (e) => {
                              e.currentTarget.style.color = "#e05050";
                            },
                            onMouseLeave: (e) => {
                              e.currentTarget.style.color = "#8A847A";
                            },
                            "aria-label": "Remove item",
                            children: "✕"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQuantity(item.id, item.quantity - 1),
                            "data-ocid": `cart.qty_dec.${i + 1}`,
                            "aria-label": `Decrease quantity of ${item.name}`,
                            style: {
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
                              flexShrink: 0
                            },
                            children: "−"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: {
                              fontFamily: "'Inter', sans-serif",
                              color: "#F4EEE6",
                              fontSize: "0.85rem",
                              minWidth: 24,
                              textAlign: "center"
                            },
                            children: item.quantity
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateQuantity(item.id, item.quantity + 1),
                            "data-ocid": `cart.qty_inc.${i + 1}`,
                            "aria-label": `Increase quantity of ${item.name}`,
                            style: {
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
                              flexShrink: 0
                            },
                            children: "+"
                          }
                        )
                      ] })
                    ]
                  },
                  item.id
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl p-4",
                    style: {
                      background: "rgba(6,17,13,0.5)",
                      border: "1px solid rgba(200,165,91,0.12)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          style: {
                            fontFamily: "'Inter', sans-serif",
                            color: "#8A847A",
                            fontSize: "0.72rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            marginBottom: 8
                          },
                          children: "Have a coupon?"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: "text",
                            value: couponInput,
                            onChange: (e) => setCouponInput(e.target.value.toUpperCase()),
                            placeholder: "SUNDAY10",
                            "data-ocid": "cart.coupon_input",
                            style: {
                              flex: 1,
                              background: "#061108",
                              border: "1px solid rgba(200,165,91,0.25)",
                              color: "#F4EEE6",
                              fontFamily: "'Inter', sans-serif",
                              borderRadius: 8,
                              padding: "8px 12px",
                              outline: "none",
                              fontSize: "0.82rem",
                              letterSpacing: "0.06em"
                            },
                            onFocus: (e) => {
                              e.target.style.borderColor = "#C8A55B";
                            },
                            onBlur: (e) => {
                              e.target.style.borderColor = "rgba(200,165,91,0.25)";
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: handleApplyCoupon,
                            "data-ocid": "cart.coupon_apply_button",
                            className: "w-full sm:w-auto",
                            style: {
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
                              flexShrink: 0
                            },
                            children: "Apply"
                          }
                        )
                      ] }),
                      couponCode && couponDiscount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          "data-ocid": "cart.coupon_success_state",
                          style: {
                            fontFamily: "'Inter', sans-serif",
                            color: "#86efac",
                            fontSize: "0.75rem",
                            marginTop: 6
                          },
                          children: [
                            "✓ ",
                            couponCode,
                            " applied — ₹",
                            couponDiscount,
                            " off"
                          ]
                        }
                      ),
                      couponError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          "data-ocid": "cart.coupon_error_state",
                          style: {
                            fontFamily: "'Inter', sans-serif",
                            color: "#e05050",
                            fontSize: "0.75rem",
                            marginTop: 6
                          },
                          children: couponError
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          !orderSuccess && items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex-shrink-0",
              style: {
                padding: "12px 16px 16px",
                borderTop: "1px solid rgba(200,165,91,0.15)",
                background: "rgba(6,17,13,0.5)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between text-sm",
                      style: {
                        fontFamily: "'Inter', sans-serif",
                        color: "#8A847A"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#F4EEE6" }, children: [
                          "₹",
                          subtotal
                        ] })
                      ]
                    }
                  ),
                  couponDiscount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between text-sm",
                      style: {
                        fontFamily: "'Inter', sans-serif",
                        color: "#8A847A"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Coupon discount" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#86efac" }, children: [
                          "−₹",
                          couponDiscount
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between text-sm",
                      style: {
                        fontFamily: "'Inter', sans-serif",
                        color: "#8A847A"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delivery" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: drawerShipping === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#86efac" }, children: "FREE" }) : `₹${drawerShipping}` })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex justify-between pt-2",
                      style: {
                        borderTop: "1px solid rgba(200,165,91,0.12)",
                        fontFamily: "'Cormorant Garamond', serif",
                        color: "#C8A55B",
                        fontSize: "1.25rem",
                        fontWeight: 600
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          "₹",
                          total
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontFamily: "'Inter', sans-serif",
                        color: "rgba(138,132,122,0.7)",
                        fontSize: "0.68rem",
                        marginTop: 4,
                        letterSpacing: "0.04em"
                      },
                      children: subtotal >= SHIPPING_THRESHOLD ? "🎉 Free delivery applied" : `Free delivery on orders ₹${SHIPPING_THRESHOLD}+`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowCheckout(true),
                    "data-ocid": "cart.checkout_button",
                    className: "w-full rounded-lg text-xs font-semibold tracking-[0.18em] uppercase transition-all",
                    style: {
                      background: "#C8A55B",
                      color: "#06110D",
                      fontFamily: "'Inter', sans-serif",
                      border: "none",
                      cursor: "pointer",
                      minHeight: 52
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.background = "#D8B56C";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.background = "#C8A55B";
                    },
                    children: "Proceed to Checkout"
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
const craftFeatures = [
  {
    title: "Browned Butter",
    desc: "We brown every gram of butter until it smells of toffee and hazelnuts."
  },
  {
    title: "24-Hour Cold Rest",
    desc: "The dough rests for 24 hours for deeper flavour and fudgy texture."
  },
  {
    title: "Premium Chocolate",
    desc: "70% dark chocolate hand-chopped into uneven chunks."
  },
  {
    title: "100% Eggless",
    desc: "Specialized eggless recipe for softer texture."
  }
];
function CookieArt() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-[420px] flex items-center justify-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute rounded-full",
        style: {
          width: 340,
          height: 340,
          background: "radial-gradient(circle at 38% 35%, #5c3418 0%, #3a1e0c 45%, #1e0e05 100%)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.7), inset 0 -8px 32px rgba(200,165,91,0.06)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute rounded-full",
        style: {
          width: 344,
          height: 344,
          background: "transparent",
          border: "1.5px solid rgba(200,165,91,0.18)"
        }
      }
    ),
    [0, 60, 120, 180, 240, 300].map((deg) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute",
        style: {
          width: 2,
          height: 40,
          background: "linear-gradient(to bottom, transparent, rgba(200,165,91,0.15), transparent)",
          transform: `rotate(${deg}deg) translateY(-120px)`,
          transformOrigin: "center 120px"
        }
      },
      deg
    )),
    [
      { top: "28%", left: "28%", w: 38, h: 28, rotate: 18 },
      { top: "52%", left: "20%", w: 28, h: 22, rotate: -12 },
      { top: "38%", left: "56%", w: 44, h: 30, rotate: 8 },
      { top: "62%", left: "50%", w: 32, h: 24, rotate: -22 },
      { top: "22%", left: "50%", w: 26, h: 20, rotate: 30 },
      { top: "68%", left: "34%", w: 36, h: 26, rotate: -5 }
    ].map(({ top, left, w, h, rotate }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute",
        style: {
          top,
          left,
          width: w,
          height: h,
          transform: `rotate(${rotate}deg)`,
          background: "linear-gradient(135deg, #2d1508 0%, #1a0c04 60%, #3d2010 100%)",
          borderRadius: 4,
          boxShadow: "0 2px 8px rgba(0,0,0,0.6)"
        }
      },
      i
    )),
    [
      { top: "32%", left: "40%", size: 8 },
      { top: "55%", left: "60%", size: 6 },
      { top: "45%", left: "30%", size: 7 }
    ].map(({ top, left, size }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute rounded-full",
        style: {
          top,
          left,
          width: size,
          height: size,
          background: "radial-gradient(circle, rgba(200,165,91,0.7) 0%, rgba(200,165,91,0.1) 100%)"
        }
      },
      i
    ))
  ] });
}
function CraftSection() {
  const sectionRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("section-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "craft",
      ref: sectionRef,
      className: "section-reveal py-16 md:py-24",
      style: { background: "#0A1511" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-center text-xs uppercase tracking-[0.3em] mb-4",
            style: { color: "#C8A55B" },
            children: "The Craft"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-center text-4xl md:text-6xl mb-16 font-normal",
            style: {
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F4EEE6",
              lineHeight: 1.15
            },
            children: "Why Our Cookies Taste Different"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CookieArt, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: craftFeatures.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex gap-5 items-start",
              style: {
                transitionDelay: `${i * 120}ms`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "flex-shrink-0 text-sm font-mono mt-1",
                    style: {
                      color: "#C8A55B",
                      minWidth: 28,
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.1rem",
                      letterSpacing: "0.05em"
                    },
                    children: [
                      "0",
                      i + 1
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-shrink-0 w-px self-stretch",
                    style: { background: "rgba(200,165,91,0.35)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: "text-xl md:text-2xl font-normal mb-1",
                      style: {
                        fontFamily: "'Cormorant Garamond', serif",
                        color: "#C8A55B"
                      },
                      children: f.title
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm leading-relaxed",
                      style: {
                        color: "#8A847A",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: f.desc
                    }
                  )
                ] })
              ]
            },
            f.title
          )) })
        ] })
      ] })
    }
  );
}
function FounderSection() {
  const sectionRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("section-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "our-story",
      ref: sectionRef,
      className: "section-reveal py-12 pb-6 md:py-20 md:pb-16",
      style: { background: "#06110D" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs uppercase tracking-[0.35em] mb-6",
            style: { color: "#C8A55B", fontFamily: "'Inter', sans-serif" },
            children: "Our Story"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-5xl md:text-7xl font-normal mb-10",
            style: {
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F4EEE6",
              lineHeight: 1.1
            },
            children: "Made in Hyderabad, with love."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-16 h-px mx-auto mb-10",
            style: { background: "rgba(200,165,91,0.4)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-base md:text-lg leading-loose max-w-prose mx-auto mb-16",
            style: {
              color: "#8A847A",
              fontFamily: "'Inter', sans-serif",
              lineHeight: 2
            },
            children: "Started as an obsession to create the perfect chocolate chip cookie in Hyderabad. Small batches. Fresh baking. No preservatives. Premium ingredients. Every cookie handmade with care."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-20 h-20 rounded-full flex-shrink-0",
              style: {
                background: "radial-gradient(circle at 38% 32%, #8a5c30 0%, #5a3318 50%, #2e1a0a 100%)",
                boxShadow: "0 8px 32px rgba(200,165,91,0.15), 0 0 0 2px rgba(200,165,91,0.2)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-3xl italic font-normal",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B"
              },
              children: "Vishnu"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs uppercase tracking-[0.3em]",
              style: {
                color: "#4A3728",
                fontFamily: "'Inter', sans-serif"
              },
              children: "Founder, Sundays Hyderabad"
            }
          )
        ] })
      ] })
    }
  );
}
function smoothScrollToMenu() {
  const el = document.getElementById("menu-section");
  if (!el) return;
  const offset = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
function HeroSection() {
  const [visible, setVisible] = reactExports.useState(false);
  const openCart = useCartStore((s) => s.openCart);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "hero",
      style: {
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      },
      "data-ocid": "storefront.hero_section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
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
      ` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "hero-bg",
            style: {
              position: "absolute",
              inset: "-8%",
              background: "radial-gradient(ellipse at 60% 40%, #3D1A0A 0%, #2A1205 30%, #1A2E1F 70%, #1A2E1F 100%)",
              zIndex: 0
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.07'/%3E%3C/svg%3E")`,
              zIndex: 1,
              opacity: 0.5,
              pointerEvents: "none"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at center, rgba(61,26,10,0.35) 0%, rgba(26,46,31,0.75) 60%, rgba(26,46,31,0.9) 100%)",
              zIndex: 1
            }
          }
        ),
        visible && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 2,
              textAlign: "center",
              padding: "0 24px",
              maxWidth: "700px"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "fade-up-1",
                  style: {
                    color: "#C8A55B",
                    fontSize: "10px",
                    letterSpacing: "0.35em",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    textTransform: "uppercase",
                    marginBottom: "20px"
                  },
                  children: "Hyderabad's Handcrafted Cookie"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h1",
                {
                  className: "fade-up-2",
                  style: {
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(80px, 14vw, 148px)",
                    fontWeight: 300,
                    fontStyle: "italic",
                    color: "#F4EEE6",
                    lineHeight: 0.92,
                    marginBottom: "24px",
                    letterSpacing: "-0.01em"
                  },
                  children: "Sundays"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "fade-up-3",
                  style: {
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(18px, 2.5vw, 24px)",
                    fontStyle: "italic",
                    fontWeight: 400,
                    color: "rgba(244,238,230,0.72)",
                    marginBottom: "44px",
                    letterSpacing: "0.02em"
                  },
                  children: "Calories don't count on Sundays."
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "fade-up-4",
                  style: {
                    display: "flex",
                    gap: "16px",
                    justifyContent: "center",
                    flexWrap: "wrap"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "hero-cta-primary",
                        onClick: openCart,
                        "data-ocid": "storefront.hero_order_now_button",
                        children: "Order Now"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "hero-cta-menu",
                        onClick: smoothScrollToMenu,
                        "data-ocid": "storefront.hero_see_menu_button",
                        children: "See the Menu"
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const steps = [
  {
    num: "01",
    title: "Pick Your Pack",
    desc: "Choose a 3-cookie or 6-cookie mix. Build your perfect selection."
  },
  {
    num: "02",
    title: "Fill Your Details",
    desc: "Enter your delivery address and contact info. Takes under a minute."
  },
  {
    num: "03",
    title: "Receive & Enjoy",
    desc: "We bake fresh and deliver right to your door. Warm cookies, cozy evenings."
  }
];
function HowItWorksSection() {
  const sectionRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("section-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "how-it-works",
      ref: sectionRef,
      className: "section-reveal py-16 md:py-24",
      style: { background: "#06110D" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-center text-xs uppercase tracking-[0.35em] mb-4",
            style: { color: "#C8A55B", fontFamily: "'Inter', sans-serif" },
            children: "The Process"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-center text-4xl md:text-6xl font-normal mb-16",
            style: {
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F4EEE6",
              lineHeight: 1.15
            },
            children: "Three Steps to Cookie Bliss"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-3 gap-6 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "hidden md:block absolute top-1/2 left-[16.67%] right-[16.67%] h-px -translate-y-1/2 pointer-events-none",
              style: { background: "rgba(200,165,91,0.18)" }
            }
          ),
          steps.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `how.step.${i + 1}`,
              className: "relative overflow-hidden rounded-2xl p-8 flex flex-col",
              style: {
                background: "#0A1511",
                border: "1px solid rgba(200,165,91,0.22)",
                transitionDelay: `${i * 120}ms`,
                transition: "box-shadow 0.3s ease, transform 0.3s ease"
              },
              onMouseEnter: (e) => {
                e.currentTarget.style.boxShadow = "0 0 32px rgba(200,165,91,0.15), inset 0 0 0 1px rgba(200,165,91,0.35)";
                e.currentTarget.style.transform = "translateY(-4px)";
              },
              onMouseLeave: (e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "absolute -bottom-4 -right-2 font-bold pointer-events-none select-none leading-none",
                    style: {
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "7rem",
                      color: "rgba(200,165,91,0.07)",
                      lineHeight: 1
                    },
                    children: step.num
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "text-xs tracking-[0.2em] uppercase mb-6 block",
                    style: {
                      fontFamily: "'Inter', sans-serif",
                      color: "rgba(200,165,91,0.6)"
                    },
                    children: [
                      "Step ",
                      step.num
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-2xl md:text-3xl font-normal mb-3 relative z-10",
                    style: {
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#C8A55B"
                    },
                    children: step.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm leading-relaxed relative z-10",
                    style: {
                      color: "rgba(244,238,230,0.65)",
                      fontFamily: "'Inter', sans-serif"
                    },
                    children: step.desc
                  }
                )
              ]
            },
            step.num
          ))
        ] })
      ] })
    }
  );
}
function CoffeeCookieArt() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-[280px] flex items-center justify-center select-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute rounded-full",
        style: {
          width: 260,
          height: 260,
          background: "radial-gradient(circle at 50% 60%, #f0e4cc 0%, #e8d5b0 60%, #dcc99a 100%)",
          boxShadow: "0 20px 60px rgba(180,140,80,0.18)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute rounded-full",
        style: {
          width: 90,
          height: 90,
          left: "calc(50% - 80px)",
          top: "calc(50% - 45px)",
          background: "radial-gradient(circle at 40% 40%, #7a5230 0%, #4a2e14 70%, #2e1a08 100%)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.18)"
        }
      }
    ),
    [0, 8, -8].map((x, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute",
        style: {
          width: 2,
          height: 18,
          left: `calc(50% - 80px + ${38 + x}px)`,
          top: "calc(50% - 68px)",
          background: "linear-gradient(to top, rgba(120,80,40,0.35), transparent)",
          borderRadius: 2
        }
      },
      i
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute rounded-full",
        style: {
          width: 80,
          height: 78,
          left: "calc(50% + 18px)",
          top: "calc(50% - 36px)",
          background: "radial-gradient(circle at 38% 38%, #6b3c1a 0%, #3e1f0a 60%, #1e0d04 100%)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.22)",
          border: "1.5px solid rgba(200,165,91,0.12)"
        }
      }
    ),
    [
      { l: "calc(50% + 30px)", t: "calc(50% - 24px)", w: 12, h: 9 },
      { l: "calc(50% + 52px)", t: "calc(50% - 10px)", w: 10, h: 8 },
      { l: "calc(50% + 24px)", t: "calc(50% + 4px)", w: 14, h: 10 }
    ].map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute",
        style: {
          left: c.l,
          top: c.t,
          width: c.w,
          height: c.h,
          background: "#1a0a04",
          borderRadius: 2,
          transform: `rotate(${i * 15 - 10}deg)`
        }
      },
      i
    ))
  ] });
}
function LifestyleSection() {
  const sectionRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("section-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "lifestyle",
      ref: sectionRef,
      className: "section-reveal py-16 md:py-24",
      style: { background: "#06110D" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs uppercase tracking-[0.35em] mb-6",
            style: { color: "#C8A55B", fontFamily: "'Inter', sans-serif" },
            children: "Sunday Feeling"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-5xl md:text-7xl font-normal mb-10",
            style: {
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F4EEE6",
              lineHeight: 1.1
            },
            children: "The Sunday Afternoon Slowdown"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "my-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CoffeeCookieArt, {}) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "blockquote",
          {
            className: "text-2xl md:text-3xl italic font-normal mb-12 mx-auto max-w-2xl",
            style: {
              fontFamily: "'Cormorant Garamond', serif",
              color: "rgba(244,238,230,0.8)",
              lineHeight: 1.5
            },
            children: "“We don’t just bake cookies. We curate a moment.”"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center justify-center gap-4", children: ["100% Handcrafted", "Baked to Order"].map((pill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "px-6 py-2.5 rounded-full text-sm font-medium tracking-wide",
            style: {
              background: "#C8A55B",
              color: "#06110D",
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.05em"
            },
            children: pill
          },
          pill
        )) })
      ] })
    }
  );
}
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        background: "#0A1511",
        border: "1px solid rgba(200,165,91,0.12)",
        borderRadius: 24,
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              height: 260,
              background: "linear-gradient(90deg, #0d1f18 25%, #152b22 50%, #0d1f18 75%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.6s infinite"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "20px 20px 24px" }, children: [72, "65%", "90%", "70%", 60].map((w, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              width: w,
              height: i === 0 ? 22 : i === 1 ? 28 : i === 4 ? 26 : 14,
              borderRadius: i === 0 ? 99 : 6,
              background: "linear-gradient(90deg, #0d1f18 25%, #152b22 50%, #0d1f18 75%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.6s infinite",
              marginBottom: i === 4 ? 0 : 10
            }
          },
          i
        )) })
      ]
    }
  );
}
function MenuItemCard({ product }) {
  var _a, _b;
  const [hovered, setHovered] = reactExports.useState(false);
  const [showSecond, setShowSecond] = reactExports.useState(false);
  const enabledPacks = ((_a = product.packVariants) == null ? void 0 : _a.filter((p) => p.isEnabled)) ?? [];
  const hasPacks = enabledPacks.length > 0;
  const [selectedPack, setSelectedPack] = reactExports.useState(
    hasPacks ? enabledPacks[0] : null
  );
  const [quantity, setQuantity] = reactExports.useState(
    product.minQty && product.minQty > 1 ? product.minQty : 1
  );
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const mainImage = product.featuredImage || ((_b = product.images) == null ? void 0 : _b[0]) || "/assets/images/placeholder.svg";
  const secondImage = product.secondImage ?? null;
  const hasSecond = !!secondImage;
  const displayedPrice = selectedPack ? selectedPack.price : product.price;
  const handleAdd = () => {
    addItem({
      id: `${product.id}-${(selectedPack == null ? void 0 : selectedPack.id) ?? "base"}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: displayedPrice,
      quantity,
      minQty: product.minQty,
      selectedPackVariant: selectedPack ? {
        id: selectedPack.id,
        name: selectedPack.name,
        price: selectedPack.price
      } : void 0
    });
    openCart();
  };
  const handleImageToggle = () => {
    if (hasSecond) setShowSecond((v) => !v);
  };
  const incQty = () => setQuantity((q) => q + 1);
  const decQty = () => setQuantity((q) => {
    const next = q - 1;
    const min = product.minQty && product.minQty > 1 ? product.minQty : 1;
    return next < min ? min : next;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "menu.item.card",
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        background: "#0A1511",
        border: `1px solid ${hovered ? "rgba(200,165,91,0.55)" : "rgba(200,165,91,0.15)"}`,
        borderRadius: 24,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 16px 48px rgba(200,165,91,0.12), 0 4px 20px rgba(0,0,0,0.5)" : "0 4px 14px rgba(0,0,0,0.3)",
        cursor: "pointer"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              position: "relative",
              overflow: "hidden",
              cursor: hasSecond ? "pointer" : "default",
              height: 260
            },
            onClick: handleImageToggle,
            "aria-label": hasSecond ? "Toggle product image" : void 0,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: mainImage,
                  alt: product.name,
                  loading: "lazy",
                  style: {
                    width: "100%",
                    height: 260,
                    objectFit: "cover",
                    display: "block",
                    position: "absolute",
                    inset: 0,
                    transition: "opacity 0.35s ease, transform 0.5s ease",
                    opacity: showSecond ? 0 : 1,
                    transform: hovered ? "scale(1.05)" : "scale(1)"
                  },
                  onError: (e) => {
                    e.currentTarget.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              hasSecond && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: secondImage,
                  alt: `${product.name} alternate`,
                  loading: "lazy",
                  style: {
                    width: "100%",
                    height: 260,
                    objectFit: "cover",
                    display: "block",
                    position: "absolute",
                    inset: 0,
                    transition: "opacity 0.35s ease, transform 0.5s ease",
                    opacity: showSecond ? 1 : 0,
                    transform: hovered ? "scale(1.05)" : "scale(1)"
                  },
                  onError: (e) => {
                    e.currentTarget.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              product.isBestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  "data-ocid": "menu.item.rating_badge",
                  style: {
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
                    zIndex: 2
                  },
                  children: "★ Bestseller"
                }
              ),
              product.isFeatured && !product.isBestseller && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  "data-ocid": "menu.item.featured_badge",
                  style: {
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
                    zIndex: 2
                  },
                  children: "Featured"
                }
              ),
              product.isEggless && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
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
                    zIndex: 2
                  },
                  children: "Eggless"
                }
              )
            ]
          }
        ),
        hasSecond && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              display: "flex",
              justifyContent: "center",
              gap: 6,
              padding: "8px 0 0",
              background: "#0A1511"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: !showSecond ? "#D4AF37" : "rgba(200,165,91,0.25)",
                    transition: "background 0.25s"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  style: {
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: showSecond ? "#D4AF37" : "rgba(200,165,91,0.25)",
                    transition: "background 0.25s"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              padding: hasSecond ? "12px 20px 20px" : "20px 20px 24px",
              display: "flex",
              flexDirection: "column",
              flex: 1
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  style: {
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#F4EEE6",
                    fontSize: "1.45rem",
                    fontWeight: 400,
                    lineHeight: 1.2,
                    marginBottom: 6
                  },
                  children: product.name
                }
              ),
              product.description && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  style: {
                    fontFamily: "'Inter', sans-serif",
                    color: "#8A847A",
                    fontSize: "0.8rem",
                    lineHeight: 1.6,
                    marginBottom: 14,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden"
                  },
                  children: product.description
                }
              ),
              product.minQty && product.minQty > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  style: {
                    fontFamily: "'Inter', sans-serif",
                    color: "rgba(200,165,91,0.65)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.06em",
                    marginBottom: 10
                  },
                  children: [
                    "Min. order: ",
                    product.minQty
                  ]
                }
              ),
              hasPacks && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 12, marginBottom: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontFamily: "'Inter', sans-serif",
                      color: "#C8A55B",
                      fontSize: "0.7rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: 8,
                      fontWeight: 600
                    },
                    children: "Pack Size"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8
                    },
                    children: enabledPacks.map((pv) => {
                      const isSelected = (selectedPack == null ? void 0 : selectedPack.id) === pv.id;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setSelectedPack(pv);
                            setQuantity(
                              product.minQty && product.minQty > 1 ? product.minQty : 1
                            );
                          },
                          "data-ocid": `menu.item.pack_button.${pv.id}`,
                          style: {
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
                            boxShadow: isSelected ? "0 0 16px rgba(200,165,91,0.45)" : "none"
                          },
                          onMouseEnter: (e) => {
                            if (!isSelected) {
                              const b = e.currentTarget;
                              b.style.background = "rgba(200,165,91,0.12)";
                            }
                          },
                          onMouseLeave: (e) => {
                            if (!isSelected) {
                              const b = e.currentTarget;
                              b.style.background = "transparent";
                            }
                          },
                          children: pv.name
                        },
                        pv.id
                      );
                    })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 14
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        style: {
                          fontFamily: "'Inter', sans-serif",
                          color: "#C8A55B",
                          fontSize: "0.7rem",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          fontWeight: 600,
                          marginRight: 4
                        },
                        children: "Quantity"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: decQty,
                        "aria-label": "Decrease quantity",
                        style: {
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
                          transition: "all 0.2s ease"
                        },
                        children: "−"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        style: {
                          fontFamily: "'Inter', sans-serif",
                          color: "#F4EEE6",
                          fontSize: "0.95rem",
                          fontWeight: 600,
                          minWidth: 28,
                          textAlign: "center"
                        },
                        children: quantity
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: incQty,
                        "aria-label": "Increase quantity",
                        style: {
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
                          transition: "all 0.2s ease"
                        },
                        children: "+"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    marginTop: "auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          style: {
                            fontFamily: "'Cormorant Garamond', serif",
                            color: "#D4AF37",
                            fontSize: "1.5rem",
                            fontWeight: 600
                          },
                          children: [
                            "₹",
                            displayedPrice
                          ]
                        }
                      ),
                      (selectedPack == null ? void 0 : selectedPack.compareAtPrice) && selectedPack.compareAtPrice > selectedPack.price && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          style: {
                            fontFamily: "'Inter', sans-serif",
                            color: "rgba(138,132,122,0.55)",
                            fontSize: "0.78rem",
                            textDecoration: "line-through",
                            marginLeft: 8
                          },
                          children: [
                            "₹",
                            selectedPack.compareAtPrice
                          ]
                        }
                      ),
                      !selectedPack && product.salePrice && product.basePrice > product.price && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          style: {
                            fontFamily: "'Inter', sans-serif",
                            color: "rgba(138,132,122,0.55)",
                            fontSize: "0.78rem",
                            textDecoration: "line-through",
                            marginLeft: 8
                          },
                          children: [
                            "₹",
                            product.basePrice
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: handleAdd,
                        "data-ocid": "menu.item.add_button",
                        "aria-label": `Add ${product.name} to cart`,
                        style: {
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
                          transition: "background 0.25s, border-color 0.25s, color 0.25s, box-shadow 0.25s",
                          boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
                        },
                        onMouseEnter: (e) => {
                          const b = e.currentTarget;
                          b.style.background = "#D4AF37";
                          b.style.borderColor = "#D4AF37";
                          b.style.color = "#06110D";
                          b.style.boxShadow = "0 0 20px rgba(212,175,55,0.55)";
                        },
                        onMouseLeave: (e) => {
                          const b = e.currentTarget;
                          b.style.background = "#06110D";
                          b.style.borderColor = "#C8A55B";
                          b.style.color = "#C8A55B";
                          b.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "svg",
                          {
                            width: "18",
                            height: "18",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "21", r: "1" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "20", cy: "21", r: "1" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" })
                            ]
                          }
                        )
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function DynamicMenuGrid({
  products,
  loading
}) {
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "menu.loading_state",
        className: "grid gap-6",
        style: { gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {})
        ]
      }
    );
  }
  if (products.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "menu.empty_state",
        style: {
          textAlign: "center",
          padding: "64px 24px",
          border: "1px solid rgba(200,165,91,0.18)",
          borderRadius: 20,
          background: "rgba(10,21,17,0.6)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B",
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 400,
                fontStyle: "italic",
                marginBottom: 12,
                letterSpacing: "0.02em"
              },
              children: "Coming soon..."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Inter', sans-serif",
                color: "#8A847A",
                fontSize: "0.9rem",
                letterSpacing: "0.04em",
                lineHeight: 1.7
              },
              children: "Our menu is being crafted. Check back soon."
            }
          )
        ]
      }
    );
  }
  const sorted = [...products].sort(
    (a, b) => a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "menu.list",
      className: "grid gap-6",
      style: { gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" },
      children: sorted.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": `menu.item.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { product: p }) }, p.id))
    }
  );
}
function ProductShowcase({
  products,
  loading = false
}) {
  !loading && products.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      id: "menu-section",
      "data-ocid": "product_showcase.section",
      style: {
        background: "#06110D",
        padding: "60px 0 0 0",
        scrollMarginTop: 80
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { maxWidth: 1200, margin: "0 auto", padding: "0 24px" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Inter', sans-serif",
                color: "#C8A55B",
                fontSize: "0.68rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                marginBottom: 12
              },
              children: "Our Menu"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#F4EEE6",
                fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
                fontWeight: 400,
                lineHeight: 1.05,
                marginBottom: 16
              },
              children: "Pick. Mix. Devour."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Inter', sans-serif",
                color: "#8A847A",
                fontSize: "0.9rem",
                letterSpacing: "0.04em",
                marginBottom: 24,
                maxWidth: 520,
                margin: "0 auto 24px"
              },
              children: "Choose your big-cookie mix, or add bite-size chocolate chip boxes for sharing and gifting."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              "data-ocid": "product_showcase.fresh_badge",
              className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium",
              style: {
                background: "rgba(200,165,91,0.08)",
                border: "1px solid rgba(200,165,91,0.2)",
                color: "#C8A55B",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.06em"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "rounded-full",
                    style: {
                      width: 6,
                      height: 6,
                      background: "#22c55e",
                      display: "inline-block"
                    }
                  }
                ),
                "Batch: Baked Fresh Today"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DynamicMenuGrid, { products, loading })
      ] })
    }
  );
}
if (typeof document !== "undefined" && !document.getElementById("sundays-shimmer")) {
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
function useAct() {
  return useActor(createActor);
}
function mapProduct(p) {
  return {
    id: p.id.toString(),
    name: p.name,
    slug: p.slug,
    description: p.description,
    category: "Menu",
    categoryId: p.categoryId.toString(),
    images: p.images,
    featuredImage: p.featuredImage,
    price: p.salePrice > 0 ? p.salePrice : p.basePrice,
    basePrice: p.basePrice,
    salePrice: p.salePrice > 0 ? p.salePrice : void 0,
    gst: p.gst,
    stock: Number(p.stock),
    isEggless: p.tags.some((t) => t.toLowerCase().includes("eggless")),
    isBestseller: p.tags.some((t) => t.toLowerCase().includes("bestseller")),
    isActive: p.isActive,
    isFeatured: p.tags.some((t) => t.toLowerCase().includes("featured")),
    tags: p.tags,
    // secondImage: if featuredImage is set, secondary is images[0]; otherwise secondary is images[1]
    secondImage: p.featuredImage ? p.images.length > 0 ? p.images[0] : void 0 : p.images.length > 1 ? p.images[1] : void 0,
    minQty: Number(p.minQty) > 1 ? Number(p.minQty) : void 0
  };
}
function mapReview(r) {
  return {
    id: r.id.toString(),
    customerName: r.customerName,
    productId: r.productId.toString(),
    productName: r.productName,
    rating: Number(r.rating),
    reviewText: r.reviewText,
    images: r.images,
    isVerifiedPurchase: r.isVerifiedPurchase,
    createdAt: new Date(Number(r.createdAt) / 1e6).toISOString()
  };
}
function usePublicProducts() {
  const { actor, isFetching } = useAct();
  const query = useQuery({
    queryKey: ["public-products"],
    queryFn: async () => {
      if (!actor) return [];
      const products = await actor.getPublicProducts();
      return products.map(mapProduct);
    },
    enabled: !!actor && !isFetching,
    staleTime: 3e4,
    refetchInterval: 3e4
  });
  return {
    products: query.data ?? [],
    loading: query.isLoading,
    error: query.error ? String(query.error) : null
  };
}
function useApprovedReviews() {
  const { actor, isFetching } = useAct();
  const query = useQuery({
    queryKey: ["approved-reviews"],
    queryFn: async () => {
      if (!actor) return [];
      const reviews = await actor.getApprovedReviews();
      return reviews.map(mapReview);
    },
    enabled: !!actor && !isFetching,
    staleTime: 1e3 * 60 * 5
  });
  return {
    reviews: query.data ?? [],
    loading: query.isLoading
  };
}
const SPEED = 0.45;
function StarDisplay({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      style: {
        color: s <= rating ? "#D4AF37" : "rgba(200,165,91,0.2)",
        fontSize: 16
      },
      children: "★"
    },
    s
  )) });
}
function InitialsAvatar({ name }) {
  const initials = name.split(" ").slice(0, 2).map((w) => {
    var _a;
    return ((_a = w[0]) == null ? void 0 : _a.toUpperCase()) ?? "";
  }).join("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      style: {
        width: 64,
        height: 64,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #C8A55B 0%, #8A5E20 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "1.2rem",
        fontWeight: 600,
        color: "#06110D",
        flexShrink: 0,
        border: "2.5px solid rgba(255,255,255,0.15)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
      },
      children: initials
    }
  );
}
function ReviewCard({ review }) {
  const formattedDate = new Date(review.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "reviews.item.card",
      style: {
        flexShrink: 0,
        width: "min(420px, 82vw)",
        borderRadius: 28,
        padding: "28px 28px 24px",
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(200,165,91,0.22)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
        display: "flex",
        flexDirection: "column",
        gap: 0,
        userSelect: "none"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { rating: review.rating }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              style: {
                fontFamily: "'Inter', sans-serif",
                color: "#8A847A",
                fontSize: "0.72rem",
                letterSpacing: "0.04em"
              },
              children: formattedDate
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            style: {
              fontFamily: "'Inter', sans-serif",
              color: "#F4EEE6",
              fontSize: "0.875rem",
              lineHeight: 1.75,
              flex: 1,
              display: "-webkit-box",
              WebkitLineClamp: 5,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              marginBottom: 20
            },
            children: [
              "“",
              review.reviewText,
              "”"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          review.profileImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: review.profileImage,
              alt: review.customerName,
              style: {
                width: 64,
                height: 64,
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                border: "2.5px solid rgba(255,255,255,0.15)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
              },
              onError: (e) => {
                e.currentTarget.style.display = "none";
              }
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(InitialsAvatar, { name: review.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                style: {
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#C8A55B",
                  fontSize: "1.05rem",
                  fontWeight: 500,
                  lineHeight: 1.2
                },
                children: review.customerName
              }
            ),
            review.reviewerRole && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                style: {
                  fontFamily: "'Inter', sans-serif",
                  color: "#8A847A",
                  fontSize: "0.72rem",
                  marginTop: 2,
                  letterSpacing: "0.04em"
                },
                children: review.reviewerRole
              }
            ),
            review.isVerifiedPurchase && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                style: {
                  display: "inline-block",
                  marginTop: 4,
                  background: "rgba(200,165,91,0.12)",
                  color: "#C8A55B",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.08em",
                  padding: "2px 8px",
                  borderRadius: 99,
                  border: "1px solid rgba(200,165,91,0.25)"
                },
                children: "✓ VERIFIED"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function StarSelector({
  value,
  onChange
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", "aria-label": "Star rating", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      "data-ocid": `review.star.${s}`,
      "aria-label": `Rate ${s} star`,
      onMouseEnter: () => setHovered(s),
      onMouseLeave: () => setHovered(0),
      onClick: () => onChange(s),
      className: "text-2xl transition-transform hover:scale-110",
      style: {
        color: s <= (hovered || value) ? "#D4AF37" : "rgba(200,165,91,0.2)"
      },
      children: "★"
    },
    s
  )) });
}
function ReviewsSection() {
  const sectionRef = reactExports.useRef(null);
  const { reviews, loading } = useApprovedReviews();
  const { actor } = useActor(createActor);
  const trackRef = reactExports.useRef(null);
  const offsetRef = reactExports.useRef(0);
  const rafRef = reactExports.useRef(0);
  const isPausedRef = reactExports.useRef(false);
  const dragStartXRef = reactExports.useRef(0);
  const dragOffsetRef = reactExports.useRef(0);
  const [name, setName] = reactExports.useState("");
  const [rating, setRating] = reactExports.useState(0);
  const [reviewText, setReviewText] = reactExports.useState("");
  const [photoName, setPhotoName] = reactExports.useState("");
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [success, setSuccess] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const loopReviews = reviews.length > 0 ? [...reviews, ...reviews] : [];
  const animate = reactExports.useCallback(() => {
    if (!isPausedRef.current && trackRef.current) {
      const half = trackRef.current.scrollWidth / 2;
      offsetRef.current += SPEED;
      if (half > 0 && offsetRef.current >= half) {
        offsetRef.current = 0;
      }
      trackRef.current.style.transform = `translateX(-${offsetRef.current}px)`;
    }
    rafRef.current = requestAnimationFrame(animate);
  }, []);
  reactExports.useEffect(() => {
    if (reviews.length === 0) return;
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate, reviews.length]);
  const handleTouchStart = (e) => {
    isPausedRef.current = true;
    dragStartXRef.current = e.touches[0].clientX;
    dragOffsetRef.current = offsetRef.current;
  };
  const handleTouchMove = (e) => {
    if (!trackRef.current) return;
    const delta = dragStartXRef.current - e.touches[0].clientX;
    const half = trackRef.current.scrollWidth / 2;
    const newOffset = Math.max(
      0,
      Math.min(dragOffsetRef.current + delta, half)
    );
    offsetRef.current = newOffset;
    trackRef.current.style.transform = `translateX(-${newOffset}px)`;
  };
  const handleTouchEnd = () => {
    dragOffsetRef.current = offsetRef.current;
    isPausedRef.current = false;
  };
  const handleMouseDown = () => {
    isPausedRef.current = true;
    dragOffsetRef.current = offsetRef.current;
  };
  const handleMouseUp = () => {
    isPausedRef.current = false;
  };
  const handleMouseLeave = () => {
    isPausedRef.current = false;
  };
  reactExports.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("section-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!actor) return;
    if (!name.trim() || rating === 0 || !reviewText.trim()) {
      setError("Please fill in your name, rating, and review.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await actor.submitPublicReview(
        name.trim(),
        BigInt(1),
        "Sundays Cookie",
        BigInt(rating),
        reviewText.trim(),
        [],
        null
      );
      setSuccess(true);
      setName("");
      setRating(0);
      setReviewText("");
      setPhotoName("");
    } catch {
      setError("Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  const inputStyle = {
    background: "rgba(10,21,17,0.5)",
    border: "1px solid rgba(200,165,91,0.3)",
    color: "#F4EEE6",
    fontFamily: "'Inter', sans-serif",
    borderRadius: 8,
    padding: "12px 16px",
    width: "100%",
    outline: "none",
    fontSize: "0.9rem"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      id: "reviews",
      ref: sectionRef,
      className: "section-reveal py-20 md:py-28",
      style: { background: "#06110D", overflow: "hidden" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-center text-xs uppercase tracking-[0.35em] mb-4",
              style: { color: "#C8A55B", fontFamily: "'Inter', sans-serif" },
              children: "Community"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-center font-normal mb-12",
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#F4EEE6",
                fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                lineHeight: 1.15
              },
              children: "Share your Sunday bite."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-16", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-6 px-6", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "reviews.loading_state",
            className: "flex-shrink-0 rounded-3xl animate-pulse",
            style: {
              background: "rgba(200,165,91,0.08)",
              height: 240,
              width: "min(420px, 82vw)"
            }
          },
          n
        )) }) : reviews.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "reviews.empty_state",
            className: "text-center py-12 px-6",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-lg italic",
                style: {
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#8A847A"
                },
                children: "First reviews are coming soon."
              }
            )
          }
        ) : (
          /* Outer wrapper: gradient fade edges + mobile padding */
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                overflow: "hidden",
                paddingLeft: "clamp(16px, 4vw, 48px)",
                paddingRight: "clamp(16px, 4vw, 48px)",
                maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  ref: trackRef,
                  "data-ocid": "reviews.list",
                  onTouchStart: handleTouchStart,
                  onTouchMove: handleTouchMove,
                  onTouchEnd: handleTouchEnd,
                  onMouseDown: handleMouseDown,
                  onMouseUp: handleMouseUp,
                  onMouseLeave: handleMouseLeave,
                  style: {
                    display: "flex",
                    gap: 24,
                    willChange: "transform",
                    cursor: "grab"
                  },
                  children: loopReviews.map((rev, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review: rev }, `${rev.id}-${i}`))
                }
              )
            }
          )
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "max-w-xl mx-auto rounded-2xl p-6 md:p-10",
            style: {
              background: "#0A1511",
              border: "1px solid rgba(200,165,91,0.2)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "text-2xl md:text-3xl font-normal mb-8 text-center",
                  style: {
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "#F4EEE6"
                  },
                  children: "Leave your Sunday story"
                }
              ),
              success ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "review.success_state", className: "text-center py-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-lg",
                    style: {
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#C8A55B"
                    },
                    children: "Thank you! Your review is pending approval."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSuccess(false),
                    className: "mt-4 text-xs uppercase tracking-widest",
                    style: { color: "#8A847A", fontFamily: "'Inter', sans-serif" },
                    children: "Write another"
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "review-name",
                      className: "block text-xs uppercase tracking-widest mb-2",
                      style: {
                        color: "#8A847A",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "Your Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "review-name",
                      type: "text",
                      value: name,
                      onChange: (e) => setName(e.target.value),
                      placeholder: "e.g. Priya S.",
                      "data-ocid": "review.name_input",
                      style: inputStyle,
                      onFocus: (e) => {
                        e.target.style.borderColor = "#C8A55B";
                      },
                      onBlur: (e) => {
                        e.target.style.borderColor = "rgba(200,165,91,0.3)";
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs uppercase tracking-widest mb-2",
                      style: {
                        color: "#8A847A",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "Rating"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StarSelector, { value: rating, onChange: setRating })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "review-text",
                      className: "block text-xs uppercase tracking-widest mb-2",
                      style: {
                        color: "#8A847A",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "Your Review"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "textarea",
                    {
                      id: "review-text",
                      value: reviewText,
                      onChange: (e) => setReviewText(e.target.value),
                      placeholder: "How was your Sunday experience?",
                      rows: 4,
                      "data-ocid": "review.textarea",
                      style: { ...inputStyle, resize: "vertical" },
                      onFocus: (e) => {
                        e.target.style.borderColor = "#C8A55B";
                      },
                      onBlur: (e) => {
                        e.target.style.borderColor = "rgba(200,165,91,0.3)";
                      }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "block text-xs uppercase tracking-widest mb-2",
                      style: {
                        color: "#8A847A",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: "Photo (Optional)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      htmlFor: "review-photo",
                      "data-ocid": "review.upload_button",
                      className: "inline-flex items-center gap-2 cursor-pointer px-5 py-2.5 rounded-lg text-sm transition-colors",
                      style: {
                        border: "1px solid rgba(200,165,91,0.4)",
                        color: "#C8A55B",
                        fontFamily: "'Inter', sans-serif"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "svg",
                          {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "17 8 12 3 7 8" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
                            ]
                          }
                        ),
                        photoName || "Upload Photo",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "review-photo",
                            type: "file",
                            accept: "image/*",
                            className: "sr-only",
                            onChange: (e) => {
                              var _a, _b;
                              return setPhotoName(((_b = (_a = e.target.files) == null ? void 0 : _a[0]) == null ? void 0 : _b.name) ?? "");
                            }
                          }
                        )
                      ]
                    }
                  )
                ] }),
                error && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    "data-ocid": "review.error_state",
                    className: "text-sm",
                    style: {
                      color: "#e05050",
                      fontFamily: "'Inter', sans-serif"
                    },
                    children: error
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    disabled: submitting,
                    "data-ocid": "review.submit_button",
                    className: "w-full py-3.5 rounded-lg text-sm font-medium tracking-widest uppercase transition-all",
                    style: {
                      background: submitting ? "rgba(200,165,91,0.5)" : "#C8A55B",
                      color: "#06110D",
                      fontFamily: "'Inter', sans-serif",
                      cursor: submitting ? "not-allowed" : "pointer"
                    },
                    children: submitting ? "Sharing…" : "Share your Review"
                  }
                )
              ] })
            ]
          }
        ) })
      ]
    }
  );
}
const FALLBACK_MESSAGE = "Hello SUNDAYS 👋\n\nI need cookies like the ones shown on your website 🍪\n\nPlease share:\n\n* Menu & prices\n* Available flavors\n* Minimum order quantity\n\nThank you 🙂";
function WhatsAppIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: "28",
      height: "28",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M16 3C9.373 3 4 8.373 4 15c0 2.385.68 4.613 1.857 6.5L4 29l7.7-1.83A12.93 12.93 0 0016 28c6.627 0 12-5.373 12-12S22.627 3 16 3z",
            fill: "white"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M21.6 19.2c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45s1.06 2.84 1.2 3.04c.15.2 2.07 3.17 5.03 4.44.7.3 1.25.49 1.67.62.7.22 1.34.19 1.84.12.56-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z",
            fill: "#25D366"
          }
        )
      ]
    }
  );
}
function WhatsAppButton() {
  const [hovered, setHovered] = reactExports.useState(false);
  const { data: contentSettings } = useContentSettings();
  if (!contentSettings) return null;
  if (contentSettings.whatsappEnabled === false) return null;
  const waNumber = (contentSettings == null ? void 0 : contentSettings.whatsappNumber) || "6304462787";
  const waMessage = encodeURIComponent(
    (contentSettings == null ? void 0 : contentSettings.whatsappDefaultMessage) || FALLBACK_MESSAGE
  );
  const waLink = `https://wa.me/91${waNumber}?text=${waMessage}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "whatsapp-wrapper", children: [
    hovered && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "whatsapp-tooltip", children: "Order on WhatsApp" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: waLink,
        target: "_blank",
        rel: "noopener noreferrer",
        "data-ocid": "whatsapp.floating_button",
        className: "whatsapp-btn",
        "aria-label": "Order on WhatsApp",
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppIcon, {})
      }
    )
  ] });
}
function HomePage() {
  const { products, loading } = usePublicProducts();
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          minHeight: "100vh",
          background: "#06110D",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 16
        },
        "data-ocid": "homepage.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Cormorant Garamond', serif",
                color: "#C8A55B",
                fontSize: "2rem",
                fontWeight: 400,
                letterSpacing: "0.12em",
                fontStyle: "italic"
              },
              children: "Sundays"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              style: {
                fontFamily: "'Inter', sans-serif",
                color: "#8A847A",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase"
              },
              children: "Loading…"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "homepage.page",
      style: { background: "#06110D", minHeight: "100vh" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnnouncementBar, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StorefrontNavbar, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProductShowcase, { products, loading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CraftSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LifestyleSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FounderSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(HowItWorksSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewsSection, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StorefrontFooter, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppButton, {})
      ]
    }
  );
}
export {
  HomePage as default
};
