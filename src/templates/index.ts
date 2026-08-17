import { TemplateDefinition } from "./types";
import { LuxuryEditorialHome } from "./luxury-editorial/LuxuryEditorialHome";
import { LUXURY_EDITORIAL_SECTIONS } from "./luxury-editorial/sections";

export * from "./types";
export { LuxuryEditorialHome } from "./luxury-editorial/LuxuryEditorialHome";

export const TEMPLATE_REGISTRY: Record<string, TemplateDefinition> = {
  "luxury-editorial": {
    id: "luxury-editorial",
    name: "Luxury Editorial",
    description: "Opulent haute couture storytelling layout with generous whitespace, serif headings, and high-impact visual banners.",
    defaultSections: LUXURY_EDITORIAL_SECTIONS,
    Component: LuxuryEditorialHome,
  },
};

export function getTemplate(templateId?: string): TemplateDefinition {
  if (!templateId) return TEMPLATE_REGISTRY["luxury-editorial"];
  return TEMPLATE_REGISTRY[templateId] || TEMPLATE_REGISTRY["luxury-editorial"];
}
