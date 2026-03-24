import { motion } from "framer-motion";
import { FiClock, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SCROLL_VIEWPORT, TAG_COLOR_MAP } from "../../utils/constants";
import { getWhatsAppLink, WHATSAPP_MESSAGES } from "../../utils/constants";

// ─────────────────────────────────────────
//  SERVICE CARD COMPONENT
//
//  Displays a single salon service with:
//    - Category image with hover zoom
//    - Tag badge (Popular / Best Seller / etc.)
//    - Title, description, highlights
//    - Price + duration
//    - WhatsApp booking CTA
//
//  Variants:
//    "default"   — vertical card (grid layout)
//    "horizontal" — image left + content right (list layout)
//    "compact"   — minimal card for sidebar/small grids
// ─────────────────────────────────────────

export default function ServiceCard({
  service,
  variant = "default",
  animate = true,
  index = 0,
  onLearnMore,
}) {
  if (!service) return null;

  const {
    title,
    description,
    price,
    duration,
    tag,
    tagColor = "pink",
    icon,
    image,
    highlights = [],
    category,
  } = service;

  // Staggered entrance delay based on card index
  const motionProps = animate
    ? {
      initial: { opacity: 0, y: 32 },
      whileInView: { opacity: 1, y: 0 },
      viewport: SCROLL_VIEWPORT,
      transition: {
        duration: 0.55,
        ease: [0.4, 0, 0.2, 1],
        delay: Math.min(index * 0.08, 0.4),
      },
    }
    : {};

  const whatsappMsg = `Hi! I'd like to book the "${title}" service at SmartLook. 😊`;

  // ── DEFAULT VARIANT ─────────────────────────────────────────────────────
  if (variant === "default") {
    return (
      <motion.article
        className="group relative flex flex-col overflow-hidden rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm hover:border-primary-500/30 transition-colors duration-400"
        style={{ willChange: "transform" }}
        whileHover={{
          y: -8,
          transition: { duration: 0.28, ease: "easeOut" },
        }}
        {...motionProps}
      >
        {/* ── Image area ────────────────────── */}
        <div className="relative overflow-hidden aspect-[4/3] flex-shrink-0">
          {/* Image */}
          <motion.img
            src={image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent"
            aria-hidden="true"
          />

          {/* Tag badge */}
          {tag && (
            <div className="absolute top-3 left-3 z-10">
              <span
                className={[
                  "inline-flex items-center gap-1",
                  "text-[10px] font-bold uppercase tracking-widest",
                  "px-2.5 py-1 rounded-full border backdrop-blur-sm",
                  TAG_COLOR_MAP[tagColor] ?? TAG_COLOR_MAP.pink,
                ].join(" ")}
              >
                {tag}
              </span>
            </div>
          )}
        </div>

        {/* ── Content area ──────────────────── */}
        <div className="flex flex-col gap-3 p-5 flex-1">
          {/* Title */}
          <h3 className="font-heading font-semibold text-lg text-white leading-snug group-hover:text-primary-300 transition-colors duration-300">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Highlights */}
          {highlights.length > 0 && (
            <ul className="flex flex-col gap-1.5 mt-1">
              {highlights.slice(0, 3).map((h, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-xs text-gray-400"
                >
                  <FiCheckCircle
                    className="w-3.5 h-3.5 text-primary-400 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Divider */}
          <div
            className="h-px bg-white/[0.07] my-1"
            aria-hidden="true"
          />

          {/* Duration row */}
          <div className="flex items-center justify-end gap-2">

            {duration && (
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <FiClock className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                <span>{duration}</span>
              </div>
            )}
          </div>

          {/* CTA buttons */}
          <div className="flex items-center gap-2 mt-1">
            {/* WhatsApp book button */}
            <motion.a
              href={getWhatsAppLink(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              aria-label={`Book ${title} via WhatsApp`}
            >
              <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
              Book Now
            </motion.a>

            {/* Learn more */}
            {onLearnMore && (
              <motion.button
                type="button"
                onClick={() => onLearnMore(service)}
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-primary-500/40 transition-all duration-300"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label={`More details about ${title}`}
              >
                <FiArrowRight className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        </div>

        {/* Bottom glow line on hover */}
        <div
          className="absolute bottom-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{
            background: "linear-gradient(90deg, transparent, #ec4899, transparent)",
          }}
          aria-hidden="true"
        />
      </motion.article>
    );
  }

  // ── HORIZONTAL VARIANT ──────────────────────────────────────────────────
  if (variant === "horizontal") {
    return (
      <motion.article
        className="group relative flex items-stretch overflow-hidden rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm hover:border-primary-500/30 transition-colors duration-400"
        whileHover={{
          y: -4,
          transition: { duration: 0.22, ease: "easeOut" },
        }}
        {...motionProps}
      >
        {/* ── Left image ───────────────────── */}
        <div className="relative w-40 sm:w-52 flex-shrink-0 overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-900/60"
            aria-hidden="true"
          />
        </div>

        {/* ── Right content ─────────────────── */}
        <div className="flex flex-col justify-between gap-3 p-5 flex-1 min-w-0">
          {/* Top: title + tag */}
          <div className="flex flex-col gap-1">
            <h3 className="font-heading font-semibold text-base sm:text-lg text-white leading-snug group-hover:text-primary-300 transition-colors duration-300 flex-1 truncate">
              {title}
            </h3>
            
            {tag && (
              <div className="mt-0.5">
                <span
                  className={[
                    "inline-flex items-center text-[9px] font-bold uppercase tracking-widest",
                    "px-2 py-0.5 rounded-full border",
                    TAG_COLOR_MAP[tagColor] ?? TAG_COLOR_MAP.pink,
                  ].join(" ")}
                >
                  {tag}
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-[13px] text-gray-400 leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Bottom: duration + CTA */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-4">
              {duration && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <FiClock className="w-3 h-3" aria-hidden="true" />
                  <span>{duration}</span>
                </div>
              )}
            </div>

            <motion.a
              href={getWhatsAppLink(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              aria-label={`Book ${title} via WhatsApp`}
            >
              <FaWhatsapp className="w-3.5 h-3.5" aria-hidden="true" />
              Book
            </motion.a>
          </div>
        </div>
      </motion.article>
    );
  }

  // ── COMPACT VARIANT ─────────────────────────────────────────────────────
  if (variant === "compact") {
    return (
      <motion.article
        className="group relative flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.07] backdrop-blur-sm hover:border-primary-500/25 transition-all duration-300 cursor-default"
        whileHover={{
          x: 4,
          transition: { duration: 0.2, ease: "easeOut" },
        }}
        {...motionProps}
      >
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="font-heading font-semibold text-sm text-white leading-snug truncate group-hover:text-primary-300 transition-colors duration-300">
            {title}
          </h4>
          <div className="flex items-center gap-3 mt-1">
            {duration && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <FiClock className="w-3 h-3" aria-hidden="true" />
                {duration}
              </span>
            )}
          </div>
        </div>

        {/* Arrow */}
        <FiArrowRight
          className="w-4 h-4 text-gray-600 group-hover:text-primary-400 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0"
          aria-hidden="true"
        />
      </motion.article>
    );
  }

  return null;
}
