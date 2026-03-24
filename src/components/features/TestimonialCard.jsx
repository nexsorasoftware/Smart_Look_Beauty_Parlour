import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { FaStar, FaStarHalfAlt, FaRegStar, FaQuoteLeft } from "react-icons/fa";
import { SCROLL_VIEWPORT } from "../../utils/constants";

// ─────────────────────────────────────────
//  TESTIMONIAL CARD COMPONENT
//
//  Displays a customer review with:
//    - Star rating
//    - Review text with decorative quote mark
//    - Customer avatar, name, role
//    - Service tag badge
//    - Verified badge
//    - Highlighted snippet
//
//  Variants:
//    "default"   — full card (grid layout)
//    "compact"   — condensed card (sidebar / small grid)
//    "featured"  — large hero testimonial
// ─────────────────────────────────────────

// ── Star Rating Helper ─────────────────────────────────────────────────────
function StarRating({ rating = 5, size = "sm" }) {
  const sizeClass = size === "lg" ? "w-5 h-5" : "w-3.5 h-3.5";
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(
        <FaStar key={i} className={`${sizeClass} text-gold-400`} aria-hidden="true" />
      );
    } else if (i - rating < 1 && i - rating > 0) {
      stars.push(
        <FaStarHalfAlt key={i} className={`${sizeClass} text-gold-400`} aria-hidden="true" />
      );
    } else {
      stars.push(
        <FaRegStar key={i} className={`${sizeClass} text-gray-600`} aria-hidden="true" />
      );
    }
  }

  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {stars}
    </div>
  );
}

// ─────────────────────────────────────────
//  MAIN TESTIMONIAL CARD
// ─────────────────────────────────────────
export default function TestimonialCard({
  testimonial,
  variant = "default",
  animate = true,
  index = 0,
}) {
  if (!testimonial) return null;

  const {
    name,
    role,
    avatar,
    rating = 5,
    date,
    service,
    review,
    highlight,
    verified = false,
  } = testimonial;

  // Staggered animation delay
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: SCROLL_VIEWPORT,
        transition: {
          duration: 0.55,
          ease: [0.4, 0, 0.2, 1],
          delay: Math.min(index * 0.1, 0.5),
        },
      }
    : {};

  // ── DEFAULT VARIANT ─────────────────────────────────────────────────────
  if (variant === "default") {
    return (
      <motion.article
        className="group relative flex flex-col w-full h-full gap-5 p-6 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm hover:border-primary-500/30 transition-all duration-400 overflow-hidden"
        whileHover={{
          y: -6,
          transition: { duration: 0.25, ease: "easeOut" },
        }}
        {...motionProps}
      >
        {/* ── Top inner highlight ────────────── */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
          aria-hidden="true"
        />

        {/* ── Decorative quote icon ─────────── */}
        <div className="absolute top-5 right-5 opacity-[0.06] group-hover:opacity-[0.1] transition-opacity duration-400">
          <FaQuoteLeft
            className="w-16 h-16 text-primary-400"
            aria-hidden="true"
          />
        </div>

        {/* ── Top row: stars + date ─────────── */}
        <div className="flex items-center justify-between gap-3">
          <StarRating rating={rating} />
          {date && (
            <span className="text-xs text-gray-500 font-medium">{date}</span>
          )}
        </div>

        {/* ── Highlight snippet ─────────────── */}
        {highlight && (
          <div className="flex items-center gap-2">
            <div
              className="h-4 w-1 rounded-full flex-shrink-0"
              style={{
                background: "linear-gradient(180deg, #ec4899, #fbbf24)",
              }}
              aria-hidden="true"
            />
            <p
              className="text-sm font-semibold"
              style={{
                background: "linear-gradient(135deg, #ec4899 0%, #fbbf24 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {highlight}
            </p>
          </div>
        )}

        {/* ── Review text ───────────────────── */}
        <p className="text-sm text-gray-400 leading-relaxed line-clamp-3 flex-1">
          &ldquo;{review}&rdquo;
        </p>

        {/* ── Service tag ───────────────────── */}
        {service && (
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
              ✂️ {service}
            </span>
          </div>
        )}

        {/* ── Divider ───────────────────────── */}
        <div className="h-px bg-white/[0.06]" aria-hidden="true" />

        {/* ── Author row ────────────────────── */}
        <div className="flex items-center gap-3">
          {/* Name + role */}
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-sm font-semibold text-white truncate leading-tight">
              {name}
            </span>
            <span className="text-xs text-gray-500 truncate leading-tight">
              {role}
            </span>
          </div>

          {/* Verified badge */}
          {verified && (
            <div
              className="flex items-center gap-1 text-xs text-emerald-400 flex-shrink-0"
              title="Verified review"
            >
              <FiCheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline font-medium">Verified</span>
            </div>
          )}
        </div>

        {/* ── Bottom glow line on hover ──────── */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(90deg, transparent, #ec4899, transparent)",
          }}
          aria-hidden="true"
        />
      </motion.article>
    );
  }

  // ── COMPACT VARIANT ─────────────────────────────────────────────────────
  if (variant === "compact") {
    return (
      <motion.article
        className="group relative flex items-start gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.07] backdrop-blur-sm hover:border-primary-500/25 transition-all duration-300 overflow-hidden"
        whileHover={{
          x: 4,
          transition: { duration: 0.2, ease: "easeOut" },
        }}
        {...motionProps}
      >
        {/* Content */}
        <div className="flex flex-col gap-1.5 min-w-0 flex-1">
          {/* Stars + name row */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-white truncate">
              {name}
            </span>
            <StarRating rating={rating} size="xs" />
          </div>

          {/* Review snippet */}
          <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
            &ldquo;{review}&rdquo;
          </p>

          {/* Highlight */}
          {highlight && (
            <p
              className="text-xs font-semibold"
              style={{
                background: "linear-gradient(135deg, #ec4899 0%, #fbbf24 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              — {highlight}
            </p>
          )}
        </div>
      </motion.article>
    );
  }

  // ── FEATURED VARIANT ────────────────────────────────────────────────────
  if (variant === "featured") {
    return (
      <motion.article
        className="relative flex flex-col items-center text-center gap-7 px-6 py-10 md:px-12 md:py-14 rounded-3xl overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(236,72,153,0.08) 0%, rgba(26,26,26,0.95) 40%, rgba(251,191,36,0.06) 100%)",
          border: "1px solid rgba(236,72,153,0.2)",
        }}
        {...motionProps}
      >
        {/* Background glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(236,72,153,0.12) 0%, transparent 65%)",
          }}
          aria-hidden="true"
        />

        {/* Giant quote mark */}
        <div className="absolute top-6 left-8 opacity-[0.07]">
          <FaQuoteLeft className="w-24 h-24 text-primary-400" aria-hidden="true" />
        </div>

        {/* Stars */}
        <StarRating rating={rating} size="lg" />

        {/* Review */}
        <blockquote className="relative z-10 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed font-accent italic">
          &ldquo;{review}&rdquo;
        </blockquote>

        {/* Highlight line */}
        {highlight && (
          <p
            className="text-base font-bold tracking-wide"
            style={{
              background: "linear-gradient(135deg, #ec4899 0%, #fbbf24 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ✦ {highlight}
          </p>
        )}

        {/* Divider */}
        <div
          className="w-16 h-0.5 rounded-full"
          style={{ background: "linear-gradient(90deg, #ec4899, #fbbf24)" }}
          aria-hidden="true"
        />

        {/* Author */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-heading font-semibold text-base text-white">
              {name}
            </span>
            <span className="text-xs text-gray-500">{role}</span>
          </div>

          {/* Service + verified */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {service && (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20">
                ✂️ {service}
              </span>
            )}
            {verified && (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                <FiCheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Verified Review
              </span>
            )}
          </div>
        </div>
      </motion.article>
    );
  }

  return null;
}
