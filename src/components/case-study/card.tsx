import { ArrowRight } from "lucide-react";
import type { Copy } from "@/content/copy";
import { caseStudyPath } from "@/content/case-studies";
import type { CaseStudy } from "@/content/case-studies/types";
import type { Locale } from "@/lib/locale";

const maxTechnologies = 5;

export function CaseStudyCard({
  study,
  copy,
  locale,
  headingLevel: Heading = "h3",
}: {
  study: CaseStudy;
  copy: Copy;
  locale: Locale;
  headingLevel?: "h2" | "h3";
}) {
  const content = study.content[locale];

  return (
    <article
      data-reveal
      className="group relative grid gap-4 border-t border-line py-10 md:grid-cols-[13rem_1fr] md:gap-12"
    >
      <div className="text-sm text-muted">
        <p className="font-medium text-ink">
          {study.company ?? copy.caseStudies.classification[study.classification]}
        </p>
        <p className="mt-1">{content.domain}</p>
        {study.status === "draft" ? <DraftLabel copy={copy} /> : null}
      </div>
      <div>
        <Heading className="font-serif text-3xl tracking-tight text-ink">
          <a
            href={caseStudyPath(locale, study.slug)}
            className="decoration-accent decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {content.title}
          </a>
        </Heading>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink">{content.description}</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{content.contribution}</p>
        {content.outcome ? (
          <p className="mt-4 max-w-2xl border-l-2 border-accent pl-4 leading-relaxed text-ink">
            <span className="font-medium">{copy.caseStudies.outcome}: </span>
            {content.outcome}
          </p>
        ) : null}
        <p className="mt-4 text-sm text-muted">
          <span className="sr-only">{copy.ui.technologies}: </span>
          {study.technologies.slice(0, maxTechnologies).join(" · ")}
        </p>
        <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink" aria-hidden="true">
          {copy.caseStudies.read}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
        </p>
      </div>
    </article>
  );
}

export function DraftLabel({ copy }: { copy: Copy }) {
  return (
    <p className="mt-3 inline-block border border-dashed border-ink/50 px-2 py-0.5 text-xs font-medium text-ink">
      {copy.caseStudies.draft}
    </p>
  );
}
