import { aiCopilot } from "@/content/case-studies/ai-copilot";
import { headlessMarketplace } from "@/content/case-studies/headless-marketplace";
import { microfrontendMigration } from "@/content/case-studies/microfrontend-migration";
import type { CaseStudy } from "@/content/case-studies/types";
import type { Locale } from "@/lib/locale";

// Display order: listing, homepage, and previous/next links follow it.
const registry: CaseStudy[] = [aiCopilot, headlessMarketplace, microfrontendMigration];

const showDrafts = process.env.NODE_ENV === "development";

// Every page, link, share image, and sitemap entry must read case studies through
// these functions. They are what keeps drafts out of production.
export function visibleCaseStudies() {
  return registry.filter((study) => study.status === "published" || showDrafts);
}

export function getCaseStudy(slug: string) {
  return visibleCaseStudies().find((study) => study.slug === slug);
}

export function featuredCaseStudies() {
  return visibleCaseStudies().filter((study) => study.featured);
}

export function relatedCaseStudies(study: CaseStudy) {
  return (study.related ?? [])
    .map(getCaseStudy)
    .filter((item): item is CaseStudy => item !== undefined && item.slug !== study.slug);
}

export function adjacentCaseStudies(slug: string) {
  const studies = visibleCaseStudies();
  const index = studies.findIndex((study) => study.slug === slug);
  if (index < 0) return {};
  return { previous: studies[index - 1], next: studies[index + 1] };
}

// Link to these with a plain <a>, like the rest of the site. Under Cache Components,
// next/link keeps the previous page hidden in the DOM, and repeated section ids such as
// "results" would make in-page links scroll to the hidden copy.
export function caseStudyPath(locale: Locale, slug?: string) {
  return slug ? `/${locale}/case-studies/${slug}` : `/${locale}/case-studies`;
}
