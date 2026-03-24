import { useState, useEffect, useCallback } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon, FiMenu, FiX, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import logoImage from "../../utils/themes/Gemini_Generated_Image_9eg47f9eg47f9eg4.png";
import { NAV_LINKS, SITE_CONFIG, getWhatsAppLink, WHATSAPP_MESSAGES } from "../../utils/constants";

// ─────────────────────────────────────────
//  NAVBAR COMPONENT
//
//  Features:
//    - Transparent → solid glass on scroll (shrink effect)
//    - Active link detection via React Router
//    - Dark / Light mode toggle (writes "light" class to <body>)
//    - Mobile slide-down menu with staggered links
//    - WhatsApp booking CTA button
//    - "Free" badge on Consultation link
//    - Keyboard accessible (Escape closes mobile menu)
// ─────────────────────────────────────────

const SCROLL_THRESHOLD = 60; // px before navbar "shrinks"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const location = useLocation();

  // ── Scroll listener ──────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Lock body scroll when mobile menu is open ────────────────────────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // ── Keyboard: Escape closes mobile menu ─────────────────────────────────
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, handleKeyDown]);

  // ── Dark / Light mode toggle ─────────────────────────────────────────────
  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.remove("light");
      } else {
        document.body.classList.add("light");
      }
      return next;
    });
  };

  // ── Navbar background classes ────────────────────────────────────────────
  const navBg = scrolled
    ? "bg-dark-900/90 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/20"
    : "bg-transparent border-b border-transparent";

  return (
    <>
      {/* ════════════════════════════════════════
          MAIN NAVBAR BAR
      ════════════════════════════════════════ */}
      <motion.header
        className={[
          "fixed top-0 inset-x-0 z-50",
          "transition-all duration-400 ease-out",
          navBg,
          scrolled ? "py-3" : "py-5",
        ].join(" ")}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* ── Logo ──────────────────────────── */}
            <Link
              to="/"
              className="flex items-center gap-3.5 flex-shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg"
              aria-label="SmartLook — go to home"
            >
              {/* Logo mark */}
              <motion.div
                className="relative flex items-center justify-center w-12 h-12 flex-shrink-0 rounded-2xl overflow-hidden shadow-md"
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                aria-hidden="true"
              >
                <img src={logoImage} alt="SmartLook Logo" className="w-full h-full object-cover" />
              </motion.div>

              {/* Brand text */}
              <div className="flex flex-col leading-none gap-0.5">
                <span
                  className="font-heading font-bold text-[32px] tracking-tight"
                  style={{
                    background: "linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  SmartLook
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500 group-hover:text-primary-400 transition-colors duration-300">
                  Beauty Parlour
                </span>
              </div>
            </Link>

            {/* ── Desktop Navigation ───────────── */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.exact}
                  className={({ isActive }) =>
                    [
                      "relative flex items-center gap-1.5 px-4 py-2 rounded-full",
                      "text-sm font-medium font-body",
                      "transition-all duration-300",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                      isActive
                        ? "text-white bg-white/[0.08]"
                        : "text-gray-400 hover:text-white hover:bg-white/[0.05]",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}

                      {/* "Free" badge */}
                      {link.badge && (
                        <span className="inline-flex items-center text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-primary-500/20 text-primary-400 border border-primary-500/30">
                          {link.badge}
                        </span>
                      )}

                      {/* Active underline dot */}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-500"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 28,
                          }}
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* ── Desktop Right Actions ────────── */}
            <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
              {/* Dark mode toggle */}
              <motion.button
                type="button"
                onClick={toggleDarkMode}
                className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/[0.1] bg-white/[0.04] text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.span
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiSun className="w-4 h-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiMoon className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Phone link */}
              <motion.a
                href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.1] bg-white/[0.04] text-gray-400 hover:text-white hover:border-white/20 text-sm font-medium transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Call us"
              >
                <FiPhone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.phone}</span>
              </motion.a>

              {/* WhatsApp CTA */}
              <motion.a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.booking)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold text-white bg-primary-500 hover:bg-primary-600 transition-colors duration-300 shadow-pink-glow"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ y: 0, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                aria-label="Book an appointment via WhatsApp"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                Book Now
              </motion.a>
            </div>

            {/* ── Mobile Right Actions ─────────── */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Dark mode toggle (mobile) */}
              <motion.button
                type="button"
                onClick={toggleDarkMode}
                className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/[0.1] bg-white/[0.04] text-gray-400 hover:text-white transition-all duration-300"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                whileTap={{ scale: 0.92 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.span
                      key="sun-m"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiSun className="w-4 h-4" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon-m"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FiMoon className="w-4 h-4" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Hamburger / Close toggle */}
              <motion.button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/[0.1] bg-white/[0.04] text-gray-200 hover:text-white transition-all duration-300"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <FiX className="w-5 h-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <FiMenu className="w-5 h-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* ════════════════════════════════════════
          MOBILE MENU OVERLAY
      ════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Slide-down panel */}
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className={[
                "fixed top-0 inset-x-0 z-50 lg:hidden",
                "bg-dark-900/95 backdrop-blur-xl",
                "border-b border-white/[0.08]",
                "shadow-2xl shadow-black/40",
                "pt-20 pb-8 px-5",
                "overflow-y-auto max-h-screen",
              ].join(" ")}
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* ── Nav links ──────────────────── */}
              <nav
                className="flex flex-col gap-1 mb-8"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      ease: [0.4, 0, 0.2, 1],
                      delay: 0.05 + i * 0.07,
                    }}
                  >
                    <NavLink
                      to={link.path}
                      end={link.exact}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        [
                          "flex items-center justify-between gap-3",
                          "px-4 py-3.5 rounded-2xl",
                          "text-base font-semibold font-body",
                          "transition-all duration-250",
                          "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                          isActive
                            ? "text-white bg-primary-500/15 border border-primary-500/30"
                            : "text-gray-400 hover:text-white hover:bg-white/[0.05] border border-transparent",
                        ].join(" ")
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className="flex items-center gap-2">
                            {/* Active indicator dot */}
                            <span
                              className={[
                                "w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300",
                                isActive
                                  ? "bg-primary-500 scale-100"
                                  : "bg-gray-600 scale-75",
                              ].join(" ")}
                              aria-hidden="true"
                            />
                            {link.label}
                          </div>

                          {/* Badge */}
                          {link.badge && (
                            <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-400 border border-primary-500/30 flex-shrink-0">
                              {link.badge}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* ── Divider ────────────────────── */}
              <motion.div
                className="h-px bg-white/[0.07] mb-7"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                style={{ transformOrigin: "left" }}
                aria-hidden="true"
              />

              {/* ── Contact info block ─────────── */}
              <motion.div
                className="flex flex-col gap-3 mb-7"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.35 }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 px-1">
                  Get in Touch
                </p>

                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.07] text-sm text-gray-300 hover:text-white hover:border-white/15 transition-all duration-300"
                >
                  <FiPhone className="w-4 h-4 text-primary-400 flex-shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.07] text-sm text-gray-300 hover:text-white hover:border-white/15 transition-all duration-300 truncate"
                >
                  <span className="text-primary-400 text-base flex-shrink-0" aria-hidden="true">✉</span>
                  <span className="truncate">{SITE_CONFIG.email}</span>
                </a>
              </motion.div>

              {/* ── CTA Buttons ────────────────── */}
              <motion.div
                className="flex flex-col gap-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.42 }}
              >
                <a
                  href={getWhatsAppLink(WHATSAPP_MESSAGES.booking)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 py-3.5 rounded-2xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors duration-300 shadow-lg"
                  onClick={() => setMobileOpen(false)}
                >
                  <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                  Book an Appointment on WhatsApp
                </a>

                <a
                  href={getWhatsAppLink(WHATSAPP_MESSAGES.consultation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 py-3.5 rounded-2xl text-sm font-semibold border border-primary-500/50 text-primary-400 hover:bg-primary-500/10 transition-all duration-300"
                  onClick={() => setMobileOpen(false)}
                >
                  ✨ Free Consultation
                </a>
              </motion.div>

              {/* ── Hours teaser ───────────────── */}
              <motion.p
                className="mt-6 text-center text-xs text-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
              >
                Open today&nbsp;·&nbsp;
                <span className="text-gray-400">
                  {SITE_CONFIG.openHours.weekdays}
                </span>
              </motion.p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
