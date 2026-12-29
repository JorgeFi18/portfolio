import { ArrowUpRight } from "lucide-react";
import { ArticleBlock } from "@/components/case-study/blocks";
import type { Copy } from "@/content/copy";
import type { CaseStudyContent } from "@/content/case-studies/types";

// A short article doesn't need an index.
const minSectionsForContents = 3;

export function CaseStudyArticle({ content, copy }: { content: CaseStudyContent; copy: Copy }) {
  const labels = copy.caseStudies;
  const sections = content.sections
    .filter((section) => section.blocks.length > 0)
    .map((section) => ({
      id: section.id ?? section.kind,
      title: section.title ?? labels.sections[section.kind],
      blocks: section.blocks,
    }));
  const ids = sections.map((section) => section.id);
  const repeated = ids.find((id, index) => ids.indexOf(id) !== index);
  if (repeated) throw new Error(`"${content.title}" repeats the section id "${repeated}": set a different id`);
  const references = content.references ?? [];
  const entries = [
    ...sections.map(({ id, title }) => ({ id, title })),
    ...(references.length > 0 ? [{ id: "references", title: labels.references }] : []),
  ];
  const showContents = sections.length >= minSectionsForContents;

  return (
    <div className="mt-14 lg:grid lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)] lg:gap-16">
      {showContents ? <TableOfContents entries={entries} label={labels.contents} /> : null}
      <div className="max-w-[42rem] lg:col-start-1 lg:row-start-1">
        {sections.map((section) => (
          <section
            key={section.id}
            aria-labelledby={section.id}
            className="border-t border-line py-10 first:border-t-0 first:pt-0"
          >
            <h2 id={section.id} className="scroll-mt-28 font-serif text-3xl tracking-tight text-ink md:text-4xl">
              {section.title}
            </h2>
            <div className="mt-6 space-y-6 text-lg leading-relaxed text-ink">
              {section.blocks.map((block, index) => (
                <ArticleBlock key={index} block={block} copy={copy} />
              ))}
            </div>
          </section>
        ))}
        {references.length > 0 ? (
          <section aria-labelledby="references" className="border-t border-line py-10">
            <h2 id="references" className="scroll-mt-28 font-serif text-2xl tracking-tight text-ink">
              {labels.references}
            </h2>
            <ul className="mt-4 space-y-2">
              {references.map((reference) => (
                <li key={reference.href}>
                  <a
                    href={reference.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink"
                  >
                    {reference.label}
                    <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}

function TableOfContents({ entries, label }: { entries: { id: string; title: string }[]; label: string }) {
  const list = (
    <ol className="mt-3 space-y-2 text-sm">
      {entries.map((entry) => (
        <li key={entry.id}>
          <a href={`#${entry.id}`} className="text-muted transition-colors hover:text-ink">
            {entry.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="mb-10 lg:col-start-2 lg:row-start-1 lg:mb-0">
      <details className="border border-line px-4 py-3 lg:hidden">
        <summary className="cursor-pointer text-sm font-medium text-ink">{label}</summary>
        <nav aria-label={label}>{list}</nav>
      </details>
      <nav aria-label={label} className="sticky top-28 hidden border-l border-line pl-5 lg:block">
        <p className="text-sm font-medium text-ink">{label}</p>
        {list}
      </nav>
    </div>
  );
}
