import { useTrackOrder } from "@/hooks/useBackend";
import {
  AlertCircle,
  Box,
  Check,
  ChefHat,
  Home,
  Loader2,
  Package,
  Search,
  Truck,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const STATUS_STEPS = [
  {
    key: "Confirmed",
    label: "Order Confirmed",
    description: "Your order has been received successfully.",
    icon: Package,
  },
  {
    key: "Baking",
    label: "Baking in Progress",
    description: "Your cookies are being freshly prepared.",
    icon: ChefHat,
  },
  {
    key: "Packed",
    label: "Packed & Ready",
    description: "Your order has been packed securely.",
    icon: Box,
  },
  {
    key: "Out for Delivery",
    label: "Out for Delivery",
    description: "Your order is on the way.",
    icon: Truck,
  },
  {
    key: "Delivered",
    label: "Delivered",
    description: "Your SUNDAYS box has been delivered successfully.",
    icon: Home,
  },
  {
    key: "Cancelled",
    label: "Cancelled",
    description: "Your order has been cancelled.",
    icon: XCircle,
  },
];

function getStepIndex(status: string): number {
  const normalized = status.toLowerCase().trim();
  if (normalized.includes("cancel")) return 5;
  if (normalized.includes("deliver")) return 4;
  if (normalized.includes("out") || normalized.includes("transit")) return 3;
  if (normalized.includes("pack")) return 2;
  if (normalized.includes("bake") || normalized.includes("prepar")) return 1;
  return 0;
}

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [contact, setContact] = useState("");
  const trackMutation = useTrackOrder();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    const email = contact.includes("@") ? contact : null;
    const phone = contact.includes("@") ? null : contact;
    trackMutation.mutate({ orderId: orderId.trim(), email, phone });
  };

  const result =
    trackMutation.data?.__kind__ === "ok" ? trackMutation.data.ok : null;
  const error =
    trackMutation.data?.__kind__ === "err" ? trackMutation.data.err : null;
  const currentStep = result ? getStepIndex(result.status) : -1;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#06110D",
        color: "#F4EEE6",
        padding: "40px 16px 80px",
        overflowX: "hidden",
      }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "40px" }}
        >
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 6vw, 48px)",
              fontWeight: 400,
              letterSpacing: "0.04em",
              color: "#F4EEE6",
              marginBottom: "12px",
              lineHeight: 1.1,
            }}
          >
            Track Your Order
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "#8A847A",
              lineHeight: 1.6,
              maxWidth: "480px",
              margin: "0 auto",
            }}
          >
            Track your freshly baked SUNDAYS order using your Order ID and the
            email or phone number used during checkout.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          style={{ marginBottom: "40px" }}
        >
          <div style={{ marginBottom: "20px" }}>
            <label
              htmlFor="order-id"
              style={{
                display: "block",
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#C8A55B",
                marginBottom: "8px",
              }}
            >
              Order ID
            </label>
            <input
              id="order-id"
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="#210526000001"
              required
              data-ocid="track_order.input"
              style={{
                width: "100%",
                padding: "14px 16px",
                background: "rgba(200,165,91,0.06)",
                border: "1px solid rgba(200,165,91,0.2)",
                borderRadius: "8px",
                color: "#F4EEE6",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#C8A55B";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(200,165,91,0.15)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(200,165,91,0.2)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label
              htmlFor="contact-input"
              style={{
                display: "block",
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#C8A55B",
                marginBottom: "8px",
              }}
            >
              Email or Phone Number
            </label>
            <input
              id="contact-input"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Enter email or phone used at checkout"
              required
              data-ocid="track_order.contact_input"
              style={{
                width: "100%",
                padding: "14px 16px",
                background: "rgba(200,165,91,0.06)",
                border: "1px solid rgba(200,165,91,0.2)",
                borderRadius: "8px",
                color: "#F4EEE6",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#C8A55B";
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(200,165,91,0.15)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(200,165,91,0.2)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          <button
            type="submit"
            disabled={trackMutation.isPending}
            data-ocid="track_order.submit_button"
            style={{
              width: "100%",
              height: "54px",
              background: "#C8A55B",
              color: "#06110D",
              border: "none",
              borderRadius: "8px",
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: trackMutation.isPending ? "not-allowed" : "pointer",
              opacity: trackMutation.isPending ? 0.7 : 1,
              transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
            onMouseEnter={(e) => {
              if (!trackMutation.isPending) {
                e.currentTarget.style.background = "#D4B76A";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#C8A55B";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {trackMutation.isPending ? (
              <>
                <Loader2
                  size={18}
                  style={{ animation: "spin 1s linear infinite" }}
                />
                Tracking...
              </>
            ) : (
              <>
                <Search size={18} />
                Track Order
              </>
            )}
          </button>
        </motion.form>

        {/* Error State */}
        <AnimatePresence>
          {(error || (trackMutation.isSuccess && !result)) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                background: "rgba(200,165,91,0.08)",
                border: "1px solid rgba(200,165,91,0.2)",
                borderRadius: "12px",
                padding: "24px",
                textAlign: "center",
                marginBottom: "32px",
              }}
              data-ocid="track_order.error_state"
            >
              <AlertCircle
                size={32}
                style={{ color: "#C8A55B", marginBottom: "12px" }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "22px",
                  color: "#F4EEE6",
                  marginBottom: "8px",
                }}
              >
                No order found
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  color: "#8A847A",
                  lineHeight: 1.6,
                }}
              >
                Please check your Order ID and email/phone and try again.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success — Timeline */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              data-ocid="track_order.timeline"
            >
              {/* Order Header */}
              <div
                style={{
                  textAlign: "center",
                  marginBottom: "36px",
                  padding: "24px",
                  background: "rgba(200,165,91,0.06)",
                  border: "1px solid rgba(200,165,91,0.15)",
                  borderRadius: "12px",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#C8A55B",
                    marginBottom: "8px",
                  }}
                >
                  Order {result.orderNumber}
                </p>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(22px, 4vw, 30px)",
                    fontWeight: 400,
                    color: "#F4EEE6",
                  }}
                >
                  {result.customerName}&apos;s Order
                </h2>
              </div>

              {/* Timeline */}
              <div style={{ position: "relative", paddingLeft: "28px" }}>
                {/* Vertical line */}
                <div
                  style={{
                    position: "absolute",
                    left: "11px",
                    top: "0",
                    bottom: "0",
                    width: "2px",
                    background: "rgba(200,165,91,0.15)",
                    borderRadius: "1px",
                  }}
                />

                {STATUS_STEPS.map((step, index) => {
                  const isCompleted = index < currentStep;
                  const isActive = index === currentStep;
                  const _isFuture = index > currentStep;
                  const historyEntry = result.statusHistory.find(
                    (h) => h.status.toLowerCase() === step.key.toLowerCase(),
                  );
                  const StepIcon = step.icon;

                  return (
                    <motion.div
                      key={step.key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      style={{
                        position: "relative",
                        marginBottom:
                          index === STATUS_STEPS.length - 1 ? 0 : "28px",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "16px",
                      }}
                    >
                      {/* Circle */}
                      <div
                        style={{
                          position: "absolute",
                          left: "-28px",
                          top: "2px",
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          background: isCompleted
                            ? "#C8A55B"
                            : isActive
                              ? "#C8A55B"
                              : "rgba(200,165,91,0.1)",
                          border: isActive
                            ? "2px solid #C8A55B"
                            : isCompleted
                              ? "none"
                              : "2px solid rgba(200,165,91,0.2)",
                          boxShadow: isActive
                            ? "0 0 0 4px rgba(200,165,91,0.2), 0 0 12px rgba(200,165,91,0.3)"
                            : "none",
                          animation: isActive
                            ? "pulse-gold 2s ease-in-out infinite"
                            : "none",
                          zIndex: 2,
                        }}
                      >
                        {isCompleted ? (
                          <Check size={14} color="#06110D" strokeWidth={3} />
                        ) : (
                          <StepIcon
                            size={12}
                            color={
                              isActive ? "#06110D" : "rgba(200,165,91,0.4)"
                            }
                            strokeWidth={2}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "8px",
                            flexWrap: "wrap",
                          }}
                        >
                          <h3
                            style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: "14px",
                              fontWeight: isActive ? 600 : 500,
                              color:
                                isCompleted || isActive ? "#C8A55B" : "#5A544A",
                              letterSpacing: "0.02em",
                            }}
                          >
                            {step.label}
                          </h3>
                          {historyEntry && (
                            <span
                              style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "11px",
                                color: "#8A847A",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {new Date(
                                Number(historyEntry.timestamp) / 1_000_000,
                              ).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          )}
                        </div>
                        <p
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "13px",
                            color: isActive
                              ? "#B5A99A"
                              : isCompleted
                                ? "#8A847A"
                                : "#5A544A",
                            lineHeight: 1.5,
                            marginTop: "4px",
                          }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Support Note */}
        <div
          style={{
            marginTop: "48px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(200,165,91,0.1)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              color: "#8A847A",
              lineHeight: 1.7,
            }}
          >
            Need help with your order?{" "}
            <a
              href="mailto:sundayshyd@gmail.com"
              style={{ color: "#C8A55B", textDecoration: "none" }}
            >
              sundayshyd@gmail.com
            </a>
            <br />
            Currently delivering across Hyderabad only.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-gold {
          0%, 100% { box-shadow: 0 0 0 4px rgba(200,165,91,0.2), 0 0 12px rgba(200,165,91,0.3); }
          50% { box-shadow: 0 0 0 6px rgba(200,165,91,0.15), 0 0 20px rgba(200,165,91,0.4); }
        }
      `}</style>
    </div>
  );
}
