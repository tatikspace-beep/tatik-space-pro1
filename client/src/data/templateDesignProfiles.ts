export const TEMPLATE_DESIGN_IDS = [
  "free-cafe-one-page",
  "free-creator-portfolio",
  "free-community-event",
  "free-wellness-studio",
  "free-product-waitlist",
  "premium-ai-operator-workspace",
  "premium-ai-research-intelligence",
  "premium-product-analytics-suite",
  "premium-sales-pipeline-crm",
  "premium-customer-success-hub",
  "premium-cybersecurity-command",
  "premium-cloud-finops-control",
  "premium-talent-acquisition-ats",
  "premium-api-observability-console",
  "premium-project-operations-board",
  "premium-boutique-commerce-store",
  "premium-modern-skincare-store",
  "premium-performance-running-shop",
  "premium-specialty-coffee-club",
  "premium-contemporary-fashion-store",
  "premium-designer-furniture-atelier",
  "premium-digital-creator-shop",
  "premium-luxury-watch-house",
  "premium-local-makers-marketplace",
  "premium-wellness-subscription-box",
  "premium-appointment-booking-studio",
  "premium-dental-care-practice",
  "premium-property-listings-platform",
  "premium-legal-advisory-firm",
  "premium-management-consulting-studio",
  "premium-pilates-movement-studio",
  "premium-restaurant-reservation-site",
  "premium-boutique-hotel-collection",
  "premium-wedding-planning-studio",
  "premium-flexible-coworking-space",
  "premium-product-designer-portfolio",
  "premium-photography-portfolio",
  "premium-architecture-practice",
  "premium-developer-portfolio",
  "premium-independent-creative-agency",
  "premium-creator-media-kit",
  "premium-podcast-network",
  "premium-editorial-magazine",
  "premium-research-insights-journal",
  "premium-online-learning-academy",
  "premium-product-conference",
  "premium-curated-travel-journal",
  "premium-nonprofit-impact-giving",
  "premium-personal-wealth-dashboard",
  "premium-b2b-saas-launch",
] as const;

export type TemplateDesignId = (typeof TEMPLATE_DESIGN_IDS)[number];
export type TemplateSection =
  | "evidence"
  | "capabilities"
  | "showcase"
  | "workflow"
  | "questions";
export type TemplateInteraction =
  | "search"
  | "filter"
  | "switch"
  | "compare"
  | "save"
  | "quantity"
  | "range"
  | "calendar"
  | "tabs"
  | "accordion"
  | "bookmark"
  | "sort"
  | "note"
  | "timeline"
  | "view";

export interface TemplateDesignProfile {
  id: TemplateDesignId;
  index: number;
  hero: string;
  navigation: string;
  typography: string;
  sectionOrder: readonly TemplateSection[];
  interactions: readonly [TemplateInteraction, TemplateInteraction];
  contentWidth: number;
  sectionGap: number;
  radius: number;
  density: number;
  hue: number;
}

const heroLayouts = [
  "split-story",
  "visual-first",
  "centered-poster",
  "editorial-rail",
  "overlapping-panels",
  "full-bleed",
  "asymmetric-grid",
  "compact-console",
  "wide-masthead",
  "vertical-stack",
] as const;

const navigationLayouts = [
  "quiet-topline",
  "floating-island",
  "left-rail",
  "centered-masthead",
  "split-brand",
  "utility-bar",
  "editorial-index",
  "dark-console",
  "compact-tabs",
  "wordmark-led",
] as const;

const typefaces = [
  'Inter, "Segoe UI", sans-serif',
  'Georgia, "Times New Roman", serif',
  '"Trebuchet MS", Arial, sans-serif',
  '"Courier New", monospace',
  'Verdana, Geneva, sans-serif',
  '"Palatino Linotype", Palatino, serif',
  'Arial, Helvetica, sans-serif',
  '"Lucida Sans Unicode", "Lucida Grande", sans-serif',
  'system-ui, sans-serif',
  '"Franklin Gothic Medium", Arial, sans-serif',
] as const;

const firstInteractions: readonly TemplateInteraction[] = [
  "search",
  "filter",
  "switch",
  "compare",
  "save",
  "quantity",
  "range",
  "calendar",
  "tabs",
  "accordion",
];

const secondInteractions: readonly TemplateInteraction[] = [
  "bookmark",
  "sort",
  "note",
  "timeline",
  "view",
];

const sectionKinds: readonly TemplateSection[] = [
  "evidence",
  "capabilities",
  "showcase",
  "workflow",
  "questions",
];

function factorial(value: number) {
  let result = 1;
  for (let factor = 2; factor <= value; factor += 1) result *= factor;
  return result;
}

function sectionOrderAt(index: number): TemplateSection[] {
  const remaining = [...sectionKinds];
  const order: TemplateSection[] = [];
  let rank = index;

  for (let position = remaining.length - 1; position >= 0; position -= 1) {
    const blockSize = factorial(position);
    const choice = Math.floor(rank / blockSize);
    rank %= blockSize;
    order.push(remaining.splice(choice, 1)[0]);
  }

  return order;
}

export function findTemplateDesignProfile(id: string): TemplateDesignProfile | undefined {
  const index = TEMPLATE_DESIGN_IDS.indexOf(id as TemplateDesignId);
  if (index < 0) return undefined;

  return {
    id: TEMPLATE_DESIGN_IDS[index],
    index,
    hero: heroLayouts[index % heroLayouts.length],
    navigation: navigationLayouts[Math.floor(index / 5) % navigationLayouts.length],
    typography: typefaces[index % typefaces.length],
    sectionOrder: sectionOrderAt(index),
    interactions: [
      firstInteractions[index % firstInteractions.length],
      secondInteractions[Math.floor(index / firstInteractions.length)],
    ],
    contentWidth: 980 + ((index * 47) % 281),
    sectionGap: 58 + ((index * 17) % 49),
    radius: [0, 5, 10, 16, 24][index % 5],
    density: 0.88 + (index % 7) * 0.04,
    hue: (index * 137.508) % 360,
  };
}

export function getTemplateDesignProfile(id: TemplateDesignId | string): TemplateDesignProfile {
  const profile = findTemplateDesignProfile(id);
  if (!profile) throw new Error(`Missing unique design profile for template "${id}"`);
  return profile;
}

export function templateDesignCss(profile: TemplateDesignProfile) {
  const leftColumn = (0.82 + ((profile.index * 7) % 9) * 0.1).toFixed(2);
  const rightColumn = (2 - Number(leftColumn)).toFixed(2);
  const horizontalInset = 20 + ((profile.index * 11) % 25);
  const featureColumns = 2 + (profile.index % 2);
  const showcaseColumns = 1 + (profile.index % 3);
  const visualRadius = [0, 8, 18, 30, 48][profile.index % 5];
  const compositionRules: Record<string, string> = {
    "split-story": `.hero[data-composition="split-story"]{align-items:center}`,
    "visual-first": `.hero[data-composition="visual-first"] .hero-visual{order:-1}`,
    "centered-poster": `.hero[data-composition="centered-poster"]{grid-template-columns:1fr;text-align:center}.hero[data-composition="centered-poster"] .hero-copy,.hero[data-composition="centered-poster"] .hero-visual{width:min(100%,900px);margin-inline:auto}.hero[data-composition="centered-poster"] .hero-actions,.hero[data-composition="centered-poster"] .trust-line{justify-content:center}`,
    "editorial-rail": `.hero[data-composition="editorial-rail"]{grid-template-columns:minmax(220px,.65fr) minmax(0,1.35fr);align-items:start}.hero[data-composition="editorial-rail"] .hero-copy{padding-top:32px}`,
    "overlapping-panels": `.hero[data-composition="overlapping-panels"]{align-items:start}.hero[data-composition="overlapping-panels"] .hero-visual{margin-top:48px;transform:translateX(-22px)}`,
    "full-bleed": `.hero[data-composition="full-bleed"]{position:relative;grid-template-columns:1fr;min-height:560px;align-items:center}.hero[data-composition="full-bleed"] .hero-visual{position:absolute;inset:20px 0 0 22%;opacity:.82}.hero[data-composition="full-bleed"] .hero-copy{position:relative;z-index:1;max-width:72%;padding:28px;border-radius:var(--radius);background:color-mix(in srgb,var(--paper) 91%,transparent)}`,
    "asymmetric-grid": `.hero[data-composition="asymmetric-grid"]{grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);align-items:end}.hero[data-composition="asymmetric-grid"] .hero-visual{border-radius:0 56px 0 56px}`,
    "compact-console": `.hero[data-composition="compact-console"]{grid-template-columns:minmax(0,1.24fr) minmax(320px,.76fr);gap:28px;padding-block:54px}.hero[data-composition="compact-console"] .hero-copy{padding:24px;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}`,
    "wide-masthead": `.hero[data-composition="wide-masthead"]{grid-template-columns:1fr;text-align:center}.hero[data-composition="wide-masthead"] .hero-copy,.hero[data-composition="wide-masthead"] .hero-visual{width:min(100%,960px);margin-inline:auto}.hero[data-composition="wide-masthead"] .hero-actions,.hero[data-composition="wide-masthead"] .trust-line{justify-content:center}`,
    "vertical-stack": `.hero[data-composition="vertical-stack"]{grid-template-columns:1fr;align-items:start}.hero[data-composition="vertical-stack"] .hero-copy{max-width:820px}.hero[data-composition="vertical-stack"] .hero-visual{width:100%}`,
  };
  const navigationRules: Record<string, string> = {
    "quiet-topline": `.topbar[data-navigation="quiet-topline"]{background:var(--paper)}`,
    "floating-island": `.topbar[data-navigation="floating-island"]{top:12px;width:min(var(--design-width),calc(100% - 32px));margin-inline:auto;border:1px solid var(--line);border-radius:var(--radius);background:color-mix(in srgb,var(--paper) 92%,transparent);box-shadow:0 12px 34px #17211f12}`,
    "left-rail": `.topbar[data-navigation="left-rail"]{position:fixed;inset:0 auto 0 0;width:210px;border-right:1px solid var(--line);border-bottom:0;background:var(--surface)}.topbar[data-navigation="left-rail"] .nav{width:100%;height:100%;align-items:flex-start;flex-direction:column;justify-content:flex-start;padding:28px 20px}.topbar[data-navigation="left-rail"] .nav-links{align-items:flex-start;flex-direction:column;gap:14px}.topbar[data-navigation="left-rail"]~main{margin-left:210px}`,
    "centered-masthead": `.topbar[data-navigation="centered-masthead"] .nav{justify-content:center;flex-wrap:wrap}.topbar[data-navigation="centered-masthead"] .brand{margin-inline:auto}.topbar[data-navigation="centered-masthead"] .nav-links{justify-content:center}`,
    "split-brand": `.topbar[data-navigation="split-brand"] .nav{justify-content:flex-start}.topbar[data-navigation="split-brand"] .nav-links{margin-left:auto}`,
    "utility-bar": `.topbar[data-navigation="utility-bar"] .nav{height:58px}.topbar[data-navigation="utility-bar"] .nav-links{gap:14px;font-size:.78rem}`,
    "editorial-index": `.topbar[data-navigation="editorial-index"]{border-bottom:2px solid var(--ink)}.topbar[data-navigation="editorial-index"] .brand{font-family:Georgia,serif;font-size:1.2rem}`,
    "dark-console": `.topbar[data-navigation="dark-console"]{background:#17211f;border-color:#26352e}.topbar[data-navigation="dark-console"] .brand,.topbar[data-navigation="dark-console"] .nav-links{color:#f4f6f2}`,
    "compact-tabs": `.topbar[data-navigation="compact-tabs"] .nav{height:62px}.topbar[data-navigation="compact-tabs"] .nav-links a{padding:7px 10px;border:1px solid var(--line);border-radius:999px}`,
    "wordmark-led": `.topbar[data-navigation="wordmark-led"] .brand{font-size:1.25rem;letter-spacing:-.06em}.topbar[data-navigation="wordmark-led"] .nav-links{gap:19px}`,
  };
  const standaloneNavigationRules: Record<string, string> = {
    "quiet-topline": `.nav[data-navigation="quiet-topline"]{background:var(--paper)}`,
    "floating-island": `.nav[data-navigation="floating-island"]{height:auto;margin-top:12px;padding:13px 18px;border:1px solid var(--line);border-radius:var(--design-radius);background:var(--surface);box-shadow:0 12px 34px #17211f12}`,
    "left-rail": `.nav[data-navigation="left-rail"]{position:fixed;inset:0 auto 0 0;z-index:5;width:210px;height:100vh;align-items:flex-start;flex-direction:column;justify-content:flex-start;padding:28px 20px;background:var(--surface)}.nav[data-navigation="left-rail"] .nav-links{align-items:flex-start;flex-direction:column}.nav[data-navigation="left-rail"]~main{margin-left:210px}`,
    "centered-masthead": `.nav[data-navigation="centered-masthead"]{justify-content:center;flex-wrap:wrap}.nav[data-navigation="centered-masthead"] .brand{margin-inline:auto}.nav[data-navigation="centered-masthead"] .nav-links{justify-content:center}`,
    "split-brand": `.nav[data-navigation="split-brand"] .nav-links{margin-left:auto}`,
    "utility-bar": `.nav[data-navigation="utility-bar"]{height:58px}.nav[data-navigation="utility-bar"] .nav-links{gap:14px;font-size:.78rem}`,
    "editorial-index": `.nav[data-navigation="editorial-index"]{border-bottom:2px solid var(--ink)}.nav[data-navigation="editorial-index"] .brand{font-family:Georgia,serif;font-size:1.2rem}`,
    "dark-console": `.nav[data-navigation="dark-console"]{background:#17211f;color:#f4f6f2}.nav[data-navigation="dark-console"] .nav-links{color:#f4f6f2}`,
    "compact-tabs": `.nav[data-navigation="compact-tabs"]{height:62px}.nav[data-navigation="compact-tabs"] .nav-links a{padding:7px 10px;border:1px solid var(--line);border-radius:999px}`,
    "wordmark-led": `.nav[data-navigation="wordmark-led"] .brand{font-size:1.25rem;letter-spacing:-.06em}.nav[data-navigation="wordmark-led"] .nav-links{gap:19px}`,
  };

  return `
    :root{--design-font:${profile.typography};--design-width:${profile.contentWidth}px;--design-radius:${profile.radius}px}
    body[data-design="${profile.index}"] .shell{width:min(var(--design-width),calc(100% - ${horizontalInset * 2}px))}
    body[data-design="${profile.index}"]{font-family:var(--design-font);letter-spacing:${((profile.index % 7) - 3) * 0.002}em}
    body[data-design="${profile.index}"] .hero{grid-template-columns:minmax(0,${leftColumn}fr) minmax(0,${rightColumn}fr);gap:${24 + ((profile.index * 13) % 45)}px}
    body[data-design="${profile.index}"] .section{padding-block:${Math.round(profile.sectionGap * profile.density)}px}
    body[data-design="${profile.index}"] .feature-card,body[data-design="${profile.index}"] .feature,body[data-design="${profile.index}"] .detail,body[data-design="${profile.index}"] .showcase-card,body[data-design="${profile.index}"] .quote-card,body[data-design="${profile.index}"] .contact{border-radius:var(--design-radius)}
    body[data-design="${profile.index}"] .hero-visual{border-radius:${visualRadius}px}
    body[data-design="${profile.index}"] .feature-grid,body[data-design="${profile.index}"] .features{grid-template-columns:repeat(${featureColumns},minmax(0,1fr))}
    body[data-design="${profile.index}"] .showcase-grid{grid-template-columns:repeat(${showcaseColumns},minmax(0,1fr))}
    body[data-design="${profile.index}"] .details{grid-template-columns:repeat(${showcaseColumns},minmax(0,1fr))}
    body[data-design="${profile.index}"] .kpi-grid{grid-template-columns:repeat(${featureColumns},minmax(0,1fr))}
    body[data-design="${profile.index}"] .store-grid{grid-template-columns:repeat(${showcaseColumns},minmax(0,1fr))}
    body[data-design="${profile.index}"] .showcase-section{background:color-mix(in srgb,var(--wash) ${Math.round(34 + profile.density * 24)}%,var(--paper))}
    ${compositionRules[profile.hero]}
    ${navigationRules[profile.navigation]}
    ${standaloneNavigationRules[profile.navigation]}
    body[data-design="${profile.index}"] .topbar[data-navigation="left-rail"]~main{width:calc(100% - 250px);margin-left:230px}
    body[data-design="${profile.index}"] .nav[data-navigation="left-rail"]~main{width:calc(100% - 250px);margin-left:230px}
    @media(max-width:900px){body[data-design="${profile.index}"] .shell{width:min(100% - 32px,760px)}body[data-design="${profile.index}"] .hero{grid-template-columns:1fr;gap:24px}body[data-design="${profile.index}"] .hero-visual{position:relative;inset:auto;order:initial;transform:none;max-width:760px;margin:0 auto}body[data-design="${profile.index}"] .hero-copy{max-width:760px;margin-inline:0;text-align:left}body[data-design="${profile.index}"] .hero-actions,body[data-design="${profile.index}"] .trust-line{justify-content:flex-start}body[data-design="${profile.index}"] .topbar[data-navigation="left-rail"]{position:sticky;inset:auto;width:auto;height:auto;border-right:0;border-bottom:1px solid var(--line)}body[data-design="${profile.index}"] .topbar[data-navigation="left-rail"] .nav{height:68px;align-items:center;flex-direction:row;padding:0 20px}body[data-design="${profile.index}"] .topbar[data-navigation="left-rail"] .nav-links{align-items:center;flex-direction:row}body[data-design="${profile.index}"] .topbar[data-navigation="left-rail"]~main,body[data-design="${profile.index}"] .nav[data-navigation="left-rail"]~main{margin-left:auto}}
    @media(max-width:900px){body[data-design="${profile.index}"] .topbar[data-navigation="left-rail"]~main,body[data-design="${profile.index}"] .nav[data-navigation="left-rail"]~main{width:min(100% - 32px,760px);margin-left:auto}}
    @media(max-width:760px){body[data-design="${profile.index}"] .nav[data-navigation="left-rail"]{position:relative;inset:auto;width:auto;height:64px;align-items:center;flex-direction:row;padding:0 12px}body[data-design="${profile.index}"] .nav[data-navigation="left-rail"] .nav-links{align-items:stretch;flex-direction:column}}
  `;
}
