import type { MetadataRoute } from "next";
import { visibleCaseStudies } from "@/content/case-studies";
import { locales } from "@/lib/locale";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const studies = visibleCaseStudies();
  const paths = [
    "",
    ...(studies.length > 0 ? ["/case-studies"] : []),
    ...studies.map((study) => `/case-studies/${study.slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = {
      es: `${base}/es${path}`,
      en: `${base}/en${path}`,
      "x-default": `${base}/es${path}`,
    };

    return locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: locale === "es" && path === "" ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
