import { motion } from "framer-motion";
import { FADE_UP, SCROLL_VIEWPORT } from "../../utils/constants";

// ─────────────────────────────────────────
//  SECTION TITLE COMPONENT
//  Used at the top of every page section
//
//  Props:
//    eyebrow    — small label above the heading (e.g. "Our Services")
//    title      — main heading text
//    titleGradient — portion of title to render in gradient (optional)
//    subtitle   — supporting paragraph below the heading
//    align      — "left" | "center" | "right"  (default: "center")
//    size       — "sm" | "md" | "lg" | "xl"    (default: "md")
//    divider    — show the gradient divider line (default: true)
//    dark       — light text on dark bg (default: true)
//    animate    — enable scroll animation  (default: true)
//    className  — extra wrapper classes
// ─────────────────────────────────────────

const ALIGN_MAP = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

const DIVIDER_ALIGN_MAP = {
  left: "mr-auto",
  center: "mx-auto",
  right: "ml-auto",
};

const HEADING_SIZES = {
  sm: "text-2xl md:text-3xl",
  md: "text-3xl md:text-4xl lg:text-5xl",
  lg: "text-4xl md:text-5xl lg:text-6xl",
  xl: "text-5xl md:text-6xl lg:text-7xl",
};

const SUBTITLE_SIZES = {
  sm: "text-sm md:text-base",
  md: "text-base md:text-lg",
  lg: "text-lg md:text-xl",
  xl: "text-xl md:text-2xl",
};

export default function SectionTitle({
  eyebrow,
  title,
  titleGradient,
  subtitle,
  align = "center",
  size = "md",
  divider = true,
  dark = true,
  animate = true,
  className = "",
}) {
  const alignClass = ALIGN_MAP[align] ?? ALIGN_MAP.center;
  const dividerAlignClass = DIVIDER_ALIGN_MAP[align] ?? DIVIDER_ALIGN_MAP.center;
  const headingSize = HEADING_SIZES[size] ?? HEADING_SIZES.md;
  const subtitleSize = SUBTITLE_SIZES[size] ?? SUBTITLE_SIZES.md;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subtitleColor = dark ? "text-gray-400" : "text-gray-600";
  const eyebrowColor = dark
    ? "text-primary-400 border-primary-500/30 bg-primary-500/10"
    : "text-primary-600 border-primary-400/40 bg-primary-500/8";

  // Split the title into the regular part and the gradient part
  // If `titleGradient` is provided, we render it as a gradient span inside the heading
  function renderTitle() {
    if (!titleGradient) {
      return <span>{title}</span>;
    }

    const idx = title.indexOf(titleGradient);
    if (idx === -1) {
      return <span>{title}</span>;
    }

    const before = title.slice(0, idx);
    const after = title.slice(idx + titleGradient.length);

    return (
      <>
        {before && <span>{before}</span>}
        <span
          className="text-gradient"
          style={{
            background: "linear-gradient(135deg, #ec4899 0%, #fbbf24 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {titleGradient}
        </span>
        {after && <span>{after}</span>}
      </>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    },
  };

  const Wrapper = animate ? motion.div : "div";
  const Item = animate ? motion.div : "div";

  const wrapperProps = animate
    ? {
        initial: "hidden",
        whileInView: "visible",
        viewport: SCROLL_VIEWPORT,
        variants: containerVariants,
      }
    : {};

  const itemProps = animate ? { variants: itemVariants } : {};

  return (
    <Wrapper
      className={`flex flex-col gap-4 ${alignClass} ${className}`}
      {...wrapperProps}
    >
      {/* ── Eyebrow label ─────────────────── */}
      {eyebrow && (
        <Item {...itemProps}>
          <span
            className={[
              "inline-flex items-center gap-2",
              "text-xs font-bold uppercase tracking-[0.18em]",
              "px-4 py-1.5 rounded-full",
              "border",
              eyebrowColor,
            ].join(" ")}
          >
            {/* Decorative dot */}
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0"
              aria-hidden="true"
            />
            {eyebrow}
          </span>
        </Item>
      )}

      {/* ── Main heading ──────────────────── */}
      {title && (
        <Item {...itemProps}>
          <h2
            className={[
              "font-heading font-bold leading-tight tracking-tight",
              headingSize,
              textColor,
            ].join(" ")}
          >
            {renderTitle()}
          </h2>
        </Item>
      )}

      {/* ── Divider line ──────────────────── */}
      {divider && (
        <Item {...itemProps}>
          <div
            className={[
              "h-1 w-16 rounded-full",
              dividerAlignClass,
            ].join(" ")}
            style={{
              background: "linear-gradient(90deg, #ec4899, #fbbf24)",
            }}
            aria-hidden="true"
          />
        </Item>
      )}

      {/* ── Subtitle ──────────────────────── */}
      {subtitle && (
        <Item {...itemProps}>
          <p
            className={[
              "max-w-2xl leading-relaxed font-body",
              subtitleSize,
              subtitleColor,
            ].join(" ")}
          >
            {subtitle}
          </p>
        </Item>
      )}
    </Wrapper>
  );
}

// ─────────────────────────────────────────
//  PAGE HERO TITLE
//  Larger variant used in page <hero> sections
// ─────────────────────────────────────────

export function PageHeroTitle({
  eyebrow,
  title,
  titleGradient,
  subtitle,
  className = "",
  animate = true,
}) {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
    },
  };

  const Wrapper = animate ? motion.div : "div";
  const Item = animate ? motion.div : "div";

  const wrapperProps = animate
    ? {
        initial: "hidden",
        animate: "visible",
        variants: containerVariants,
      }
    : {};

  const itemProps = animate ? { variants: itemVariants } : {};

  function renderHeroTitle() {
    if (!titleGradient || !title.includes(titleGradient)) {
      return <span>{title}</span>;
    }
    const idx = title.indexOf(titleGradient);
    const before = title.slice(0, idx);
    const after = title.slice(idx + titleGradient.length);
    return (
      <>
        {before && <span>{before}</span>}
        <span
          style={{
            background: "linear-gradient(135deg, #ec4899 0%, #fbbf24 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {titleGradient}
        </span>
        {after && <span>{after}</span>}
      </>
    );
  }

  return (
    <Wrapper
      className={`flex flex-col items-center text-center gap-5 ${className}`}
      {...wrapperProps}
    >
      {eyebrow && (
        <Item {...itemProps}>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border bg-primary-500/10 text-primary-400 border-primary-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400" aria-hidden="true" />
            {eyebrow}
          </span>
        </Item>
      )}

      {title && (
        <Item {...itemProps}>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-white">
            {renderHeroTitle()}
          </h1>
        </Item>
      )}

      <Item {...itemProps}>
        <div
          className="h-1 w-20 rounded-full mx-auto"
          style={{ background: "linear-gradient(90deg, #ec4899, #fbbf24)" }}
          aria-hidden="true"
        />
      </Item>

      {subtitle && (
        <Item {...itemProps}>
          <p className="max-w-xl text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed font-body">
            {subtitle}
          </p>
        </Item>
      )}
    </Wrapper>
  );
}
