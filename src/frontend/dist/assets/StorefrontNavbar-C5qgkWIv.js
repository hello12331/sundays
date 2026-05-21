import { d as createLucideIcon, e as create, a as useActor, c as createActor, j as jsxRuntimeExports, L as Link, r as reactExports } from "./index-CC9gGGVM.js";
import { S as ShoppingBag } from "./shopping-bag-CZO5pRze.js";
import { X } from "./x-kaafl6SB.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 18h16", key: "19g7jn" }],
  ["path", { d: "M4 6h16", key: "1o0s65" }]
];
const Menu = createLucideIcon("menu", __iconNode);
function createJSONStorage(getStorage, options) {
  let storage;
  try {
    storage = getStorage();
  } catch (e) {
    return;
  }
  const persistStorage = {
    getItem: (name) => {
      var _a;
      const parse = (str2) => {
        if (str2 === null) {
          return null;
        }
        return JSON.parse(str2, void 0);
      };
      const str = (_a = storage.getItem(name)) != null ? _a : null;
      if (str instanceof Promise) {
        return str.then(parse);
      }
      return parse(str);
    },
    setItem: (name, newValue) => storage.setItem(name, JSON.stringify(newValue, void 0)),
    removeItem: (name) => storage.removeItem(name)
  };
  return persistStorage;
}
const toThenable = (fn) => (input) => {
  try {
    const result = fn(input);
    if (result instanceof Promise) {
      return result;
    }
    return {
      then(onFulfilled) {
        return toThenable(onFulfilled)(result);
      },
      catch(_onRejected) {
        return this;
      }
    };
  } catch (e) {
    return {
      then(_onFulfilled) {
        return this;
      },
      catch(onRejected) {
        return toThenable(onRejected)(e);
      }
    };
  }
};
const persistImpl = (config, baseOptions) => (set, get, api) => {
  let options = {
    storage: createJSONStorage(() => window.localStorage),
    partialize: (state) => state,
    version: 0,
    merge: (persistedState, currentState) => ({
      ...currentState,
      ...persistedState
    }),
    ...baseOptions
  };
  let hasHydrated = false;
  let hydrationVersion = 0;
  const hydrationListeners = /* @__PURE__ */ new Set();
  const finishHydrationListeners = /* @__PURE__ */ new Set();
  let storage = options.storage;
  if (!storage) {
    return config(
      (...args) => {
        console.warn(
          `[zustand persist middleware] Unable to update item '${options.name}', the given storage is currently unavailable.`
        );
        set(...args);
      },
      get,
      api
    );
  }
  const setItem = () => {
    const state = options.partialize({ ...get() });
    return storage.setItem(options.name, {
      state,
      version: options.version
    });
  };
  const savedSetState = api.setState;
  api.setState = (state, replace) => {
    savedSetState(state, replace);
    return setItem();
  };
  const configResult = config(
    (...args) => {
      set(...args);
      return setItem();
    },
    get,
    api
  );
  api.getInitialState = () => configResult;
  let stateFromStorage;
  const hydrate = () => {
    var _a, _b;
    if (!storage) return;
    const currentVersion = ++hydrationVersion;
    hasHydrated = false;
    hydrationListeners.forEach((cb) => {
      var _a2;
      return cb((_a2 = get()) != null ? _a2 : configResult);
    });
    const postRehydrationCallback = ((_b = options.onRehydrateStorage) == null ? void 0 : _b.call(options, (_a = get()) != null ? _a : configResult)) || void 0;
    return toThenable(storage.getItem.bind(storage))(options.name).then((deserializedStorageValue) => {
      if (deserializedStorageValue) {
        if (typeof deserializedStorageValue.version === "number" && deserializedStorageValue.version !== options.version) {
          if (options.migrate) {
            const migration = options.migrate(
              deserializedStorageValue.state,
              deserializedStorageValue.version
            );
            if (migration instanceof Promise) {
              return migration.then((result) => [true, result]);
            }
            return [true, migration];
          }
          console.error(
            `State loaded from storage couldn't be migrated since no migrate function was provided`
          );
        } else {
          return [false, deserializedStorageValue.state];
        }
      }
      return [false, void 0];
    }).then((migrationResult) => {
      var _a2;
      if (currentVersion !== hydrationVersion) {
        return;
      }
      const [migrated, migratedState] = migrationResult;
      stateFromStorage = options.merge(
        migratedState,
        (_a2 = get()) != null ? _a2 : configResult
      );
      set(stateFromStorage, true);
      if (migrated) {
        return setItem();
      }
    }).then(() => {
      if (currentVersion !== hydrationVersion) {
        return;
      }
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(get(), void 0);
      stateFromStorage = get();
      hasHydrated = true;
      finishHydrationListeners.forEach((cb) => cb(stateFromStorage));
    }).catch((e) => {
      if (currentVersion !== hydrationVersion) {
        return;
      }
      postRehydrationCallback == null ? void 0 : postRehydrationCallback(void 0, e);
    });
  };
  api.persist = {
    setOptions: (newOptions) => {
      options = {
        ...options,
        ...newOptions
      };
      if (newOptions.storage) {
        storage = newOptions.storage;
      }
    },
    clearStorage: () => {
      storage == null ? void 0 : storage.removeItem(options.name);
    },
    getOptions: () => options,
    rehydrate: () => hydrate(),
    hasHydrated: () => hasHydrated,
    onHydrate: (cb) => {
      hydrationListeners.add(cb);
      return () => {
        hydrationListeners.delete(cb);
      };
    },
    onFinishHydration: (cb) => {
      finishHydrationListeners.add(cb);
      return () => {
        finishHydrationListeners.delete(cb);
      };
    }
  };
  if (!options.skipHydration) {
    hydrate();
  }
  return stateFromStorage || configResult;
};
const persist = persistImpl;
const useCartStore = create()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      couponCode: "",
      couponDiscount: 0,
      couponError: "",
      addItem: (item) => set((state) => {
        var _a;
        const enforcedQty = item.minQty && item.quantity < item.minQty ? item.minQty : item.quantity;
        const normalizedItem = { ...item, quantity: enforcedQty };
        const effectivePrice = ((_a = item.selectedPackVariant) == null ? void 0 : _a.price) ?? item.price;
        const itemWithPrice = { ...normalizedItem, price: effectivePrice };
        const existing = state.items.find((i) => {
          if (i.productId !== item.productId) return false;
          if (item.selectedPackVariant && i.selectedPackVariant) {
            return i.selectedPackVariant.id === item.selectedPackVariant.id;
          }
          return !item.selectedPackVariant && !i.selectedPackVariant;
        });
        if (existing) {
          const newQty = existing.quantity + enforcedQty;
          return {
            items: state.items.map(
              (i) => i.id === existing.id ? { ...i, quantity: newQty } : i
            )
          };
        }
        return { items: [...state.items, itemWithPrice] };
      }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      updateQuantity: (id, qty) => set((state) => ({
        items: qty <= 0 ? state.items.filter((i) => i.id !== id) : state.items.map(
          (i) => i.id === id ? { ...i, quantity: qty } : i
        )
      })),
      clearCart: () => set({ items: [], couponCode: "", couponDiscount: 0, couponError: "" }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      setCouponCode: (code) => set({ couponCode: code }),
      setCouponDiscount: (discount) => set({ couponDiscount: discount }),
      setCouponError: (error) => set({ couponError: error }),
      getSubtotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      getTotal: () => {
        const subtotal = get().getSubtotal();
        return Math.max(0, subtotal - get().couponDiscount);
      },
      getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      validateMinQuantities: () => {
        const violations = [];
        for (const item of get().items) {
          if (item.minQty && item.quantity < item.minQty) {
            violations.push({
              id: item.id,
              name: item.name,
              currentQty: item.quantity,
              minQty: item.minQty
            });
          }
        }
        return violations;
      }
    }),
    {
      name: "sundays-cart",
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
        couponDiscount: state.couponDiscount
      })
    }
  )
);
function useApplyCoupon() {
  const { actor } = useActor(createActor);
  const { setCouponDiscount, setCouponError, setCouponCode, getSubtotal } = useCartStore();
  return async (code) => {
    if (!actor) {
      setCouponError("Service unavailable. Please try again.");
      return;
    }
    const orderTotal = getSubtotal();
    try {
      const result = await actor.validateCouponCode(
        code,
        orderTotal,
        orderTotal,
        ""
      );
      if (result === null || Array.isArray(result) && result.length === 0) {
        setCouponError("Invalid or expired coupon code.");
        setCouponDiscount(0);
      } else {
        const discount = Array.isArray(result) ? result[0] : result;
        setCouponCode(code);
        setCouponDiscount(discount);
        setCouponError("");
      }
    } catch {
      setCouponError("Failed to validate coupon. Please try again.");
      setCouponDiscount(0);
    }
  };
}
const year = (/* @__PURE__ */ new Date()).getFullYear();
function FooterRouterLink({ href, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: href,
      "data-ocid": `footer.about.${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.link`,
      style: {
        color: "rgba(245,240,232,0.55)",
        fontFamily: "'Inter', sans-serif",
        textDecoration: "none"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.color = "#C8A55B";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.color = "rgba(245,240,232,0.55)";
      },
      children: label
    }
  );
}
function StorefrontFooter() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "footer",
    {
      id: "footer",
      style: {
        background: "#06110D",
        borderTop: "1px solid rgba(200,165,91,0.2)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 pt-16 pb-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/sundays-footer-logo.png",
              alt: "SUNDAYS",
              style: {
                maxWidth: "180px",
                width: "100%",
                margin: "0 auto",
                display: "block"
              }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-24 h-px mx-auto my-14",
              style: { background: "rgba(200,165,91,0.25)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs uppercase tracking-[0.25em] mb-5",
                style: { color: "#C8A55B", fontFamily: "'Inter', sans-serif" },
                children: "About"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-x-6 gap-y-3", children: [
              { label: "About Us", href: "/about-us" },
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
              { label: "Contact Us", href: "/contact-us" },
              { label: "Help", href: "/help" },
              { label: "Shipping Policy", href: "/shipping-policy" },
              { label: "Refund & Cancellation", href: "/refund-policy" },
              { label: "Support", href: "/support" }
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              FooterRouterLink,
              {
                href: item.href,
                label: item.label
              },
              item.label
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t", style: { borderColor: "rgba(200,165,91,0.1)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-center md:text-left",
              style: { color: "#8A847A", fontFamily: "'Inter', sans-serif" },
              children: [
                "© ",
                year,
                " SUNDAYS · 100% Eggless & Vegetarian · Made in Hyderabad with love."
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "sundays")}`,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-xs",
              style: {
                color: "rgba(138,132,122,0.5)",
                fontFamily: "'Inter', sans-serif"
              },
              children: "Built with love using caffeine.ai"
            }
          )
        ] }) })
      ]
    }
  );
}
function smoothScrollTo(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}
function StorefrontNavbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());
  const openCart = useCartStore((s) => s.openCart);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  reactExports.useEffect(() => {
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
      href: null
    },
    { label: "TRACK ORDER", action: null, href: "/track-order" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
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
      ` }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "nav",
      {
        style: {
          position: "sticky",
          top: 0,
          zIndex: 100,
          transition: "background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease",
          background: scrolled ? "rgba(6,17,13,0.92)" : "rgba(6,17,13,0.08)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(200,165,91,0.12)" : "none"
        },
        "data-ocid": "storefront.navbar",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            style: {
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 16px",
              height: "64px",
              display: "flex",
              alignItems: "center",
              gap: "0"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setMobileOpen(true),
                  className: "flex md:hidden",
                  style: {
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
                    justifyContent: "center"
                  },
                  "aria-label": "Open menu",
                  "data-ocid": "storefront.hamburger_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 22 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => smoothScrollTo("hero"),
                  "data-ocid": "storefront.logo_link",
                  style: {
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
                    marginRight: "32px"
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#C8A55B";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#F4EEE6";
                  },
                  children: "Sundays"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:flex items-center gap-8 flex-1", children: navLinks.map(
                (link) => link.href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: link.href,
                    className: "nav-link",
                    "data-ocid": `storefront.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`,
                    children: link.label
                  },
                  link.label
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "nav-link",
                    onClick: link.action ?? void 0,
                    "data-ocid": `storefront.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`,
                    children: link.label
                  },
                  link.label
                )
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex md:hidden flex-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: openCart,
                  "data-ocid": "storefront.cart_button",
                  style: {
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
                    justifyContent: "center"
                  },
                  onMouseEnter: (e) => {
                    e.currentTarget.style.color = "#C8A55B";
                  },
                  onMouseLeave: (e) => {
                    e.currentTarget.style.color = "#F4EEE6";
                  },
                  "aria-label": "Open cart",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 20 }),
                    itemCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cart-badge", children: itemCount })
                  ]
                }
              )
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Navigation menu",
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 200,
          pointerEvents: mobileOpen ? "auto" : "none"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              onClick: () => setMobileOpen(false),
              style: {
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(4px)",
                opacity: mobileOpen ? 1 : 0,
                transition: "opacity 0.3s ease"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `mobile-drawer ${mobileOpen ? "open" : ""}`,
              onClick: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "20px 24px",
                      borderBottom: "1px solid rgba(200,165,91,0.12)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: "20px",
                            color: "#C8A55B",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase"
                          },
                          children: "Sundays"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setMobileOpen(false),
                          style: {
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "#F4EEE6",
                            minWidth: "44px",
                            minHeight: "44px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          },
                          "aria-label": "Close menu",
                          "data-ocid": "storefront.mobile_menu_close_button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 })
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "nav",
                  {
                    style: {
                      padding: "24px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px"
                    },
                    children: navLinks.map(
                      (link) => link.href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: link.href,
                          className: "mobile-nav-link",
                          onClick: () => setMobileOpen(false),
                          "data-ocid": `storefront.mobile_nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`,
                          children: link.label
                        },
                        link.label
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "mobile-nav-link",
                          onClick: () => {
                            setMobileOpen(false);
                            setTimeout(() => {
                              var _a;
                              return (_a = link.action) == null ? void 0 : _a.call(link);
                            }, 300);
                          },
                          "data-ocid": `storefront.mobile_nav_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`,
                          children: link.label
                        },
                        link.label
                      )
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      marginTop: "auto",
                      padding: "24px",
                      borderTop: "1px solid rgba(200,165,91,0.1)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        style: {
                          color: "#8A847A",
                          fontSize: "11px",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase"
                        },
                        children: "Hyderabad's Handcrafted Cookie"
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
  ] });
}
export {
  StorefrontNavbar as S,
  useApplyCoupon as a,
  StorefrontFooter as b,
  useCartStore as u
};
