import Image from "next/image";
import type { Copy } from "@/content/copy";
import { caseStudyPath } from "@/content/case-studies";
import type { CaseStudy, Metric } from "@/content/case-studies/types";
import type { Locale } from "@/lib/locale";

export function CaseStudyHero({ study, copy, locale }: { study: CaseStudy; copy: Copy; locale: Locale }) {
  const content = study.content[locale];
  const labels = copy.caseStudies;

  return (
    <header>
      <Breadcrumb copy={copy} locale={locale} withListing />
      {study.status === "draft" ? (
        <p className="mt-6 border border-dashed border-ink/50 px-4 py-2 text-sm text-ink">{labels.draftNotice}</p>
      ) : null}
      <span className="mt-10 mb-6 block h-0.5 w-10 bg-accent" aria-hidden="true" />
      <h1 className="max-w-4xl font-serif text-4xl leading-[1.08] tracking-tight text-ink md:text-6xl">
        {content.title}
      </h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{content.description}</p>
      <ProjectMetadata study={study} copy={copy} locale={locale} />
      {study.cover ? (
        <Image
          src={study.cover}
          alt={content.coverAlt ?? ""}
          placeholder="blur"
          preload
          sizes="(min-width: 1024px) 61rem, calc(100vw - 3rem)"
          className="mt-10 h-auto w-full ring-1 ring-line"
        />
      ) : null}
      {content.metrics?.length || content.outcome ? (
        <ImpactMetrics metrics={content.metrics ?? []} outcome={content.outcome} label={labels.metrics} />
      ) : null}
    </header>
  );
}

export function Breadcrumb({
  copy,
  locale,
  withListing = false,
}: {
  copy: Copy;
  locale: Locale;
  withListing?: boolean;
}) {
  const linkClass = "underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink";
  return (
    <nav aria-label={copy.caseStudies.breadcrumb} className="text-sm text-ink">
      <ol className="flex flex-wrap gap-x-2">
        <li>
          <a href={`/${locale}`} className={linkClass}>
            {copy.caseStudies.home}
          </a>
        </li>
        {withListing ? (
          <li>
            <span className="mr-2 text-muted" aria-hidden="true">
              /
            </span>
            <a href={caseStudyPath(locale)} className={linkClass}>
              {copy.caseStudies.title}
            </a>
          </li>
        ) : null}
      </ol>
    </nav>
  );
}

function ProjectMetadata({ study, copy, locale }: { study: CaseStudy; copy: Copy; locale: Locale }) {
  const content = study.content[locale];
  const labels = copy.caseStudies;
  const rows = [
    { label: labels.company, value: study.company },
    { label: labels.product, value: study.product },
    { label: labels.role, value: content.role },
    { label: labels.period, value: content.period },
    { label: labels.domain, value: content.domain },
    { label: labels.type, value: labels.classification[study.classification] },
    { label: copy.ui.technologies, value: study.technologies.join(" · ") },
  ].filter((row) => row.value);

  return (
    <section aria-label={labels.details} className="mt-10 border-y border-line py-6">
      <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="mt-0.5 text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ImpactMetrics({ metrics, outcome, label }: { metrics: Metric[]; outcome?: string; label: string }) {
  return (
    <section aria-label={label} className="mt-10">
      {outcome ? (
        <p className="mb-8 max-w-3xl font-serif text-2xl leading-snug tracking-tight text-ink md:text-3xl">{outcome}</p>
      ) : null}
      {metrics.length > 0 ? (
        <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col border-l-2 border-accent pl-5">
              <dt className="order-2 mt-1 text-ink">{metric.label}</dt>
              <dd className="font-serif text-4xl tracking-tight text-ink md:text-5xl">{metric.value}</dd>
              {metric.note ? <dd className="order-3 mt-1 text-sm text-muted">{metric.note}</dd> : null}
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}
