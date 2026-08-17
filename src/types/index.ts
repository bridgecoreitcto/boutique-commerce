export * from "@/tenant/types";
export * from "@/themes/types";
export * from "@/templates/types";
export * from "@/i18n/types";

export interface ProductSummary {
  id: string;
  slug: string;
  title: string;
  category: string;
  weaveDetails: string;
  price?: number;
  imageUrl: string;
  isFeatured?: boolean;
}
