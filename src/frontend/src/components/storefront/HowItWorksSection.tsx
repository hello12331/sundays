import { useEffect, useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Pick Your Pack",
    desc: "Choose a 3-cookie or 6-cookie mix. Build your perfect selection.",
  },
  {
    num: "02",
    title: "Fill Your Details",
    desc: "Enter your delivery address and contact info. Takes under a minute.",
  },
  {
    num: "03",
    title: "Receive & Enjoy",
    desc: "We bake fresh and deliver right to your door. Warm cookies, cozy evenings.",
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("section-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="section-reveal py-16 md:py-24"
      style={{ background: "#06110D" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Label */}
        <p
          className="text-center text-xs uppercase tracking-[0.35em] mb-4"
          style={{ color: "#C8A55B", fontFamily: "'Inter', sans-serif" }}
        >
          The Process
        </p>

        {/* Headline */}
        <h2
          className="text-center text-4xl md:text-6xl font-normal mb-16"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#F4EEE6",
            lineHeight: 1.15,
          }}
        >
          Three Steps to Cookie Bliss
        </h2>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connecting line on desktop */}
          <div
            className="hidden md:block absolute top-1/2 left-[16.67%] right-[16.67%] h-px -translate-y-1/2 pointer-events-none"
            style={{ background: "rgba(200,165,91,0.18)" }}
          />

          {steps.map((step, i) => (
            <div
              key={step.num}
              data-ocid={`how.step.${i + 1}`}
              className="relative overflow-hidden rounded-2xl p-8 flex flex-col"
              style={{
                background: "#0A1511",
                border: "1px solid rgba(200,165,91,0.22)",
                transitionDelay: `${i * 120}ms`,
                transition: "box-shadow 0.3s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 32px rgba(200,165,91,0.15), inset 0 0 0 1px rgba(200,165,91,0.35)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
              }}
            >
              {/* Watermark number */}
              <span
                className="absolute -bottom-4 -right-2 font-bold pointer-events-none select-none leading-none"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "7rem",
                  color: "rgba(200,165,91,0.07)",
                  lineHeight: 1,
                }}
              >
                {step.num}
              </span>

              {/* Number badge */}
              <span
                className="text-xs tracking-[0.2em] uppercase mb-6 block"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  color: "rgba(200,165,91,0.6)",
                }}
              >
                Step {step.num}
              </span>

              {/* Title */}
              <h3
                className="text-2xl md:text-3xl font-normal mb-3 relative z-10"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#C8A55B",
                }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed relative z-10"
                style={{
                  color: "rgba(244,238,230,0.65)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
