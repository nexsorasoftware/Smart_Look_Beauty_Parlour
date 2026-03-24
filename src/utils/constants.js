// ─────────────────────────────────────────
//  SITE-WIDE CONSTANTS & CONFIGURATION
//  Single source of truth for the entire app
// ─────────────────────────────────────────

// ── Local Parlour images ────────────────────────
import ButterflyImg from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Butterfly cut.png";
import CharcoalFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Charcoal facial_.jpg";
import DaimondFac from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Daimond fac.jpg";
import FeatureCut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Feature cut.png";
import FishCut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Fish cut.png";
import ForeheadThreading from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Forehead threading_.jpg";
import HairStyle from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Hair style_.jpg";
import KoreanFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Korean facial_.jpg";
import LegWax from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Leg wax.jpg";
import LongLayer from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Long layer.png";
import Manicure from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Menicure.jpg";
import NaturalInversion from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Natural innvertion cut.png";
import OzoneFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Ozone facial_.jpg";
import Pedicure from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Pedicure_.jpg";
import ShortLayer from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Short layer.png";
import StepCut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Step cut.png";
import StraightCut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Straight cut.jpg";
import UShapeHaircut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/UShape Haircuts_.jpg";
import VCut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/V cut.png";
import VolumeCut from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Volume cut.png";
import WineFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Wine facial_.jpg";
import Detan from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/detan.jpg";
import EyebrowThreading from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/eyebrow-threading.jpg";
import FruitFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/girl-fruit-facial-mask-27696928.jpg";
import GoldenGlow from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/golden glow facial_.jpg";
import HydraFacial from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/hydra fac.jpg";
import UpperLip from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/upper lip.jpg";

// ── SITE META ─────────────────────────────
export const SITE_CONFIG = {
  name: "SmartLook",
  tagline: "Where Beauty Meets Artistry",
  description:
    "Premium beauty parlour in Peddapally. Hair styles, skin care, bridal makeups & beauty hacks by expert stylists.",
  phone: "+91 90324 06343",
  whatsapp: "919032406343",
  email: "smartlookbeautiparlour@gmail.com",
  address: "Peddapally (Janda Area), Market Road",
  mapLink: "https://maps.app.goo.gl/r6CpwLpKSJE1oWCv5",
  instagram: "https://instagram.com/smartlook_beauty__parlour",
  facebook: "https://facebook.com/smartlooksalon",
  youtube: "https://youtube.com/@smartlooksalon",
  pinterest: "https://pinterest.com/smartlooksalon",
  established: 2006,
  openHours: {
    weekdays: "10:00 AM – 9:00 PM",
    saturday: "10:00 AM – 9:00 PM",
    sunday: "10:00 AM – 9:00 PM",
  },
  currency: "INR",
  currencySymbol: "₹",
};

// ── WHATSAPP QUICK MESSAGE ─────────────────
export function getWhatsAppLink(message = "") {
  const base = `https://wa.me/${SITE_CONFIG.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  booking: "Hi! I'd like to book an appointment at SmartLook Salon. 😊",
  inquiry: "Hi! I have a question about your services at SmartLook.",
  bridal:
    "Hi! I'm interested in your Bridal packages at SmartLook. Can you share more details?",
  consultation:
    "Hi! I'd like to book a free skin/hair consultation at SmartLook.",
};

// ── NAVIGATION ────────────────────────────
export const NAV_LINKS = [
  {
    label: "Home",
    path: "/",
    exact: true,
  },
  {
    label: "Services",
    path: "/services",
    exact: false,
  },
  {
    label: "Gallery",
    path: "/gallery",
    exact: false,
  },
  {
    label: "Consultation",
    path: "/consultation",
    exact: false,
    badge: "Free",
  },
  {
    label: "Contact",
    path: "/contact",
    exact: false,
  },
];

// ── FOOTER QUICK LINKS ────────────────────
export const FOOTER_LINKS = {
  services: [
    { label: "Hair Services", path: "/services?category=hair" },
    { label: "Skin & Facials", path: "/services?category=skin" },
    { label: "Nails", path: "/services?category=nails" },
    { label: "Makeup", path: "/services?category=makeup" },
    { label: "Spa & Body", path: "/services?category=spa" },
    { label: "Bridal Packages", path: "/services?category=bridal" },
  ],
  company: [
    { label: "About Us", path: "/" },
    { label: "Gallery", path: "/gallery" },
    { label: "Free Consultation", path: "/consultation" },
    { label: "Contact", path: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", path: "/" },
    { label: "Terms of Service", path: "/" },
    { label: "Refund Policy", path: "/" },
  ],
};

// ── CONSULTATION ENGINE ───────────────────
//  Skin-type & concern → recommended services
//  This drives the Consultation page logic

export const SKIN_TYPES = [
  {
    id: "dry",
    label: "Dry",
    emoji: "🌵",
    description: "Tight, flaky, dull — needs deep moisture",
  },
  {
    id: "oily",
    label: "Oily",
    emoji: "💦",
    description: "Shiny T-zone, enlarged pores, prone to breakouts",
  },
  {
    id: "combination",
    label: "Combination",
    emoji: "⚖️",
    description: "Oily in some areas, dry in others",
  },
  {
    id: "normal",
    label: "Normal",
    emoji: "✨",
    description: "Balanced, minimal issues — maintenance focused",
  },
  {
    id: "sensitive",
    label: "Sensitive",
    emoji: "🌸",
    description: "Reacts easily, redness or irritation prone",
  },
];

export const SKIN_CONCERNS = [
  { id: "dullness", label: "Dullness & Uneven Tone", emoji: "😶" },
  { id: "acne", label: "Acne & Breakouts", emoji: "😤" },
  { id: "ageing", label: "Fine Lines & Ageing", emoji: "⏳" },
  { id: "dark_spots", label: "Dark Spots & Pigmentation", emoji: "🟤" },
  { id: "dehydration", label: "Dehydration & Dryness", emoji: "💧" },
  { id: "pores", label: "Large Pores & Congestion", emoji: "🔬" },
];

export const HAIR_TYPES = [
  { id: "straight", label: "Straight", emoji: "📏" },
  { id: "wavy", label: "Wavy", emoji: "〰️" },
  { id: "curly", label: "Curly", emoji: "🌀" },
  { id: "coily", label: "Coily / Kinky", emoji: "🌪️" },
];

export const HAIR_CONCERNS = [
  { id: "frizz", label: "Frizz & Flyaways", emoji: "💨" },
  { id: "damage", label: "Damage & Breakage", emoji: "🔗" },
  { id: "thinning", label: "Thinning & Hair Fall", emoji: "🍂" },
  { id: "dryness", label: "Dry & Dull Hair", emoji: "🏜️" },
  { id: "colour", label: "Colour Refresh", emoji: "🎨" },
  { id: "scalp", label: "Scalp Issues (dandruff, oiliness)", emoji: "🧠" },
];

// ─────────────────────────────────────────
//  CONSULTATION RECOMMENDATION ENGINE
//  Input: { skinType, skinConcerns[], hairConcerns[] }
//  Output: { skin: [...serviceIds], hair: [...serviceIds] }
// ─────────────────────────────────────────

export const CONSULTATION_ENGINE = {
  // SKIN recommendations based on skin type
  skin: {
    dry: {
      primary: "s16", // Hydra Facial
      secondary: ["s14", "s10"], // Pearls, Wine
      tip: "Your skin needs intense hydration. Avoid hot water and always moisturise within 60 seconds of cleansing.",
    },
    oily: {
      primary: "s7",  // Cleanup Facial
      secondary: ["s11", "s8"], //炭, De-Tan
      tip: "Use a gentle foaming cleanser twice a day. Don't skip moisturiser — dehydrated oily skin produces even more oil.",
    },
    combination: {
      primary: "s18", // O3+ Brightening
      secondary: ["s7", "s16"], // Cleanup, Hydra
      tip: "Treat each zone differently. Use gel formulas on the T-zone and richer moisturisers on dry cheek areas.",
    },
    normal: {
      primary: "s12", // Gold Facial
      secondary: ["s13", "s15"], // Diamond, Korean
      tip: "Maintenance is key. Focus on antioxidant protection and regular SPF to keep your skin balanced long-term.",
    },
    sensitive: {
      primary: "s15", // Korean Facial
      secondary: ["s14"], // Pearls Facial
      tip: "Always patch test new products. Look for fragrance-free, hypoallergenic formulas and avoid harsh actives.",
    },
  },

  // SKIN recommendations layered by concern
  concerns: {
    dullness: { boost: ["s18", "s12"], note: "Vitamin C and brightening facials provide an instant glow." },
    acne: { boost: ["s11", "s17"], note: "Keep hands off your face and change pillowcases weekly." },
    ageing: { boost: ["s10", "s13"], note: "SPF is the #1 anti-ageing product — use it daily." },
    dark_spots: { boost: ["s8", "s18"], note: "Consistent De-Tan and brightening treatments fade spots over time." },
    dehydration: { boost: ["s16", "s15"], note: "Drink 2.5L water daily and layer hydrating serums under moisturiser." },
    pores: { boost: ["s7", "s11"], note: "Regular deep cleansing with charcoal or cleanup shrinks pore appearance." },
  },

  // HAIR recommendations based on concerns
  hair: {
    frizz: {
      primary: "s32", // Keratin Treatment
      secondary: ["s31"], // Hair Spa
      tip: "Use a microfibre towel, not a regular towel, to dry hair. Rough towelling causes frizz and breakage.",
    },
    damage: {
      primary: "s31", // Hair Spa
      secondary: ["s36", "s24"], // Oil Massage, Layer Cut
      tip: "Trim every 6–8 weeks to remove split ends before they travel up the hair shaft.",
    },
    thinning: {
      primary: "s36", // Hair Oil Massage
      secondary: ["s31", "s25"], // Hair Spa, Volume Cut
      tip: "Scalp massage for 5 minutes daily stimulates blood flow and encourages hair growth.",
    },
    dryness: {
      primary: "s31", // Hair Spa
      secondary: ["s36", "s37"], // Oil Massage, Hair Wash
      tip: "Oil your hair 30 minutes before shampooing, not overnight — overnight oiling can clog pores.",
    },
    colour: {
      primary: "s34", // Hair Dyeing / Coloring
      secondary: ["s38", "s39"], // Henna
      tip: "Wait at least 2 weeks between chemical processes to avoid over-processing your hair.",
    },
    scalp: {
      primary: "s31", // Hair Spa
      secondary: ["s36"], // Oil Massage
      tip: "Zinc-based shampoos help control dandruff. Rinse hair thoroughly — residue causes buildup.",
    },
  },
};

// ─────────────────────────────────────────
//  FUNCTION: Get recommendations
//  Returns ranked service IDs + personalised tips
// ─────────────────────────────────────────
export function getConsultationRecommendations({ skinType, skinConcerns = [], hairConcerns = [] }) {
  const results = {
    skin: [],
    hair: [],
    tips: [],
  };

  // ── Skin recommendations ──
  if (skinType && CONSULTATION_ENGINE.skin[skinType]) {
    const base = CONSULTATION_ENGINE.skin[skinType];
    results.skin.push(base.primary);
    results.skin.push(...base.secondary);
    results.tips.push(base.tip);
  }

  // Layer concern-specific boosts
  skinConcerns.forEach((concern) => {
    const concernData = CONSULTATION_ENGINE.concerns[concern];
    if (concernData) {
      concernData.boost.forEach((id) => {
        if (!results.skin.includes(id)) results.skin.push(id);
      });
      results.tips.push(concernData.note);
    }
  });

  // ── Hair recommendations ──
  hairConcerns.forEach((concern) => {
    const hairData = CONSULTATION_ENGINE.hair[concern];
    if (hairData) {
      if (!results.hair.includes(hairData.primary)) {
        results.hair.push(hairData.primary);
      }
      hairData.secondary.forEach((id) => {
        if (!results.hair.includes(id)) results.hair.push(id);
      });
      results.tips.push(hairData.tip);
    }
  });

  // Deduplicate and limit
  results.skin = [...new Set(results.skin)].slice(0, 4);
  results.hair = [...new Set(results.hair)].slice(0, 3);
  results.tips = [...new Set(results.tips)].slice(0, 5);

  return results;
}

// ── GALLERY CATEGORIES ────────────────────
export const GALLERY_CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "hair", label: "Hair" },
  { id: "skin", label: "Skin" },
  { id: "nails", label: "Nails" },
  { id: "makeup", label: "Makeup" },
  { id: "bridal", label: "Bridal" },
  { id: "spa", label: "Spa" },
];

// ── GALLERY ITEMS ─────────────────────────
export const GALLERY_ITEMS = [
  { id: "g001", category: "hair", title: "Butterfly Cut", image: ButterflyImg, aspect: "portrait" },
  { id: "g002", category: "hair", title: "Feature Cut Style", image: FeatureCut, aspect: "portrait" },
  { id: "g003", category: "hair", title: "Fish Cut Transformation", image: FishCut, aspect: "portrait" },
  { id: "g004", category: "hair", title: "Long Layer Style", image: LongLayer, aspect: "landscape" },
  { id: "g005", category: "hair", title: "Short Layer Cut", image: ShortLayer, aspect: "square" },
  { id: "g006", category: "hair", title: "Step Cut Look", image: StepCut, aspect: "portrait" },
  { id: "g007", category: "hair", title: "Straight Cut", image: StraightCut, aspect: "portrait" },
  { id: "g008", category: "hair", title: "U-Shape Haircut", image: UShapeHaircut, aspect: "landscape" },
  { id: "g009", category: "hair", title: "V Cut Design", image: VCut, aspect: "portrait" },
  { id: "g010", category: "hair", title: "Volume Cut", image: VolumeCut, aspect: "square" },
  { id: "g011", category: "hair", title: "Natural Inversion Cut", image: NaturalInversion, aspect: "portrait" },
  { id: "g012", category: "hair", title: "Hair Styling", image: HairStyle, aspect: "landscape" },
  { id: "g013", category: "skin", title: "Charcoal Facial", image: CharcoalFacial, aspect: "square" },
  { id: "g014", category: "skin", title: "Diamond Facial", image: DaimondFac, aspect: "square" },
  { id: "g015", category: "skin", title: "Korean Glass Skin Facial", image: KoreanFacial, aspect: "landscape" },
  { id: "g016", category: "skin", title: "Ozone Skin Therapy", image: OzoneFacial, aspect: "square" },
  { id: "g017", category: "skin", title: "Golden Glow Facial", image: GoldenGlow, aspect: "portrait" },
  { id: "g018", category: "skin", title: "Hydra Facial Glow", image: HydraFacial, aspect: "square" },
  { id: "g019", category: "skin", title: "De-Tan Treatment", image: Detan, aspect: "square" },
  { id: "g020", category: "skin", title: "Fruit Facial Glow", image: FruitFacial, aspect: "portrait" },
  { id: "g021", category: "skin", title: "Wine Revitalising Facial", image: WineFacial, aspect: "landscape" },
  { id: "g022", category: "skin", title: "Eyebrow Threading Expert", image: EyebrowThreading, aspect: "portrait" },
  { id: "g023", category: "skin", title: "Forehead Threading", image: ForeheadThreading, aspect: "landscape" },
  { id: "g024", category: "skin", title: "Upper Lip Threading", image: UpperLip, aspect: "square" },
  { id: "g025", category: "nails", title: "Professional Manicure", image: Manicure, aspect: "portrait" },
  { id: "g026", category: "nails", title: "Classic Pedicure", image: Pedicure, aspect: "landscape" },
  { id: "g027", category: "spa", title: "Leg Wax Treatment", image: LegWax, aspect: "square" },
];

// ── ANIMATION VARIANTS (Framer Motion) ────
export const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

export const FADE_IN = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const SLIDE_LEFT = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

export const SLIDE_RIGHT = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

export const STAGGER_CONTAINER = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const SCALE_UP = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
};

// ── SCROLL ANIMATION DEFAULTS ─────────────
export const SCROLL_VIEWPORT = { once: true, amount: 0.15 };

// ── BREAKPOINTS (for JS-based logic) ─────
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

// ── MISC ──────────────────────────────────
export const BRAND_COLORS = {
  primary: "#ec4899",
  primaryLight: "#f472b6",
  primaryDark: "#be185d",
  gold: "#fbbf24",
  dark: "#0d0d0d",
  surface: "#1a1a1a",
};

export const TAG_COLOR_MAP = {
  pink: "bg-primary-500/15 text-primary-400 border-primary-500/25",
  gold: "bg-gold-400/15 text-gold-400 border-gold-400/25",
  green: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  blue: "bg-sky-500/15 text-sky-400 border-sky-500/25",
  purple: "bg-purple-500/15 text-purple-400 border-purple-500/25",
};
