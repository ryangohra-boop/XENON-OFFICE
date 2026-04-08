export type OccasionId =
  | "romantic-date"
  | "back-to-school"
  | "business-errands"
  | "holiday"
  | "nights-out"
  | "chinese-new-year"
  | "christmas";

export type ProductCategory = "top" | "bottom" | "outerwear" | "accessory";

export type SizeChartRowTop = {
  sizeLabel: string;
  shoulderCm?: number;
  chestCm?: number;
  lengthCm?: number;
  sleeveCm?: number;
};

export type Product = {
  id: string;
  name: string;
  brand?: string;
  category: ProductCategory;
  priceSgd: number;
  imageUrl?: string;
  tags: string[];
  topSizeChart?: SizeChartRowTop[];
};

export type Package = {
  id: string;
  occasion: OccasionId;
  name: string;
  description: string;
  baseTopId: string;
  baseBottomId: string;
  basePriceSgd: number;
  tags: string[];
};

export type CartItem = {
  id: string;
  packageId: string;
  occasion: OccasionId;
  packageName: string;
  selectedTopId: string;
  selectedBottomId: string;
  priceSgd: number;
};

