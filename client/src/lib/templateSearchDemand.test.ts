import { describe, expect, it } from "vitest";
import { sortTemplatesBySearchDemand } from "./templateSearchDemand";

describe("template search-demand ordering", () => {
  it("features the broad-demand starters, then sorts remaining types by category", () => {
    const templates = [
      { id: "news", name: "News", category: "blog" as const },
      { id: "shop-minimal", name: "Shop", category: "ecommerce" as const },
      { id: "saas-dashboard", name: "Dashboard", category: "saas" as const },
      { id: "portfolio-developer", name: "Portfolio", category: "portfolio" as const },
      { id: "boutique", name: "Boutique", category: "ecommerce" as const },
    ];

    expect(sortTemplatesBySearchDemand(templates).map(({ id }) => id)).toEqual([
      "saas-dashboard",
      "shop-minimal",
      "portfolio-developer",
      "boutique",
      "news",
    ]);
    expect(templates[0].id).toBe("news");
  });
});
