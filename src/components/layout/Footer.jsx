import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiArrowRight,
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiSend,
} from "react-icons/fi";
import { FaPinterest, FaWhatsapp } from "react-icons/fa";
import logoImage from "../../utils/themes/Gemini_Generated_Image_9eg47f9eg47f9eg4.png";
import {
  SITE_CONFIG,
  FOOTER_LINKS,
  getWhatsAppLink,
  WHATSAPP_MESSAGES,
  SCROLL_VIEWPORT,
} from "../../utils/constants";

// ─────────────────────────────────────────
//  FOOTER COMPONENT
//
//  Sections:
//    1. Brand column  — logo, tagline, socials
//    2. Services links
//    3. Company links
//    4. Hours + contact
//    5. Newsletter CTA
//    6. Bottom bar   — copyright + legal links
// ─────────────────────────────────────────

// ── Social icon map ────────────────────────────────────────────────────────
const SOCIALS = [
  {
    label: "Instagram",
    href: SITE_CONFIG.instagram,
    icon: <FiInstagram className="w-4 h-4" />,
    color: "hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 hover:border-transparent",
  },
  {
    label: "Facebook",
    href: SITE_CONFIG.facebook,
    icon: <FiFacebook className="w-4 h-4" />,
    color: "hover:bg-blue-600 hover:border-blue-600",
  },
  {
    label: "YouTube",
    href: SITE_CONFIG.youtube,
    icon: <FiYoutube className="w-4 h-4" />,
    color: "hover:bg-red-600 hover:border-red-600",
  },
  {
    label: "Pinterest",
    href: SITE_CONFIG.pinterest,
    icon: <FaPinterest className="w-4 h-4" />,
    color: "hover:bg-red-500 hover:border-red-500",
  },
  {
    label: "WhatsApp",
    href: getWhatsAppLink(WHATSAPP_MESSAGES.booking),
    icon: <FaWhatsapp className="w-4 h-4" />,
    color: "hover:bg-[#25D366] hover:border-[#25D366]",
  },
];

// ── Hours data ─────────────────────────────────────────────────────────────
const HOURS = [
  { day: "Mon – Fri", time: SITE_CONFIG.openHours.weekdays },
  { day: "Saturday", time: SITE_CONFIG.openHours.saturday },
  { day: "Sunday", time: SITE_CONFIG.openHours.sunday },
];

// ── Footer column heading ──────────────────────────────────────────────────
function FooterHeading({ children }) {
  return (
    <div className="flex flex-col gap-2 mb-5">
      <h3 className="font-heading font-semibold text-sm text-white tracking-wide uppercase">
        {children}
      </h3>
      <div
        className="w-8 h-0.5 rounded-full"
        style={{ background: "linear-gradient(90deg, #ec4899, #fbbf24)" }}
        aria-hidden="true"
      />
    </div>
  );
}

// ── Footer link item ───────────────────────────────────────────────────────
function FooterLink({ to, href, children, external = false }) {
  const classes =
    "group flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors duration-300 py-0.5";

  const inner = (
    <>
      <FiArrowRight
        className="w-3 h-3 text-primary-500 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0"
        aria-hidden="true"
      />
      <span className="hover-underline">{children}</span>
    </>
  );

  if (external || href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link to={to} className={classes}>
      {inner}
    </Link>
  );
}

// ─────────────────────────────────────────
//  MAIN FOOTER
// ─────────────────────────────────────────
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };

  const colVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <footer
      className="relative overflow-hidden"
      aria-label="Site footer"
      style={{
        background:
          "linear-gradient(180deg, #0d0d0d 0%, #110810 40%, #0d0d0d 100%)",
      }}
    >
      {/* ── Decorative top border ──────────────────────────────────────── */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #ec4899 30%, #fbbf24 70%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Background glow blobs ──────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-[0.04]"
        style={{ background: "#ec4899" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 right-10 w-64 h-64 rounded-full blur-3xl opacity-[0.03]"
        style={{ background: "#fbbf24" }}
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════════
          MAIN FOOTER CONTENT
      ══════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 md:pt-20 pb-10 sm:pb-12">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 sm:gap-10 lg:gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          variants={containerVariants}
        >

          {/* ── COL 1: Brand ────────────────────────────────────────────── */}
          <motion.div
            className="sm:col-span-2 lg:col-span-1 xl:col-span-2 flex flex-col gap-6"
            variants={colVariants}
          >
            {/* Logo mark + name */}
            <Link
              to="/"
              className="flex items-center gap-4 group w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg"
              aria-label="SmartLook home"
            >
              <div
                className="relative flex items-center justify-center w-16 h-16 flex-shrink-0 rounded-3xl overflow-hidden shadow-lg"
                aria-hidden="true"
              >
                <img src={logoImage} alt="SmartLook Logo" className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-col leading-none gap-1">
                <span
                  className="font-heading font-bold text-4xl tracking-tight text-white group-hover:text-primary-300 transition-colors duration-300"
                >
                  SmartLook
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-gray-500">
                  Beauty Parlour
                </span>
              </div>
            </Link>

            {/* Tagline */}
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              {SITE_CONFIG.description}
            </p>



            {/* Social icons */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
                Follow Us
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {SOCIALS.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={[
                      "flex items-center justify-center w-9 h-9 rounded-xl",
                      "bg-white/[0.05] border border-white/[0.08]",
                      "text-gray-500 hover:text-white",
                      "transition-all duration-300",
                      s.color,
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                    ].join(" ")}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── COL 2: Services ─────────────────────────────────────────── */}
          <motion.div className="flex flex-col" variants={colVariants}>
            <FooterHeading>Services</FooterHeading>
            <nav aria-label="Services links">
              <ul className="flex flex-col gap-1" role="list">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.path}>
                    <FooterLink to={link.path}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ── COL 3: Company ──────────────────────────────────────────── */}
          <motion.div className="flex flex-col" variants={colVariants}>
            <FooterHeading>Company</FooterHeading>
            <nav aria-label="Company links">
              <ul className="flex flex-col gap-1" role="list">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.label}>
                    <FooterLink to={link.path}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Book CTA block */}
            <div
              className="mt-7 p-4 rounded-2xl border"
              style={{
                background:
                  "linear-gradient(135deg, rgba(236,72,153,0.08) 0%, rgba(251,191,36,0.05) 100%)",
                borderColor: "rgba(236,72,153,0.2)",
              }}
            >
              <p className="text-xs font-semibold text-gray-400 mb-3 leading-relaxed">
                Ready to transform your look?
              </p>
              <motion.a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.booking)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-primary-500 hover:bg-primary-600 transition-colors duration-300 w-full justify-center"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaWhatsapp className="w-3.5 h-3.5" aria-hidden="true" />
                Book on WhatsApp
              </motion.a>
            </div>
          </motion.div>

          {/* ── COL 4: Hours + Contact ───────────────────────────────────── */}
          <motion.div className="flex flex-col gap-7" variants={colVariants}>

            {/* Hours */}
            <div>
              <FooterHeading>Opening Hours</FooterHeading>
              <ul className="flex flex-col gap-2.5" role="list">
                {HOURS.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <FiClock
                        className="w-3 h-3 text-primary-500 flex-shrink-0"
                        aria-hidden="true"
                      />
                      {h.day}
                    </span>
                    <span className="text-gray-300 font-medium tabular-nums text-right">
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <FooterHeading>Contact</FooterHeading>
              <ul className="flex flex-col gap-3" role="list">
                {/* Phone */}
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                    className="flex items-start gap-2.5 text-sm text-gray-500 hover:text-white transition-colors duration-300 group"
                    aria-label={`Call us at ${SITE_CONFIG.phone}`}
                  >
                    <FiPhone
                      className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5 group-hover:text-primary-400 transition-colors"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                </li>

                {/* Email */}
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-start gap-2.5 text-sm text-gray-500 hover:text-white transition-colors duration-300 group break-all"
                    aria-label={`Email us at ${SITE_CONFIG.email}`}
                  >
                    <FiMail
                      className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5 group-hover:text-primary-400 transition-colors"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>

                {/* Address */}
                <li>
                  <a
                    href={SITE_CONFIG.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-sm text-gray-500 hover:text-white transition-colors duration-300 group"
                    aria-label="Get directions"
                  >
                    <FiMapPin
                      className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5 group-hover:text-primary-400 transition-colors"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">
                      {SITE_CONFIG.address}
                    </span>
                  </a>
                </li>
              </ul>
            </div>

          </motion.div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════
          BOTTOM BAR
      ══════════════════════════════════════════ */}
      <div
        className="border-t border-white/[0.07]"
        aria-label="Footer bottom bar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            {/* Copyright */}
            <p className="text-xs text-gray-600 text-center sm:text-left">
              &copy; {currentYear}&nbsp;
              <span className="text-gray-500 font-medium">
                {SITE_CONFIG.name}
              </span>
              . All rights reserved. Established {SITE_CONFIG.established}.
            </p>

            {/* Legal links */}
            <nav aria-label="Legal links">
              <ul className="flex items-center gap-5 flex-wrap justify-center" role="list">
                {FOOTER_LINKS.legal.map((link, i) => (
                  <li key={link.label} className="flex items-center gap-5">
                    {i > 0 && (
                      <span
                        className="w-px h-3 bg-white/10"
                        aria-hidden="true"
                      />
                    )}
                    <Link
                      to={link.path}
                      className="text-xs text-gray-600 hover:text-gray-300 transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-primary-500 rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Made with love */}
            <p className="text-xs text-gray-700 hidden xl:flex items-center gap-1">
              Made with
              <motion.span
                className="text-primary-500"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                aria-hidden="true"
              >
                ♥
              </motion.span>
              for beauty
            </p>

          </div>
        </div>
      </div>

      {/* ══ Powered by ══════════════════════════════════════════════════════════ */}
      <div
        className="relative border-t border-white/[0.05] py-4 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #080808 0%, #0a0611 100%)" }}
      >
        {/* subtle shimmer line at top */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(236,72,153,0.4) 30%, rgba(251,191,36,0.3) 70%, transparent 100%)",
          }}
          aria-hidden="true"
        />

        <div className="flex items-center justify-center gap-3">
          {/* pulsing dot */}
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0"
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            aria-hidden="true"
          />

          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-gray-600">
            Powered by{" "}
            <a
              href="https://nexsorasoftware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-block font-black tracking-widest"
              style={{
                background: "linear-gradient(135deg, #ec4899 0%, #fbbf24 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              aria-label="Nexsora Software"
            >
              NEXSORA SOFTWARE
            </a>
          </p>

          {/* pulsing dot */}
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0"
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 1.1 }}
            aria-hidden="true"
          />
        </div>
      </div>
    </footer>
  );
}
