import { motion } from "framer-motion";
import { FiInstagram, FiArrowRight, FiPlay } from "react-icons/fi";
import { FaWhatsapp, FaHeart, FaComment } from "react-icons/fa";

import { PageHeroTitle } from "../components/ui/SectionTitle";
import {
  SCROLL_VIEWPORT,
  SITE_CONFIG,
  getWhatsAppLink,
  WHATSAPP_MESSAGES,
} from "../utils/constants";

// ── Local Parlour thumbnail imports ────────────────────────────────────────
import ButterflyImg      from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Butterfly cut.png";
import CharcoalFacial    from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Charcoal facial_.jpg";
import DaimondFac        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Daimond fac.jpg";
import FeatureCut        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Feature cut.png";
import FishCut           from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Fish cut.png";
import ForeheadThreading from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Forehead threading_.jpg";
import HairStyle         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Hair style_.jpg";
import KoreanFacial      from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Korean facial_.jpg";
import LegWax            from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Leg wax.jpg";
import LongLayer         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Long layer.png";
import Manicure          from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Menicure.jpg";
import NaturalInversion  from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Natural innvertion cut.png";
import OzoneFacial       from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Ozone facial_.jpg";
import Pedicure          from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Pedicure_.jpg";
import ShortLayer        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Short layer.png";
import StepCut           from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Step cut.png";

// ─────────────────────────────────────────
//  REELS DATA
//  Each reel is paired with its most relevant
//  salon photo as the thumbnail.
// ─────────────────────────────────────────
const INSTAGRAM_REELS = [
  { id: "r0",  url: "https://www.instagram.com/reel/DO_LmKTEypj/", image: ButterflyImg,     title: "Butterfly Cut Transformation",    likes: 842,  comments: 67  },
  { id: "r1",  url: "https://www.instagram.com/reel/DO2_PuYE1jJ/", image: KoreanFacial,     title: "Korean Glass Skin Facial",         likes: 1205, comments: 96  },
  { id: "r2",  url: "https://www.instagram.com/reel/DOnKFj-k4RJ/", image: CharcoalFacial,   title: "Charcoal Deep Cleanse Facial",     likes: 435,  comments: 34  },
  { id: "r3",  url: "https://www.instagram.com/reel/DMjstUBRC4K/", image: HairStyle,        title: "Hair Styling Magic",               likes: 2301, comments: 184 },
  { id: "r4",  url: "https://www.instagram.com/reel/DMmGDTxTC7P/", image: FeatureCut,       title: "Feature Cut Tutorial",            likes: 89,   comments: 7   },
  { id: "r5",  url: "https://www.instagram.com/reel/DM_5_Y2TUOV/", image: OzoneFacial,      title: "Ozone Skin Therapy Session",      likes: 532,  comments: 42  },
  { id: "r6",  url: "https://www.instagram.com/reel/DNwoqEXZhKc/", image: FishCut,          title: "Fish Cut Makeover",               likes: 110,  comments: 8   },
  { id: "r7",  url: "https://www.instagram.com/reel/DV0bzWWE7DD/", image: DaimondFac,       title: "Diamond Facial Glow",             likes: 3120, comments: 249 },
  { id: "r8",  url: "https://www.instagram.com/reel/DRj0NH_E89X/", image: LongLayer,        title: "Long Layer Cut Style",            likes: 642,  comments: 51  },
  { id: "r9",  url: "https://www.instagram.com/reel/DQwmSagEzSq/", image: Manicure,         title: "Professional Manicure Session",   likes: 98,   comments: 7   },
  { id: "r10", url: "https://www.instagram.com/reel/DQYGx5iE6eL/", image: ShortLayer,       title: "Short Layer Haircut",             likes: 775,  comments: 62  },
  { id: "r11", url: "https://www.instagram.com/reel/DNuGZqm5naW/", image: ForeheadThreading,title: "Precision Threading Tutorial",    likes: 1420, comments: 113 },
  { id: "r12", url: "https://www.instagram.com/reel/DVnqmadEwQH/", image: StepCut,          title: "Step Cut Transformation",         likes: 321,  comments: 25  },
  { id: "r13", url: "https://www.instagram.com/reel/DShjV8REwCu/", image: Pedicure,         title: "Luxury Pedicure Experience",      likes: 550,  comments: 44  },
  { id: "r14", url: "https://www.instagram.com/reel/DSWUhTGkzyX/", image: NaturalInversion, title: "Natural Inversion Cut",           likes: 210,  comments: 16  },
  { id: "r15", url: "https://www.instagram.com/reel/DS6_NGRE-xs/", image: LegWax,           title: "Smooth Leg Wax Treatment",        likes: 480,  comments: 38  },
];

// ─────────────────────────────────────────
//  GALLERY PAGE
// ─────────────────────────────────────────
export default function Gallery() {
  return (
    <main
      className="min-h-screen"
      style={{ background: "#0d0d0d" }}
      aria-label="Gallery page"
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
        aria-label="Gallery hero"
      >
        {/* glow blobs */}
        <div
          className="pointer-events-none absolute top-0 left-1/4 w-[280px] sm:w-[500px] h-[240px] sm:h-[400px] rounded-full blur-[100px] sm:blur-[140px] opacity-[0.1]"
          style={{ background: "#ec4899" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 w-[350px] h-[280px] rounded-full blur-[110px] opacity-[0.07]"
          style={{ background: "#fbbf24" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeroTitle
            eyebrow="Instagram Reels"
            title="Watch Our Latest Transformations"
            titleGradient="Transformations"
            subtitle="Explore our exclusive collection of Instagram Reels showcasing real transformations, bridal makeovers, and beauty magic."
          />

          {/* stat pills */}
          <motion.div
            className="mt-10 flex items-center justify-center gap-3 flex-wrap"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            {[
              { label: `${INSTAGRAM_REELS.length} Featured Reels`, icon: "🎥" },
              { label: "Real Client Work", icon: "✨" },
              { label: "Trending Looks", icon: "🔥" },
              { label: "Updated Regularly", icon: "🔄" },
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
          REELS GRID
      ══════════════════════════════════════ */}
      <section
        className="py-12 sm:py-16 pb-20 sm:pb-24 md:pb-32"
        aria-label="Instagram Reels"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {INSTAGRAM_REELS.map((reel, index) => (
              <motion.a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-2xl sm:rounded-3xl aspect-[9/16] bg-neutral-900 border border-white/[0.08] hover:border-primary-500/50 transition-colors duration-500 shadow-xl"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={SCROLL_VIEWPORT}
                transition={{
                  duration: 0.5,
                  ease: [0.4, 0, 0.2, 1],
                  delay: Math.min(index * 0.05, 0.4),
                }}
                whileHover={{ y: -8 }}
              >
                {/* Thumbnail Image */}
                <motion.img
                  src={reel.image}
                  alt={reel.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                />

                {/* Gradient overlays */}
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-80 transition-opacity duration-400"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0) 60%)",
                  }}
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 opacity-50"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 20%)",
                  }}
                  aria-hidden="true"
                />

                {/* Instagram icon */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 drop-shadow-lg">
                  <FiInstagram className="w-5 h-5 text-white/90" />
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <motion.div
                    className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white shadow-[0_0_30px_rgba(0,0,0,0.3)]"
                    whileHover={{ scale: 1.15, backgroundColor: "rgba(255,255,255,0.3)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <FiPlay className="w-6 h-6 ml-1" fill="currentColor" />
                  </motion.div>
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-20 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-4 mb-2 opacity-90">
                    <div className="flex items-center gap-1.5 text-white font-semibold text-sm">
                      <FaHeart className="text-primary-500 w-4 h-4" />
                      <span>{reel.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white font-semibold text-sm">
                      <FaComment className="text-white/80 w-4 h-4" />
                      <span>{reel.comments}</span>
                    </div>
                  </div>

                  <h3 className="font-heading font-medium text-white text-sm sm:text-base leading-snug line-clamp-2 drop-shadow-md">
                    {reel.title}
                  </h3>

                  <div className="h-0 overflow-hidden group-hover:h-5 transition-all duration-300 mt-1">
                    <span className="text-[11px] font-bold tracking-wider uppercase text-primary-400">
                      Watch on Instagram
                    </span>
                  </div>
                </div>

                {/* Hover Glow Edge */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl shadow-[inset_0_0_30px_rgba(236,72,153,0.3)]"
                  aria-hidden="true"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          INSTAGRAM CTA
      ══════════════════════════════════════ */}
      <section
        className="py-16 md:py-20 border-t border-white/[0.07]"
        aria-label="Follow us on Instagram"
        style={{
          background: "linear-gradient(180deg,#0d0d0d 0%,#110810 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="flex flex-col items-center gap-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.6 }}
          >
            {/* Instagram icon */}
            <div
              className="flex items-center justify-center w-16 h-16 rounded-2xl shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)",
              }}
              aria-hidden="true"
            >
              <FiInstagram className="w-7 h-7 text-white" />
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white">
                Follow Our Journey
              </h2>
              <p className="text-gray-400 text-base leading-relaxed max-w-md">
                Daily transformations, behind-the-scenes moments and beauty
                inspiration — all on our Instagram.
              </p>
            </div>

            <div
              className="flex items-center gap-3 px-5 py-3 rounded-2xl"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span className="text-2xl" aria-hidden="true">📸</span>
              <span className="font-heading font-semibold text-white text-lg">
                @smartlooksalon
              </span>
            </div>

            <div className="flex items-center gap-4 flex-wrap justify-center">
              <motion.a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)",
                }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97, y: 0 }}
                aria-label="Follow SmartLook on Instagram"
              >
                <FiInstagram className="w-4 h-4" aria-hidden="true" />
                Follow on Instagram
              </motion.a>

              <motion.a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.booking)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors duration-300"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97, y: 0 }}
                aria-label="Book an appointment via WhatsApp"
              >
                <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                Book Your Look
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>
            </div>

            <p className="text-xs text-gray-600">
              Tag us in your photos with{" "}
              <span className="text-primary-400 font-semibold">
                #SmartLookBeauty
              </span>{" "}
              to be featured on our page ✨
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
