import Image from "next/image";
import { ChatFigure } from "@/components/case-study/chat-figure";
import { CaseStudyDiagram } from "@/components/case-study/diagram";
import type { Copy } from "@/content/copy";
import type { Block } from "@/content/case-studies/types";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

export function ArticleBlock({ block, copy }: { block: Block; copy: Copy }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "subheading":
      return <h3 className="pt-3 font-serif text-2xl tracking-tight">{block.text}</h3>;
    case "list":
      return <ArticleList block={block} />;
    case "decision":
      return <DecisionCallout block={block} copy={copy} />;
    case "tradeoffs":
      return <TradeoffTable block={block} copy={copy} />;
    case "comparison":
      return <BeforeAfter block={block} copy={copy} />;
    case "table":
      return <DataTable block={block} />;
    case "timeline":
      return <Timeline block={block} />;
    case "chat":
      return <ChatFigure chat={block.chat} />;
    case "diagram":
      return <CaseStudyDiagram diagram={block.diagram} copy={copy} />;
    case "image":
      return (
        <figure>
          <Image
            src={block.src}
            alt={block.alt}
            placeholder="blur"
            sizes="(min-width: 768px) 42rem, calc(100vw - 3rem)"
            className="h-auto w-full ring-1 ring-line"
          />
          {block.caption ? <figcaption className="mt-3 text-sm text-muted">{block.caption}</figcaption> : null}
        </figure>
      );
  }
}

function ArticleList({ block }: { block: Of<"list"> }) {
  const List = block.ordered ? "ol" : "ul";
  return (
    <List className={`space-y-2 pl-6 marker:text-muted ${block.ordered ? "list-decimal" : "list-disc"}`}>
      {block.items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </List>
  );
}

function DecisionCallout({ block, copy }: { block: Of<"decision">; copy: Copy }) {
  const rows = [
    { label: copy.caseStudies.decisionContext, text: block.context },
    { label: copy.caseStudies.decision, text: block.decision },
    { label: copy.caseStudies.rationale, text: block.rationale },
    { label: copy.caseStudies.tradeoff, text: block.tradeoff },
  ].filter((row) => row.text);

  return (
    <div className="border-l-2 border-accent bg-blush px-5 py-5 md:px-6">
      <h3 className="font-serif text-xl tracking-tight">{block.title}</h3>
      <dl className="mt-3 space-y-3 text-base">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-sm font-medium">{row.label}</dt>
            <dd className="text-muted">{row.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TradeoffTable({ block, copy }: { block: Of<"tradeoffs">; copy: Copy }) {
  const labels = copy.caseStudies;
  const hasPros = block.options.some((option) => option.pros?.length);
  const hasCons = block.options.some((option) => option.cons?.length);

  return (
    <table className="w-full table-fixed border-collapse text-left text-base">
      {block.title ? <caption className="mb-3 text-left font-medium">{block.title}</caption> : null}
      <thead>
        <tr className="border-b border-ink/40 text-sm text-muted">
          <th scope="col" className="py-2 pr-4 font-medium">{labels.option}</th>
          {hasPros ? <th scope="col" className="py-2 pr-4 font-medium">{labels.pros}</th> : null}
          {hasCons ? <th scope="col" className="py-2 font-medium">{labels.cons}</th> : null}
        </tr>
      </thead>
      <tbody>
        {block.options.map((option) => (
          <tr key={option.name} className="border-b border-line align-top">
            <th scope="row" className="py-3 pr-4 font-medium break-words">
              {option.name}
              {option.chosen ? (
                <span className="mt-1 block text-sm font-normal text-muted">✓ {labels.chosen}</span>
              ) : null}
            </th>
            {hasPros ? <td className="py-3 pr-4 break-words"><Points items={option.pros} /></td> : null}
            {hasCons ? <td className="py-3 break-words"><Points items={option.cons} /></td> : null}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function DataTable({ block }: { block: Of<"table"> }) {
  return (
    <figure>
      <table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
        <caption className="mb-3 text-left text-base font-medium">{block.title}</caption>
        <thead>
          <tr className="border-b border-ink/40 align-bottom text-sm text-muted">
            {block.columns.map((column) => (
              <th key={column} scope="col" className="py-2 pr-3 font-medium hyphens-auto last:pr-0">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map(([name, ...cells]) => (
            <tr key={name} className="border-b border-line align-top">
              <th scope="row" className="py-3 pr-3 font-medium hyphens-auto">
                {name}
              </th>
              {cells.map((cell, index) => (
                <td key={index} className="py-3 pr-3 hyphens-auto last:pr-0">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {block.caption ? <figcaption className="mt-3 text-sm text-muted">{block.caption}</figcaption> : null}
    </figure>
  );
}

function Timeline({ block }: { block: Of<"timeline"> }) {
  return (
    <figure>
      <figcaption className="mb-4 text-base font-medium">{block.title}</figcaption>
      <ol className="ml-1.5 space-y-6 border-l border-line">
        {block.items.map((item) => (
          <li key={item.title} className="relative pl-6">
            <span
              className="absolute top-1.5 -left-[6.5px] size-3 rounded-full border-2 border-accent bg-paper"
              aria-hidden="true"
            />
            <p className="text-sm text-muted">{item.date}</p>
            <p className="font-medium">{item.title}</p>
            {item.text ? <p className="text-base text-muted">{item.text}</p> : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Points({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function BeforeAfter({ block, copy }: { block: Of<"comparison">; copy: Copy }) {
  const sides = [
    { label: copy.caseStudies.before, items: block.before, className: "border-line" },
    { label: copy.caseStudies.after, items: block.after, className: "border-accent" },
  ];

  return (
    <figure>
      <dl className="grid gap-6 sm:grid-cols-2">
        {sides.map((side) => (
          <div key={side.label} className={`border-t-2 pt-3 ${side.className}`}>
            <dt className="text-sm font-medium text-muted">{side.label}</dt>
            {side.items.map((item) => (
              <dd key={item} className="mt-1">
                {item}
              </dd>
            ))}
          </div>
        ))}
      </dl>
      {block.caption ? <figcaption className="mt-3 text-sm text-muted">{block.caption}</figcaption> : null}
    </figure>
  );
}
