import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import {
  FiArrowRight,
  FiPhone,
  FiMapPin,
  FiClock,
  FiChevronDown,
  FiSend,
  FiMail,
} from "react-icons/fi";
import { FaWhatsapp, FaStar } from "react-icons/fa";

import SectionTitle from "../components/ui/SectionTitle";
import { StatCard, HighlightCard } from "../components/ui/Card";
import ServiceCard from "../components/features/ServiceCard";
import TestimonialCard from "../components/features/TestimonialCard";
import { GalleryGrid } from "../components/features/GalleryItem";

import { SERVICES } from "../data/services";
import { SALON_STATS, getTopTestimonials } from "../data/testimonials";
import {
  SITE_CONFIG,
  GALLERY_ITEMS,
  SCROLL_VIEWPORT,
  getWhatsAppLink,
  WHATSAPP_MESSAGES,
} from "../utils/constants";
import ButterflyImg from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Butterfly cut.png";
import KoreanFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Korean facial_.jpg";
import Manicure from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Menicure.jpg";
import StepCut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Step cut.png";
import OzoneFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Ozone facial_.jpg";
import HairStyle from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Hair style_.jpg";

// ── shared variants ──────────────────────
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1], delay: d },
  }),
};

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


import {
  Star,
  Users,
  Trophy,
  Scissors,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  Award
} from "lucide-react";

// ══════════════════════════════════════════
//  1. HERO
// ══════════════════════════════════════════
function HeroSection() {
  const heroImages = [
    {
      src: ButterflyImg,
      label: "Hair Styling",
      rotate: "-6deg",
      delay: 0.55,
      left: "4%",
      top: "8%",
    },
    {
      src: KoreanFacial,
      label: "Skin Care",
      rotate: "4deg",
      delay: 0.72,
      left: "30%",
      top: "18%",
    },
    {
      src: Manicure,
      label: "Nail Art",
      rotate: "-3deg",
      delay: 0.88,
      left: "56%",
      top: "4%",
    },
  ];



  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-12"
      aria-label="Hero"
      style={{
        background:
          "linear-gradient(140deg,#0d0d0d 0%,#14061a 40%,#0d0d0d 80%,#100d07 100%)",
      }}
    >
      {/* glow blobs — smaller on mobile */}
      <div
        className="pointer-events-none absolute top-1/4 -left-24 sm:-left-32 w-[280px] sm:w-[420px] lg:w-[520px] h-[280px] sm:h-[420px] lg:h-[520px] rounded-full blur-[80px] sm:blur-[120px] opacity-[0.13]"
        style={{ background: "#ec4899" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1/4 -right-16 sm:-right-24 w-[200px] sm:w-[300px] lg:w-[380px] h-[200px] sm:h-[300px] lg:h-[380px] rounded-full blur-[70px] sm:blur-[100px] opacity-[0.09]"
        style={{ background: "#fbbf24" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* ── LEFT ── */}
        <motion.div
          className="flex flex-col items-center lg:items-start gap-5 sm:gap-7 text-center lg:text-left"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {/* eyebrow */}
          <motion.div variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border bg-primary-500/10 text-primary-400 border-primary-500/30">
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse flex-shrink-0"
                aria-hidden="true"
              />
              A Premium Beauty Parlour
            </span>
          </motion.div>

          {/* headline */}
          <motion.h1
            className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] leading-[1.06] sm:leading-[1.04] tracking-tight text-white"
            variants={fadeUp}
            custom={0.08}
          >
            Your <GradientText>Beauty,</GradientText>
            <br />
            Our Art.
          </motion.h1>

          {/* subtitle */}
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed max-w-sm sm:max-w-lg"
            variants={fadeUp}
            custom={0.18}
          >
            {SITE_CONFIG.tagline} — Expert stylists, premium treatments, and
            personalised care crafted exclusively for you.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto justify-center lg:justify-start"
            variants={fadeUp}
            custom={0.28}
          >
            <motion.a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.booking)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold text-white bg-primary-500 hover:bg-primary-600 transition-all duration-300 shadow-pink-glow"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ y: 0, scale: 0.97 }}
            >
              <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
              Book an Appointment
            </motion.a>

            <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-semibold border-2 border-white/20 text-gray-300 hover:border-primary-500/60 hover:text-white transition-all duration-300"
              >
                Explore Services
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>


        </motion.div>

        {/* ── RIGHT: image collage — hidden on mobile/tablet, shown on lg+ ── */}
        <div className="relative hidden lg:flex items-center justify-center h-[540px]">
          {heroImages.map((img) => (
            <motion.div
              key={img.label}
              className="absolute"
              style={{ left: img.left, top: img.top, rotate: img.rotate }}
              initial={{ opacity: 0, y: 60, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.34, 1.56, 0.64, 1],
                delay: img.delay,
              }}
              whileHover={{ y: -14, scale: 1.04, rotate: "0deg", zIndex: 10 }}
            >
              <div
                className="relative w-44 xl:w-52 h-60 xl:h-72 rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: "2px solid rgba(255,255,255,0.1)" }}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    {img.label}
                  </span>
                  <div
                    className="mt-1 h-0.5 w-8 rounded-full"
                    style={{
                      background: "linear-gradient(90deg,#ec4899,#fbbf24)",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.div>
          ))}

          {/* 25+ Expert stylists block removed from right hero and relocated in trust badges sequence */}

          {/* live badge */}
          <motion.div
            className="absolute top-4 right-2 z-20"
            initial={{ opacity: 0, scale: 0.5, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl shadow-xl backdrop-blur-sm"
              style={{
                background: "rgba(26,26,26,0.9)",
                border: "1px solid rgba(251,191,36,0.3)",
              }}
            >
              <sps
                className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold text-gray-300">
                Slots available today
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll hint */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        aria-hidden="true"
      >
        <span className="text-xs text-gray-600 uppercase tracking-[0.2em] font-semibold">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <FiChevronDown className="w-5 h-5 text-gray-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ══════════════════════════════════════════
//  2. STATS
// ══════════════════════════════════════════
function StatsSection() {
  return (
    <section
      className="py-12 sm:py-16 md:py-20"
      aria-label="Statistics"
      style={{ background: "linear-gradient(180deg,#0d0d0d 0%,#110810 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          variants={stagger}
        >
          {SALON_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, scale: 0.85, y: 18 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: {
                    duration: 0.55,
                    ease: [0.34, 1.56, 0.64, 1],
                    delay: i * 0.09,
                  },
                },
              }}
            >
              <StatCard
                value={stat.value}
                label={stat.label}
                icon={
                  stat.icon === "👩" ? <Users size={46} strokeWidth={1.5} /> :
                    stat.icon === "🏆" ? <Trophy size={46} strokeWidth={1.5} /> :
                      stat.icon === "✂️" ? <Scissors size={46} strokeWidth={1.5} /> :
                        <Star size={46} strokeWidth={1.5} />
                }
                accent={i % 2 === 1 ? "gold" : "pink"}
                animate={false}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════
//  3. SERVICES
// ══════════════════════════════════════════
function ServicesSection() {
  return (
    <section
      className="py-14 sm:py-20 md:py-28 relative overflow-hidden"
      aria-label="Services"
      style={{ background: "#0d0d0d" }}
    >
      <div
        className="pointer-events-none absolute top-0 right-0 w-80 h-80 rounded-full blur-[110px] opacity-[0.06]"
        style={{ background: "#ec4899" }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="What We Offer"
          title="Signature Services"
          titleGradient="Signature"
          subtitle="From precision haircuts to luxurious spa rituals — every service crafted for your unique beauty."
        />
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
          {SERVICES.slice(0, 6).map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              variant="default"
              index={i}
            />
          ))}
        </div>
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.55 }}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold border-2 border-primary-500/50 text-primary-400 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 group"
          >
            View All 22 Services
            <FiArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════
//  4. WHY US
// ══════════════════════════════════════════
function WhyUsSection() {
  const points = [
    {
      icon: <Scissors size={40} strokeWidth={1.5} />,
      title: "Expert Stylists",
      description:
        "25+ certified professionals with international training and a combined 100+ years of hands-on experience.",
    },
    {
      icon: <Sparkles size={40} strokeWidth={1.5} />,
      title: "Premium Products Only",
      description:
        "We exclusively use salon-grade, dermatologist-tested products from Loreal, Wella, and Kerastase.",
    },
    {
      icon: <ShieldCheck size={40} strokeWidth={1.5} />,
      title: "Hygiene First, Always",
      description:
        "Hospital-grade sanitisation protocols. Every tool sterilised before every client. No exceptions.",
    },
    {
      icon: <HeartHandshake size={40} strokeWidth={1.5} />,
      title: "Personalised Every Visit",
      description:
        "No two clients are the same. We start every appointment with a consultation — tailored for you.",
    },
  ];

  return (
    <section
      className="py-14 sm:py-20 md:py-28 relative overflow-hidden"
      aria-label="Why choose us"
      style={{ background: "linear-gradient(180deg,#110810 0%,#0d0d0d 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-20 items-center">
          {/* left */}
          <div className="flex flex-col gap-8">
            <SectionTitle
              eyebrow="Why SmartLook"
              title="Crafted with Passion, Delivered with Precision"
              titleGradient="Passion"
              subtitle="We don't just do beauty — we build confidence."
              align="left"
              animate={false}
            />
            <motion.div
              className="flex flex-col gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={SCROLL_VIEWPORT}
              variants={stagger}
            >
              {points.map((p, i) => (
                <motion.div
                  key={p.title}
                  variants={{
                    hidden: { opacity: 0, x: -24 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: 0.55,
                        ease: [0.4, 0, 0.2, 1],
                        delay: i * 0.09,
                      },
                    },
                  }}
                >
                  <HighlightCard
                    icon={p.icon}
                    step={i + 1}
                    title={p.title}
                    description={p.description}
                    animate={false}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* right: image collage — hidden on mobile */}
          <motion.div
            className="relative hidden sm:flex items-center justify-center h-[360px] sm:h-[420px] md:h-[500px]"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div
              className="pointer-events-none absolute inset-8 rounded-full blur-3xl opacity-[0.1]"
              style={{ background: "#ec4899" }}
              aria-hidden="true"
            />
            {[
              {
                src: StepCut,
                alt: "Hair treatment",
                style: { left: "0%", top: "0%", rotate: "-4deg", zIndex: 2, width: "52%" },
              },
              {
                src: OzoneFacial,
                alt: "Spa treatment",
                style: { left: "22%", top: "25%", rotate: "5deg", zIndex: 3, width: "48%" },
              },
              {
                src: HairStyle,
                alt: "Bridal makeup",
                style: { left: "48%", top: "3%", rotate: "-2deg", zIndex: 1, width: "44%" },
              },
            ].map((img) => (
              <motion.div
                key={img.alt}
                className="absolute"
                style={img.style}
                whileHover={{ y: -10, zIndex: 10, rotate: "0deg", scale: 1.04 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
                  style={{ border: "2px solid rgba(255,255,255,0.1)" }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            ))}

            {/* award badge */}
            <motion.div
              className="absolute bottom-6 right-0 z-20"
              initial={{ opacity: 0, y: 20, scale: 0.7 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={{
                delay: 0.4,
                duration: 0.6,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <div
                className="px-4 py-3 rounded-2xl shadow-xl backdrop-blur-sm flex items-center gap-3"
                style={{
                  background: "rgba(26,26,26,0.92)",
                  border: "1px solid rgba(251,191,36,0.4)",
                }}
              >
                <span className="text-2xl" aria-hidden="true">
                  🏆
                </span>
                <div className="flex flex-col leading-none">
                  <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">
                    Award Winning
                  </span>
                  <span className="text-[10px] text-gray-500 mt-0.5">
                    Best Salon — Peddapalli 2024
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════
//  6. TESTIMONIALS CAROUSEL
// ══════════════════════════════════════════
function TestimonialsSection() {
  const testimonials = getTopTestimonials(8);
  return (
    <section
      className="py-14 sm:py-20 md:py-28 relative overflow-hidden"
      aria-label="Client testimonials"
      style={{ background: "linear-gradient(180deg,#0d0d0d 0%,#110810 100%)" }}
    >
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full blur-3xl opacity-[0.05]"
        style={{ background: "#ec4899" }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Client Love"
          title="What Our Clients Say"
          titleGradient="Clients"
          subtitle="Real experiences from real people — 5,000+ happy clients and counting."
        />
        <div className="mt-10 sm:mt-14">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.08}
            breakpoints={{
              480: { slidesPerView: 1.3, spaceBetween: 16 },
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
            }}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop
            className="pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={t.id} className="!h-auto flex">
                <TestimonialCard
                  testimonial={t}
                  variant="default"
                  index={i}
                  animate={false}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════
//  7. GALLERY PREVIEW
// ══════════════════════════════════════════
function GalleryPreviewSection() {
  return (
    <section
      className="py-14 sm:py-20 md:py-28 relative overflow-hidden"
      aria-label="Gallery preview"
      style={{ background: "#0d0d0d" }}
    >
      <div
        className="pointer-events-none absolute top-0 left-0 w-72 h-72 rounded-full blur-[90px] opacity-[0.05]"
        style={{ background: "#fbbf24" }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Portfolio"
          title="Our Work Speaks"
          titleGradient="Work"
          subtitle="Every transformation tells a story. Browse our latest work across all services."
        />
        <div className="mt-14">
          <GalleryGrid items={GALLERY_ITEMS.slice(0, 8)} />
        </div>
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold border-2 border-primary-500/50 text-primary-400 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 group"
          >
            View Full Gallery
            <FiArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              aria-hidden="true"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════
//  8. CONTACT CTA STRIP
// ══════════════════════════════════════════
function ContactStrip() {
  const [form, setForm] = useState({ name: "", message: "" });

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!form.message.trim()) return;
    const text = `Hi! I'm ${form.name || "a new client"}.\n\n${form.message}`;
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      className="py-14 sm:py-20 md:py-28 relative overflow-hidden"
      aria-label="Contact us"
      style={{ background: "linear-gradient(180deg,#110810 0%,#0d0d0d 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* ── LEFT: Info ── */}
          <div className="flex flex-col gap-8">
            <SectionTitle
              eyebrow="Find Us"
              title="Visit Us in Peddapally"
              titleGradient="Peddapally"
              align="left"
              divider={true}
              animate={false}
            />
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: <FiPhone className="w-4 h-4 text-primary-400" />,
                  label: "Phone",
                  value: SITE_CONFIG.phone,
                  href: `tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`,
                },
                {
                  icon: <FiMail className="w-4 h-4 text-primary-400" />,
                  label: "Email",
                  value: SITE_CONFIG.email,
                  href: `mailto:${SITE_CONFIG.email}`,
                },
                {
                  icon: <FiMapPin className="w-4 h-4 text-primary-400" />,
                  label: "Address",
                  value: SITE_CONFIG.address,
                  href: SITE_CONFIG.mapLink,
                },
                {
                  icon: <FiClock className="w-4 h-4 text-primary-400" />,
                  label: "Hours",
                  value: `Mon–Fri: ${SITE_CONFIG.openHours.weekdays}`,
                  href: null,
                },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-primary-500/25 transition-all duration-300"
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={SCROLL_VIEWPORT}
                  transition={{ duration: 0.45 }}
                >
                  <div className="w-9 h-9 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={
                          item.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noopener noreferrer"
                        className="text-sm text-gray-300 hover:text-white transition-colors duration-300 leading-relaxed"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm text-gray-300 leading-relaxed">
                        {item.value}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: WhatsApp quick message ── */}
          <motion.div
            className="p-7 rounded-3xl"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.55 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center">
                <FaWhatsapp
                  className="w-5 h-5 text-[#25D366]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-white text-lg leading-tight">
                  Send us a Message
                </h3>
                <p className="text-xs text-gray-500">
                  We reply within minutes on WhatsApp
                </p>
              </div>
            </div>

            <form
              onSubmit={handleWhatsApp}
              className="flex flex-col gap-4"
              noValidate
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cta-name"
                  className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                >
                  Your Name
                </label>
                <input
                  id="cta-name"
                  type="text"
                  placeholder="e.g. Priya Sharma"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/[0.10] text-gray-100 placeholder-gray-600 text-sm transition-all duration-300 focus:outline-none focus:border-primary-500/60 focus:ring-1 focus:ring-primary-500/30"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cta-message"
                  className="text-xs font-semibold text-gray-400 uppercase tracking-wider"
                >
                  Message <span className="text-primary-500">*</span>
                </label>
                <textarea
                  id="cta-message"
                  rows={4}
                  placeholder="Hi! I'd like to book an appointment for..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/[0.10] text-gray-100 placeholder-gray-600 text-sm transition-all duration-300 focus:outline-none focus:border-primary-500/60 focus:ring-1 focus:ring-primary-500/30 resize-none"
                  required
                />
              </div>
              <motion.button
                type="submit"
                className="flex items-center justify-center gap-2.5 py-3.5 rounded-2xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors duration-300 disabled:opacity-50"
                disabled={!form.message.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                Send via WhatsApp
                <FiSend className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════
//  HOME PAGE ROOT
// ══════════════════════════════════════════
export default function Home() {
  return (
    <main aria-label="SmartLook home page">
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <WhyUsSection />
      <ConsultationCTA />
      <TestimonialsSection />
      <GalleryPreviewSection />
      <ContactStrip />
    </main>
  );
}

// ══════════════════════════════════════════
//  5. CONSULTATION CTA BANNER
// ══════════════════════════════════════════
function ConsultationCTA() {
  return (
    <section
      className="py-14 sm:py-20 md:py-24 relative overflow-hidden"
      aria-label="Free consultation CTA"
    >
      {/* gradient bg */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg,rgba(236,72,153,0.18) 0%,rgba(26,26,26,1) 35%,rgba(26,26,26,1) 65%,rgba(251,191,36,0.12) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-3xl opacity-[0.08]"
        style={{ background: "#ec4899" }}
        aria-hidden="true"
      />

      {/* top & bottom gradient borders */}
      {["top-0", "bottom-0"].map((pos) => (
        <div
          key={pos}
          className={`absolute inset-x-0 ${pos} h-px`}
          style={{
            background:
              "linear-gradient(90deg,transparent 0%,#ec4899 30%,#fbbf24 70%,transparent 100%)",
          }}
          aria-hidden="true"
        />
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          className="flex flex-col items-center gap-7"
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          variants={stagger}
        >
          <motion.div variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full border bg-gold-400/10 text-gold-400 border-gold-400/30">
              ✨ 100% Free — No Obligation
            </span>
          </motion.div>

          <motion.h2
            className="font-heading font-black text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight text-white"
            variants={fadeUp}
            custom={0.1}
          >
            Not Sure What <GradientText>You Need?</GradientText>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl"
            variants={fadeUp}
            custom={0.2}
          >
            Take our free 2-minute beauty consultation and get a personalised
            service recommendation tailored to your skin type, hair concerns,
            and beauty goals. No appointment needed.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            variants={fadeUp}
            custom={0.3}
          >
            <motion.div
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ y: 0, scale: 0.97 }}
            >
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-dark-900 bg-gold-400 hover:bg-gold-500 transition-all duration-300 shadow-gold-glow"
              >
                ✨ Start Free Consultation
                <FiArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold border-2 border-white/20 text-gray-300 hover:border-primary-500/50 hover:text-white transition-all duration-300"
              whileHover={{ y: -2 }}
              whileTap={{ y: 0 }}
            >
              <FiPhone className="w-4 h-4" aria-hidden="true" />
              Call Us Now
            </motion.a>
          </motion.div>

          <motion.div
            className="flex items-center gap-6 text-sm text-gray-600 flex-wrap justify-center"
            variants={fadeUp}
            custom={0.4}
          >
            {[
              "No booking required",
              "Instant recommendations",
              "Expert advice",
            ].map((t, i) => (
              <span key={t} className="flex items-center gap-2">
                {i > 0 && (
                  <span
                    className="w-1 h-1 rounded-full bg-gray-700"
                    aria-hidden="true"
                  />
                )}
                <span className="text-emerald-500" aria-hidden="true">
                  ✓
                </span>
                {t}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
