export type ProductStatus = "in_stock" | "made_to_order" | "preorder";

export type ProductCategory = "living" | "bedroom" | "storage";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  collection: string;
  price: number;
  /** Always cedis. */
  currency: "GHS";
  status: ProductStatus;
  /** Days from order to ready. */
  readyDays: { min: number; max: number };
  material: string;
  finish: string;
  dimensions?: string;
  image: string;
  description: string;
  featured?: boolean;
};

const C = "/products/cutouts/whatsapp-image-2026-04-30-at-";

export const categories: {
  id: ProductCategory;
  label: string;
  blurb: string;
  image: string;
}[] = [
  {
    id: "living",
    label: "Living",
    blurb: "Sofas, chairs, sectionals, and statement pieces.",
    image: `${C}6.11.08-pm-(4).png`,
  },
  {
    id: "bedroom",
    label: "Bedroom",
    blurb: "Beds, headboards, wardrobes, and dressers.",
    image: `${C}6.11.10-pm.png`,
  },
  {
    id: "storage",
    label: "Storage",
    blurb: "TV consoles, bookshelves, and bedroom storage.",
    image: `${C}6.11.11-pm-(4).png`,
  },
];

export const products: Product[] = [
  // Living
  {
    slug: "gold-throne-chair",
    name: "Throne Chair",
    tagline: "Hand-carved gilt frame, deep red velvet",
    category: "living",
    collection: "Statement seating",
    price: 3500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 14, max: 21 },
    material: "Mahogany, hand-carved",
    finish: "Gilt + velvet upholstery",
    dimensions: 'High-back · seat 22" deep',
    image: `${C}6.11.07-pm-(2).png`,
    description:
      "A hand-carved high-back throne chair built for weddings, halls, and feature seating. Deep crushed-velvet upholstery on a fully gilt frame.",
    featured: true,
  },
  {
    slug: "curved-boucle-sofa",
    name: "Curved Bouclé Sofa",
    tagline: "Soft sculptural lines, natural cream",
    category: "living",
    collection: "Modern seating",
    price: 4800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 24 },
    material: "Hardwood frame, bouclé fabric",
    finish: "Natural cream",
    dimensions: '78" L · 36" D',
    image: `${C}6.11.07-pm-(5).png`,
    description:
      "A curved three-seat sofa in soft bouclé. Sculptural rather than boxy, finished with a low charcoal foot rail.",
  },
  {
    slug: "cream-baroque-sofa",
    name: "Heritage Cream Sofa",
    tagline: "Carved gilt frame, button-tufted seat",
    category: "living",
    collection: "Heritage",
    price: 4500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 25 },
    material: "Hardwood, hand-carved",
    finish: "Gold leaf, cream linen",
    dimensions: '76" L · 33" D',
    image: `${C}6.11.07-pm.png`,
    description:
      "A three-seat baroque sofa with a fully carved gilt frame and button-tufted cream linen back. Pairs with the matching armchair set.",
  },
  {
    slug: "royal-blue-sofa",
    name: "Cobalt Sofa",
    tagline: "Modern square arms, royal-blue weave",
    category: "living",
    collection: "Modern seating",
    price: 3200,
    currency: "GHS",
    status: "in_stock",
    readyDays: { min: 3, max: 6 },
    material: "Hardwood frame, woven fabric",
    finish: "Cobalt weave, chrome feet",
    dimensions: '70" L · 30" D',
    image: `${C}6.11.08-pm-(1).png`,
    description:
      "A clean three-seat sofa in cobalt weave with squared arms and chrome feet. In stock from the showroom floor.",
  },
  {
    slug: "gold-cream-loveseat",
    name: "Heritage Loveseat",
    tagline: "Two-seat baroque, cream tufted",
    category: "living",
    collection: "Heritage",
    price: 4200,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 25 },
    material: "Hardwood, hand-carved",
    finish: "Gold frame, cream linen",
    dimensions: '60" L · 30" D',
    image: `${C}6.11.08-pm-(2).png`,
    description:
      "A two-seat baroque loveseat with a fully carved gilt frame and tufted cream linen back. Sized for entries and smaller halls.",
  },
  {
    slug: "gold-baroque-chaise",
    name: "Gilt Chaise",
    tagline: "Single-arm chaise lounge",
    category: "living",
    collection: "Heritage",
    price: 3800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 16, max: 22 },
    material: "Hardwood, hand-carved",
    finish: "Gold leaf, cream linen",
    dimensions: '68" L · 28" D',
    image: `${C}6.11.08-pm-(4).png`,
    description:
      "A single-arm baroque chaise with a tufted cream back and a sweeping gilt frame — for halls, hotel lobbies, and statement living rooms.",
    featured: true,
  },
  {
    slug: "heritage-armchair-pair",
    name: "Heritage Armchair Pair",
    tagline: "Striped damask, gilt highlights",
    category: "living",
    collection: "Heritage",
    price: 4500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 25 },
    material: "Hardwood, hand-carved",
    finish: "Mahogany + gilt, striped damask",
    dimensions: 'Each 32" W · 30" D',
    image: `${C}6.11.08-pm.png`,
    description:
      "A pair of carved armchairs with mahogany frames, gilt highlights, and tufted striped damask upholstery. Sold as a pair.",
  },
  {
    slug: "fluted-grey-sofa",
    name: "Fluted Grey Sofa",
    tagline: "Channel-back velvet, brass inserts",
    category: "living",
    collection: "Modern seating",
    price: 4800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 16, max: 22 },
    material: "Hardwood frame, velvet",
    finish: "Mist grey velvet, brass rods",
    dimensions: '74" L · 32" D',
    image: `${C}6.11.09-pm-(1).png`,
    description:
      "A channel-back two-seat sofa in mist-grey velvet with vertical brass inserts at the headrest. Modern, restrained, and a bit theatrical.",
  },
  {
    slug: "teal-tufted-sectional",
    name: "Teal Tufted Sectional",
    tagline: "Diamond-tufted L-shape, gold trim",
    category: "living",
    collection: "Modern seating",
    price: 8500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 21, max: 28 },
    material: "Hardwood frame, velvet",
    finish: "Teal velvet, gold trim",
    dimensions: 'L-shape · 110" × 84"',
    image: `${C}6.11.09-pm-(2).png`,
    description:
      "An L-shaped diamond-tufted sectional in teal velvet, finished with gold trim along the arms. Generous seat depth, fully upholstered base.",
    featured: true,
  },
  {
    slug: "grey-velvet-sectional",
    name: "Mist Velvet Sectional",
    tagline: "Channel-back L-shape, gold accent",
    category: "living",
    collection: "Modern seating",
    price: 7800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 21, max: 28 },
    material: "Hardwood frame, velvet",
    finish: "Mist grey velvet, gold rods",
    dimensions: 'L-shape · 102" × 78"',
    image: `${C}6.11.09-pm-(4).png`,
    description:
      "A vertically channelled L-sectional in mist velvet with brass-rod inserts at the back. Built for living rooms that double as a hosting space.",
  },
  {
    slug: "ceremonial-chair",
    name: "Ceremonial Chair",
    tagline: "Cross motif, mahogany frame",
    category: "living",
    collection: "By request",
    price: 1800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 10, max: 14 },
    material: "Mahogany, velvet",
    finish: "Natural mahogany, maroon velvet",
    dimensions: 'High-back · 22" W',
    image: `${C}6.11.09-pm-(5).png`,
    description:
      "A high-back chair built for chapels and parish halls — three-cross motif on the back, maroon velvet seat, natural mahogany frame.",
  },
  {
    slug: "royal-sofa-and-table",
    name: "Royal Sofa & Coffee Table",
    tagline: "Carved gilt sofa with matching table",
    category: "living",
    collection: "Heritage",
    price: 5500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 21, max: 28 },
    material: "Hardwood, hand-carved",
    finish: "Gold leaf, cream linen",
    dimensions: 'Sofa 76" L · table 48" L',
    image: `${C}6.11.10-pm-(2).png`,
    description:
      "A baroque three-seat sofa with a matching openwork coffee table. Both fully carved and gilt — a complete centerpiece for a hall or formal living.",
  },
  {
    slug: "kings-armchair",
    name: "King's Armchair",
    tagline: "Single carved gilt chair",
    category: "living",
    collection: "Heritage",
    price: 2500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 12, max: 18 },
    material: "Hardwood, hand-carved",
    finish: "Gilt, deep red velvet",
    dimensions: '32" W · seat 20" deep',
    image: `${C}6.11.10-pm-(3).png`,
    description:
      "A carved single-seat armchair in gilt with deep crushed-velvet upholstery. Pairs as a head-of-table or used as a feature accent.",
  },
  {
    slug: "cream-royal-sofa",
    name: "Cream Royal Sofa",
    tagline: "Carved gilt frame, three-seat",
    category: "living",
    collection: "Heritage",
    price: 4500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 25 },
    material: "Hardwood, hand-carved",
    finish: "Gold leaf, cream linen",
    dimensions: '76" L · 32" D',
    image: `${C}6.11.10-pm-(5).png`,
    description:
      "A three-seat baroque sofa with a fully carved gilt frame, ample tufted cream linen, and rolled arms.",
  },
  {
    slug: "royal-three-piece-set",
    name: "Royal Three-Piece Set",
    tagline: "Sofa, armchair, chaise",
    category: "living",
    collection: "Heritage",
    price: 9500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 28, max: 35 },
    material: "Hardwood, hand-carved",
    finish: "Gold leaf, cream linen",
    dimensions: 'Sofa, armchair, chaise',
    image: `${C}6.11.11-pm.png`,
    description:
      "A complete three-piece baroque set — sofa, armchair, and chaise — fully carved and gilt with tufted cream linen. Sold together for halls and grand interiors.",
    featured: true,
  },

  // Bedroom
  {
    slug: "onyx-bed",
    name: "Onyx Bed Frame",
    tagline: "Black gloss, brushed steel inlay",
    category: "bedroom",
    collection: "Modern beds",
    price: 3200,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 14, max: 21 },
    material: "Engineered wood, gloss lacquer",
    finish: "Black gloss, steel inlay",
    dimensions: 'Queen / King available',
    image: `${C}6.11.07-pm-(3).png`,
    description:
      "A flat-panel black gloss bed frame with brushed steel inlays at the headboard and footboard. Quiet and architectural.",
  },
  {
    slug: "walnut-3-drawer-chest",
    name: "Walnut Three-Drawer Chest",
    tagline: "Joined walnut, recessed pulls",
    category: "bedroom",
    collection: "Modern wood",
    price: 2800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 14, max: 18 },
    material: "Walnut, solid joined",
    finish: "Natural oil",
    dimensions: '32" W · 18" D · 38" H',
    image: `${C}6.11.07-pm-(4).png`,
    description:
      "A solid-walnut three-drawer chest with recessed pulls and a softly chamfered top. Sits well at the foot of a bed or in a hallway.",
  },
  {
    slug: "cream-fluted-bed",
    name: "Cream Fluted Bed",
    tagline: "Vertical-pleat headboard and frame",
    category: "bedroom",
    collection: "Upholstered beds",
    price: 3800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 16, max: 22 },
    material: "Hardwood frame, suede",
    finish: "Cream suede, vertical pleat",
    dimensions: 'Queen / King available',
    image: `${C}6.11.08-pm-(3).png`,
    description:
      "A fully upholstered bed with a vertically pleated cream suede headboard and matching base — soft, generous, and quiet in colour.",
  },
  {
    slug: "slate-wardrobe",
    name: "Slate Wardrobe",
    tagline: "Three-door, two drawers",
    category: "bedroom",
    collection: "Storage",
    price: 3500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 14, max: 21 },
    material: "Engineered wood, matte lacquer",
    finish: "Slate matte",
    dimensions: '60" W · 22" D · 78" H',
    image: `${C}6.11.08-pm-(5).png`,
    description:
      "A three-door wardrobe with two integrated drawers, finished in matte slate. Generous internal hanging and shelf space.",
  },
  {
    slug: "walnut-platform-bed",
    name: "Walnut Platform Bed",
    tagline: "Channelled headboard, storage bench",
    category: "bedroom",
    collection: "Modern beds",
    price: 5500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 21, max: 28 },
    material: "Walnut veneer, hardwood frame",
    finish: "Natural walnut, cream upholstery",
    dimensions: 'Queen / King · with bench + nightstands',
    image: `${C}6.11.09-pm.png`,
    description:
      "A walnut platform bed with a channel-tufted upholstered headboard, integrated nightstand drawers, and a matching footboard bench.",
    featured: true,
  },
  {
    slug: "navy-tufted-bed",
    name: "Navy Tufted Bed",
    tagline: "Diamond-tufted, gold buttons",
    category: "bedroom",
    collection: "Upholstered beds",
    price: 4200,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 24 },
    material: "Hardwood frame, velvet",
    finish: "Navy velvet, gold-button tufts",
    dimensions: 'Queen / King available',
    image: `${C}6.11.10-pm-(1).png`,
    description:
      "A fully-upholstered navy bed with a low diamond-tufted headboard and gold button accents. Vertically channelled foot panel.",
  },
  {
    slug: "silver-diamond-bed",
    name: "Silver Diamond Bed",
    tagline: "Diamond-tufted, crystal pulls",
    category: "bedroom",
    collection: "Upholstered beds",
    price: 4500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 24 },
    material: "Hardwood frame, plush velvet",
    finish: "Silver crushed velvet, crystal buttons",
    dimensions: 'Queen / King available',
    image: `${C}6.11.10-pm.png`,
    description:
      "A plush silver-velvet bed with a deep diamond-tufted headboard and crystal-button accents. Generous bolster sides.",
    featured: true,
  },
  {
    slug: "navy-wing-back-bed",
    name: "Navy Wing-Back Bed",
    tagline: "Tall headboard, studded edge",
    category: "bedroom",
    collection: "Upholstered beds",
    price: 4800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 24 },
    material: "Hardwood frame, velvet",
    finish: "Navy velvet, silver studs",
    dimensions: 'Queen / King available',
    image: `${C}6.11.11-pm-(1).png`,
    description:
      "A tall wing-back upholstered bed in navy velvet with diamond tufting and a hand-set silver-stud edge.",
  },
  {
    slug: "modern-console-dresser",
    name: "Modern Console Dresser",
    tagline: "Light wood drawers, brass legs",
    category: "bedroom",
    collection: "Modern wood",
    price: 3800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 14, max: 21 },
    material: "Engineered wood, ash-finish drawers",
    finish: "Charcoal carcase, brass legs",
    dimensions: '52" W · 16" D · 44" H',
    image: `${C}6.11.11-pm-(2).png`,
    description:
      "A six-drawer console dresser with a charcoal carcase, light-ash drawer fronts, an open display shelf, and brushed brass legs.",
  },
  {
    slug: "cobalt-bed",
    name: "Cobalt Bed Frame",
    tagline: "Fluted royal-blue upholstery",
    category: "bedroom",
    collection: "Upholstered beds",
    price: 3500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 16, max: 22 },
    material: "Hardwood frame, velvet",
    finish: "Royal blue velvet, fluted",
    dimensions: 'Queen / King available',
    image: `${C}6.11.11-pm-(3).png`,
    description:
      "A fluted royal-blue upholstered bed frame — full vertical channel detailing on headboard and footboard.",
  },
  {
    slug: "navy-bed-set",
    name: "Navy Bed with Side Cabinets",
    tagline: "Tufted bed plus matching nightstands",
    category: "bedroom",
    collection: "Upholstered beds",
    price: 5200,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 21, max: 28 },
    material: "Hardwood frame, velvet",
    finish: "Navy velvet, gloss-white cabinets",
    dimensions: 'Queen / King · with two nightstands',
    image: `${C}6.11.11-pm-(5).png`,
    description:
      "A diamond-tufted navy velvet bed with a wing-back headboard, finished in a complete set with two gloss-white side cabinets.",
  },

  // Storage
  {
    slug: "marble-finish-bookshelf",
    name: "Marble-Finish Bookshelf",
    tagline: "Resin-poured marble effect",
    category: "storage",
    collection: "Statement storage",
    price: 4500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 18, max: 24 },
    material: "Engineered wood, resin finish",
    finish: "Hand-poured marble effect",
    dimensions: '60" W · 14" D · 72" H',
    image: `${C}6.11.07-pm-(1).png`,
    description:
      "A six-bay bookshelf finished by hand with a resin-poured marble effect — every shelf is one of a kind. Includes a hanging rod section.",
  },
  {
    slug: "oak-tall-bookshelf",
    name: "Oak Tall Bookshelf",
    tagline: "Six-tier, side drawers",
    category: "storage",
    collection: "Modern wood",
    price: 3800,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 14, max: 21 },
    material: "Engineered oak",
    finish: "Natural oak, raw",
    dimensions: '50" W · 14" D · 78" H',
    image: `${C}6.11.09-pm-(3).png`,
    description:
      "A tall six-tier bookshelf in light oak with a narrower side stack and two integrated drawers at the base.",
  },
  {
    slug: "mid-century-tv-stand",
    name: "Mid-Century TV Stand",
    tagline: "White case, walnut drawers",
    category: "storage",
    collection: "Modern wood",
    price: 2200,
    currency: "GHS",
    status: "in_stock",
    readyDays: { min: 3, max: 6 },
    material: "Engineered wood, walnut drawers",
    finish: "White matte + natural walnut",
    dimensions: '60" W · 16" D · 22" H',
    image: `${C}6.11.10-pm-(4).png`,
    description:
      "A mid-century TV console with a white-matte carcase, walnut drawer fronts, and tapered solid-wood legs. In stock from the showroom.",
  },
  {
    slug: "mid-century-tv-cabinet",
    name: "Mid-Century TV Cabinet",
    tagline: "Two-door, walnut top",
    category: "storage",
    collection: "Modern wood",
    price: 2500,
    currency: "GHS",
    status: "made_to_order",
    readyDays: { min: 14, max: 21 },
    material: "Engineered wood, walnut top",
    finish: "Cream matte + walnut",
    dimensions: '64" W · 16" D · 22" H',
    image: `${C}6.11.11-pm-(4).png`,
    description:
      "A clean two-door cabinet with an open shelf bay, a walnut-veneer top, and tapered solid-wood legs.",
    featured: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function findProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function statusLabel(status: ProductStatus): string {
  switch (status) {
    case "in_stock":
      return "In stock";
    case "made_to_order":
      return "Made to order";
    case "preorder":
      return "Preorder";
  }
}

export function readyText(p: Pick<Product, "status" | "readyDays">): string {
  const { min, max } = p.readyDays;
  const range = min === max ? `${min}` : `${min}–${max}`;
  if (p.status === "in_stock") return `Ships in ${range} days`;
  if (p.status === "preorder") return `Ready in ${range} days`;
  return `Built in ${range} days`;
}

const formatter = new Intl.NumberFormat("en-GH", {
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number, _currency: "GHS" = "GHS"): string {
  return `₵${formatter.format(amount)}`;
}
