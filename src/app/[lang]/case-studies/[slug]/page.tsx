import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyArticle } from "@/components/case-study/article";
import { CaseStudyHero } from "@/components/case-study/hero";
import { CaseStudyPagination, RelatedCaseStudies } from "@/components/case-study/pagination";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { RevealObserver } from "@/components/reveal-observer";
import { caseStudyPath, getCaseStudy, visibleCaseStudies } from "@/content/case-studies";
import { dictionaries } from "@/content/copy";
import { profile } from "@/content/profile";
import { isLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/page-metadata";
import { siteUrl } from "@/lib/site";

// Fully static: a slug that isn't published gets a real 404 instead of a 200 fallback page.
export const ensureStatic = "navigation";
// The whole page depends on the slug, so there is nothing useful to show before it.
export const instant = false;

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  const slugs = visibleCaseStudies().map(({ slug }) => ({ slug }));
  // Cache Components rejects an empty list. Until something is published, this
  // placeholder prerenders a 404 and nothing links to it.
  return slugs.length > 0 ? slugs : [{ slug: "none-published" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const study = getCaseStudy(slug);
  if (!isLocale(lang) || !study) return {};
  const content = study.content[lang];

  return pageMetadata({
    locale: lang,
    path: `/case-studies/${slug}`,
    title: content.seo?.title ?? content.title,
    description: content.seo?.description ?? content.description,
    type: "article",
    image: `${caseStudyPath(lang, slug)}/opengraph-image`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { lang, slug } = await params;
  const study = getCaseStudy(slug);
  if (!isLocale(lang) || !study) notFound();
  const copy = dictionaries[lang];
  const content = study.content[lang];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: content.title,
    description: content.description,
    inLanguage: lang,
    url: `${siteUrl()}${caseStudyPath(lang, slug)}`,
    author: { "@type": "Person", name: profile.name, url: `${siteUrl()}/${lang}` },
    keywords: study.technologies.join(", "),
    ...(study.publishedAt ? { datePublished: study.publishedAt } : {}),
    ...(study.updatedAt ? { dateModified: study.updatedAt } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header copy={copy} locale={lang} path={`/case-studies/${slug}`} />
      <main id={copy.sections.main} className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <article>
          <CaseStudyHero study={study} copy={copy} locale={lang} />
          <CaseStudyArticle content={content} copy={copy} />
        </article>
        <RelatedCaseStudies study={study} copy={copy} locale={lang} />
        <CaseStudyPagination study={study} copy={copy} locale={lang} />
      </main>
      <Contact copy={copy} />
      <RevealObserver />
    </>
  );
}
