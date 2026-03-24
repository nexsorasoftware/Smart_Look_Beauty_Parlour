// ─────────────────────────────────────────
//  SALON SERVICES DATA
//  Each service belongs to a category for filtering logic
// ─────────────────────────────────────────

// ── All Parlour images ──────────────────────────────────────────────────────
import AdvanceHairStyles  from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Advance Hair Styles.jpg";
import BasicHairStyle     from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Basic Hair Style.jpg";
import BlackHenna         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Black.jpg";
import BlowDry            from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Blow Dry.jpg";
import BridalMakeup       from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Bridal Makeup Artist _ Poonam Lalwani.jpg";
import ButterflyImg       from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Butterfly cut.png";
import CharcoalFacial     from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Charcoal facial_.jpg";
import ConditionerHenna   from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Conditioner Henna beauty parlour.jpg";
import DaimondFac         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Daimond fac.jpg";
import FeatureCut         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Feature cut.png";
import FishCut            from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Fish cut.png";
import ForeheadThreading  from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Forehead threading_.jpg";
import HDMakeup           from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/HD Makeup.jpg";
import HairDyeing         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Hair DyeingColoring.jpg";
import HairWash           from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Hair Wash.jpg";
import HairStyle          from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Hair style_.jpg";
import HairSpa            from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/HairSPa.jpg";
import HennaGloss         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Henna Gloss_ A Henna Hair Color Shortcut.jpg";
import Keratin            from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Kertaintreatment.jpg";
import KoreanFacial       from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Korean facial_.jpg";
import LegWax             from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Leg wax.jpg";
import LongLayer          from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Long layer.png";
import Manicure           from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Menicure.jpg";
import NaturalInversion   from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Natural innvertion cut.png";
import OzoneFacial        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Ozone facial_.jpg";
import PartyMakeup        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Party Wear Makeup.jpg";
import Pedicure           from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Pedicure_.jpg";
import SareeDraping       from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Saree Pre-pleating & Draping.jpg";
import ShortLayer         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Short layer.png";
import StepCut            from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Step cut.png";
import StraightCut        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Straight cut.jpg";
import Cleansing          from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/The importance of cleansing_ Regular cleansing is….jpg";
import UShapeHaircut      from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/UShape Haircuts_.jpg";
import VCut               from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/V cut.png";
import VolumeCut          from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Volume cut.png";
import WaterproofMakeup   from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Waterproof Makeup.jpg";
import WineFacial         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/Wine facial_.jpg";
import Detan              from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/detan.jpg";
import EyebrowThreading   from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/eyebrow-threading.jpg";
import FruitFacial        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/girl-fruit-facial-mask-27696928.jpg";
import GoldenGlow         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/golden glow facial_.jpg";
import HandWax            from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/handwax.jpg";
import HydraFacial        from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/hydra fac.jpg";
import OilMassage         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/oilmassage.jpg";
import PermanentStraight  from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/permanent.jpg";
import UpperLip           from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/upper lip.jpg";
import FaceWaxImg         from "../utils/themes/Parlour -20260323T132123Z-3-001/Parlour/wax.jpg";

export const SERVICE_CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "threading", label: "Threading & Basics" },
  { id: "waxing", label: "Waxing" },
  { id: "facials", label: "Facials & Skin" },
  { id: "haircuts", label: "Haircuts" },
  { id: "spa", label: "Spa & Hair Care" },
  { id: "makeup", label: "Makeup & Extras" },
];

export const SERVICES = [

  // ── THREADING & BASICS ────────────────────────────────────────────
  {
    id: "s1", category: "threading", title: "Eyebrow Threading",
    description: "Precision shaping to naturally define and lift your brows, customized to your face shape.",
    price: 80, duration: "10 min", tag: "Popular", tagColor: "pink", icon: "✨",
    image: EyebrowThreading,
    highlights: ["Precise shaping", "Less pain technique", "Soothing gel finish"],
  },
  {
    id: "s2", category: "threading", title: "Forehead Threading",
    description: "Clean up the forehead area for a smooth, flawless look.",
    price: 50, duration: "10 min", icon: "✨",
    image: ForeheadThreading,
    highlights: ["Smooth finish", "Quick service"],
  },
  {
    id: "s3", category: "threading", title: "Upperlip Threading",
    description: "Gentle removal of fine hairs on the upper lip.",
    price: 50, duration: "5 min", icon: "💋",
    image: UpperLip,
    highlights: ["Quick removal", "Soothing application"],
  },

  // ── WAXING ────────────────────────────────────────────────────────
  {
    id: "s4", category: "waxing", title: "Leg Wax",
    description: "Smooth, long-lasting hair removal for legs using premium quality wax.",
    price: 450, duration: "30 min", tag: "Essential", tagColor: "blue", icon: "🦵",
    image: LegWax,
    highlights: ["Smooth finish", "Less ingrown hairs", "Hydrating oil finish"],
  },
  {
    id: "s5", category: "waxing", title: "Hand Wax",
    description: "Complete hair removal for arms, leaving skin silky smooth.",
    price: 350, duration: "25 min", icon: "✋",
    image: HandWax,
    highlights: ["Full arms", "Gentle on skin"],
  },
  {
    id: "s6", category: "waxing", title: "Face Wax",
    description: "Delicate wax formulated specifically for sensitive facial skin.",
    price: 250, duration: "15 min", icon: "👩",
    image: FaceWaxImg,
    highlights: ["Specially formulated", "Longer lasting than threading"],
  },

  // ── FACIALS & ADVANCED FACIALS ───────────────────────────────────
  {
    id: "s7", category: "facials", title: "Cleanup Facial",
    description: "Basic cleanup to remove dead skin cells and blackheads.",
    price: 500, duration: "30 min", icon: "🫧",
    image: Cleansing,
    highlights: ["Pore cleansing", "Blackhead removal"],
  },
  {
    id: "s8", category: "facials", title: "De-Tan Facial",
    description: "Effective sun-tan removal treatment that instantly brightens skin.",
    price: 800, duration: "45 min", tag: "Best Seller", tagColor: "gold", icon: "☀️",
    image: Detan,
    highlights: ["Sun damage repair", "Instant brightness", "Even skin tone"],
  },
  {
    id: "s9", category: "facials", title: "Fruit Facial",
    description: "Nourishing facial using fresh fruit extracts for a natural glow.",
    price: 1000, duration: "45 min", icon: "🍎",
    image: FruitFacial,
    highlights: ["Natural ingredients", "Vitamin enriched", "Refreshing"],
  },
  {
    id: "s10", category: "facials", title: "Wine Facial",
    description: "Luxurious anti-aging treatment packed with antioxidants.",
    price: 1500, duration: "60 min", icon: "🍷",
    image: WineFacial,
    highlights: ["Anti-aging", "Deep hydration", "Glow boosting"],
  },
  {
    id: "s11", category: "facials", title: "Charcoal Facial",
    description: "Deep purifying treatment to draw out impurities and control oil.",
    price: 1200, duration: "50 min", icon: "🌑",
    image: CharcoalFacial,
    highlights: ["Pore detox", "Oil control", "Clear skin"],
  },
  {
    id: "s12", category: "facials", title: "Gold Facial",
    description: "Premium illuminating treatment for a radiant, golden bridal glow.",
    price: 2500, duration: "75 min", tag: "Premium", tagColor: "gold", icon: "✨",
    image: GoldenGlow,
    highlights: ["24k Gold extracts", "Radiant glow", "Anti-aging benefits"],
  },
  {
    id: "s13", category: "facials", title: "Diamond Facial",
    description: "Luxurious polishing facial that deeply exfoliates for a diamond-like shine.",
    price: 3000, duration: "75 min", icon: "💎",
    image: DaimondFac,
    highlights: ["Skin polishing", "Brightens complexion", "Ultra luxury"],
  },
  {
    id: "s14", category: "facials", title: "Pearls Facial",
    description: "Cooling and calming facial ideal for sensitive or sun-damaged skin.",
    price: 1800, duration: "60 min", icon: "⚪",
    image: HydraFacial,
    highlights: ["Calms redness", "Cooling effect"],
  },
  {
    id: "s15", category: "facials", title: "Korean Facial (All Skin Types)",
    description: "Glass-skin facial technique focusing on intense hydration and layering.",
    price: 2200, duration: "60 min", tag: "Trending", tagColor: "pink", icon: "🇰🇷",
    image: KoreanFacial,
    highlights: ["Glass skin effect", "Intense hydration", "Gentle"],
  },
  {
    id: "s16", category: "facials", title: "Hydra Facial",
    description: "Advanced non-invasive resurfacing treatment for immediate glowing skin.",
    price: 3500, duration: "75 min", tag: "Advanced", tagColor: "blue", icon: "💧",
    image: HydraFacial,
    highlights: ["Deep pore cleanse", "Serum infusion", "Instant results"],
  },
  {
    id: "s17", category: "facials", title: "Ozone Facial",
    description: "Ozone therapy to kill acne bacteria and rejuvenate the skin.",
    price: 2000, duration: "60 min", icon: "🌬️",
    image: OzoneFacial,
    highlights: ["Acne control", "Skin rejuvenation"],
  },
  {
    id: "s18", category: "facials", title: "O3+ Brightening Facial",
    description: "Professional grade skin brightening and whitening treatment.",
    price: 2800, duration: "75 min", icon: "🌟",
    image: GoldenGlow,
    highlights: ["Pigmentation control", "Professional grade"],
  },

  // ── HAIRCUTS ──────────────────────────────────────────────────────
  {
    id: "s19", category: "haircuts", title: "One Length Cut / Straight Cut",
    description: "Clean, blunt edge cut for a polished and thick hair look.",
    price: 400, duration: "30 min", icon: "✂️",
    image: StraightCut,
    highlights: ["Neat edges", "Healthy ends"],
  },
  {
    id: "s20", category: "haircuts", title: "U Cut",
    description: "Classic U-shape finish at the back for a soft, natural flow.",
    price: 450, duration: "30 min", icon: "✂️",
    image: UShapeHaircut,
    highlights: ["Soft shape", "Maintains length"],
  },
  {
    id: "s21", category: "haircuts", title: "V Cut",
    description: "Sharp V-shape layered cut perfect for long, thick hair.",
    price: 500, duration: "40 min", icon: "✂️",
    image: VCut,
    highlights: ["Dramatic shape", "Removes bulk"],
  },
  {
    id: "s22", category: "haircuts", title: "Deep-U Cut",
    description: "A more pronounced U-shape for added movement and style.",
    price: 550, duration: "40 min", icon: "✂️",
    image: UShapeHaircut,
    highlights: ["Enhanced movement"],
  },
  {
    id: "s23", category: "haircuts", title: "Step Cut",
    description: "Distinctive cascading steps that add bounce to straight or wavy hair.",
    price: 650, duration: "45 min", tag: "Popular", tagColor: "pink", icon: "✂️",
    image: StepCut,
    highlights: ["Adds bounce", "Classic style"],
  },
  {
    id: "s24", category: "haircuts", title: "Layer Cut",
    description: "Seamless layers added throughout the hair to increase volume and movement.",
    price: 700, duration: "45 min", icon: "✂️",
    image: ShortLayer,
    highlights: ["Volume boost", "Face framing"],
  },
  {
    id: "s25", category: "haircuts", title: "Volume Cut",
    description: "Specialized cutting technique to maximize volume for thinner hair.",
    price: 800, duration: "45 min", icon: "✂️",
    image: VolumeCut,
    highlights: ["Thicker appearance", "Root lift"],
  },
  {
    id: "s26", category: "haircuts", title: "Waterfall Cut",
    description: "Beautiful flowing layers cascading down like a waterfall.",
    price: 900, duration: "50 min", icon: "✂️",
    image: LongLayer,
    highlights: ["Elegant flow", "Seamless layers"],
  },
  {
    id: "s27", category: "haircuts", title: "Butterfly Cut",
    description: "Trendy, heavily layered cut mimicking butterfly wings for extreme volume.",
    price: 1000, duration: "60 min", tag: "Trending", tagColor: "gold", icon: "🦋",
    image: ButterflyImg,
    highlights: ["Curtain bangs", "Face contouring"],
  },
  {
    id: "s28", category: "haircuts", title: "Feather Cut",
    description: "Finely textured ends resembling feathers for a soft, swept look.",
    price: 850, duration: "50 min", icon: "🪶",
    image: FeatureCut,
    highlights: ["Soft texture", "Ends detailing"],
  },
  {
    id: "s29", category: "haircuts", title: "Fish Cut",
    description: "A specialized style featuring varying lengths to create a unique fishtail effect.",
    price: 950, duration: "60 min", icon: "✂️",
    image: FishCut,
    highlights: ["Unique shape"],
  },
  {
    id: "s30", category: "haircuts", title: "Natural Inversion Cut",
    description: "An inverted layering technique keeping the front longest for a bold style.",
    price: 800, duration: "45 min", icon: "✂️",
    image: NaturalInversion,
    highlights: ["Bold look", "Longer front pieces"],
  },

  // ── SPA & HAIR CARE ──────────────────────────────────────────────
  {
    id: "s31", category: "spa", title: "Hair Spa",
    description: "Deep conditioning steam treatment to nourish roots, repair damage and add shine.",
    price: 1200, duration: "60 min", tag: "Relaxing", tagColor: "blue", icon: "💆‍♀️",
    image: HairSpa,
    highlights: ["Head massage", "Steam therapy", "Deep repair"],
  },
  {
    id: "s32", category: "spa", title: "Keratin Treatment",
    description: "Frizz-eliminating protein treatment for smooth, manageable, glossy hair.",
    price: 4000, duration: "120 min", tag: "Premium", tagColor: "gold", icon: "✨",
    image: Keratin,
    highlights: ["Frizz-free", "Long-lasting smoothness"],
  },
  {
    id: "s33", category: "spa", title: "Permanent Straightening",
    description: "Chemical rebonding process for pin-straight, sleek hair.",
    price: 5000, duration: "180 min", icon: "📏",
    image: PermanentStraight,
    highlights: ["Pin-straight results", "Permanent structure change"],
  },
  {
    id: "s34", category: "spa", title: "Hair Dyeing / Coloring",
    description: "Global color or root touch up using professional grade hair dyes.",
    price: 1500, duration: "90 min", icon: "🎨",
    image: HairDyeing,
    highlights: ["Grey coverage", "Vibrant shades"],
  },
  {
    id: "s35", category: "spa", title: "Blow Dry",
    description: "Professional wash and blowout for voluminous, bouncy hair perfectly styled out.",
    price: 600, duration: "40 min", icon: "💨",
    image: BlowDry,
    highlights: ["Volume & bounce", "Event ready"],
  },
  {
    id: "s36", category: "spa", title: "Hair Oil Massage",
    description: "Relaxing hot oil scalp massage to boost circulation and relieve stress.",
    price: 500, duration: "30 min", icon: "🥥",
    image: OilMassage,
    highlights: ["Stress relief", "Root nourishment"],
  },
  {
    id: "s37", category: "spa", title: "Hair Wash",
    description: "Cleansing shampoo and conditioning treatment.",
    price: 300, duration: "20 min", icon: "🚿",
    image: HairWash,
    highlights: ["Deep cleanse", "Conditioning finish"],
  },
  {
    id: "s38", category: "spa", title: "Black Henna",
    description: "Natural black dye application for glossy, naturally colored hair.",
    price: 450, duration: "45 min", icon: "🌿",
    image: BlackHenna,
    highlights: ["Natural dye", "Grey coverage"],
  },
  {
    id: "s39", category: "spa", title: "Red Henna",
    description: "Traditional herbal red henna application for a natural reddish tint.",
    price: 400, duration: "45 min", icon: "🌿",
    image: HennaGloss,
    highlights: ["Cooling effect", "Natural tint"],
  },
  {
    id: "s40", category: "spa", title: "Conditioner Henna",
    description: "Herbal henna mix specifically crafted to deep condition without altering color.",
    price: 500, duration: "45 min", icon: "🌿",
    image: ConditionerHenna,
    highlights: ["Intense conditioning", "Herbal blend"],
  },

  // ── MAKEUP & EXTRAS ──────────────────────────────────────────────
  {
    id: "s41", category: "makeup", title: "Party Wear Makeup",
    description: "Stunning makeup look tailored to suit your party outfit and evening lighting.",
    price: 1500, duration: "60 min", icon: "💄",
    image: PartyMakeup,
    highlights: ["Long-lasting", "Flawless base"],
  },
  {
    id: "s42", category: "makeup", title: "Bridal Makeup",
    description: "Complete traditional or modern bridal transformation for your big day.",
    price: 8000, duration: "180 min", tag: "Bridal", tagColor: "gold", icon: "👰",
    image: BridalMakeup,
    highlights: ["HD finish", "Waterproof", "Includes draping"],
  },
  {
    id: "s43", category: "makeup", title: "HD Makeup",
    description: "High-definition makeup designed to look flawless under camera lenses and harsh lights.",
    price: 3500, duration: "90 min", icon: "📸",
    image: HDMakeup,
    highlights: ["Camera-ready", "Seamless blending"],
  },
  {
    id: "s44", category: "makeup", title: "Glassy Makeup",
    description: "Trendy ultra-dewy, reflective glass-skin makeup look.",
    price: 2500, duration: "75 min", tag: "Trendy", tagColor: "pink", icon: "✨",
    image: KoreanFacial,
    highlights: ["Dewy finish", "Luminous skin"],
  },
  {
    id: "s45", category: "makeup", title: "Waterproof Makeup",
    description: "Sweat-proof and tear-proof makeup perfect for summer events or emotional days.",
    price: 3000, duration: "90 min", icon: "💧",
    image: WaterproofMakeup,
    highlights: ["Tear-proof", "Sweat-proof"],
  },
  {
    id: "s46", category: "makeup", title: "Reception Makeup",
    description: "Elegant, glowing makeup tailored specifically for evening reception lighting.",
    price: 5000, duration: "120 min", icon: "🎊",
    image: BridalMakeup,
    highlights: ["Evening glamour", "Bold eyes"],
  },
  {
    id: "s47", category: "makeup", title: "No Makeup Look",
    description: "Subtle, fresh-faced makeup enhancing your natural features invisibly.",
    price: 1200, duration: "45 min", icon: "🌸",
    image: FruitFacial,
    highlights: ["Natural finish", "Skin-like base"],
  },
  {
    id: "s48", category: "makeup", title: "Manicure & Pedicure",
    description: "Complete hand and foot care, including scrubbing, massage, and polish.",
    price: 1200, duration: "60 min", icon: "💅",
    image: Manicure,
    highlights: ["Exfoliation", "Relaxing massage", "Nail paint"],
  },
  {
    id: "s49", category: "makeup", title: "Saree Pre-pleating & Draping",
    description: "Professional saree folding, ironing and flawless draping service.",
    price: 800, duration: "30 min", icon: "🥻",
    image: SareeDraping,
    highlights: ["Perfect pleats", "Secure pinning"],
  },
  {
    id: "s50", category: "makeup", title: "Basic Hair Style",
    description: "Simple straight ironing, basic curls, or a classic neat updo.",
    price: 500, duration: "30 min", icon: "🎀",
    image: BasicHairStyle,
    highlights: ["Neat look", "Quick styling"],
  },
  {
    id: "s51", category: "makeup", title: "Advance Hair Styles",
    description: "Intricate braids, messy buns, textured waves, or complex bridal hairstyles.",
    price: 1500, duration: "60 min", tag: "Styling", tagColor: "pink", icon: "👑",
    image: AdvanceHairStyles,
    highlights: ["Complex designs", "Accessory pinning"],
  },
];

export function getServicesByCategory(categoryId) {
  if (!categoryId || categoryId === "all") return SERVICES;
  return SERVICES.filter((s) => s.category === categoryId);
}

export function getServiceById(id) {
  return SERVICES.find((s) => s.id === id) || null;
}

export function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price);
}
