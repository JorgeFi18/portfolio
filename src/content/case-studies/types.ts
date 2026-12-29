import type { StaticImageData } from "next/image";
import type { Locale } from "@/lib/locale";

export type SectionKind =
  | "context"
  | "problem"
  | "contribution"
  | "architecture"
  | "decisions"
  | "implementation"
  | "reliability"
  | "results"
  | "learnings";

export type NodeKind = "client" | "service" | "external" | "database" | "queue" | "cloud" | "agent" | "tool" | "document" | "people";
export type EdgeKind = "sync" | "async" | "agent";

export type DiagramNode = {
  id: string;
  kind: NodeKind;
  label: string;
  detail?: string;
  /** 1-based grid position. Up to 3 columns fit on a phone; wider diagrams scroll. 1.5 centers a node between two columns. */
  col: number;
  row: number;
};

export type Diagram = {
  nodes: DiagramNode[];
  /** `twoWay` adds an arrow at both ends, for a call whose answer matters. */
  edges: { from: string; to: string; kind: EdgeKind; label?: string; twoWay?: boolean }[];
  /** Logical limits (a cloud account, a VPC, a team) drawn around the listed nodes. */
  boundaries?: { label: string; nodes: string[]; labelAt?: "top" | "bottom" }[];
  /** Concerns that apply to the whole flow, shown as a strip under it. */
  crossCutting?: { label: string; items: string[] };
  /** Full text alternative: it must explain the diagram to someone who can't see it. */
  description: string;
  caption?: string;
};

/** A simplified chat screen with invented content. Never a copy of a real interface. */
export type ChatIllustration = {
  title: string;
  messages: { from: "visitor" | "operator"; author: string; text: string }[];
  draft: string;
  assistant: { name: string; actions: { label: string; detail: string }[] };
  description: string;
  /** Must say that this is an illustration. */
  caption: string;
};

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "decision"; title: string; decision: string; context?: string; rationale?: string; tradeoff?: string }
  | {
      type: "tradeoffs";
      title?: string;
      options: { name: string; pros?: string[]; cons?: string[]; chosen?: boolean }[];
    }
  | { type: "comparison"; before: string[]; after: string[]; caption?: string }
  | {
      type: "table";
      title: string;
      /** The first column names the rows. */
      columns: string[];
      rows: string[][];
      caption?: string;
    }
  /** Milestones in order. `date` is free text, so it can be approximate. */
  | { type: "timeline"; title: string; items: { date: string; title: string; text?: string }[] }
  | { type: "chat"; chat: ChatIllustration }
  | { type: "diagram"; diagram: Diagram }
  | { type: "image"; src: StaticImageData; alt: string; caption?: string };

export type Section = {
  kind: SectionKind;
  /** Anchor in the URL. Needed when a kind appears more than once; keep it equal in both languages. */
  id?: string;
  /** Replaces the default heading for this kind. */
  title?: string;
  blocks: Block[];
};

export type Metric = { value: string; label: string; note?: string };

export type CaseStudyContent = {
  title: string;
  description: string;
  role: string;
  domain: string;
  /** One or two sentences for the card: what you did yourself. */
  contribution: string;
  period?: string;
  coverAlt?: string;
  /** The main result in one line. Shown on the card and above the metrics. */
  outcome?: string;
  metrics?: Metric[];
  sections: Section[];
  references?: { label: string; href: string }[];
  seo?: { title?: string; description?: string };
};

export type CaseStudy = {
  slug: string;
  /** Drafts only exist under `next dev`. */
  status: "draft" | "published";
  /** Show it on the homepage once it is visible. */
  featured?: boolean;
  classification: "production" | "personal";
  company?: string;
  /** The product's public name, when it differs from the company. */
  product?: string;
  technologies: string[];
  cover?: StaticImageData;
  /** ISO dates, used in the structured data. */
  publishedAt?: string;
  updatedAt?: string;
  related?: string[];
  content: Record<Locale, CaseStudyContent>;
};
