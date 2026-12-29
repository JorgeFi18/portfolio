import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyCard } from "@/components/case-study/card";
import { Breadcrumb } from "@/components/case-study/hero";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { RevealObserver } from "@/components/reveal-observer";
import { visibleCaseStudies } from "@/content/case-studies";
import { dictionaries } from "@/content/copy";
import { isLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/page-metadata";

const path = "/case-studies";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang) || visibleCaseStudies().length === 0) return {};
  const labels = dictionaries[lang].caseStudies;

  return pageMetadata({
    locale: lang,
    path,
    title: labels.title,
    description: labels.metaDescription,
    // The site card: the listing has no image of its own.
    image: `/${lang}/opengraph-image`,
  });
}

export default async function CaseStudiesPage({ params }: Props) {
  const { lang } = await params;
  const studies = visibleCaseStudies();
  if (!isLocale(lang) || studies.length === 0) notFound();
  const copy = dictionaries[lang];

  return (
    <>
      <Header copy={copy} locale={lang} path={path} />
      <main id={copy.sections.main} className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <Breadcrumb copy={copy} locale={lang} />
        <span className="mt-10 mb-6 block h-0.5 w-10 bg-accent" aria-hidden="true" />
        <h1 className="font-serif text-4xl tracking-tight text-ink md:text-6xl">{copy.caseStudies.title}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">{copy.caseStudies.intro}</p>
        <div className="mt-12">
          {studies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} copy={copy} locale={lang} headingLevel="h2" />
          ))}
        </div>
      </main>
      <Contact copy={copy} />
      <RevealObserver />
    </>
  );
}
