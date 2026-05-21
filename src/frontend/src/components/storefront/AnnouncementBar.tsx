export default function AnnouncementBar() {
  const items = [
    "DELIVERY FROM ₹49",
    "FREE DELIVERY ABOVE ₹799",
    "HYDERABAD ONLY",
    "100% EGGLESS & VEGETARIAN",
  ];

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      style={{ backgroundColor: "#1A2E1F", height: "36px" }}
      className="overflow-hidden flex items-center relative"
    >
      <style>{`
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
      `}</style>
      <div className="flex marquee-track whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span
              style={{
                color: "#C8A55B",
                fontSize: "10px",
                letterSpacing: "0.2em",
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                textTransform: "uppercase",
                padding: "0 24px",
              }}
            >
              {item}
            </span>
            <span style={{ color: "#C8A55B", opacity: 0.4, fontSize: "10px" }}>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
