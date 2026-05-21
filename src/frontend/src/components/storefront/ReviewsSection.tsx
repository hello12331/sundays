import { createActor } from "@/backend";
import { useApprovedReviews } from "@/hooks/useStorefront";
import type { StorefrontReview } from "@/types/storefront";
import { useActor } from "@caffeineai/core-infrastructure";
import { useCallback, useEffect, useRef, useState } from "react";

const SPEED = 0.45; // px per frame

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          style={{
            color: s <= rating ? "#D4AF37" : "rgba(200,165,91,0.2)",
            fontSize: 16,
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function InitialsAvatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  return (
    <div
      style={{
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
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
      }}
    >
      {initials}
    </div>
  );
}

function ReviewCard({ review }: { review: StorefrontReview }) {
  const formattedDate = new Date(review.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      data-ocid="reviews.item.card"
      style={{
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
        userSelect: "none",
      }}
    >
      {/* TOP: stars + date */}
      <div className="flex items-center justify-between mb-4">
        <StarDisplay rating={review.rating} />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            color: "#8A847A",
            fontSize: "0.72rem",
            letterSpacing: "0.04em",
          }}
        >
          {formattedDate}
        </span>
      </div>

      {/* MIDDLE: review text */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#F4EEE6",
          fontSize: "0.875rem",
          lineHeight: 1.75,
          flex: 1,
          display: "-webkit-box",
          WebkitLineClamp: 5,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          marginBottom: 20,
        }}
      >
        &ldquo;{review.reviewText}&rdquo;
      </p>

      {/* BOTTOM: profile image + name + role */}
      <div className="flex items-center gap-3">
        {review.profileImage ? (
          <img
            src={review.profileImage}
            alt={review.customerName}
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              objectFit: "cover",
              flexShrink: 0,
              border: "2.5px solid rgba(255,255,255,0.15)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            }}
            onError={(e) => {
              // fallback: hide image and show initials
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <InitialsAvatar name={review.customerName} />
        )}
        <div>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#C8A55B",
              fontSize: "1.05rem",
              fontWeight: 500,
              lineHeight: 1.2,
            }}
          >
            {review.customerName}
          </p>
          {review.reviewerRole && (
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                color: "#8A847A",
                fontSize: "0.72rem",
                marginTop: 2,
                letterSpacing: "0.04em",
              }}
            >
              {review.reviewerRole}
            </p>
          )}
          {review.isVerifiedPurchase && (
            <span
              style={{
                display: "inline-block",
                marginTop: 4,
                background: "rgba(200,165,91,0.12)",
                color: "#C8A55B",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.6rem",
                letterSpacing: "0.08em",
                padding: "2px 8px",
                borderRadius: 99,
                border: "1px solid rgba(200,165,91,0.25)",
              }}
            >
              ✓ VERIFIED
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function StarSelector({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1" aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          data-ocid={`review.star.${s}`}
          aria-label={`Rate ${s} star`}
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(s)}
          className="text-2xl transition-transform hover:scale-110"
          style={{
            color: s <= (hovered || value) ? "#D4AF37" : "rgba(200,165,91,0.2)",
          }}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { reviews, loading } = useApprovedReviews();
  const { actor } = useActor(createActor);

  // ─── rAF infinite scroll refs ───
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const rafRef = useRef<number>(0);
  const isPausedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragOffsetRef = useRef(0);

  // Form state
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Duplicate cards for seamless loop
  const loopReviews: StorefrontReview[] =
    reviews.length > 0 ? [...reviews, ...reviews] : [];

  // ─── Animation loop ───
  const animate = useCallback(() => {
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

  useEffect(() => {
    if (reviews.length === 0) return;
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate, reviews.length]);

  // ─── Touch handlers ───
  const handleTouchStart = (e: React.TouchEvent) => {
    isPausedRef.current = true;
    dragStartXRef.current = e.touches[0].clientX;
    dragOffsetRef.current = offsetRef.current;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!trackRef.current) return;
    const delta = dragStartXRef.current - e.touches[0].clientX;
    const half = trackRef.current.scrollWidth / 2;
    const newOffset = Math.max(
      0,
      Math.min(dragOffsetRef.current + delta, half),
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

  // Section visibility animation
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
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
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
        null,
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

  const inputStyle: React.CSSProperties = {
    background: "rgba(10,21,17,0.5)",
    border: "1px solid rgba(200,165,91,0.3)",
    color: "#F4EEE6",
    fontFamily: "'Inter', sans-serif",
    borderRadius: 8,
    padding: "12px 16px",
    width: "100%",
    outline: "none",
    fontSize: "0.9rem",
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="section-reveal py-20 md:py-28"
      style={{ background: "#06110D", overflow: "hidden" }}
    >
      {/* ─── HEADING ─── */}
      <div className="max-w-6xl mx-auto px-6">
        <p
          className="text-center text-xs uppercase tracking-[0.35em] mb-4"
          style={{ color: "#C8A55B", fontFamily: "'Inter', sans-serif" }}
        >
          Community
        </p>
        <h2
          className="text-center font-normal mb-12"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#F4EEE6",
            fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
            lineHeight: 1.15,
          }}
        >
          Share your Sunday bite.
        </h2>
      </div>

      {/* ─── REVIEWS CAROUSEL ─── */}
      <div className="mb-16">
        {loading ? (
          <div className="flex gap-6 px-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                data-ocid="reviews.loading_state"
                className="flex-shrink-0 rounded-3xl animate-pulse"
                style={{
                  background: "rgba(200,165,91,0.08)",
                  height: 240,
                  width: "min(420px, 82vw)",
                }}
              />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div
            data-ocid="reviews.empty_state"
            className="text-center py-12 px-6"
          >
            <p
              className="text-lg italic"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "#8A847A",
              }}
            >
              First reviews are coming soon.
            </p>
          </div>
        ) : (
          /* Outer wrapper: gradient fade edges + mobile padding */
          <div
            style={{
              overflow: "hidden",
              paddingLeft: "clamp(16px, 4vw, 48px)",
              paddingRight: "clamp(16px, 4vw, 48px)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          >
            {/* Scrolling track — NO CSS transition; rAF drives transforms */}
            <div
              ref={trackRef}
              data-ocid="reviews.list"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseLeave}
              style={{
                display: "flex",
                gap: 24,
                willChange: "transform",
                cursor: "grab",
              }}
            >
              {loopReviews.map((rev, i) => (
                <ReviewCard key={`${rev.id}-${i}`} review={rev} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ─── REVIEW FORM ─── */}
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="max-w-xl mx-auto rounded-2xl p-6 md:p-10"
          style={{
            background: "#0A1511",
            border: "1px solid rgba(200,165,91,0.2)",
          }}
        >
          <h3
            className="text-2xl md:text-3xl font-normal mb-8 text-center"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#F4EEE6",
            }}
          >
            Leave your Sunday story
          </h3>

          {success ? (
            <div data-ocid="review.success_state" className="text-center py-6">
              <p
                className="text-lg"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#C8A55B",
                }}
              >
                Thank you! Your review is pending approval.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="mt-4 text-xs uppercase tracking-widest"
                style={{ color: "#8A847A", fontFamily: "'Inter', sans-serif" }}
              >
                Write another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs uppercase tracking-widest mb-2"
                  style={{
                    color: "#8A847A",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Your Name
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya S."
                  data-ocid="review.name_input"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#C8A55B";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(200,165,91,0.3)";
                  }}
                />
              </div>

              <div>
                <p
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{
                    color: "#8A847A",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Rating
                </p>
                <StarSelector value={rating} onChange={setRating} />
              </div>

              <div>
                <label
                  htmlFor="review-text"
                  className="block text-xs uppercase tracking-widest mb-2"
                  style={{
                    color: "#8A847A",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Your Review
                </label>
                <textarea
                  id="review-text"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="How was your Sunday experience?"
                  rows={4}
                  data-ocid="review.textarea"
                  style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#C8A55B";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "rgba(200,165,91,0.3)";
                  }}
                />
              </div>

              <div>
                <span
                  className="block text-xs uppercase tracking-widest mb-2"
                  style={{
                    color: "#8A847A",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  Photo (Optional)
                </span>
                <label
                  htmlFor="review-photo"
                  data-ocid="review.upload_button"
                  className="inline-flex items-center gap-2 cursor-pointer px-5 py-2.5 rounded-lg text-sm transition-colors"
                  style={{
                    border: "1px solid rgba(200,165,91,0.4)",
                    color: "#C8A55B",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  {photoName || "Upload Photo"}
                  <input
                    id="review-photo"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) =>
                      setPhotoName(e.target.files?.[0]?.name ?? "")
                    }
                  />
                </label>
              </div>

              {error && (
                <p
                  data-ocid="review.error_state"
                  className="text-sm"
                  style={{
                    color: "#e05050",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-ocid="review.submit_button"
                className="w-full py-3.5 rounded-lg text-sm font-medium tracking-widest uppercase transition-all"
                style={{
                  background: submitting ? "rgba(200,165,91,0.5)" : "#C8A55B",
                  color: "#06110D",
                  fontFamily: "'Inter', sans-serif",
                  cursor: submitting ? "not-allowed" : "pointer",
                }}
              >
                {submitting ? "Sharing…" : "Share your Review"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
