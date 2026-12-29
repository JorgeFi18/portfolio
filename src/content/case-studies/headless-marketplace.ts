import { headlessMarketplaceEn } from "@/content/case-studies/headless-marketplace.en";
import { headlessMarketplaceEs } from "@/content/case-studies/headless-marketplace.es";
import type { CaseStudy } from "@/content/case-studies/types";

export const headlessMarketplace: CaseStudy = {
  slug: "headless-marketplace",
  status: "published",
  publishedAt: "2026-12-29",
  featured: true,
  classification: "production",
  company: "ITTI",
  product: "Umarket",
  technologies: [
    "Next.js",
    "TypeScript",
    "Node.js",
    "Go",
    "AWS EKS",
    "SNS + SQS",
    "PostgreSQL",
    "Algolia",
    "New Relic",
  ],
  content: { es: headlessMarketplaceEs, en: headlessMarketplaceEn },
};
