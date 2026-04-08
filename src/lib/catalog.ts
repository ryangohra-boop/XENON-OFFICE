import type { OccasionId, Package, Product } from "@/lib/types";

export const occasions: { id: OccasionId; label: string; blurb: string }[] = [
  {
    id: "romantic-date",
    label: "Date w Bae",
    blurb: "Clean, confident, and effortless.",
  },
  {
    id: "back-to-school",
    label: "Hustlin At School",
    blurb: "Comfort first, still put together.",
  },
  {
    id: "business-errands",
    label: "The Businessman",
    blurb: "Smart casual that reads competent.",
  },
  {
    id: "holiday",
    label: "The Holiday Escape",
    blurb: "Breathable and photo-ready.",
  },
  {
    id: "nights-out",
    label: "Nights out",
    blurb: "Sharper silhouette, darker palette, more edge.",
  },
  {
    id: "chinese-new-year",
    label: "Chinese New Year",
    blurb: "Festive colors, sharp silhouette.",
  },
  {
    id: "christmas",
    label: "Christmas",
    blurb: "Cozy layers, refined palette.",
  },
];

export const products: Product[] = [
  // Tops
  {
    id: "top-boxy-tee-black",
    name: "Boxy tee (Black)",
    category: "top",
    priceSgd: 19,
    tags: ["minimal", "daily", "easy"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 44, chestCm: 100, lengthCm: 67, sleeveCm: 20 },
      { sizeLabel: "M", shoulderCm: 46, chestCm: 104, lengthCm: 69, sleeveCm: 21 },
      { sizeLabel: "L", shoulderCm: 48, chestCm: 108, lengthCm: 71, sleeveCm: 22 },
    ],
  },
  {
    id: "top-leopard-print-shirt",
    name: "Leopard print shirt (Bold)",
    category: "top",
    priceSgd: 38,
    tags: ["nights-out", "bold", "leopard", "statement", "party"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 44, chestCm: 106, lengthCm: 70, sleeveCm: 60 },
      { sizeLabel: "M", shoulderCm: 46, chestCm: 110, lengthCm: 72, sleeveCm: 61 },
      { sizeLabel: "L", shoulderCm: 48, chestCm: 114, lengthCm: 74, sleeveCm: 62 },
    ],
  },
  {
    id: "top-polo-sweater-forest",
    name: "Polo sweater (Forest)",
    category: "top",
    priceSgd: 42,
    tags: ["christmas", "cozy", "refined", "knit"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 44, chestCm: 102, lengthCm: 66, sleeveCm: 60 },
      { sizeLabel: "M", shoulderCm: 46, chestCm: 106, lengthCm: 68, sleeveCm: 61 },
      { sizeLabel: "L", shoulderCm: 48, chestCm: 110, lengthCm: 70, sleeveCm: 62 },
    ],
  },
  {
    id: "top-quarterzip-oat",
    name: "Quarter-zip (Oat)",
    category: "top",
    priceSgd: 45,
    tags: ["christmas", "cozy", "layering", "clean"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 45, chestCm: 104, lengthCm: 67, sleeveCm: 60 },
      { sizeLabel: "M", shoulderCm: 47, chestCm: 108, lengthCm: 69, sleeveCm: 61 },
      { sizeLabel: "L", shoulderCm: 49, chestCm: 112, lengthCm: 71, sleeveCm: 62 },
    ],
  },
  {
    id: "top-collared-shirt-blue",
    name: "Collared shirt (Blue, normal)",
    category: "top",
    priceSgd: 32,
    tags: ["collared", "normal", "smart-casual", "clean"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 44, chestCm: 104, lengthCm: 71, sleeveCm: 60 },
      { sizeLabel: "M", shoulderCm: 46, chestCm: 108, lengthCm: 73, sleeveCm: 61 },
      { sizeLabel: "L", shoulderCm: 48, chestCm: 112, lengthCm: 75, sleeveCm: 62 },
    ],
  },
  {
    id: "top-collared-shirt-pinstripe",
    name: "Collared shirt (Pinstripe)",
    category: "top",
    priceSgd: 36,
    tags: ["collared", "pinstripe", "business", "smart-casual", "clean"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 45, chestCm: 106, lengthCm: 72, sleeveCm: 60 },
      { sizeLabel: "M", shoulderCm: 47, chestCm: 110, lengthCm: 74, sleeveCm: 61 },
      { sizeLabel: "L", shoulderCm: 49, chestCm: 114, lengthCm: 76, sleeveCm: 62 },
    ],
  },
  {
    id: "top-oxford-shirt-white",
    name: "Oxford shirt (White)",
    category: "top",
    priceSgd: 29,
    tags: ["smart-casual", "date", "clean"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 44, chestCm: 102, lengthCm: 70, sleeveCm: 60 },
      { sizeLabel: "M", shoulderCm: 46, chestCm: 106, lengthCm: 72, sleeveCm: 61 },
      { sizeLabel: "L", shoulderCm: 48, chestCm: 110, lengthCm: 74, sleeveCm: 62 },
    ],
  },
  {
    id: "top-knit-polo-cream",
    name: "Knit polo (Cream)",
    category: "top",
    priceSgd: 34,
    tags: ["date", "refined", "texture"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 43, chestCm: 98, lengthCm: 66, sleeveCm: 23 },
      { sizeLabel: "M", shoulderCm: 45, chestCm: 102, lengthCm: 68, sleeveCm: 24 },
      { sizeLabel: "L", shoulderCm: 47, chestCm: 106, lengthCm: 70, sleeveCm: 25 },
    ],
  },
  {
    id: "top-overshirt-olive",
    name: "Overshirt (Olive)",
    category: "top",
    priceSgd: 39,
    tags: ["layering", "holiday", "street"],
    topSizeChart: [
      { sizeLabel: "S", shoulderCm: 46, chestCm: 108, lengthCm: 70, sleeveCm: 58 },
      { sizeLabel: "M", shoulderCm: 48, chestCm: 112, lengthCm: 72, sleeveCm: 59 },
      { sizeLabel: "L", shoulderCm: 50, chestCm: 116, lengthCm: 74, sleeveCm: 60 },
    ],
  },

  // Bottoms
  {
    id: "bottom-pleated-trousers-charcoal",
    name: "Pleated trousers (Charcoal)",
    category: "bottom",
    priceSgd: 39,
    tags: ["smart-casual", "business", "clean"],
  },
  {
    id: "bottom-pleated-trousers-wine",
    name: "Pleated trousers (Wine red)",
    category: "bottom",
    priceSgd: 42,
    tags: ["nights-out", "bold", "wine-red", "burgundy", "refined"],
  },
  {
    id: "bottom-straight-jeans-indigo",
    name: "Straight jeans (Indigo)",
    category: "bottom",
    priceSgd: 35,
    tags: ["daily", "school", "easy"],
  },
  {
    id: "bottom-relaxed-chinos-khaki",
    name: "Relaxed chinos (Khaki)",
    category: "bottom",
    priceSgd: 33,
    tags: ["holiday", "daily", "easy"],
  },
  {
    id: "bottom-wide-pants-black",
    name: "Wide pants (Black)",
    category: "bottom",
    priceSgd: 36,
    tags: ["street", "modern", "comfort"],
  },

  // Accessories
  {
    id: "acc-leather-belt-black",
    name: "Leather belt (Black)",
    category: "accessory",
    priceSgd: 18,
    tags: ["clean", "business", "smart-casual"],
  },
  {
    id: "acc-silver-chain",
    name: "Silver chain",
    category: "accessory",
    priceSgd: 16,
    tags: ["street", "minimal", "daily"],
  },
  {
    id: "acc-necklace-pendant",
    name: "Pendant necklace (Silver)",
    category: "accessory",
    priceSgd: 19,
    tags: ["nights-out", "minimal", "clean"],
  },
  {
    id: "acc-ring-silver-band",
    name: "Ring (Silver band)",
    category: "accessory",
    priceSgd: 12,
    tags: ["nights-out", "minimal", "daily"],
  },
  {
    id: "acc-bracelet-chain-silver",
    name: "Bracelet (Silver chain)",
    category: "accessory",
    priceSgd: 15,
    tags: ["nights-out", "street", "clean"],
  },
  {
    id: "acc-tote-bag-canvas",
    name: "Canvas tote bag",
    category: "accessory",
    priceSgd: 14,
    tags: ["school", "daily", "easy"],
  },
];

export const packages: Package[] = [
  {
    id: "pkg-date-clean-knit",
    occasion: "romantic-date",
    name: "Clean knit date",
    description: "Textured top + sharp trousers. Minimal effort, high signal.",
    baseTopId: "top-knit-polo-cream",
    baseBottomId: "bottom-pleated-trousers-charcoal",
    basePriceSgd: 69,
    tags: ["date", "refined"],
  },
  {
    id: "pkg-school-denim",
    occasion: "back-to-school",
    name: "Campus denim",
    description: "A comfortable tee + reliable jeans combo.",
    baseTopId: "top-boxy-tee-black",
    baseBottomId: "bottom-straight-jeans-indigo",
    basePriceSgd: 49,
    tags: ["school", "daily"],
  },
  {
    id: "pkg-errands-smart",
    occasion: "business-errands",
    name: "Smart errands",
    description: "Oxford + pleats for meetings, cafes, and everything between.",
    baseTopId: "top-oxford-shirt-white",
    baseBottomId: "bottom-pleated-trousers-charcoal",
    basePriceSgd: 75,
    tags: ["smart-casual", "business"],
  },
  {
    id: "pkg-holiday-layer",
    occasion: "holiday",
    name: "Holiday layers",
    description: "Breathable base with an overshirt for airports and evenings.",
    baseTopId: "top-boxy-tee-black",
    baseBottomId: "bottom-relaxed-chinos-khaki",
    basePriceSgd: 52,
    tags: ["graphic", "comfort"],
  },
  {
    id: "pkg-christmas-cozy-knit",
    occasion: "christmas",
    name: "Christmas cozy knits",
    description: "Polo sweater or quarter-zip energy with clean black pants.",
    baseTopId: "top-polo-sweater-forest",
    baseBottomId: "bottom-wide-pants-black",
    basePriceSgd: 79,
    tags: ["christmas", "cozy", "refined"],
  },
  {
    id: "pkg-nightsout-dark-clean",
    occasion: "nights-out",
    name: "Dark clean night-out",
    description: "Minimal top with a modern black silhouette for nights out.",
    baseTopId: "top-boxy-tee-black",
    baseBottomId: "bottom-wide-pants-black",
    basePriceSgd: 55,
    tags: ["street", "modern", "clean"],
  },
  {
    id: "pkg-nightsout-leopard-wine",
    occasion: "nights-out",
    name: "Leopard & wine red",
    description:
      "Bold leopard print up top, burgundy trousers below. Statement without looking messy.",
    baseTopId: "top-leopard-print-shirt",
    baseBottomId: "bottom-pleated-trousers-wine",
    basePriceSgd: 85,
    tags: ["nights-out", "bold", "statement", "leopard", "wine-red", "burgundy"],
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function getPackage(id: string) {
  return packages.find((p) => p.id === id);
}

export function getPackagesByOccasion(occasion: OccasionId) {
  return packages.filter((p) => p.occasion === occasion);
}

export function getProductsByCategory(category: Product["category"]) {
  return products.filter((p) => p.category === category);
}

function scoreBySharedTags(candidate: Product, tags: string[]) {
  const tagSet = new Set(tags);
  let score = 0;
  for (const t of candidate.tags) {
    if (tagSet.has(t)) score += 2;
  }
  return score;
}

export function getAlternativeTopsForPackage(packageId: string) {
  const pkg = getPackage(packageId);
  if (!pkg) return null;
  const baseTop = getProduct(pkg.baseTopId);
  if (!baseTop) return null;

  const themeTags = Array.from(new Set([...pkg.tags, ...baseTop.tags]));
  const tops = getProductsByCategory("top")
    .filter((p) => p.id !== baseTop.id)
    .map((p) => ({ p, score: scoreBySharedTags(p, themeTags) }))
    .sort((a, b) => b.score - a.score || a.p.priceSgd - b.p.priceSgd)
    .map(({ p }) => p);

  return {
    pkg,
    baseTop,
    themeTags,
    alternatives: tops,
  };
}

