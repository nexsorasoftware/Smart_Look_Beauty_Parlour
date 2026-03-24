import { forwardRef } from "react";
import { motion } from "framer-motion";

// ─────────────────────────────────────────
//  BUTTON COMPONENT
//  Variants: primary | outline | ghost | gold | danger
//  Sizes:    sm | md | lg | xl
//  Supports: loading state, icons, disabled, full-width, as-link
// ─────────────────────────────────────────

const VARIANTS = {
  primary: [
    "bg-primary-500 hover:bg-primary-600 active:bg-primary-700",
    "text-white",
    "border-2 border-primary-500 hover:border-primary-600",
    "shadow-pink-glow hover:shadow-lg",
  ].join(" "),

  outline: [
    "bg-transparent hover:bg-primary-500/10",
    "text-primary-400 hover:text-primary-300",
    "border-2 border-primary-500/60 hover:border-primary-400",
  ].join(" "),

  ghost: [
    "bg-transparent hover:bg-white/6",
    "text-gray-300 hover:text-white",
    "border-2 border-transparent",
  ].join(" "),

  gold: [
    "bg-gold-400 hover:bg-gold-500 active:bg-gold-600",
    "text-dark-900 font-bold",
    "border-2 border-gold-400 hover:border-gold-500",
    "shadow-gold-glow hover:shadow-lg",
  ].join(" "),

  danger: [
    "bg-red-600 hover:bg-red-700 active:bg-red-800",
    "text-white",
    "border-2 border-red-600 hover:border-red-700",
  ].join(" "),

  dark: [
    "bg-dark-700 hover:bg-dark-600",
    "text-gray-200 hover:text-white",
    "border-2 border-dark-600 hover:border-dark-500",
  ].join(" "),

  whatsapp: [
    "bg-[#25D366] hover:bg-[#1ebe5d] active:bg-[#17a34a]",
    "text-white font-bold",
    "border-2 border-[#25D366]",
    "shadow-lg hover:shadow-green-500/30",
  ].join(" "),
};

const SIZES = {
  xs: "text-xs px-3 py-1.5 gap-1.5 rounded-lg",
  sm: "text-sm px-4 py-2 gap-2 rounded-xl",
  md: "text-sm px-6 py-2.5 gap-2 rounded-full",
  lg: "text-base px-8 py-3 gap-2.5 rounded-full",
  xl: "text-lg px-10 py-4 gap-3 rounded-full",
};

const ICON_SIZES = {
  xs: "w-3.5 h-3.5",
  sm: "w-4 h-4",
  md: "w-4 h-4",
  lg: "w-5 h-5",
  xl: "w-6 h-6",
};

// ── Spinner ────────────────────────────────
function Spinner({ size = "md" }) {
  const sz = ICON_SIZES[size] ?? ICON_SIZES.md;
  return (
    <svg
      className={`${sz} animate-spin`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

// ─────────────────────────────────────────
//  MAIN BUTTON
// ─────────────────────────────────────────

const Button = forwardRef(function Button(
  {
    // Content
    children,
    leftIcon,
    rightIcon,

    // Appearance
    variant = "primary",
    size = "md",
    fullWidth = false,
    rounded = true, // already baked into size, keep for compat

    // State
    loading = false,
    disabled = false,

    // Motion
    animate = true,

    // HTML / extra
    type = "button",
    className = "",
    onClick,
    href,        // if provided, renders as <a>
    target,
    rel,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;

  const baseClasses = [
    // Layout
    "inline-flex items-center justify-center font-semibold font-body",
    "select-none whitespace-nowrap",
    // Transitions
    "transition-all duration-300 ease-out",
    // Focus ring
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-900",
    // Variant styles
    VARIANTS[variant] ?? VARIANTS.primary,
    // Size styles
    SIZES[size] ?? SIZES.md,
    // Width
    fullWidth ? "w-full" : "",
    // Disabled
    isDisabled
      ? "opacity-50 cursor-not-allowed pointer-events-none"
      : "cursor-pointer",
    // Extra
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps = animate && !isDisabled
    ? {
        whileHover: { y: -2, scale: 1.02 },
        whileTap: { y: 0, scale: 0.97 },
        transition: { type: "spring", stiffness: 400, damping: 20 },
      }
    : {};

  const content = (
    <>
      {/* Left icon or spinner */}
      {loading ? (
        <Spinner size={size} />
      ) : leftIcon ? (
        <span className={`${ICON_SIZES[size] ?? ICON_SIZES.md} flex-shrink-0`} aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}

      {/* Label */}
      {children && (
        <span className={loading ? "opacity-70" : ""}>{children}</span>
      )}

      {/* Right icon */}
      {!loading && rightIcon && (
        <span className={`${ICON_SIZES[size] ?? ICON_SIZES.md} flex-shrink-0`} aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </>
  );

  // Render as anchor when href is provided
  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        className={baseClasses}
        aria-disabled={isDisabled}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={baseClasses}
      aria-busy={loading}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
});

Button.displayName = "Button";

export default Button;

// ─────────────────────────────────────────
//  ICON BUTTON — square button with just an icon
// ─────────────────────────────────────────

export const IconButton = forwardRef(function IconButton(
  {
    icon,
    label,              // aria-label (required for accessibility)
    variant = "ghost",
    size = "md",
    loading = false,
    disabled = false,
    animate = true,
    className = "",
    onClick,
    ...rest
  },
  ref
) {
  const ICON_BTN_SIZES = {
    xs: "w-7 h-7 text-xs rounded-lg",
    sm: "w-8 h-8 text-sm rounded-xl",
    md: "w-10 h-10 text-base rounded-xl",
    lg: "w-12 h-12 text-lg rounded-2xl",
    xl: "w-14 h-14 text-xl rounded-2xl",
  };

  const isDisabled = disabled || loading;

  const classes = [
    "inline-flex items-center justify-center flex-shrink-0",
    "transition-all duration-300",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
    VARIANTS[variant] ?? VARIANTS.ghost,
    ICON_BTN_SIZES[size] ?? ICON_BTN_SIZES.md,
    isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps =
    animate && !isDisabled
      ? {
          whileHover: { scale: 1.08 },
          whileTap: { scale: 0.92 },
          transition: { type: "spring", stiffness: 400, damping: 18 },
        }
      : {};

  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={isDisabled}
      aria-label={label}
      onClick={onClick}
      className={classes}
      {...motionProps}
      {...rest}
    >
      {loading ? <Spinner size={size} /> : icon}
    </motion.button>
  );
});

IconButton.displayName = "IconButton";

// ─────────────────────────────────────────
//  BUTTON GROUP — horizontal row of related buttons
// ─────────────────────────────────────────

export function ButtonGroup({ children, className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-3 flex-wrap ${className}`}
      role="group"
    >
      {children}
    </div>
  );
}
