import { describe, expect, it } from "vitest";
import { ADDITIONAL_FREE_TEMPLATES } from "../../client/src/data/additionalFreeTemplates";
import { PREMIUM_TEMPLATES } from "../../client/src/data/templates";
import { templatePreviewDataUrl } from "../../client/src/lib/templatePreview";
import { PREMIUM_TEMPLATE_CATALOG } from "../_core/premiumTemplateCatalog";
import { ADDITIONAL_PREMIUM_TEMPLATES } from "./additionalPremiumTemplates";

describe("additional premium templates", () => {
  it("adds 45 distinct premium templates without colliding with the existing catalog", () => {
    const newIds = ADDITIONAL_PREMIUM_TEMPLATES.map((template) => template.id);
    const existingIds = new Set(PREMIUM_TEMPLATES.map((template) => template.id));

    expect(ADDITIONAL_PREMIUM_TEMPLATES).toHaveLength(45);
    expect(new Set(newIds).size).toBe(45);
    expect(newIds.every((id) => !existingIds.has(id))).toBe(true);
    expect(ADDITIONAL_FREE_TEMPLATES).toHaveLength(5);
    expect(new Set([...newIds, ...ADDITIONAL_FREE_TEMPLATES.map((template) => template.id)]).size).toBe(50);
    expect(Object.keys(PREMIUM_TEMPLATE_CATALOG)).toHaveLength(51);
  });

  it("keeps every premium template server-priced and available in the checkout catalog", () => {
    const prices = new Set(ADDITIONAL_PREMIUM_TEMPLATES.map((template) => template.price));

    expect([...prices].sort((a, b) => a - b)).toEqual([29, 49, 79, 129]);
    expect(Math.min(...Object.values(PREMIUM_TEMPLATE_CATALOG).map(({ priceEuro }) => priceEuro))).toBe(10);
    for (const template of ADDITIONAL_PREMIUM_TEMPLATES) {
      expect(template.isPremium).toBe(true);
      expect(PREMIUM_TEMPLATE_CATALOG[template.id]).toEqual({
        name: template.name,
        priceEuro: template.price,
      });
    }
  });

  it("preserves existing premium prices while matching each checkout entry", () => {
    const originalPremiumPrices = Object.fromEntries(
      PREMIUM_TEMPLATES.map(({ id, price }) => [id, price]),
    );

    expect(originalPremiumPrices).toMatchObject({
      "saas-landing-pro": 10,
      "ecommerce-luxury": 20,
      "portfolio-developer": 30,
      "business-corporate": 40,
      "blog-magazine": 50,
      "react-portfolio-pro": 60,
    });
    expect(PREMIUM_TEMPLATE_CATALOG).toMatchObject({
      "saas-landing-pro": { priceEuro: 10 },
      "ecommerce-luxury": { priceEuro: 20 },
      "portfolio-developer": { priceEuro: 30 },
      "business-corporate": { priceEuro: 40 },
      "blog-magazine": { priceEuro: 50 },
      "react-portfolio-pro": { priceEuro: 60 },
    });
    expect(PREMIUM_TEMPLATE_CATALOG["saas-landing-pro"].name).toBe("SaaS Landing Page Premium");
  });

  it("provides complete, self-contained responsive HTML demos with interaction disclosures", () => {
    for (const template of ADDITIONAL_PREMIUM_TEMPLATES) {
      expect(template.description).not.toMatch(/premium/i);
      expect(template.code).toContain("<!doctype html>");
      expect(template.code).toContain('name="viewport"');
      expect(template.code).toContain("prefers-reduced-motion");
      expect(template.code).toContain("Sample selection only");
      expect(template.code).toContain("Connect your own service");
      expect(template.code).not.toContain("Choose what fits today.");
      expect(template.code).not.toContain("€19");
    }
  });

  it("gives all 50 additions distinct page flows, layout profiles, controls and previews", () => {
    const allTemplates = [...ADDITIONAL_FREE_TEMPLATES, ...ADDITIONAL_PREMIUM_TEMPLATES];
    const sectionFlows = allTemplates.map(({ code }) => code.match(/data-section-flow="([^"]+)"/)?.[1]);
    const designWidths = allTemplates.map(({ code }) => code.match(/--design-width:(\d+)px/)?.[1]);
    const interactionPlans = allTemplates.map(({ code }) => code.match(/data-interactions="([^"]+)"/)?.[1]);
    const designIds = allTemplates.map(({ code }) => code.match(/data-design="(\d+)"/)?.[1]);
    const previews = allTemplates.map((template) =>
      decodeURIComponent(templatePreviewDataUrl(template).split(",")[1]),
    );

    expect(sectionFlows.every(Boolean)).toBe(true);
    expect(new Set(sectionFlows).size).toBe(50);
    expect(new Set(designWidths).size).toBe(50);
    expect(new Set(interactionPlans).size).toBe(50);
    expect(new Set(designIds).size).toBe(50);
    expect(new Set(previews).size).toBe(50);
    const renderedModes = new Set(ADDITIONAL_PREMIUM_TEMPLATES.flatMap((template) =>
      (template.code.match(/data-demo-mode="[^"]+"/g) ?? []).map((value) =>
        value.slice('data-demo-mode="'.length, -1),
      ),
    ));
    expect([...renderedModes].sort()).toEqual([
      "accordion",
      "bookmark",
      "calendar",
      "compare",
      "filter",
      "note",
      "quantity",
      "range",
      "save",
      "search",
      "sort",
      "switch",
      "tabs",
      "timeline",
      "view",
    ]);
    for (const template of ADDITIONAL_PREMIUM_TEMPLATES) {
      expect(template.code).toMatch(/data-archetype="(dashboard|storefront|service|editorial|launch)"/);
      const preview = decodeURIComponent(templatePreviewDataUrl(template).split(",")[1]);
      expect(preview).toContain(`data-preview-layout="${template.previewVariant}"`);
    }
  });
});
