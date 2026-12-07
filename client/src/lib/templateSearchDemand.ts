import type { TemplateMetadata } from "@/data/templates";

type SearchableTemplate = Pick<TemplateMetadata, "id" | "category" | "name">;

const featuredSearchIds = ["saas-dashboard", "shop-minimal", "portfolio-developer"];
const featuredSearchRank = new Map(featuredSearchIds.map((id, index) => [id, index]));

const categorySearchRank: Record<TemplateMetadata["category"], number> = {
  ecommerce: 0,
  saas: 1,
  business: 2,
  portfolio: 3,
  blog: 4,
};

export function sortTemplatesBySearchDemand<T extends SearchableTemplate>(templates: readonly T[]): T[] {
  return [...templates].sort((a, b) =>
    (featuredSearchRank.get(a.id) ?? featuredSearchIds.length) -
      (featuredSearchRank.get(b.id) ?? featuredSearchIds.length) ||
    categorySearchRank[a.category] - categorySearchRank[b.category] ||
    a.name.localeCompare(b.name),
  );
}
