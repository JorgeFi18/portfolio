import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Copy } from "@/content/copy";
import { adjacentCaseStudies, caseStudyPath, relatedCaseStudies } from "@/content/case-studies";
import type { CaseStudy } from "@/content/case-studies/types";
import type { Locale } from "@/lib/locale";

type Props = { study: CaseStudy; copy: Copy; locale: Locale };

export function RelatedCaseStudies({ study, copy, locale }: Props) {
  const related = relatedCaseStudies(study);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related" className="border-t border-line py-10">
      <h2 id="related" className="font-serif text-2xl tracking-tight text-ink">
        {copy.caseStudies.related}
      </h2>
      <ul className="mt-5 grid gap-6 md:grid-cols-2">
        {related.map((item) => (
          <li key={item.slug}>
            <a
              href={caseStudyPath(locale, item.slug)}
              className="text-lg text-ink underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
            >
              {item.content[locale].title}
            </a>
            <p className="mt-1 text-sm text-muted">{item.content[locale].domain}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CaseStudyPagination({ study, copy, locale }: Props) {
  const { previous, next } = adjacentCaseStudies(study.slug);
  if (!previous && !next) return null;
  const linkClass = "group flex flex-col gap-1 border border-line p-5 transition-colors hover:border-accent hover:bg-blush";

  return (
    <nav aria-label={copy.caseStudies.pagination} className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
      {previous ? (
        <a href={caseStudyPath(locale, previous.slug)} rel="prev" className={linkClass}>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {copy.caseStudies.previous}
          </span>
          <span className="font-serif text-xl text-ink">{previous.content[locale].title}</span>
        </a>
      ) : null}
      {next ? (
        <a
          href={caseStudyPath(locale, next.slug)}
          rel="next"
          className={`${linkClass} sm:col-start-2 sm:items-end sm:text-right`}
        >
          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
            {copy.caseStudies.next}
            <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="font-serif text-xl text-ink">{next.content[locale].title}</span>
        </a>
      ) : null}
    </nav>
  );
}
