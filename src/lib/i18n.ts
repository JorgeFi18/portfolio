import { dictionaries } from "@/content/copy";
import { visibleCaseStudies } from "@/content/case-studies";
import type { Locale } from "@/lib/locale";

const sectionKeys = [
  "main",
  "hero",
  "experience",
  "projects",
  "code",
  "skills",
  "community",
  "scope",
  "contact",
] as const;

export function sectionAnchors(locale: Locale) {
  const sections = dictionaries[locale].sections;
  return sectionKeys.map((key) => sections[key]);
}

// Header links. Outside the homepage they need its path in front of the anchor.
export function navItems(locale: Locale, onHome: boolean) {
  const copy = dictionaries[locale];
  const hasCaseStudies = visibleCaseStudies().length > 0;

  return copy.nav.map((item) => ({
    href: onHome ? item.href : `/${locale}${item.href}`,
    label:
      hasCaseStudies && item.href === `#${copy.sections.projects}` ? copy.caseStudies.navLabel : item.label,
  }));
}
