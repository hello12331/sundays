import { useEffect, useRef } from "react";

const craftFeatures = [
  {
    title: "Browned Butter",
    desc: "We brown every gram of butter until it smells of toffee and hazelnuts.",
  },
  {
    title: "24-Hour Cold Rest",
    desc: "The dough rests for 24 hours for deeper flavour and fudgy texture.",
  },
  {
    title: "Premium Chocolate",
    desc: "70% dark chocolate hand-chopped into uneven chunks.",
  },
  {
    title: "100% Eggless",
    desc: "Specialized eggless recipe for softer texture.",
  },
];

function CookieArt() {
  return (
    <div className="relative w-full h-[420px] flex items-center justify-center">
      {/* Base dark cookie circle */}
      <div
        className="absolute rounded-full"
        style={{
          width: 340,
          height: 340,
          background:
            "radial-gradient(circle at 38% 35%, #5c3418 0%, #3a1e0c 45%, #1e0e05 100%)",
          boxShadow:
            "0 24px 80px rgba(0,0,0,0.7), inset 0 -8px 32px rgba(200,165,91,0.06)",
        }}
      />
      {/* Golden shimmer ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: 344,
          height: 344,
          background: "transparent",
          border: "1.5px solid rgba(200,165,91,0.18)",
        }}
      />
      {/* Texture cracks */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <div
          key={deg}
          className="absolute"
          style={{
            width: 2,
            height: 40,
            background:
              "linear-gradient(to bottom, transparent, rgba(200,165,91,0.15), transparent)",
            transform: `rotate(${deg}deg) translateY(-120px)`,
            transformOrigin: "center 120px",
          }}
        />
      ))}
      {/* Chocolate chunks */}
      {[
        { top: "28%", left: "28%", w: 38, h: 28, rotate: 18 },
        { top: "52%", left: "20%", w: 28, h: 22, rotate: -12 },
        { top: "38%", left: "56%", w: 44, h: 30, rotate: 8 },
        { top: "62%", left: "50%", w: 32, h: 24, rotate: -22 },
        { top: "22%", left: "50%", w: 26, h: 20, rotate: 30 },
        { top: "68%", left: "34%", w: 36, h: 26, rotate: -5 },
      ].map(({ top, left, w, h, rotate }, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top,
            left,
            width: w,
            height: h,
            transform: `rotate(${rotate}deg)`,
            background:
              "linear-gradient(135deg, #2d1508 0%, #1a0c04 60%, #3d2010 100%)",
            borderRadius: 4,
            boxShadow: "0 2px 8px rgba(0,0,0,0.6)",
          }}
        />
      ))}
      {/* Gold highlight chips */}
      {[
        { top: "32%", left: "40%", size: 8 },
        { top: "55%", left: "60%", size: 6 },
        { top: "45%", left: "30%", size: 7 },
      ].map(({ top, left, size }, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            top,
            left,
            width: size,
            height: size,
            background:
              "radial-gradient(circle, rgba(200,165,91,0.7) 0%, rgba(200,165,91,0.1) 100%)",
          }}
        />
      ))}
    </div>
  );
}

export function CraftSection() {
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
      id="craft"
      ref={sectionRef}
      className="section-reveal py-16 md:py-24"
      style={{ background: "#0A1511" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <p
          className="text-center text-xs uppercase tracking-[0.3em] mb-4"
          style={{ color: "#C8A55B" }}
        >
          The Craft
        </p>

        <h2
          className="text-center text-4xl md:text-6xl mb-16 font-normal"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#F4EEE6",
            lineHeight: 1.15,
          }}
        >
          Why Our Cookies Taste Different
        </h2>

        {/* Split screen */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT: Cookie art */}
          <div className="flex justify-center">
            <CookieArt />
          </div>

          {/* RIGHT: Feature list */}
          <div className="space-y-8">
            {craftFeatures.map((f, i) => (
              <div
                key={f.title}
                className="flex gap-5 items-start"
                style={{
                  transitionDelay: `${i * 120}ms`,
                }}
              >
                {/* Gold number */}
                <span
                  className="flex-shrink-0 text-sm font-mono mt-1"
                  style={{
                    color: "#C8A55B",
                    minWidth: 28,
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.1rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  0{i + 1}
                </span>

                {/* Left gold border */}
                <div
                  className="flex-shrink-0 w-px self-stretch"
                  style={{ background: "rgba(200,165,91,0.35)" }}
                />

                <div>
                  <h3
                    className="text-xl md:text-2xl font-normal mb-1"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "#C8A55B",
                    }}
                  >
                    {f.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: "#8A847A",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
