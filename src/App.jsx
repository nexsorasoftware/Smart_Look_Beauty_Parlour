import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Consultation from "./pages/Consultation";
import Contact from "./pages/Contact";

// ─────────────────────────────────────────
//  SCROLL TO TOP on every route change
// ─────────────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

// ─────────────────────────────────────────
//  404 PAGE
// ─────────────────────────────────────────
function NotFound() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center gap-8 px-4 text-center"
      style={{ background: "#0d0d0d" }}
      aria-label="Page not found"
    >
      {/* Glow blob */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-[0.08]"
        style={{ background: "#ec4899" }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Big 404 */}
        <h1
          className="font-heading font-black text-[120px] sm:text-[160px] leading-none tracking-tight select-none"
          style={{
            background: "linear-gradient(135deg, #ec4899 0%, #fbbf24 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          aria-label="404"
        >
          404
        </h1>

        <div className="flex flex-col gap-3 max-w-md">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white">
            Page Not Found
          </h2>
          <p className="text-base text-gray-400 leading-relaxed">
            Looks like this page took a day off. Let's get you back to where the
            beauty is.
          </p>
        </div>

        <a
          href="/"
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-base font-bold text-white bg-primary-500 hover:bg-primary-600 transition-all duration-300 shadow-pink-glow hover:shadow-lg mt-2"
          style={{ boxShadow: "0 0 30px rgba(236,72,153,0.3)" }}
        >
          ← Back to Home
        </a>
      </div>
    </main>
  );
}

// ─────────────────────────────────────────
//  APP LAYOUT WRAPPER
//  (Navbar + main content + Footer)
// ─────────────────────────────────────────
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/contact" element={<Contact />} />
        {/* Catch-all 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

// ─────────────────────────────────────────
//  APP ROOT
// ─────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
