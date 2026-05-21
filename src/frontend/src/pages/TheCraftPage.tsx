import { Link } from "@tanstack/react-router";
import { ArrowLeft, Clock, Egg, Layers, Wheat } from "lucide-react";
import { motion } from "motion/react";

const craftPoints = [
  {
    icon: Wheat,
    title: "Browned Butter",
    detail:
      "We brown every gram of butter until it smells of toffee and hazelnuts. This single step transforms an ordinary cookie into something deeply complex — nutty, warm, irreplaceable.",
    number: "01",
  },
  {
    icon: Clock,
    title: "24-Hour Cold Rest",
    detail:
      "The dough rests for a full 24 hours in the cold. Moisture redistributes, sugars caramelise during baking, flavour deepens. There are no shortcuts to this kind of fudgy texture.",
    number: "02",
  },
  {
    icon: Layers,
    title: "Premium Chocolate",
    detail:
      "70% dark chocolate, hand-chopped into uneven chunks. Not chips — chunks. The irregular pieces melt at different rates, creating pools of warm chocolate in every single bite.",
    number: "03",
  },
  {
    icon: Egg,
    title: "100% Eggless",
    detail:
      "A specialized eggless recipe crafted over hundreds of test batches. The result: a softer, more tender crumb that doesn't compromise on richness or depth of flavour.",
    number: "04",
  },
];

const ingredients = [
  { label: "Cultured Butter", desc: "Sourced from grass-fed dairies" },
  { label: "Belgian Chocolate", desc: "70% cocoa, ethically traded" },
  { label: "Sea Salt Flakes", desc: "Maldon finishing salt" },
  { label: "Vanilla Extract", desc: "Real Madagascar vanilla beans" },
  { label: "Bread Flour", desc: "High-protein for chew and structure" },
  { label: "Brown Sugar", desc: "Unrefined for deep caramel notes" },
];

export default function TheCraftPage() {
  return (
    <div
      style={{
        background: "#06110D",
        minHeight: "100vh",
        color: "#F4EEE6",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Hero */}
      <section
        style={{
          position: "relative",
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #06110D 0%, #0A1511 50%, #06110D 100%)",
        }}
        data-ocid="craft.hero_section"
      >
        {/* Decorative glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "300px",
            background:
              "radial-gradient(ellipse, rgba(200,165,91,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
            padding: "80px 24px 60px",
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#C8A55B",
              marginBottom: "20px",
            }}
          >
            Hyderabad's Handcrafted Cookie
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(48px, 8vw, 96px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "0.02em",
              marginBottom: "24px",
              color: "#F4EEE6",
            }}
          >
            The Craft
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: "clamp(15px, 2vw, 18px)",
              color: "#8A847A",
              maxWidth: "520px",
              margin: "0 auto 36px",
              lineHeight: 1.7,
            }}
          >
            Why our cookies taste different — and why that difference matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div
              style={{
                width: "1px",
                height: "48px",
                background:
                  "linear-gradient(to bottom, rgba(200,165,91,0.6), transparent)",
                margin: "0 auto",
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* The Four Pillars */}
      <section
        style={{
          padding: "80px 24px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
        data-ocid="craft.pillars_section"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 400,
              color: "#F4EEE6",
              letterSpacing: "0.02em",
              marginBottom: "16px",
            }}
          >
            Why Our Cookies Taste Different
          </h2>
          <p
            style={{
              color: "#8A847A",
              fontSize: "15px",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Four deliberate choices. Each one uncommon. Together, they create
            something you can taste immediately.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "2px",
            border: "1px solid rgba(200,165,91,0.12)",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          {craftPoints.map((point, i) => (
            <motion.div
              key={point.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: "#0A1511",
                padding: "40px 32px",
                position: "relative",
                cursor: "default",
                transition: "background 0.3s ease",
              }}
              whileHover={{ backgroundColor: "#0D1A14" }}
              data-ocid={`craft.pillar_${i + 1}`}
            >
              {/* Big number */}
              <span
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "24px",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "72px",
                  fontWeight: 400,
                  color: "rgba(200,165,91,0.07)",
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                {point.number}
              </span>

              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: "rgba(200,165,91,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <point.icon size={20} color="#C8A55B" />
              </div>

              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "24px",
                  fontWeight: 500,
                  color: "#F4EEE6",
                  marginBottom: "12px",
                  letterSpacing: "0.02em",
                }}
              >
                {point.title}
              </h3>
              <p
                style={{
                  color: "#8A847A",
                  fontSize: "14px",
                  lineHeight: 1.75,
                }}
              >
                {point.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ingredients Philosophy */}
      <section
        style={{
          background: "#0A1511",
          padding: "80px 24px",
        }}
        data-ocid="craft.ingredients_section"
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "64px",
              alignItems: "center",
            }}
            className="flex-col md:grid"
          >
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#C8A55B",
                  marginBottom: "16px",
                }}
              >
                Ingredient Philosophy
              </p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(30px, 4vw, 48px)",
                  fontWeight: 400,
                  color: "#F4EEE6",
                  marginBottom: "24px",
                  lineHeight: 1.15,
                  letterSpacing: "0.02em",
                }}
              >
                Only What Belongs In A Cookie
              </h2>
              <p
                style={{
                  color: "#8A847A",
                  fontSize: "15px",
                  lineHeight: 1.8,
                  maxWidth: "440px",
                }}
              >
                No artificial flavours. No preservatives. No shortcuts. Every
                ingredient earns its place by doing something nothing else can
                replicate. We've tested hundreds of combinations — what remains
                is only what belongs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "1px" }}
              >
                {ingredients.map((ing, i) => (
                  <motion.div
                    key={ing.label}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 + 0.2 }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px 0",
                      borderBottom: "1px solid rgba(200,165,91,0.08)",
                    }}
                    data-ocid={`craft.ingredient_${i + 1}`}
                  >
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "18px",
                        color: "#F4EEE6",
                        fontWeight: 400,
                      }}
                    >
                      {ing.label}
                    </span>
                    <span
                      style={{
                        color: "#8A847A",
                        fontSize: "12px",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {ing.desc}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section
        style={{ padding: "80px 24px", maxWidth: "800px", margin: "0 auto" }}
        data-ocid="craft.process_section"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "60px" }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(30px, 4vw, 46px)",
              fontWeight: 400,
              color: "#F4EEE6",
              letterSpacing: "0.02em",
              marginBottom: "16px",
            }}
          >
            From Kitchen to Door
          </h2>
          <p style={{ color: "#8A847A", fontSize: "14px", lineHeight: 1.7 }}>
            Every order is baked fresh. No batches sitting in storage.
          </p>
        </motion.div>

        {[
          {
            step: "Order Received",
            time: "Day 0",
            detail: "Your order enters our kitchen queue instantly.",
          },
          {
            step: "Dough Prepared & Rested",
            time: "Day 0 → 1",
            detail: "24-hour cold rest. No exceptions.",
          },
          {
            step: "Baked Fresh",
            time: "Day 1",
            detail: "Each cookie baked to order at exact temperature.",
          },
          {
            step: "Packaged & Dispatched",
            time: "Day 1",
            detail: "Hand-packed and delivered same day in Hyderabad.",
          },
        ].map((item, i) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            style={{
              display: "flex",
              gap: "24px",
              marginBottom: "32px",
              position: "relative",
            }}
            data-ocid={`craft.process_step_${i + 1}`}
          >
            {/* Connector line */}
            {i < 3 && (
              <div
                style={{
                  position: "absolute",
                  top: "32px",
                  left: "17px",
                  width: "2px",
                  height: "calc(100% + 16px)",
                  background:
                    "linear-gradient(to bottom, rgba(200,165,91,0.3), rgba(200,165,91,0.05))",
                }}
              />
            )}
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1.5px solid rgba(200,165,91,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                background: "#0A1511",
                zIndex: 1,
              }}
            >
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#C8A55B",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {i + 1}
              </span>
            </div>
            <div style={{ paddingTop: "6px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "6px",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "20px",
                    fontWeight: 500,
                    color: "#F4EEE6",
                  }}
                >
                  {item.step}
                </h3>
                <span
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#C8A55B",
                    background: "rgba(200,165,91,0.08)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    border: "1px solid rgba(200,165,91,0.15)",
                  }}
                >
                  {item.time}
                </span>
              </div>
              <p
                style={{ color: "#8A847A", fontSize: "14px", lineHeight: 1.6 }}
              >
                {item.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <section
        style={{
          background: "#0A1511",
          padding: "80px 24px",
          textAlign: "center",
          borderTop: "1px solid rgba(200,165,91,0.1)",
        }}
        data-ocid="craft.cta_section"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 400,
              color: "#F4EEE6",
              marginBottom: "16px",
              letterSpacing: "0.02em",
            }}
          >
            Ready to Taste the Difference?
          </h2>
          <p
            style={{
              color: "#8A847A",
              fontSize: "15px",
              marginBottom: "36px",
              lineHeight: 1.7,
            }}
          >
            Baked fresh in Hyderabad. Delivered to your door.
          </p>

          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "linear-gradient(135deg, #C8A55B 0%, #D8B56C 100%)",
                color: "#06110D",
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                borderRadius: "6px",
                textDecoration: "none",
                transition: "all 0.3s ease",
                boxShadow: "0 8px 24px rgba(200,165,91,0.25)",
              }}
              data-ocid="craft.order_now_link"
            >
              Order Now
            </Link>
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                background: "transparent",
                color: "#F4EEE6",
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                borderRadius: "6px",
                textDecoration: "none",
                border: "1px solid rgba(200,165,91,0.25)",
                transition: "all 0.3s ease",
              }}
              data-ocid="craft.back_home_link"
            >
              <ArrowLeft size={14} />
              Back to Home
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
