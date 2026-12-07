import type { TemplateMetadata } from "@/data/templates";
import {
  TEMPLATE_DESIGN_IDS,
  findTemplateDesignProfile,
  getTemplateDesignProfile,
} from "@/data/templateDesignProfiles";

function hash(value: string) {
  let result = 0;
  for (const character of value) result = (result * 31 + character.charCodeAt(0)) >>> 0;
  return result;
}

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  })[character]!);
}

function colorSet(hue: number) {
  return {
    ink: `hsl(${(hue + 172) % 360} 18% 15%)`,
    muted: `hsl(${(hue + 172) % 360} 10% 47%)`,
    accent: `hsl(${hue} 42% 42%)`,
    wash: `hsl(${hue} 38% 92%)`,
    paper: `hsl(${hue} 20% 97%)`,
  };
}

function renderLines(x: number, y: number, widths: number[], fill: string, opacity = 0.2) {
  return widths.map((width, index) =>
    `<rect x="${x}" y="${y + index * 12}" width="${width}" height="5" rx="2.5" fill="${fill}" opacity="${opacity}"/>`,
  ).join("");
}

function renderHero(profile: ReturnType<typeof getTemplateDesignProfile>, title: string, palette: ReturnType<typeof colorSet>) {
  const titleText = escapeXml(title.length > 23 ? `${title.slice(0, 21)}…` : title);
  const titleBlock = (x: number, y: number, size = 17) =>
    `<text x="${x}" y="${y}" fill="${palette.ink}" font-family="Arial,sans-serif" font-size="${size}" font-weight="700">${titleText}</text>`;
  const previewCard = (x: number, y: number, width: number, height: number, radius = 12) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="#fff" stroke="#e8ebe7"/>`;
  const accentPanel = (x: number, y: number, width: number, height: number, radius = 12) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${palette.accent}"/>`;
  const x = 56 + (profile.index % 4) * 3;

  switch (profile.hero) {
    case "split-story":
      return `${titleBlock(x, 138)}${renderLines(x, 153, [132, 108, 121], palette.muted)}${accentPanel(x, 201, 74, 20, 7)}${previewCard(384, 101, 254, 141)}<rect x="399" y="117" width="93" height="109" rx="8" fill="${palette.wash}"/><circle cx="451" cy="169" r="29" fill="${palette.accent}" opacity=".28"/>${renderLines(506, 127, [110, 82, 98], palette.ink, 0.3)}${previewCard(506, 181, 112, 43, 7)}`;
    case "visual-first":
      return `${previewCard(374, 99, 264, 145)}<rect x="389" y="114" width="112" height="115" rx="8" fill="${palette.wash}"/><path d="M398 211l38-43 26 20 24-35 15 18" fill="none" stroke="${palette.accent}" stroke-width="4"/>${titleBlock(56, 144, 15)}${renderLines(56, 158, [116, 102, 124], palette.muted)}${accentPanel(56, 208, 74, 19, 7)}`;
    case "centered-poster":
      return `${titleBlock(206, 132, 18)}${renderLines(242, 148, [206, 170], palette.muted)}${accentPanel(309, 179, 84, 20, 8)}${previewCard(190, 211, 340, 66)}<rect x="205" y="224" width="75" height="40" rx="6" fill="${palette.wash}"/><rect x="291" y="224" width="75" height="40" rx="6" fill="${palette.accent}" opacity=".35"/><rect x="377" y="224" width="137" height="40" rx="6" fill="${palette.wash}"/>`;
    case "editorial-rail":
      return `${previewCard(382, 100, 256, 150)}<rect x="396" y="113" width="86" height="123" rx="6" fill="${palette.ink}"/><circle cx="439" cy="171" r="25" fill="${palette.accent}" opacity=".65"/>${titleBlock(56, 133, 15)}${renderLines(56, 148, [96, 114, 88, 104], palette.muted)}${accentPanel(56, 209, 81, 19, 7)}${renderLines(497, 122, [116, 81, 102], palette.ink, 0.32)}`;
    case "overlapping-panels":
      return `${titleBlock(56, 138)}${renderLines(56, 153, [133, 96, 121], palette.muted)}${accentPanel(56, 201, 77, 20, 7)}${previewCard(367, 108, 234, 133)}<rect x="384" y="124" width="91" height="101" rx="8" fill="${palette.wash}"/><circle cx="429" cy="172" r="25" fill="${palette.accent}" opacity=".4"/>${previewCard(493, 149, 139, 94, 8)}${renderLines(507, 166, [104, 78, 91], palette.ink, 0.28)}`;
    case "full-bleed":
      return `${accentPanel(54, 96, 582, 166, 14)}<circle cx="533" cy="175" r="76" fill="${palette.wash}" opacity=".46"/>${titleBlock(78, 145, 19)}<text x="78" y="164" fill="#fff" font-family="Arial,sans-serif" font-size="8">A DISTINCTIVE FEATURE, SHOWN IN CONTEXT</text><rect x="78" y="182" width="152" height="5" rx="2.5" fill="#ffffffa0"/><rect x="78" y="194" width="116" height="5" rx="2.5" fill="#ffffff80"/>${previewCard(78, 214, 81, 24, 7)}`;
    case "asymmetric-grid":
      return `${titleBlock(56, 137, 16)}${renderLines(56, 151, [123, 108, 91], palette.muted)}${accentPanel(56, 202, 71, 20, 7)}${previewCard(370, 99, 270, 160)}<rect x="384" y="113" width="143" height="132" rx="8" fill="${palette.wash}"/><rect x="536" y="113" width="90" height="61" rx="8" fill="${palette.accent}" opacity=".35"/><rect x="536" y="184" width="90" height="61" rx="8" fill="${palette.ink}" opacity=".14"/>`;
    case "compact-console":
      return `${titleBlock(56, 132, 16)}${renderLines(56, 146, [151, 127], palette.muted)}${previewCard(56, 183, 166, 73)}${renderLines(70, 199, [112, 86, 101], palette.ink, 0.28)}${previewCard(390, 98, 248, 160)}<rect x="404" y="113" width="220" height="37" rx="6" fill="${palette.wash}"/>${[0, 1, 2].map((item) => `<rect x="${404 + item * 72}" y="161" width="66" height="35" rx="6" fill="${item === 1 ? palette.accent : palette.wash}" opacity="${item === 1 ? ".48" : "1"}"/>`).join("")}${renderLines(405, 210, [190, 145, 170], palette.muted)}`;
    case "wide-masthead":
      return `${titleBlock(195, 129, 18)}${renderLines(245, 145, [205, 178], palette.muted)}${accentPanel(316, 176, 82, 19, 8)}${previewCard(56, 210, 582, 58)}<rect x="70" y="222" width="123" height="34" rx="5" fill="${palette.wash}"/><rect x="202" y="222" width="123" height="34" rx="5" fill="${palette.accent}" opacity=".25"/><rect x="334" y="222" width="123" height="34" rx="5" fill="${palette.ink}" opacity=".12"/><rect x="466" y="222" width="157" height="34" rx="5" fill="${palette.wash}"/>`;
    case "vertical-stack":
      return `${titleBlock(56, 126, 16)}${renderLines(56, 140, [151, 129, 104], palette.muted)}${accentPanel(56, 193, 81, 20, 7)}${previewCard(56, 225, 582, 51)}<rect x="72" y="236" width="95" height="28" rx="5" fill="${palette.wash}"/><rect x="178" y="236" width="95" height="28" rx="5" fill="${palette.accent}" opacity=".3"/><rect x="284" y="236" width="95" height="28" rx="5" fill="${palette.ink}" opacity=".12"/><rect x="390" y="236" width="230" height="28" rx="5" fill="${palette.wash}"/>`;
  }
}

function renderSection(section: string, x: number, y: number, palette: ReturnType<typeof colorSet>, index: number) {
  const width = 168 + ((index * 19) % 36);
  const height = 55 + ((index * 13) % 22);
  const fill = index % 2 === 0 ? "#fff" : palette.wash;
  const heading = section.toUpperCase();
  const header = `<text x="${x + 10}" y="${y + 14}" fill="${palette.accent}" font-family="Arial,sans-serif" font-size="5.5" font-weight="700" letter-spacing=".5">${heading}</text>`;
  if (section === "evidence") {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7" fill="${fill}" stroke="#e8ebe7"/>${header}${[0, 1, 2].map((item) => `<rect x="${x + 10 + item * 47}" y="${y + 24}" width="39" height="25" rx="4" fill="${item === index % 3 ? palette.accent : palette.wash}" opacity="${item === index % 3 ? ".48" : "1"}"/>`).join("")}`;
  }
  if (section === "capabilities") {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7" fill="${fill}" stroke="#e8ebe7"/>${header}${renderLines(x + 10, y + 26, [width - 32, width - 49], palette.ink, 0.22)}`;
  }
  if (section === "showcase") {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7" fill="${fill}" stroke="#e8ebe7"/>${header}<rect x="${x + 10}" y="${y + 22}" width="${width - 20}" height="${height - 31}" rx="4" fill="${palette.accent}" opacity=".22"/>`;
  }
  if (section === "workflow") {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7" fill="${fill}" stroke="#e8ebe7"/>${header}<path d="M${x + 16} ${y + 37}h${width - 32}" stroke="${palette.accent}" stroke-width="2"/>${[0, 1, 2].map((item) => `<circle cx="${x + 20 + item * ((width - 40) / 2)}" cy="${y + 37}" r="4" fill="${palette.accent}"/>`).join("")}`;
  }
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="7" fill="${fill}" stroke="#e8ebe7"/>${header}${renderLines(x + 10, y + 26, [width - 42, width - 28], palette.muted, 0.23)}`;
}

function renderPageLayout(profile: ReturnType<typeof getTemplateDesignProfile>, title: string, category: string, palette: ReturnType<typeof colorSet>) {
  const orderedSections = profile.sectionOrder.slice(0, 3);
  const sectionMarkup = orderedSections.map((section, index) =>
    renderSection(section, 56 + index * 194, 302 + (index === 1 ? profile.index % 7 : 0), palette, profile.index + index),
  ).join("");
  return `<g data-preview-family="${escapeXml(category)}" data-preview-hero="${profile.hero}" data-preview-flow="${profile.sectionOrder.join(",")}">${renderHero(profile, title, palette)}${sectionMarkup}</g>`;
}

export function templatePreviewDataUrl(template: Pick<TemplateMetadata, "id" | "name" | "category" | "previewVariant">) {
  const seed = hash(template.id);
  const variant = template.previewVariant ?? seed % TEMPLATE_DESIGN_IDS.length;
  const profile = findTemplateDesignProfile(template.id)
    ?? getTemplateDesignProfile(TEMPLATE_DESIGN_IDS[variant % TEMPLATE_DESIGN_IDS.length]);
  const palette = colorSet(profile.hue);
  const category = escapeXml(template.category.toUpperCase());
  const pageLayout = renderPageLayout(profile, template.name, template.category.toLowerCase(), palette);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="480" viewBox="0 0 720 480" data-preview-layout="${profile.index}">
    <rect width="720" height="480" fill="${palette.paper}"/>
    <rect x="28" y="25" width="664" height="430" rx="18" fill="#fff" stroke="#e5e9e4"/>
    <path d="M28 75h664" stroke="#e8ebe7"/>
    <circle cx="53" cy="50" r="7" fill="${palette.accent}"/>
    <rect x="69" y="45" width="95" height="10" rx="5" fill="${palette.ink}" opacity=".78"/>
    <rect x="548" y="43" width="50" height="13" rx="6.5" fill="${palette.wash}"/>
    <rect x="608" y="41" width="62" height="18" rx="7" fill="${palette.accent}"/>
    <text x="56" y="92" fill="${palette.accent}" font-family="Arial,sans-serif" font-size="6.5" font-weight="700" letter-spacing="1">${category}</text>
    ${pageLayout}
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
