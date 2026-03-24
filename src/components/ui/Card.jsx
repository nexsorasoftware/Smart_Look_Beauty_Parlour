import { motion } from "framer-motion";
import { SCALE_UP, SCROLL_VIEWPORT } from "../../utils/constants";

// ─────────────────────────────────────────
//  CARD COMPONENT LIBRARY
//  Variants:
//    <Card>            — base glass card
//    <ImageCard>       — image + overlay content card
//    <FeatureCard>     — icon + title + body feature block
//    <StatCard>        — single stat (number + label)
//    <TestimonialCard> — moved to features/ but base layout here
// ─────────────────────────────────────────

// ── Base Glass Card ────────────────────────────────────────────────────────
/**
 * Card
 * A generic glassmorphism surface container.
 *
 * Props:
 *   children   — content
 *   hover      — enable lift-on-hover effect (default: true)
 *   glow       — enable pink glow border on hover (default: false)
 *   padding    — "none" | "sm" | "md" | "lg"  (default: "md")
 *   rounded    — "md" | "lg" | "xl" | "2xl"   (default: "2xl")
 *   animate    — scroll-trigger fade-in        (default: true)
 *   className  — extra classes
 *   onClick    — click handler
 */
export default function Card({
  children,
  hover = true,
  glow = false,
  padding = "md",
  rounded = "2xl",
  animate = true,
  className = "",
  onClick,
  ...rest
}) {
  const paddingMap = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    xl: "p-10",
  };

  const roundedMap = {
    md: "rounded-xl",
    lg: "rounded-2xl",
    xl: "rounded-3xl",
    "2xl": "rounded-3xl",
  };

  const baseClasses = [
    // Glass surface
    "relative overflow-hidden",
    "bg-white/[0.04] backdrop-blur-sm",
    "border border-white/[0.08]",
    // Rounded
    roundedMap[rounded] ?? "rounded-3xl",
    // Padding
    paddingMap[padding] ?? "p-6",
    // Glow border
    glow
      ? "hover:border-primary-500/40 hover:shadow-pink-glow transition-shadow duration-300"
      : "",
    // Cursor
    onClick ? "cursor-pointer" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps = {
    ...(animate
      ? {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: SCROLL_VIEWPORT,
          transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
        }
      : {}),
    ...(hover
      ? {
          whileHover: { y: -6, transition: { duration: 0.25, ease: "easeOut" } },
        }
      : {}),
  };

  return (
    <motion.div
      className={baseClasses}
      onClick={onClick}
      {...motionProps}
      {...rest}
    >
      {/* Subtle inner highlight at top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
}

// ── Image Card ─────────────────────────────────────────────────────────────
/**
 * ImageCard
 * Full-bleed image card with gradient overlay and text content at the bottom.
 *
 * Props:
 *   image      — src URL
 *   alt        — img alt text
 *   title      — overlay heading
 *   subtitle   — overlay sub-text
 *   tag        — optional badge label
 *   tagColor   — "pink" | "gold" | "green" | "blue" (default: "pink")
 *   aspectRatio — "portrait" | "landscape" | "square" (default: "portrait")
 *   hover      — enable scale-on-hover  (default: true)
 *   animate    — scroll animation       (default: true)
 *   onClick    — click handler
 *   children   — extra overlay content
 *   className  — extra wrapper classes
 */
export function ImageCard({
  image,
  alt = "",
  title,
  subtitle,
  tag,
  tagColor = "pink",
  aspectRatio = "portrait",
  hover = true,
  animate = true,
  onClick,
  children,
  className = "",
  ...rest
}) {
  const aspectMap = {
    portrait: "aspect-[3/4]",
    landscape: "aspect-[16/9]",
    square: "aspect-square",
    tall: "aspect-[2/3]",
    wide: "aspect-[4/3]",
  };

  const tagColorMap = {
    pink: "bg-primary-500/90 text-white",
    gold: "bg-gold-400/90 text-dark-900",
    green: "bg-emerald-500/90 text-white",
    blue: "bg-sky-500/90 text-white",
    purple: "bg-purple-500/90 text-white",
  };

  const outerClasses = [
    "relative overflow-hidden rounded-2xl group",
    aspectMap[aspectRatio] ?? "aspect-[3/4]",
    onClick ? "cursor-pointer" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps = {
    ...(animate
      ? {
          initial: { opacity: 0, scale: 0.96 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: SCROLL_VIEWPORT,
          transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
        }
      : {}),
  };

  return (
    <motion.div
      className={outerClasses}
      onClick={onClick}
      {...motionProps}
      {...rest}
    >
      {/* ── Background image ──────────────── */}
      <motion.img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
        animate={hover ? undefined : undefined}
        whileHover={hover ? { scale: 1.07 } : undefined}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformOrigin: "center" }}
      />

      {/* ── Gradient overlay ──────────────── */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
        aria-hidden="true"
      />

      {/* ── Tag badge ─────────────────────── */}
      {tag && (
        <div className="absolute top-3 left-3 z-10">
          <span
            className={[
              "text-[10px] font-bold uppercase tracking-widest",
              "px-2.5 py-1 rounded-full",
              "backdrop-blur-sm",
              tagColorMap[tagColor] ?? tagColorMap.pink,
            ].join(" ")}
          >
            {tag}
          </span>
        </div>
      )}

      {/* ── Bottom content ────────────────── */}
      {(title || subtitle || children) && (
        <div className="absolute inset-x-0 bottom-0 z-10 p-5">
          {title && (
            <h3 className="font-heading font-semibold text-lg text-white leading-tight mb-1">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-300 line-clamp-2">{subtitle}</p>
          )}
          {children}
        </div>
      )}

      {/* ── Hover shine effect ────────────── */}
      {hover && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}

// ── Feature Card ───────────────────────────────────────────────────────────
/**
 * FeatureCard
 * Icon-driven feature highlight card.
 *
 * Props:
 *   icon       — emoji string or React node
 *   title      — feature name
 *   description — short supporting text
 *   tag        — optional small badge
 *   accent     — "pink" | "gold" | "green" | "blue" (default: "pink")
 *   size       — "sm" | "md" | "lg"  (default: "md")
 *   animate    — scroll animation    (default: true)
 *   className  — extra classes
 *   onClick    — click handler
 */
export function FeatureCard({
  icon,
  title,
  description,
  tag,
  accent = "pink",
  size = "md",
  animate = true,
  className = "",
  onClick,
  children,
  ...rest
}) {
  const accentMap = {
    pink: {
      icon: "bg-primary-500/15 text-primary-400",
      tag: "bg-primary-500/10 text-primary-400 border-primary-500/20",
      border: "hover:border-primary-500/30",
    },
    gold: {
      icon: "bg-gold-400/15 text-gold-400",
      tag: "bg-gold-400/10 text-gold-400 border-gold-400/20",
      border: "hover:border-gold-400/30",
    },
    green: {
      icon: "bg-emerald-500/15 text-emerald-400",
      tag: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      border: "hover:border-emerald-500/30",
    },
    blue: {
      icon: "bg-sky-500/15 text-sky-400",
      tag: "bg-sky-500/10 text-sky-400 border-sky-500/20",
      border: "hover:border-sky-500/30",
    },
  };

  const sizeMap = {
    sm: { padding: "p-5", iconSize: "w-10 h-10 text-xl", title: "text-base", body: "text-sm" },
    md: { padding: "p-6", iconSize: "w-12 h-12 text-2xl", title: "text-lg", body: "text-sm" },
    lg: { padding: "p-8", iconSize: "w-14 h-14 text-3xl", title: "text-xl", body: "text-base" },
  };

  const colors = accentMap[accent] ?? accentMap.pink;
  const sizes = sizeMap[size] ?? sizeMap.md;

  const cardClasses = [
    "relative overflow-hidden rounded-2xl",
    "bg-white/[0.04] backdrop-blur-sm",
    "border border-white/[0.07]",
    "transition-all duration-300",
    colors.border,
    sizes.padding,
    onClick ? "cursor-pointer" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps = {
    ...(animate
      ? {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: SCROLL_VIEWPORT,
          transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
        }
      : {}),
    whileHover: { y: -5, transition: { duration: 0.22, ease: "easeOut" } },
  };

  return (
    <motion.div
      className={cardClasses}
      onClick={onClick}
      {...motionProps}
      {...rest}
    >
      {/* Top highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="flex flex-col gap-4">
        {/* ── Icon ────────────────────────── */}
        {icon && (
          <div
            className={[
              "flex items-center justify-center rounded-xl flex-shrink-0",
              "self-start",
              sizes.iconSize,
              colors.icon,
            ].join(" ")}
          >
            {icon}
          </div>
        )}

        {/* ── Title + tag row ──────────────── */}
        <div className="flex items-start justify-between gap-2">
          {title && (
            <h3
              className={[
                "font-heading font-semibold text-white leading-snug",
                sizes.title,
              ].join(" ")}
            >
              {title}
            </h3>
          )}
          {tag && (
            <span
              className={[
                "flex-shrink-0 text-[10px] font-bold uppercase tracking-wider",
                "px-2 py-0.5 rounded-full border",
                colors.tag,
              ].join(" ")}
            >
              {tag}
            </span>
          )}
        </div>

        {/* ── Description ──────────────────── */}
        {description && (
          <p
            className={[
              "text-gray-400 leading-relaxed line-clamp-3",
              sizes.body,
            ].join(" ")}
          >
            {description}
          </p>
        )}

        {/* ── Extra content slot ────────────── */}
        {children}
      </div>
    </motion.div>
  );
}

// ── Stat Card ──────────────────────────────────────────────────────────────
/**
 * StatCard
 * Displays a single metric — number + label + optional icon.
 *
 * Props:
 *   value      — the big number/text (e.g. "5,000+")
 *   label      — description label
 *   icon       — emoji or React node
 *   accent     — "pink" | "gold"   (default: "pink")
 *   animate    — scroll animation  (default: true)
 *   className  — extra classes
 */
export function StatCard({
  value,
  label,
  icon,
  accent = "pink",
  animate = true,
  className = "",
  ...rest
}) {
  const accentColor =
    accent === "gold"
      ? "text-gold-400"
      : "text-primary-400";

  const motionProps = animate
    ? {
        initial: { opacity: 0, scale: 0.88 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: SCROLL_VIEWPORT,
        transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
      }
    : {};

  return (
    <motion.div
      className={[
        "relative flex flex-col items-center text-center gap-2",
        "p-6 rounded-2xl",
        "bg-white/[0.04] border border-white/[0.07]",
        "backdrop-blur-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...motionProps}
      {...rest}
    >
      {/* Glow dot */}
      <div
        className={[
          "w-2 h-2 rounded-full mb-1",
          accent === "gold" ? "bg-gold-400" : "bg-primary-500",
        ].join(" ")}
        aria-hidden="true"
      />

      {icon && (
        <span className="text-3xl leading-none" aria-hidden="true">
          {icon}
        </span>
      )}

      <span
        className={[
          "font-heading font-bold text-4xl md:text-5xl leading-none tracking-tight",
          accentColor,
        ].join(" ")}
      >
        {value}
      </span>

      {label && (
        <span className="text-sm font-medium text-gray-400 tracking-wide">
          {label}
        </span>
      )}
    </motion.div>
  );
}

// ── Highlight Card ─────────────────────────────────────────────────────────
/**
 * HighlightCard
 * A decorative card with a gradient border accent on the left side.
 * Good for "why choose us" or "process steps".
 *
 * Props:
 *   step       — step number or short label
 *   title      — heading
 *   description — body text
 *   icon       — emoji / React node
 *   animate    — scroll animation (default: true)
 *   className  — extra classes
 */
export function HighlightCard({
  step,
  title,
  description,
  icon,
  animate = true,
  className = "",
  ...rest
}) {
  const motionProps = animate
    ? {
        initial: { opacity: 0, x: -20 },
        whileInView: { opacity: 1, x: 0 },
        viewport: SCROLL_VIEWPORT,
        transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
        whileHover: { x: 4, transition: { duration: 0.2 } },
      }
    : {};

  return (
    <motion.div
      className={[
        "relative flex items-start gap-5 p-6 rounded-2xl",
        "bg-white/[0.04] border border-white/[0.07]",
        "backdrop-blur-sm overflow-hidden",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...motionProps}
      {...rest}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 inset-y-0 w-1 rounded-r-full"
        style={{
          background: "linear-gradient(180deg, #ec4899, #fbbf24)",
        }}
        aria-hidden="true"
      />

      {/* Step badge */}
      {(step !== undefined || icon) && (
        <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-primary-500/15 text-primary-400 font-heading font-bold text-lg">
          {icon ?? step}
        </div>
      )}

      <div className="flex flex-col gap-1.5 min-w-0">
        {title && (
          <h4 className="font-heading font-semibold text-base text-white leading-snug">
            {title}
          </h4>
        )}
        {description && (
          <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
        )}
      </div>
    </motion.div>
  );
}
