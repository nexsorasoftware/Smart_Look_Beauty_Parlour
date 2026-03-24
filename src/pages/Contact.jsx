import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiInstagram,
  FiFacebook,
  FiYoutube,
  FiExternalLink,
} from "react-icons/fi";
import { FaWhatsapp, FaPinterest } from "react-icons/fa";

import { PageHeroTitle } from "../components/ui/SectionTitle";
import { SERVICE_CATEGORIES } from "../data/services";
import {
  SITE_CONFIG,
  SCROLL_VIEWPORT,
  getWhatsAppLink,
} from "../utils/constants";

// ─────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────

const GradientText = ({ children }) => (
  <span
    style={{
      background: "linear-gradient(135deg,#ec4899 0%,#fbbf24 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}
  >
    {children}
  </span>
);

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
  },
};

// ─────────────────────────────────────────
//  CONTACT INFO CARD
// ─────────────────────────────────────────
function InfoCard({ icon, label, value, href, external = false, delay = 0 }) {
  const inner = (
    <motion.div
      className="group flex items-start gap-4 p-5 rounded-2xl transition-all duration-300 cursor-default"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay }}
      whileHover={{
        y: -4,
        borderColor: "rgba(236,72,153,0.3)",
        transition: { duration: 0.22, ease: "easeOut" },
      }}
    >
      {/* Icon box */}
      <div
        className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{
          background: "rgba(236,72,153,0.12)",
          border: "1px solid rgba(236,72,153,0.25)",
        }}
      >
        <span className="text-primary-400">{icon}</span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-0.5 min-w-0 flex-1">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
          {label}
        </span>
        <span className="text-sm text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300 break-words">
          {value}
        </span>
      </div>

      {/* External arrow */}
      {href && (
        <FiExternalLink
          className="w-3.5 h-3.5 text-gray-600 group-hover:text-primary-400 flex-shrink-0 mt-0.5 transition-colors duration-300"
          aria-hidden="true"
        />
      )}

      {/* Bottom glow on hover */}
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl"
        style={{
          background: "linear-gradient(90deg,transparent,#ec4899,transparent)",
        }}
        aria-hidden="true"
      />
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="block relative focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-2xl"
        aria-label={`${label}: ${value}`}
      >
        {inner}
      </a>
    );
  }

  return <div className="relative">{inner}</div>;
}

// ─────────────────────────────────────────
//  HOURS CARD
// ─────────────────────────────────────────
function HoursCard({ delay = 0 }) {
  const hours = [
    { day: "Mon – Fri", time: SITE_CONFIG.openHours.weekdays, active: true },
    { day: "Saturday", time: SITE_CONFIG.openHours.saturday, active: false },
    { day: "Sunday", time: SITE_CONFIG.openHours.sunday, active: false },
  ];

  return (
    <motion.div
      className="relative flex flex-col gap-4 p-5 rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1], delay }}
      whileHover={{
        y: -4,
        borderColor: "rgba(236,72,153,0.3)",
        transition: { duration: 0.22, ease: "easeOut" },
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
          style={{
            background: "rgba(236,72,153,0.12)",
            border: "1px solid rgba(236,72,153,0.25)",
          }}
        >
          <FiClock className="w-4.5 h-4.5 text-primary-400" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
          Opening Hours
        </span>
      </div>

      {/* Hours list */}
      <ul className="flex flex-col gap-2.5" role="list">
        {hours.map((h) => (
          <li
            key={h.day}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span
              className={[
                "font-medium",
                h.active ? "text-white" : "text-gray-400",
              ].join(" ")}
            >
              {h.day}
            </span>
            <span
              className={[
                "font-semibold tabular-nums text-right",
                h.active ? "text-primary-400" : "text-gray-400",
              ].join(" ")}
            >
              {h.time}
            </span>
          </li>
        ))}
      </ul>

      {/* "Open now" indicator */}
      <div className="flex items-center gap-2 pt-1">
        <span
          className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs font-semibold text-emerald-400">
          Open today · Walk-ins welcome
        </span>
      </div>

      {/* bottom glow */}
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px"
        style={{
          background:
            "linear-gradient(90deg,transparent,rgba(236,72,153,0.3),transparent)",
        }}
        aria-hidden="true"
      />
    </motion.div>
  );
}

// ─────────────────────────────────────────
//  WHATSAPP CONTACT FORM
// ─────────────────────────────────────────
function WhatsAppForm() {
  const serviceCategories = SERVICE_CATEGORIES.filter((c) => c.id !== "all");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.message.trim()) e.message = "Message is required";
    if (form.phone && !/^[\d\s\-+()]{7,15}$/.test(form.phone)) {
      e.phone = "Enter a valid phone number";
    }
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    const lines = [`Hi! I'm ${form.name}.`];
    if (form.phone) lines.push(`My phone: ${form.phone}`);
    if (form.service) lines.push(`I'm interested in: ${form.service}`);
    lines.push(`\n${form.message}`);
    lines.push("\nLooking forward to hearing from you! 😊");

    const whatsappUrl = `https://wa.me/${
      SITE_CONFIG.whatsapp
    }?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", phone: "", service: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  const inputClass = (field) =>
    [
      "w-full px-4 py-3 rounded-xl text-sm font-body",
      "bg-white/[0.06] border",
      "text-gray-200 placeholder-gray-600",
      "transition-all duration-300",
      "focus:outline-none focus:ring-2 focus:ring-primary-500/30",
      errors[field]
        ? "border-red-500/60 focus:border-red-400"
        : "border-white/[0.10] focus:border-primary-500/60",
    ].join(" ");

  return (
    <motion.div
      className="relative rounded-3xl p-7 overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* top glow line */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg,transparent,rgba(236,72,153,0.5),rgba(251,191,36,0.4),transparent)",
        }}
        aria-hidden="true"
      />

      {/* Header */}
      <div className="flex items-center gap-3 mb-7">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "rgba(37,211,102,0.15)",
            border: "1px solid rgba(37,211,102,0.3)",
          }}
        >
          <FaWhatsapp className="w-5 h-5 text-[#25D366]" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-heading font-bold text-xl text-white leading-tight">
            Send us a Message
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            We reply within minutes on WhatsApp ⚡
          </p>
        </div>
      </div>

      {/* Success state */}
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            className="flex flex-col items-center text-center gap-5 py-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <motion.div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: "rgba(37,211,102,0.15)",
                border: "1px solid rgba(37,211,102,0.3)",
              }}
              animate={{ scale: [0.8, 1.1, 1] }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <FiCheckCircle className="w-7 h-7 text-[#25D366]" />
            </motion.div>

            <div className="flex flex-col gap-2">
              <h3 className="font-heading font-bold text-xl text-white">
                Message sent to WhatsApp!
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                A WhatsApp chat has opened with your message pre-filled. Hit
                send and our team will respond shortly.
              </p>
            </div>

            <motion.button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-white/20 text-gray-300 hover:text-white hover:border-white/35 transition-all duration-300"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              Send another message
            </motion.button>
          </motion.div>
        ) : (
          /* Form */
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Name + Phone row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                >
                  Your Name <span className="text-primary-500">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={form.name}
                  onChange={handleChange("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "err-name" : undefined}
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p
                    id="err-name"
                    className="text-xs text-red-400 font-medium"
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-phone"
                  className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange("phone")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "err-phone" : undefined}
                  className={inputClass("phone")}
                />
                {errors.phone && (
                  <p
                    id="err-phone"
                    className="text-xs text-red-400 font-medium"
                    role="alert"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Service interest */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-service"
                className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
              >
                I'm Interested In
              </label>
              <select
                id="contact-service"
                value={form.service}
                onChange={handleChange("service")}
                className={[
                  inputClass("service"),
                  "appearance-none cursor-pointer",
                ].join(" ")}
              >
                <option value="" className="bg-dark-800 text-gray-400">
                  Select a service category (optional)
                </option>
                {serviceCategories.map((cat) => (
                  <option
                    key={cat.id}
                    value={cat.label}
                    className="bg-dark-800 text-gray-200"
                  >
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
              >
                Message <span className="text-primary-500">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Hi! I'd like to book an appointment for a keratin treatment. What dates are available?"
                value={form.message}
                onChange={handleChange("message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "err-message" : undefined}
                className={[inputClass("message"), "resize-none"].join(" ")}
                required
              />
              {errors.message && (
                <p
                  id="err-message"
                  className="text-xs text-red-400 font-medium"
                  role="alert"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              className="flex items-center justify-center gap-2.5 py-4 rounded-2xl text-base font-bold text-white transition-colors duration-300"
              style={{ background: "#25D366" }}
              whileHover={{ scale: 1.02, backgroundColor: "#1ebe5d" }}
              whileTap={{ scale: 0.97 }}
            >
              <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
              Open in WhatsApp
              <FiSend className="w-4 h-4" aria-hidden="true" />
            </motion.button>

            <p className="text-xs text-gray-600 text-center leading-relaxed">
              This will open WhatsApp with your message pre-filled. Your message
              is not stored anywhere.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─────────────────────────────────────────
//  MAP PLACEHOLDER
// ─────────────────────────────────────────
function MapPlaceholder() {
  return (
    <motion.div
      className="relative w-full h-64 sm:h-80 rounded-3xl overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg,rgba(26,26,26,0.9) 0%,rgba(20,6,26,0.95) 100%)",
        border: "1px solid rgba(236,72,153,0.2)",
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SCROLL_VIEWPORT}
      transition={{ duration: 0.6 }}
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(236,72,153,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(236,72,153,0.5) 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Glow blob */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-3xl opacity-20"
        style={{ background: "#ec4899" }}
        aria-hidden="true"
      />

      {/* Centre content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 text-center px-6 z-10">
        {/* Pin icon */}
        <motion.div
          className="flex items-center justify-center w-14 h-14 rounded-2xl shadow-pink-glow"
          style={{
            background: "linear-gradient(135deg,#ec4899,#fbbf24)",
          }}
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <FiMapPin className="w-7 h-7 text-white" />
        </motion.div>

        <div className="flex flex-col gap-1.5">
          <h3 className="font-heading font-bold text-lg text-white">
            Find Us in Peddapally
          </h3>
          <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
            {SITE_CONFIG.address}
          </p>
        </div>

        <motion.a
          href={SITE_CONFIG.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold text-white bg-primary-500 hover:bg-primary-600 transition-colors duration-300 shadow-pink-glow"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97, y: 0 }}
          aria-label="Open location in Google Maps"
        >
          <FiExternalLink className="w-4 h-4" aria-hidden="true" />
          Open in Google Maps
        </motion.a>
      </div>

      {/* Decorative corner dots */}
      {[
        "top-3 left-3",
        "top-3 right-3",
        "bottom-3 left-3",
        "bottom-3 right-3",
      ].map((pos) => (
        <div
          key={pos}
          className={`absolute ${pos} w-1.5 h-1.5 rounded-full bg-primary-500/40`}
          aria-hidden="true"
        />
      ))}
    </motion.div>
  );
}

// ─────────────────────────────────────────
//  SOCIAL LINKS
// ─────────────────────────────────────────
function SocialSection() {
  const socials = [
    {
      label: "Instagram",
      handle: "@smartlooksalon",
      href: SITE_CONFIG.instagram,
      icon: <FiInstagram className="w-5 h-5" />,
      gradient:
        "linear-gradient(135deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)",
    },
    {
      label: "Facebook",
      handle: "SmartLook Salon",
      href: SITE_CONFIG.facebook,
      icon: <FiFacebook className="w-5 h-5" />,
      gradient: "linear-gradient(135deg,#1877f2,#0c5ac7)",
    },
    {
      label: "YouTube",
      handle: "@smartlooksalon",
      href: SITE_CONFIG.youtube,
      icon: <FiYoutube className="w-5 h-5" />,
      gradient: "linear-gradient(135deg,#ff0000,#cc0000)",
    },
    {
      label: "Pinterest",
      handle: "SmartLook Beauty",
      href: SITE_CONFIG.pinterest,
      icon: <FaPinterest className="w-5 h-5" />,
      gradient: "linear-gradient(135deg,#e60023,#ad081b)",
    },
  ];

  return (
    <section
      className="py-16 md:py-20 border-t border-white/[0.07]"
      aria-label="Follow us on social media"
      style={{
        background: "linear-gradient(180deg,#0d0d0d 0%,#110810 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col items-center gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          variants={stagger}
        >
          <motion.div
            className="flex flex-col items-center text-center gap-3"
            variants={fadeUp}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border bg-primary-500/10 text-primary-400 border-primary-500/30">
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary-400"
                aria-hidden="true"
              />
              Stay Connected
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
              Follow Our <GradientText>Journey</GradientText>
            </h2>
            <p className="text-gray-400 text-base max-w-md leading-relaxed">
              Daily transformations, beauty tips and behind-the-scenes moments
              across all our platforms.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl"
            variants={stagger}
          >
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${s.label}`}
                className="group flex flex-col items-center gap-3 p-5 rounded-2xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
                variants={fadeUp}
                whileHover={{
                  y: -6,
                  borderColor: "rgba(236,72,153,0.3)",
                  transition: { duration: 0.22, ease: "easeOut" },
                }}
                whileTap={{ scale: 0.96 }}
              >
                <motion.div
                  className="flex items-center justify-center w-11 h-11 rounded-xl text-white shadow-lg transition-transform duration-300"
                  style={{ background: s.gradient }}
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  aria-hidden="true"
                >
                  {s.icon}
                </motion.div>
                <div className="flex flex-col items-center gap-0.5 text-center">
                  <span className="text-xs font-bold text-white">
                    {s.label}
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium">
                    {s.handle}
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.p
            className="text-xs text-gray-600 text-center"
            variants={fadeUp}
          >
            Tag us with{" "}
            <span className="text-primary-400 font-semibold">
              #SmartLookBeauty
            </span>{" "}
            to be featured on our page ✨
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
//  CONTACT PAGE ROOT
// ─────────────────────────────────────────
export default function Contact() {
  const infoCards = [
    {
      icon: <FiPhone className="w-4 h-4" />,
      label: "Phone",
      value: SITE_CONFIG.phone,
      href: `tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`,
      external: false,
      delay: 0,
    },
    {
      icon: <FiMail className="w-4 h-4" />,
      label: "Email",
      value: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
      external: false,
      delay: 0.08,
    },
    {
      icon: <FiMapPin className="w-4 h-4" />,
      label: "Address",
      value: SITE_CONFIG.address,
      href: SITE_CONFIG.mapLink,
      external: true,
      delay: 0.16,
    },
  ];

  return (
    <main
      className="min-h-screen"
      style={{ background: "#0d0d0d" }}
      aria-label="Contact page"
    >
      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section
        className="relative pt-24 sm:pt-32 pb-14 sm:pb-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg,#0d0d0d 0%,#16061e 45%,#0d0d0d 100%)",
        }}
        aria-label="Contact hero"
      >
        <div
          className="pointer-events-none absolute top-0 right-0 w-[280px] sm:w-[500px] h-[240px] sm:h-[400px] rounded-full blur-[100px] sm:blur-[130px] opacity-[0.1]"
          style={{ background: "#ec4899" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-[300px] h-[260px] rounded-full blur-[100px] opacity-[0.07]"
          style={{ background: "#fbbf24" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeroTitle
            eyebrow="Find Us"
            title="Let's Create Something Beautiful"
            titleGradient="Beautiful"
            subtitle="Peddapalli Market road or reach out on WhatsApp — our team is ready to help you look and feel your best."
          />

          {/* quick links row */}
          <motion.div
            className="mt-10 flex items-center justify-center gap-3 flex-wrap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.05] border border-white/[0.10] text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300"
            >
              <FiPhone
                className="w-3.5 h-3.5 text-primary-400"
                aria-hidden="true"
              />
              {SITE_CONFIG.phone}
            </a>
            <a
              href={getWhatsAppLink(
                "Hi! I'd like to connect with SmartLook. 😊",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/25 transition-all duration-300"
            >
              <FaWhatsapp className="w-3.5 h-3.5" aria-hidden="true" />
              Message on WhatsApp
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.05] border border-white/[0.10] text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300"
            >
              <FiMail
                className="w-3.5 h-3.5 text-primary-400"
                aria-hidden="true"
              />
              {SITE_CONFIG.email}
            </a>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAIN CONTENT — two columns
      ══════════════════════════════════════ */}
      <section
        className="py-12 sm:py-16 md:py-24"
        aria-label="Contact information and form"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
            {/* ── LEFT: Contact info ── */}
            <div className="flex flex-col gap-5">
              <motion.div
                className="flex flex-col gap-2 mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-white">
                  Visit or Get in Touch
                </h2>
                <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
                  We'd love to see you in person, or connect digitally —
                  whichever works best for you.
                </p>
              </motion.div>

              {/* Info cards */}
              {infoCards.map((card) => (
                <InfoCard
                  key={card.label}
                  icon={card.icon}
                  label={card.label}
                  value={card.value}
                  href={card.href}
                  external={card.external}
                  delay={card.delay}
                />
              ))}

              {/* Hours card */}
              <HoursCard delay={0.24} />

              {/* WhatsApp direct CTA */}
              <motion.a
                href={getWhatsAppLink(
                  "Hi! I'd like to book an appointment at SmartLook. 😊",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 py-4 rounded-2xl text-base font-bold text-white transition-all duration-300 mt-2"
                style={{ background: "#25D366" }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={{ delay: 0.35, duration: 0.5 }}
                whileHover={{ scale: 1.02, y: -3, backgroundColor: "#1ebe5d" }}
                whileTap={{ scale: 0.97, y: 0 }}
                aria-label="Book appointment via WhatsApp"
              >
                <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                Book an Appointment on WhatsApp
              </motion.a>
            </div>

            {/* ── RIGHT: Form ── */}
            <div className="flex flex-col gap-6">
              <WhatsAppForm />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          MAP PLACEHOLDER
      ══════════════════════════════════════ */}
      <section className="pb-16 md:pb-24" aria-label="Location map">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col gap-4 mb-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading font-bold text-2xl text-white">
              Find Us on the Map
            </h2>
            <p className="text-sm text-gray-400">
              Located in the heart of Peddapally — easy to reach by road
              or auto.
            </p>
          </motion.div>
          <MapPlaceholder />
        </div>
      </section>

      {/* ══════════════════════════════════════
          SOCIAL LINKS
      ══════════════════════════════════════ */}
      <SocialSection />
    </main>
  );
}
