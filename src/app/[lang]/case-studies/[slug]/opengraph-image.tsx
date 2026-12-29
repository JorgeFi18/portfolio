import { notFound } from "next/navigation";
import { getCaseStudy } from "@/content/case-studies";
import { profile } from "@/content/profile";
import { isLocale } from "@/lib/locale";
import { OgCard, contentType, size } from "@/lib/og-card";

export const alt = "Jorge Figueroa";
export { contentType, size };

export default async function CaseStudyImage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const study = getCaseStudy(slug);
  if (!isLocale(lang) || !study) notFound();
  const content = study.content[lang];

  return OgCard({
    role: [study.company, content.domain].filter(Boolean).join(" · "),
    title: content.title,
    tagline: profile.name,
  });
}
