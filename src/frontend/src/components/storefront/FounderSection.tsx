import { useEffect, useRef } from "react";

export function FounderSection() {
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
      id="our-story"
      ref={sectionRef}
      className="section-reveal py-12 pb-6 md:py-20 md:pb-16"
      style={{ background: "#06110D" }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Label */}
        <p
          className="text-xs uppercase tracking-[0.35em] mb-6"
          style={{ color: "#C8A55B", fontFamily: "'Inter', sans-serif" }}
        >
          Our Story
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
          Made in Hyderabad, with love.
        </h2>

        {/* Thin gold divider */}
        <div
          className="w-16 h-px mx-auto mb-10"
          style={{ background: "rgba(200,165,91,0.4)" }}
        />

        {/* Story text */}
        <p
          className="text-base md:text-lg leading-loose max-w-prose mx-auto mb-16"
          style={{
            color: "#8A847A",
            fontFamily: "'Inter', sans-serif",
            lineHeight: 2,
          }}
        >
          Started as an obsession to create the perfect chocolate chip cookie in
          Hyderabad. Small batches. Fresh baking. No preservatives. Premium
          ingredients. Every cookie handmade with care.
        </p>

        {/* Founder block */}
        <div className="flex flex-col items-center gap-5">
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full flex-shrink-0"
            style={{
              background:
                "radial-gradient(circle at 38% 32%, #8a5c30 0%, #5a3318 50%, #2e1a0a 100%)",
              boxShadow:
                "0 8px 32px rgba(200,165,91,0.15), 0 0 0 2px rgba(200,165,91,0.2)",
            }}
          />

          {/* Name */}
          <p
            className="text-3xl italic font-normal"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#C8A55B",
            }}
          >
            Vishnu
          </p>

          {/* Role */}
          <p
            className="text-xs uppercase tracking-[0.3em]"
            style={{
              color: "#4A3728",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            Founder, Sundays Hyderabad
          </p>
        </div>
      </div>
    </section>
  );
}
