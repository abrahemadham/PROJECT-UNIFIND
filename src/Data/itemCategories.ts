export const ITEM_CATEGORIES = [
  "Electronics",
  "Personal Items",
  "Bags & Backpacks",
  "Keys",
  "Books & Stationery",
  "Documents",
  "Other",
] as const;

export type ItemCategory = (typeof ITEM_CATEGORIES)[number];
