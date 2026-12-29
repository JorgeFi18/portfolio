import { aiCopilotEn } from "@/content/case-studies/ai-copilot.en";
import { aiCopilotEs } from "@/content/case-studies/ai-copilot.es";
import type { CaseStudy } from "@/content/case-studies/types";

export const aiCopilot: CaseStudy = {
  slug: "ai-copilot",
  status: "published",
  publishedAt: "2026-12-28",
  featured: true,
  classification: "production",
  company: "Cliengo",
  technologies: [
    "TypeScript",
    "Node.js",
    "AWS Lambda",
    "API Gateway",
    "Vercel AI SDK",
    "OpenAI",
    "Gemini",
    "New Relic",
    "Amplitude",
  ],
  content: { es: aiCopilotEs, en: aiCopilotEn },
};
