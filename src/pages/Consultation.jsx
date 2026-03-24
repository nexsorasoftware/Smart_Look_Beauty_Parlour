import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowRight,
  FiArrowLeft,
  FiCheckCircle,
  FiRefreshCw,
  FiStar,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import {
  Sparkles,
  Scissors,
  Droplet,
  Droplets,
  Activity,
  Leaf,
  CloudRain,
  Hourglass,
  CircleDot,
  ZoomIn,
  MoveDown,
  Waves,
  Infinity as InfinityIcon,
  Tornado,
  Wind,
  Unlink,
  TrendingDown,
  Sun,
  Palette,
  BrainCircuit,
} from "lucide-react";

import { PageHeroTitle } from "../components/ui/SectionTitle";
import ServiceCard from "../components/features/ServiceCard";
import {
  SKIN_TYPES,
  SKIN_CONCERNS,
  HAIR_TYPES,
  HAIR_CONCERNS,
  getConsultationRecommendations,
  SCROLL_VIEWPORT,
  getWhatsAppLink,
  SITE_CONFIG,
} from "../utils/constants";
import { SERVICES } from "../data/services";

// ─────────────────────────────────────────
//  HELPERS & ICONS
// ─────────────────────────────────────────

const ICON_MAP = {
  // Main Categories
  skin: <Sparkles className="w-6 h-6 text-rose-400 transition-transform duration-300" strokeWidth={1.5} />,
  hair: <Scissors className="w-6 h-6 text-violet-400 transition-transform duration-300" strokeWidth={1.5} />,
  
  // Skin Types
  dry: <Droplet className="w-6 h-6 text-sky-400" strokeWidth={1.5} />,
  oily: <Droplets className="w-6 h-6 text-emerald-400" strokeWidth={1.5} />,
  combination: <Activity className="w-6 h-6 text-purple-400" strokeWidth={1.5} />,
  normal: <Sparkles className="w-6 h-6 text-amber-400" strokeWidth={1.5} />,
  sensitive: <Leaf className="w-6 h-6 text-rose-400" strokeWidth={1.5} />,
  
  // Skin Concerns
  dullness: <CloudRain className="w-5 h-5 text-gray-400" strokeWidth={1.5} />,
  acne: <Activity className="w-5 h-5 text-rose-400" strokeWidth={1.5} />,
  ageing: <Hourglass className="w-5 h-5 text-purple-400" strokeWidth={1.5} />,
  dark_spots: <CircleDot className="w-5 h-5 text-amber-600" strokeWidth={1.5} />,
  dehydration: <Droplet className="w-5 h-5 text-sky-400" strokeWidth={1.5} />,
  pores: <ZoomIn className="w-5 h-5 text-emerald-500" strokeWidth={1.5} />,

  // Hair Types
  straight: <MoveDown className="w-8 h-8 text-amber-500" strokeWidth={1.5} />,
  wavy: <Waves className="w-8 h-8 text-sky-500" strokeWidth={1.5} />,
  curly: <InfinityIcon className="w-8 h-8 text-rose-500" strokeWidth={1.5} />,
  coily: <Tornado className="w-8 h-8 text-purple-500" strokeWidth={1.5} />,
  
  // Hair Concerns
  frizz: <Wind className="w-5 h-5 text-gray-400" strokeWidth={1.5} />,
  damage: <Unlink className="w-5 h-5 text-rose-500" strokeWidth={1.5} />,
  thinning: <TrendingDown className="w-5 h-5 text-amber-500" strokeWidth={1.5} />,
  dryness: <Sun className="w-5 h-5 text-amber-400" strokeWidth={1.5} />,
  colour: <Palette className="w-5 h-5 text-fuchsia-500" strokeWidth={1.5} />,
  scalp: <BrainCircuit className="w-5 h-5 text-emerald-500" strokeWidth={1.5} />,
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

const STEPS = [
  { id: 1, label: "Concern" },
  { id: 2, label: "Skin" },
  { id: 3, label: "Hair" },
  { id: 4, label: "Results" },
];

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.42, ease: [0.4, 0, 0.2, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -60 : 60,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  }),
};

// ─────────────────────────────────────────
//  PROGRESS BAR
// ─────────────────────────────────────────
function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="w-full" aria-label={`Step ${current} of ${total}`}>
      <div className="flex items-center justify-between mb-3">
        {STEPS.map((s) => (
          <div key={s.id} className="flex flex-col items-center gap-1.5">
            <motion.div
              className={[
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-400",
                s.id < current
                  ? "bg-primary-500 border-primary-500 text-white"
                  : s.id === current
                    ? "border-primary-500 text-primary-400 bg-primary-500/10"
                    : "border-white/[0.12] text-gray-600 bg-transparent",
              ].join(" ")}
              animate={{ scale: s.id === current ? 1.12 : 1 }}
              transition={{ duration: 0.25 }}
            >
              {s.id < current ? <FiCheckCircle className="w-4 h-4" /> : s.id}
            </motion.div>
            <span
              className={[
                "text-[10px] font-semibold uppercase tracking-wider hidden sm:block",
                s.id === current
                  ? "text-primary-400"
                  : s.id < current
                    ? "text-gray-400"
                    : "text-gray-600",
              ].join(" ")}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* bar */}
      <div className="relative h-1.5 bg-white/[0.07] rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: "linear-gradient(90deg,#ec4899,#fbbf24)",
          }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
//  STEP 1 — Choose Concern Type
// ─────────────────────────────────────────
function StepConcern({ selected, onToggle }) {
  const options = [
    {
      id: "skin",
      emoji: "🧖‍♀️",
      title: "Skin & Face",
      desc: "Facials, treatments, anti-ageing, brightening and acne care",
      gradient: "from-rose-500/20 to-pink-600/10",
      border: "border-rose-500/30",
    },
    {
      id: "hair",
      emoji: "✂️",
      title: "Hair & Scalp",
      desc: "Haircuts, colour, keratin, deep conditioning and scalp therapy",
      gradient: "from-violet-500/20 to-purple-600/10",
      border: "border-violet-500/30",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center flex flex-col gap-2">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-white">
          What are you looking to improve?
        </h2>
        <p className="text-sm text-gray-400">
          You can select both — we'll personalise recommendations for each.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mt-2">
        {options.map((opt) => {
          const isSelected = selected.includes(opt.id);
          return (
            <motion.button
              key={opt.id}
              type="button"
              onClick={() => onToggle(opt.id)}
              className={[
                "group relative flex flex-col items-center text-center gap-5 p-8 rounded-2xl border-2 transition-all duration-300 overflow-hidden",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                isSelected
                  ? `bg-gradient-to-br ${opt.gradient} ${opt.border} shadow-pink-glow`
                  : "bg-white/[0.03] border-white/[0.10] hover:border-white/25 hover:bg-white/[0.06]",
              ].join(" ")}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={isSelected}
            >
              {/* selected checkmark */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    className="absolute top-3 right-3 w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  >
                    <FiCheckCircle className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="leading-none flex items-center justify-center p-3 rounded-full bg-white/[0.03] group-hover:bg-white/[0.08] transition-colors" aria-hidden="true">
                {opt.id === 'skin' ? <Sparkles className="w-10 h-10 text-rose-400" /> : <Scissors className="w-10 h-10 text-violet-400" />}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading font-bold text-xl text-white">
                  {opt.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {opt.desc}
                </p>
              </div>

              {/* gradient glow overlay when selected */}
              {isSelected && (
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 0%,rgba(236,72,153,0.12) 0%,transparent 70%)",
                  }}
                  aria-hidden="true"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
//  STEP 2 — Skin Details
// ─────────────────────────────────────────
function StepSkin({ skinType, skinConcerns, onSkinType, onToggleConcern }) {
  return (
    <div className="flex flex-col gap-8">
      {/* Skin type */}
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="font-heading font-bold text-2xl text-white mb-1">
            What's your skin type?
          </h2>
          <p className="text-sm text-gray-400">
            Select one that best describes your skin.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {SKIN_TYPES.map((type) => {
            const isActive = skinType === type.id;
            return (
              <motion.button
                key={type.id}
                type="button"
                onClick={() => onSkinType(type.id)}
                className={[
                  "flex flex-col items-center text-center gap-2 p-4 rounded-2xl border-2 transition-all duration-300",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                  isActive
                    ? "bg-primary-500/15 border-primary-500 text-white"
                    : "bg-white/[0.03] border-white/[0.10] text-gray-400 hover:border-white/25 hover:bg-white/[0.06]",
                ].join(" ")}
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                aria-pressed={isActive}
              >
                <div className="leading-none flex items-center justify-center p-1.5" aria-hidden="true">
                  {ICON_MAP[type.id] || <Sparkles className="w-6 h-6 text-gray-400" />}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider">
                  {type.label}
                </span>
                <span className="text-[10px] text-gray-500 leading-tight line-clamp-2 hidden sm:block">
                  {type.description}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Skin concerns */}
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="font-heading font-bold text-xl text-white mb-1">
            Any specific concerns?
          </h2>
          <p className="text-sm text-gray-400">
            Select up to 3 concerns you'd like to address.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {SKIN_CONCERNS.map((concern) => {
            const isActive = skinConcerns.includes(concern.id);
            const isDisabled = !isActive && skinConcerns.length >= 3;
            return (
              <motion.button
                key={concern.id}
                type="button"
                onClick={() => {
                  if (!isDisabled) onToggleConcern(concern.id);
                }}
                disabled={isDisabled}
                className={[
                  "flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all duration-300",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                  isActive
                    ? "bg-primary-500/15 border-primary-500 text-white"
                    : isDisabled
                      ? "bg-white/[0.02] border-white/[0.05] text-gray-600 cursor-not-allowed opacity-50"
                      : "bg-white/[0.03] border-white/[0.10] text-gray-400 hover:border-white/25 hover:bg-white/[0.05]",
                ].join(" ")}
                whileHover={!isDisabled ? { x: 3 } : {}}
                whileTap={!isDisabled ? { scale: 0.97 } : {}}
                aria-pressed={isActive}
                aria-disabled={isDisabled}
              >
                <div
                  className="leading-none flex flex-shrink-0 items-center justify-center"
                  aria-hidden="true"
                >
                  {ICON_MAP[concern.id] || <Activity className="w-5 h-5 text-gray-400" />}
                </div>
                <span className="text-xs font-semibold leading-snug">
                  {concern.label}
                </span>
                {isActive && (
                  <FiCheckCircle className="w-3.5 h-3.5 text-primary-400 ml-auto flex-shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>

        {skinConcerns.length >= 3 && (
          <motion.p
            className="text-xs text-gold-400 font-medium"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ⚠️ Maximum 3 concerns selected. Deselect one to change.
          </motion.p>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
//  STEP 3 — Hair Details
// ─────────────────────────────────────────
function StepHair({ hairType, hairConcerns, onHairType, onToggleConcern }) {
  return (
    <div className="flex flex-col gap-8">
      {/* Hair type */}
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="font-heading font-bold text-2xl text-white mb-1">
            What's your hair type?
          </h2>
          <p className="text-sm text-gray-400">
            Select one that best describes your natural hair.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {HAIR_TYPES.map((type) => {
            const isActive = hairType === type.id;
            return (
              <motion.button
                key={type.id}
                type="button"
                onClick={() => onHairType(type.id)}
                className={[
                  "flex flex-col items-center text-center gap-3 p-5 rounded-2xl border-2 transition-all duration-300",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                  isActive
                    ? "bg-primary-500/15 border-primary-500 text-white"
                    : "bg-white/[0.03] border-white/[0.10] text-gray-400 hover:border-white/25 hover:bg-white/[0.06]",
                ].join(" ")}
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                aria-pressed={isActive}
              >
                <div className="leading-none flex items-center justify-center" aria-hidden="true">
                  {ICON_MAP[type.id] || <MoveDown className="w-8 h-8 text-gray-400" />}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider">
                  {type.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Hair concerns */}
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="font-heading font-bold text-xl text-white mb-1">
            What are your hair concerns?
          </h2>
          <p className="text-sm text-gray-400">Select up to 3 concerns.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {HAIR_CONCERNS.map((concern) => {
            const isActive = hairConcerns.includes(concern.id);
            const isDisabled = !isActive && hairConcerns.length >= 3;
            return (
              <motion.button
                key={concern.id}
                type="button"
                onClick={() => {
                  if (!isDisabled) onToggleConcern(concern.id);
                }}
                disabled={isDisabled}
                className={[
                  "flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all duration-300",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                  isActive
                    ? "bg-primary-500/15 border-primary-500 text-white"
                    : isDisabled
                      ? "bg-white/[0.02] border-white/[0.05] text-gray-600 cursor-not-allowed opacity-50"
                      : "bg-white/[0.03] border-white/[0.10] text-gray-400 hover:border-white/25 hover:bg-white/[0.05]",
                ].join(" ")}
                whileHover={!isDisabled ? { x: 3 } : {}}
                whileTap={!isDisabled ? { scale: 0.97 } : {}}
                aria-pressed={isActive}
                aria-disabled={isDisabled}
              >
                <div
                  className="leading-none flex flex-shrink-0 items-center justify-center"
                  aria-hidden="true"
                >
                  {ICON_MAP[concern.id] || <Activity className="w-5 h-5 text-gray-400" />}
                </div>
                <span className="text-xs font-semibold leading-snug">
                  {concern.label}
                </span>
                {isActive && (
                  <FiCheckCircle className="w-3.5 h-3.5 text-primary-400 ml-auto flex-shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>

        {hairConcerns.length >= 3 && (
          <motion.p
            className="text-xs text-gold-400 font-medium"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
          >
            ⚠️ Maximum 3 concerns selected.
          </motion.p>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
//  STEP 4 — Results
// ─────────────────────────────────────────
function StepResults({
  recommendations,
  skinType,
  skinConcerns,
  hairConcerns,
  onReset,
}) {
  const skinServices = recommendations.skin
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter(Boolean);

  const hairServices = recommendations.hair
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter(Boolean);

  const hasSkin = skinServices.length > 0;
  const hasHair = hairServices.length > 0;

  // Build personalised WhatsApp message
  const buildWhatsAppMessage = () => {
    const lines = [
      "Hi! I just completed SmartLook's beauty consultation. Here's my profile:\n",
    ];
    if (skinType)
      lines.push(
        `• Skin Type: ${SKIN_TYPES.find((t) => t.id === skinType)?.label ?? skinType}`,
      );
    if (skinConcerns.length)
      lines.push(
        `• Skin Concerns: ${skinConcerns
          .map((id) => SKIN_CONCERNS.find((c) => c.id === id)?.label ?? id)
          .join(", ")}`,
      );
    if (hairConcerns.length)
      lines.push(
        `• Hair Concerns: ${hairConcerns
          .map((id) => HAIR_CONCERNS.find((c) => c.id === id)?.label ?? id)
          .join(", ")}`,
      );

    lines.push("\nRecommended services I'm interested in:");
    [...skinServices, ...hairServices].forEach((s) => {
      lines.push(`  - ${s.title}`);
    });
    lines.push("\nCould you please help me book an appointment? 😊");
    return lines.join("\n");
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Header */}
      <div className="text-center flex flex-col items-center gap-4">
        <motion.div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
          style={{
            background:
              "linear-gradient(135deg,rgba(236,72,153,0.2),rgba(251,191,36,0.15))",
            border: "1px solid rgba(236,72,153,0.3)",
          }}
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 18,
            delay: 0.1,
          }}
        >
          ✨
        </motion.div>

        <div className="flex flex-col gap-2">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-white">
            Your Personalised <GradientText>Beauty Plan</GradientText>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-lg mx-auto">
            Based on your profile, here are the services our experts recommend
            just for you.
          </p>
        </div>
      </div>

      {/* Skin recommendations */}
      {hasSkin && (
        <motion.section
          aria-label="Skin recommendations"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              style={{
                background: "rgba(236,72,153,0.15)",
                border: "1px solid rgba(236,72,153,0.3)",
              }}
              aria-hidden="true"
            >
              <Sparkles className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Skin Services for You
              </h3>
              <p className="text-xs text-gray-500">
                Matched to your skin type and concerns
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skinServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                variant="default"
                index={i}
                animate={false}
              />
            ))}
          </div>
        </motion.section>
      )}

      {/* Hair recommendations */}
      {hasHair && (
        <motion.section
          aria-label="Hair recommendations"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              style={{
                background: "rgba(139,92,246,0.15)",
                border: "1px solid rgba(139,92,246,0.3)",
              }}
              aria-hidden="true"
            >
              <Scissors className="w-5 h-5 text-violet-400" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Hair Services for You
              </h3>
              <p className="text-xs text-gray-500">
                Matched to your hair type and concerns
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {hairServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                variant="default"
                index={i}
                animate={false}
              />
            ))}
          </div>
        </motion.section>
      )}

      {/* Expert Tips */}
      {recommendations.tips.length > 0 && (
        <motion.section
          aria-label="Expert beauty tips"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="p-6 rounded-2xl"
          style={{
            background:
              "linear-gradient(135deg,rgba(251,191,36,0.06) 0%,rgba(26,26,26,0.9) 100%)",
            border: "1px solid rgba(251,191,36,0.2)",
          }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
              style={{
                background: "rgba(251,191,36,0.15)",
                border: "1px solid rgba(251,191,36,0.3)",
              }}
              aria-hidden="true"
            >
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Expert Tips
              </h3>
              <p className="text-xs text-gray-500">
                Personalised advice from our beauty specialists
              </p>
            </div>
          </div>
          <ol className="flex flex-col gap-3">
            {recommendations.tips.map((tip, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.08, duration: 0.4 }}
              >
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-dark-900 mt-0.5"
                  style={{
                    background: "linear-gradient(135deg,#ec4899,#fbbf24)",
                  }}
                  aria-label={`Tip ${i + 1}`}
                >
                  {i + 1}
                </span>
                <p className="text-sm text-gray-300 leading-relaxed">{tip}</p>
              </motion.li>
            ))}
          </ol>
        </motion.section>
      )}

      {/* Stars / social proof */}
      <motion.div
        className="flex items-center justify-center gap-2 text-sm text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        {[...Array(5)].map((_, i) => (
          <FiStar
            key={i}
            className="w-4 h-4 text-gold-400 fill-gold-400"
            aria-hidden="true"
          />
        ))}
        <span className="ml-1">Recommended by 5,000+ SmartLook Customers</span>
      </motion.div>

      {/* CTAs */}
      <motion.div
        className="flex flex-col sm:flex-row items-center gap-4 justify-center pt-2"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
      >
        <motion.a
          href={getWhatsAppLink(buildWhatsAppMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors duration-300 shadow-lg"
          whileHover={{ y: -3, scale: 1.03 }}
          whileTap={{ y: 0, scale: 0.97 }}
          aria-label="Book recommended services via WhatsApp"
        >
          <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
          Book My Recommended Services
          <FiArrowRight className="w-4 h-4" aria-hidden="true" />
        </motion.a>

        <motion.button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-base font-semibold border-2 border-white/20 text-gray-300 hover:border-primary-500/50 hover:text-white transition-all duration-300"
          whileHover={{ y: -2 }}
          whileTap={{ y: 0 }}
        >
          <FiRefreshCw className="w-4 h-4" aria-hidden="true" />
          Start Over
        </motion.button>
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────
//  CONSULTATION PAGE ROOT
// ─────────────────────────────────────────
export default function Consultation() {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1); // 1 = forward, -1 = backward

  // Form state
  const [concernTypes, setConcernTypes] = useState([]); // ["skin", "hair"]
  const [skinType, setSkinType] = useState("");
  const [skinConcerns, setSkinConcerns] = useState([]);
  const [hairType, setHairType] = useState("");
  const [hairConcerns, setHairConcerns] = useState([]);
  const [recommendations, setRecommendations] = useState(null);

  const hasSkin = concernTypes.includes("skin");
  const hasHair = concernTypes.includes("hair");

  // Determine max steps based on concern selection
  const getMaxStep = () => {
    if (hasSkin && hasHair) return 4;
    if (hasSkin || hasHair) return 3;
    return 2;
  };

  const go = (next) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  const goNext = () => {
    if (step === 1) {
      // If only hair, skip skin step
      if (!hasSkin && hasHair) {
        go(3);
        return;
      }
      go(2);
    } else if (step === 2) {
      // After skin: if also hair, go to step 3, else go to results (4)
      if (hasHair) {
        go(3);
        return;
      }
      // No hair selected — compute results and jump to step 4
      const recs = getConsultationRecommendations({
        skinType,
        skinConcerns,
        hairConcerns: [],
      });
      setRecommendations(recs);
      go(4);
    } else if (step === 3) {
      const recs = getConsultationRecommendations({
        skinType,
        skinConcerns,
        hairConcerns,
      });
      setRecommendations(recs);
      go(4);
    }
  };

  const goBack = () => {
    if (step === 4) {
      if (hasHair) {
        go(3);
        return;
      }
      if (hasSkin) {
        go(2);
        return;
      }
      go(1);
    } else if (step === 3) {
      if (hasSkin) {
        go(2);
        return;
      }
      go(1);
    } else {
      go(step - 1);
    }
  };

  const handleReset = () => {
    setConcernTypes([]);
    setSkinType("");
    setSkinConcerns([]);
    setHairType("");
    setHairConcerns([]);
    setRecommendations(null);
    setDir(-1);
    setStep(1);
  };

  const toggleConcernType = (id) => {
    setConcernTypes((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const toggleSkinConcern = (id) => {
    setSkinConcerns((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const toggleHairConcern = (id) => {
    setHairConcerns((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  // Can the user proceed from current step?
  const canProceed = () => {
    if (step === 1) return concernTypes.length > 0;
    if (step === 2) return !!skinType;
    if (step === 3) return !!hairType;
    return true;
  };

  return (
    <main
      className="min-h-screen"
      style={{ background: "#0d0d0d" }}
      aria-label="Consultation wizard"
    >
      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section
        className="relative pt-24 sm:pt-32 pb-12 sm:pb-16 overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg,#0d0d0d 0%,#16061e 45%,#0d0d0d 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute top-0 right-0 w-[280px] sm:w-[500px] h-[240px] sm:h-[400px] rounded-full blur-[100px] sm:blur-[130px] opacity-[0.1]"
          style={{ background: "#ec4899" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-[300px] h-[250px] rounded-full blur-[100px] opacity-[0.06]"
          style={{ background: "#fbbf24" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeroTitle
            eyebrow="Free Consultation"
            title="Your Personalised Beauty Plan"
            titleGradient="Personalised"
            subtitle="Answer a few quick questions and get expert service recommendations tailored specifically to your skin and hair needs."
          />

          {/* feature pills */}
          <motion.div
            className="mt-10 flex items-center justify-center gap-3 flex-wrap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            {[
              { label: "100% Free", icon: "🎁" },
              { label: "2 Minutes", icon: "⚡" },
              { label: "Expert-backed", icon: "👩‍🔬" },
              { label: "Instant Results", icon: "✨" },
            ].map((p) => (
              <span
                key={p.label}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.05] border border-white/[0.10] text-gray-400"
              >
                <span aria-hidden="true">{p.icon}</span>
                {p.label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WIZARD CARD
      ══════════════════════════════════════ */}
      <section className="py-10 pb-28" aria-label="Consultation wizard">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-6 sm:p-10 relative overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* top glow */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg,transparent,rgba(236,72,153,0.5),rgba(251,191,36,0.4),transparent)",
              }}
              aria-hidden="true"
            />

            {/* Progress bar */}
            <div className="mb-10">
              <ProgressBar current={step} total={4} />
            </div>

            {/* Step content */}
            <div className="relative overflow-hidden min-h-[280px] sm:min-h-[360px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={`step-${step}`}
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {step === 1 && (
                    <StepConcern
                      selected={concernTypes}
                      onToggle={toggleConcernType}
                    />
                  )}
                  {step === 2 && hasSkin && (
                    <StepSkin
                      skinType={skinType}
                      skinConcerns={skinConcerns}
                      onSkinType={setSkinType}
                      onToggleConcern={toggleSkinConcern}
                    />
                  )}
                  {step === 3 && hasHair && (
                    <StepHair
                      hairType={hairType}
                      hairConcerns={hairConcerns}
                      onHairType={setHairType}
                      onToggleConcern={toggleHairConcern}
                    />
                  )}
                  {step === 4 && recommendations && (
                    <StepResults
                      recommendations={recommendations}
                      skinType={skinType}
                      skinConcerns={skinConcerns}
                      hairConcerns={hairConcerns}
                      onReset={handleReset}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation buttons */}
            {step < 4 && (
              <div className="mt-10 flex items-center justify-between gap-4">
                {step > 1 ? (
                  <motion.button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-white/20 text-gray-300 hover:text-white hover:border-white/35 transition-all duration-300"
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
                    Back
                  </motion.button>
                ) : (
                  <div aria-hidden="true" />
                )}

                <motion.button
                  type="button"
                  onClick={goNext}
                  disabled={!canProceed()}
                  className={[
                    "inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold transition-all duration-300",
                    canProceed()
                      ? "bg-primary-500 hover:bg-primary-600 text-white shadow-pink-glow"
                      : "bg-white/[0.06] text-gray-600 border border-white/[0.08] cursor-not-allowed",
                  ].join(" ")}
                  whileHover={canProceed() ? { y: -2, scale: 1.03 } : {}}
                  whileTap={canProceed() ? { y: 0, scale: 0.97 } : {}}
                >
                  {step === 1
                    ? "Continue"
                    : step === 2 && !hasHair
                      ? "Get My Results"
                      : step === 3
                        ? "Get My Results"
                        : "Continue"}
                  <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </div>
            )}

            {/* Step back from results */}
            {step === 4 && (
              <div className="mt-6 flex justify-center">
                <motion.button
                  type="button"
                  onClick={goBack}
                  className="inline-flex items-center gap-2 text-xs text-gray-600 hover:text-gray-400 transition-colors duration-300"
                  whileHover={{ x: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <FiArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Adjust my answers
                </motion.button>
              </div>
            )}
          </div>

          {/* Bottom reassurance line */}
          {step < 4 && (
            <motion.p
              className="mt-6 text-center text-xs text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              🔒 Your information is private and never stored. This is purely
              for recommendation purposes.
            </motion.p>
          )}
        </div>
      </section>
    </main>
  );
}
