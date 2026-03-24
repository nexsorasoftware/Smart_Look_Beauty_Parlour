import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX, FiArrowRight, FiFilter } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import SectionTitle, { PageHeroTitle } from "../components/ui/SectionTitle";
import ServiceCard from "../components/features/ServiceCard";
import { useSearchFilter } from "../hooks/useFilter";
import { SERVICES, SERVICE_CATEGORIES } from "../data/services";
import {
  SCROLL_VIEWPORT,
  getWhatsAppLink,
  WHATSAPP_MESSAGES,
} from "../utils/constants";

// ─────────────────────────────────────────
//  SERVICES PAGE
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

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    activeCategory,
    searchQuery,
    filteredItems,
    setCategory,
    setSearchQuery,
    resetFilter,
    counts,
    isEmpty,
    totalResults,
  } = useSearchFilter(SERVICES, "all");

  // Sync URL query param → filter state
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat && cat !== activeCategory) {
      setCategory(cat);
    }
  }, [searchParams, setCategory, activeCategory]);

  // Sync filter state → URL
  const handleCategoryChange = (id) => {
    setCategory(id);
    if (id === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", id);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <main
      className="min-h-screen"
      style={{ background: "#0d0d0d" }}
      aria-label="Services page"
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
      >
        {/* glow blobs */}
        <div
          className="pointer-events-none absolute top-0 right-0 w-[280px] sm:w-[500px] h-[240px] sm:h-[400px] rounded-full blur-[100px] sm:blur-[130px] opacity-[0.1]"
          style={{ background: "#ec4899" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-[350px] h-[300px] rounded-full blur-[100px] opacity-[0.07]"
          style={{ background: "#fbbf24" }}
          aria-hidden="true"
        />


        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PageHeroTitle
            eyebrow="Our Services"
            title="Everything Your Beauty Needs"
            titleGradient="Beauty"
            subtitle="22 premium services across hair, skin, nails, makeup, spa and bridal — crafted for every version of beautiful."
          />

          {/* Quick stat pills */}
          <motion.div
            className="mt-10 grid grid-cols-2 md:flex items-center justify-center gap-2.5 sm:gap-4 max-w-[280px] sm:max-w-none mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.55 }}
          >
            {[
              { label: "22+ Services", icon: "✨" },
              { label: "6 Categories", icon: "🗂️" },
              { label: "Expert Stylists", icon: "👩‍🎨" },
            ].map((pill) => (
              <span
                key={pill.label}
                className="inline-flex items-center justify-center gap-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-semibold bg-white/[0.05] border border-white/[0.10] text-gray-400 text-center"
              >
                <span aria-hidden="true">{pill.icon}</span>
                {pill.label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FILTER + SEARCH BAR
      ══════════════════════════════════════ */}
      <section
        className="sticky top-16 z-30 py-4 border-b border-white/[0.07]"
        style={{ background: "rgba(13,13,13,0.95)", backdropFilter: "blur(16px)" }}
        aria-label="Filter services"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            {/* ── Category pills ── */}
            <div
              className="flex items-center gap-2 overflow-x-auto scrollbar-hide w-full sm:w-auto pb-1 sm:pb-0"
              role="group"
              aria-label="Filter by category"
            >
              <FiFilter
                className="w-4 h-4 text-gray-500 flex-shrink-0 mr-1 ml-1"
                aria-hidden="true"
              />
              {SERVICE_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={[
                      "flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                      isActive
                        ? "bg-primary-500 text-white shadow-pink-glow"
                        : "bg-white/[0.05] border border-white/[0.10] text-gray-400 hover:text-white hover:border-white/20",
                    ].join(" ")}
                    aria-pressed={isActive}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    {cat.label}
                    {/* count badge */}
                    {counts[cat.id] !== undefined && (
                      <span
                        className={[
                          "text-[10px] px-1.5 py-0.5 rounded-full font-bold",
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-white/[0.08] text-gray-500",
                        ].join(" ")}
                      >
                        {counts[cat.id]}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* ── Search input ── */}
            <div className="relative flex-shrink-0 w-full sm:w-64">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search services…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search services"
                className="w-full h-9 pl-9 pr-9 rounded-full text-xs font-medium bg-white/[0.06] border border-white/[0.10] text-gray-200 placeholder-gray-600 transition-all duration-300 focus:outline-none focus:border-primary-500/60 focus:ring-1 focus:ring-primary-500/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 hover:text-white transition-colors duration-200"
                  aria-label="Clear search"
                >
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          RESULTS COUNT + RESET
      ══════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <motion.div
          className="flex flex-wrap items-center justify-between gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-300">{totalResults}</span>
            {" "}service{totalResults !== 1 ? "s" : ""}
            {activeCategory !== "all" && (
              <> in <span className="text-primary-400 font-semibold">
                {SERVICE_CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </span></>
            )}
            {searchQuery && (
              <> matching <span className="text-primary-400 font-semibold">"{searchQuery}"</span></>
            )}
          </p>
          {(activeCategory !== "all" || searchQuery) && (
            <motion.button
              type="button"
              onClick={resetFilter}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors duration-200"
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <FiX className="w-3.5 h-3.5" />
              Clear filters
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* ══════════════════════════════════════
          SERVICES GRID
      ══════════════════════════════════════ */}
      <section
        className="py-8 pb-20 md:pb-28"
        aria-label="Services list"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {isEmpty ? (
              /* ── Empty state ── */
              <motion.div
                key="empty"
                className="flex flex-col items-center justify-center gap-6 py-24 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-5xl" aria-hidden="true">🔍</div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading font-semibold text-xl text-white">
                    No services found
                  </h3>
                  <p className="text-sm text-gray-500 max-w-xs">
                    Try a different category or search term, or chat with us to enquire about any service.
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-wrap justify-center">
                  <button
                    type="button"
                    onClick={resetFilter}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-white/20 text-gray-300 hover:text-white hover:border-white/30 transition-all duration-300"
                  >
                    <FiX className="w-4 h-4" />
                    Reset filters
                  </button>
                  <a
                    href={getWhatsAppLink(WHATSAPP_MESSAGES.inquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#25D366] text-white hover:bg-[#1ebe5d] transition-colors duration-300"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    Ask via WhatsApp
                  </a>
                </div>
              </motion.div>
            ) : (
              /* ── Services grid ── */
              <motion.div
                key={`grid-${activeCategory}-${searchQuery}`}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {filteredItems.map((service, i) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    variant="default"
                    index={i}
                    animate={true}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ══════════════════════════════════════
          BOTTOM CTA BANNER
      ══════════════════════════════════════ */}
      <section
        className="py-16 md:py-20 border-t border-white/[0.07]"
        aria-label="Book consultation CTA"
        style={{
          background:
            "linear-gradient(135deg,rgba(236,72,153,0.07) 0%,rgba(13,13,13,1) 40%,rgba(13,13,13,1) 60%,rgba(251,191,36,0.05) 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-between gap-8 p-8 rounded-3xl"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(236,72,153,0.15)",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={{ duration: 0.55 }}
          >
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <h3 className="font-heading font-bold text-xl text-white">
                Can't find what you're looking for?
              </h3>
              <p className="text-sm text-gray-400">
                Chat with us — we'll recommend the perfect service for your needs.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap justify-center flex-shrink-0">
              <motion.a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.inquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors duration-300"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97, y: 0 }}
              >
                <FaWhatsapp className="w-4 h-4" />
                Chat with us
              </motion.a>
              <motion.a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.consultation)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-primary-500/40 text-primary-400 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97, y: 0 }}
              >
                ✨ Free Consultation
                <FiArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
