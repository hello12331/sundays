import { useEffect, useRef } from "react";

function CoffeeCookieArt() {
  return (
    <div className="relative w-full h-[280px] flex items-center justify-center select-none">
      {/* Warm cream base plate */}
      <div
        className="absolute rounded-full"
        style={{
          width: 260,
          height: 260,
          background:
            "radial-gradient(circle at 50% 60%, #f0e4cc 0%, #e8d5b0 60%, #dcc99a 100%)",
          boxShadow: "0 20px 60px rgba(180,140,80,0.18)",
        }}
      />
      {/* Coffee cup – beige circle left */}
      <div
        className="absolute rounded-full"
        style={{
          width: 90,
          height: 90,
          left: "calc(50% - 80px)",
          top: "calc(50% - 45px)",
          background:
            "radial-gradient(circle at 40% 40%, #7a5230 0%, #4a2e14 70%, #2e1a08 100%)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
        }}
      />
      {/* Coffee steam lines */}
      {[0, 8, -8].map((x, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            width: 2,
            height: 18,
            left: `calc(50% - 80px + ${38 + x}px)`,
            top: "calc(50% - 68px)",
            background:
              "linear-gradient(to top, rgba(120,80,40,0.35), transparent)",
            borderRadius: 2,
          }}
        />
      ))}
      {/* Cookie – dark warm circle right */}
      <div
        className="absolute rounded-full"
        style={{
          width: 80,
          height: 78,
          left: "calc(50% + 18px)",
          top: "calc(50% - 36px)",
          background:
            "radial-gradient(circle at 38% 38%, #6b3c1a 0%, #3e1f0a 60%, #1e0d04 100%)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.22)",
          border: "1.5px solid rgba(200,165,91,0.12)",
        }}
      />
      {/* Cookie chips */}
      {[
        { l: "calc(50% + 30px)", t: "calc(50% - 24px)", w: 12, h: 9 },
        { l: "calc(50% + 52px)", t: "calc(50% - 10px)", w: 10, h: 8 },
        { l: "calc(50% + 24px)", t: "calc(50% + 4px)", w: 14, h: 10 },
      ].map((c, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: c.l,
            top: c.t,
            width: c.w,
            height: c.h,
            background: "#1a0a04",
            borderRadius: 2,
            transform: `rotate(${i * 15 - 10}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export function LifestyleSection() {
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
      id="lifestyle"
      ref={sectionRef}
      className="section-reveal py-16 md:py-24"
      style={{ background: "#06110D" }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <p
          className="text-xs uppercase tracking-[0.35em] mb-6"
          style={{ color: "#C8A55B", fontFamily: "'Inter', sans-serif" }}
        >
          Sunday Feeling
        </p>

        {/* Headline */}
        <h2
          className="text-5xl md:text-7xl font-normal mb-10"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#F4EEE6",
            lineHeight: 1.1,
          }}
        >
          The Sunday Afternoon Slowdown
        </h2>

        {/* CSS Art */}
        <div className="my-12">
          <CoffeeCookieArt />
        </div>

        {/* Quote */}
        <blockquote
          className="text-2xl md:text-3xl italic font-normal mb-12 mx-auto max-w-2xl"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "rgba(244,238,230,0.8)",
            lineHeight: 1.5,
          }}
        >
          &ldquo;We don&rsquo;t just bake cookies. We curate a moment.&rdquo;
        </blockquote>

        {/* Highlight pills */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {["100% Handcrafted", "Baked to Order"].map((pill) => (
            <span
              key={pill}
              className="px-6 py-2.5 rounded-full text-sm font-medium tracking-wide"
              style={{
                background: "#C8A55B",
                color: "#06110D",
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.05em",
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
