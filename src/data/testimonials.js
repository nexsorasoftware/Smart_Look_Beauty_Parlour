// ─────────────────────────────────────────
//  TESTIMONIALS DATA
//  Real-feel customer reviews for the salon
// ─────────────────────────────────────────

export const TESTIMONIALS = [
  {
    id: "r1",
    name: "sravani",
    role: "Verified Customer",
    rating: 5,
    service: "Makeup & Styling",
    review: "Got a very satisfying treatment here! She's a professional makeup artist, and this is definitely a great place where beauty meets confidence.",
    highlight: "Beauty meets confidence",
    verified: true,
  },
  {
    id: "r2",
    name: "Ishwika",
    role: "Verified Customer",
    rating: 5,
    service: "Salon Service",
    review: "Such amazing work! Everything looks so perfect and well done. Highly recommended!",
    highlight: "Amazing work!",
    verified: true,
  },
  {
    id: "r3",
    name: "Krishwika",
    role: "Verified Customer",
    rating: 5,
    service: "Salon Service",
    review: "Super impressed with their work! Clean, stylish, and done with great attention. Totally worth it!",
    highlight: "Totally worth it!",
    verified: true,
  },
  {
    id: "r4",
    name: "Sathwika",
    role: "Verified Customer",
    rating: 5,
    service: "Braids, Wedding prep, Skin care",
    review: "Staff are friendly and the service is good .Overall experience is good.",
    highlight: "Friendly staff",
    verified: true,
  },
  {
    id: "r5",
    name: "Madhulika",
    role: "Verified Customer",
    rating: 5,
    service: "Salon Service",
    review: "Good environment, good service",
    highlight: "Good environment",
    verified: true,
  },
  {
    id: "r6",
    name: "Prathusha",
    role: "Verified Customer",
    rating: 5,
    service: "Salon Service",
    review: "Absolutely fantastic! Highly recommend their 5-star quality service.",
    highlight: "Highly recommend",
    verified: true,
  }
];

// ─────────────────────────────────────────
//  STATS shown on homepage / about section
// ─────────────────────────────────────────
export const SALON_STATS = [
  { value: "5,000+", label: "Happy Customers", icon: "👩" },
  { value: "20+", label: "Years of Excellence", icon: "🏆" },
  { value: "25+", label: "Expert Stylists", icon: "✂️" },
  { value: "4.9★", label: "Average Rating", icon: "⭐" },
];

// ─────────────────────────────────────────
//  HELPER: Get top N testimonials
// ─────────────────────────────────────────
export function getTopTestimonials(n = 6) {
  return TESTIMONIALS.filter((t) => t.rating === 5).slice(0, n);
}

// ─────────────────────────────────────────
//  HELPER: Get testimonials by service category
// ─────────────────────────────────────────
export function getTestimonialsByService(serviceTitle) {
  return TESTIMONIALS.filter((t) =>
    t.service.toLowerCase().includes(serviceTitle.toLowerCase())
  );
}
