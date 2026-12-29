import { microfrontendMigrationEn } from "@/content/case-studies/microfrontend-migration.en";
import { microfrontendMigrationEs } from "@/content/case-studies/microfrontend-migration.es";
import type { CaseStudy } from "@/content/case-studies/types";

export const microfrontendMigration: CaseStudy = {
  slug: "microfrontend-migration",
  status: "published",
  publishedAt: "2026-12-29",
  featured: true,
  classification: "production",
  company: "Cliengo",
  product: "Cliengo Hub",
  technologies: [
    "React",
    "TypeScript",
    "Module Federation",
    "Webpack",
    "AWS Amplify",
    "Zustand",
    "React Query",
    "MUI",
    "LaunchDarkly",
    "AngularJS",
  ],
  content: { es: microfrontendMigrationEs, en: microfrontendMigrationEn },
};
