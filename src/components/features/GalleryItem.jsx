import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiZoomIn,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiShare2,
} from "react-icons/fi";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { SCROLL_VIEWPORT } from "../../utils/constants";

// ─────────────────────────────────────────
//  GALLERY ITEM COMPONENT
//
//  Single gallery image card with:
//    - Aspect-ratio controlled image container
//    - Hover: zoom image + reveal overlay with title/category
//    - Click: opens full Lightbox modal
//    - Like (heart) toggle — client-side only
//    - Category badge
//
//  Also exports:
//    <GalleryLightbox> — standalone full-screen viewer
//    <GalleryGrid>     — masonry-style responsive grid wrapper
// ─────────────────────────────────────────

// ── Category color map ─────────────────────────────────────────────────────
const CATEGORY_COLORS = {
  hair: "bg-violet-500/80 text-white",
  skin: "bg-sky-500/80 text-white",
  nails: "bg-pink-500/80 text-white",
  makeup: "bg-rose-500/80 text-white",
  bridal: "bg-gold-400/80 text-dark-900",
  spa: "bg-emerald-500/80 text-white",
  default: "bg-primary-500/80 text-white",
};

// ── Aspect ratio map ───────────────────────────────────────────────────────
const ASPECT_MAP = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[16/9]",
  square: "aspect-square",
  tall: "aspect-[2/3]",
  wide: "aspect-[4/3]",
};

// ─────────────────────────────────────────
//  GALLERY LIGHTBOX
//  Full-screen image viewer with nav arrows,
//  keyboard support and close button.
// ─────────────────────────────────────────
export function GalleryLightbox({ items = [], startIndex = 0, onClose }) {
  const [current, setCurrent] = useState(startIndex);

  const item = items[current];

  // ── Keyboard navigation ───────────────
  const handleKey = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setCurrent((c) => (c + 1) % items.length);
      if (e.key === "ArrowLeft")
        setCurrent((c) => (c - 1 + items.length) % items.length);
    },
    [items.length, onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    // Lock body scroll
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  const goNext = () => setCurrent((c) => (c + 1) % items.length);
  const goPrev = () => setCurrent((c) => (c - 1 + items.length) % items.length);

  if (!item) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* ── Backdrop ──────────────────────── */}
      <motion.div
        className="absolute inset-0 bg-black/92 backdrop-blur-xl"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── Close button ──────────────────── */}
      <motion.button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all duration-200"
        aria-label="Close lightbox"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FiX className="w-5 h-5" />
      </motion.button>

      {/* ── Counter ───────────────────────── */}
      <motion.div
        className="absolute top-5 left-5 z-10 text-sm font-semibold text-white/60 font-body tabular-nums"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15 }}
      >
        {current + 1} / {items.length}
      </motion.div>

      {/* ── Prev button ───────────────────── */}
      {items.length > 1 && (
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute left-3 sm:left-6 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all duration-200"
          aria-label="Previous image"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.1, x: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiChevronLeft className="w-6 h-6" />
        </motion.button>
      )}

      {/* ── Next button ───────────────────── */}
      {items.length > 1 && (
        <motion.button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute right-3 sm:right-6 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-all duration-200"
          aria-label="Next image"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.1, x: 2 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiChevronRight className="w-6 h-6" />
        </motion.button>
      )}

      {/* ── Main image ────────────────────── */}
      <div className="relative z-10 flex flex-col items-center gap-5 w-full max-w-4xl px-16 sm:px-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            className="relative w-full"
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Glow behind image */}
            <div
              className="absolute -inset-4 rounded-3xl blur-3xl opacity-20 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, #ec4899 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            <img
              src={item.image}
              alt={item.title}
              className="relative w-full max-h-[72vh] object-contain rounded-2xl shadow-2xl border border-white/10"
            />
          </motion.div>
        </AnimatePresence>

        {/* ── Caption bar ─────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`caption-${item.id}`}
            className="flex items-center justify-between gap-4 w-full px-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, delay: 0.05 }}
          >
            {/* Title + category */}
            <div className="flex items-center gap-3 min-w-0">
              {item.category && (
                <span
                  className={[
                    "flex-shrink-0 text-[10px] font-bold uppercase tracking-widest",
                    "px-2.5 py-1 rounded-full capitalize backdrop-blur-sm",
                    CATEGORY_COLORS[item.category] ?? CATEGORY_COLORS.default,
                  ].join(" ")}
                >
                  {item.category}
                </span>
              )}
              {item.title && (
                <h3 className="font-heading font-semibold text-base text-white truncate">
                  {item.title}
                </h3>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <motion.a
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/8 hover:bg-white/16 text-gray-300 hover:text-white border border-white/10 transition-all duration-200"
                title="Open original"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={(e) => e.stopPropagation()}
              >
                <FiShare2 className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Thumbnail strip ─────────────── */}
        {items.length > 1 && (
          <div className="flex items-center gap-2 flex-wrap justify-center max-w-full">
            {items.map((it, i) => (
              <motion.button
                key={it.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                className={[
                  "relative w-10 h-10 rounded-lg overflow-hidden border-2 transition-all duration-200 flex-shrink-0",
                  i === current
                    ? "border-primary-500 scale-110 shadow-pink-glow"
                    : "border-white/15 opacity-50 hover:opacity-80 hover:border-white/30",
                ].join(" ")}
                aria-label={`View image ${i + 1}`}
                aria-current={i === current}
                whileHover={{ scale: i === current ? 1.1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={it.image}
                  alt={it.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────
//  GALLERY ITEM (single card)
// ─────────────────────────────────────────
export default function GalleryItem({
  item,
  allItems = [],           // pass full list to enable lightbox navigation
  animate = true,
  index = 0,
  showCategory = true,
  showTitle = true,
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!item) return null;

  const { title, category, image, aspect = "portrait" } = item;

  // Determine which index in allItems this card maps to
  const openLightbox = () => {
    const idx = allItems.findIndex((it) => it.id === item.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  // Staggered entrance
  const motionProps = animate
    ? {
      initial: { opacity: 0, y: 30, scale: 0.96 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
      viewport: SCROLL_VIEWPORT,
      transition: {
        duration: 0.55,
        ease: [0.4, 0, 0.2, 1],
        delay: Math.min(index * 0.07, 0.45),
      },
    }
    : {};

  return (
    <>
      {/* ── Card ──────────────────────────────────────────────── */}
      <motion.article
        className={[
          "group relative overflow-hidden rounded-2xl cursor-pointer select-none",
          "border border-white/[0.08] hover:border-primary-500/40",
          "transition-colors duration-400",
          ASPECT_MAP[aspect] ?? ASPECT_MAP.portrait,
        ].join(" ")}
        onClick={openLightbox}
        role="button"
        tabIndex={0}
        aria-label={`View ${title} in lightbox`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox();
          }
        }}
        whileHover={{
          y: -6,
          transition: { duration: 0.26, ease: "easeOut" },
        }}
        whileTap={{ scale: 0.98 }}
        {...motionProps}
      >
        {/* ── Background image ────────────── */}
        <motion.img
          src={image}
          alt={title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformOrigin: "center" }}
        />

        {/* ── Base gradient for readability ── */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-400"
          aria-hidden="true"
        />

        {/* ── Category badge ──────────────── */}
        {showCategory && category && (
          <div className="absolute top-3 left-3 z-10">
            <motion.span
              className={[
                "inline-block text-[10px] font-bold uppercase tracking-widest",
                "px-2.5 py-1 rounded-full capitalize",
                "backdrop-blur-md shadow-sm",
                CATEGORY_COLORS[category] ?? CATEGORY_COLORS.default,
              ].join(" ")}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.04 }}
            >
              {category}
            </motion.span>
          </div>
        )}

        {/* ── Like button ─────────────────── */}
        <div className="absolute top-3 right-3 z-10">
          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked((prev) => !prev);
            }}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            aria-label={isLiked ? "Unlike" : "Like"}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
          >
            <AnimatePresence mode="wait">
              {isLiked ? (
                <motion.span
                  key="liked"
                  initial={{ scale: 0, rotate: -15 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  <FaHeart className="w-3.5 h-3.5 text-primary-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="unliked"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <FaRegHeart className="w-3.5 h-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* ── Hover reveal overlay ────────── */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        >
          {/* Zoom icon circle */}
          <motion.div
            className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-white/60 bg-black/30 backdrop-blur-sm text-white"
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.15 }}
            transition={{ duration: 0.25 }}
          >
            <FiZoomIn className="w-5 h-5" />
          </motion.div>

          {/* "View" label */}
          <span className="text-xs font-semibold text-white/80 uppercase tracking-widest">
            View
          </span>
        </motion.div>

        {/* ── Bottom info strip ───────────── */}
        {showTitle && title && (
          <motion.div
            className="absolute bottom-0 inset-x-0 z-10 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300"
            aria-hidden="false"
          >
            <h3 className="font-heading font-semibold text-sm text-white leading-snug drop-shadow-md">
              {title}
            </h3>

            {/* Gradient accent line under title on hover */}
            <div
              className="mt-1.5 h-0.5 w-0 rounded-full group-hover:w-full transition-all duration-500"
              style={{
                background: "linear-gradient(90deg, #ec4899, #fbbf24)",
              }}
              aria-hidden="true"
            />
          </motion.div>
        )}

        {/* ── Shine sweep on hover ─────────── */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(125deg, rgba(255,255,255,0.06) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />

        {/* ── Bottom glow bar on hover ─────── */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(90deg, transparent, #ec4899, transparent)",
          }}
          aria-hidden="true"
        />
      </motion.article>

      {/* ── Lightbox portal ─────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxOpen && (
          <GalleryLightbox
            items={allItems.length > 0 ? allItems : [item]}
            startIndex={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ─────────────────────────────────────────
//  GALLERY GRID
//  Responsive masonry-style grid wrapper
//  with staggered entrance for all children
// ─────────────────────────────────────────
export function GalleryGrid({ items = [], className = "" }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openAt = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <>
      <div
        className={[
          "grid gap-2.5 sm:gap-3 md:gap-4",
          // Responsive columns
          "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {items.map((item, i) => (
          <motion.article
            key={item.id}
            className={[
              "group relative overflow-hidden rounded-xl sm:rounded-2xl cursor-pointer",
              "border border-white/[0.08] hover:border-primary-500/40",
              "transition-colors duration-400",
              // col-span only on sm+ where we have 2+ cols
              i % 7 === 0 ? "col-span-2 row-span-2" : "",
              i % 7 === 3 ? "sm:col-span-2" : "",
              item.aspect === "landscape" ? "aspect-video" : "aspect-[3/4]",
              i % 7 === 0 ? "aspect-square" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            tabIndex={0}
            aria-label={`View ${item.title} in lightbox`}
            onClick={() => openAt(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openAt(i);
              }
            }}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={{
              duration: 0.5,
              ease: [0.4, 0, 0.2, 1],
              delay: Math.min(i * 0.06, 0.5),
            }}
            whileHover={{
              y: -5,
              transition: { duration: 0.24, ease: "easeOut" },
            }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Image */}
            <motion.img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
              whileHover={{ scale: 1.09 }}
              transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            />

            {/* Overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-400"
              aria-hidden="true"
            />

            {/* Category pill */}
            {item.category && (
              <div className="absolute top-2.5 left-2.5 z-10">
                <span
                  className={[
                    "text-[9px] font-bold uppercase tracking-widest",
                    "px-2 py-0.5 rounded-full capitalize backdrop-blur-md",
                    CATEGORY_COLORS[item.category] ?? CATEGORY_COLORS.default,
                  ].join(" ")}
                >
                  {item.category}
                </span>
              </div>
            )}

            {/* Zoom icon center */}
            <div
              className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden="true"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/50 bg-black/25 backdrop-blur-sm text-white">
                <FiZoomIn className="w-4 h-4" />
              </div>
            </div>

            {/* Title bottom */}
            <div className="absolute bottom-0 inset-x-0 z-10 p-3 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
              <p className="font-heading font-semibold text-xs text-white leading-snug line-clamp-1 drop-shadow">
                {item.title}
              </p>
            </div>

            {/* Bottom glow */}
            <div
              className="pointer-events-none absolute bottom-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #ec4899, transparent)",
              }}
              aria-hidden="true"
            />
          </motion.article>
        ))}
      </div>

      {/* Shared lightbox for the grid */}
      <AnimatePresence>
        {lightboxOpen && (
          <GalleryLightbox
            items={items}
            startIndex={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
