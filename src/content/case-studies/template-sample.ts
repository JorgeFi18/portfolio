import sampleImage from "../../../public/images/aws_2024/banner.webp";
import type { CaseStudy, CaseStudyContent, Diagram } from "@/content/case-studies/types";

// Not a real project. It uses every block and field once so the template can be
// reviewed under `next dev`. Keep it as a draft: never publish it.

const diagram: Diagram = {
  nodes: [
    { id: "client", kind: "client", label: "Sample client", col: 1, row: 1 },
    { id: "partner", kind: "external", label: "Sample partner", detail: "external", col: 3, row: 1 },
    { id: "api", kind: "service", label: "Sample API", detail: "service", col: 2, row: 2 },
    { id: "queue", kind: "queue", label: "Sample queue", col: 1, row: 3 },
    { id: "agent", kind: "agent", label: "Sample agent", col: 3, row: 3 },
    { id: "db", kind: "database", label: "Sample DB", col: 1, row: 4 },
    { id: "function", kind: "cloud", label: "Sample function", col: 2, row: 4 },
    { id: "tool", kind: "tool", label: "Sample tool", col: 3, row: 4 },
  ],
  edges: [
    { from: "client", to: "api", kind: "sync", label: "request" },
    { from: "partner", to: "api", kind: "async", label: "webhook" },
    { from: "api", to: "queue", kind: "async" },
    { from: "api", to: "agent", kind: "sync" },
    { from: "queue", to: "db", kind: "sync", label: "write" },
    { from: "agent", to: "tool", kind: "agent", label: "tool call", twoWay: true },
    { from: "tool", to: "function", kind: "sync" },
  ],
  boundaries: [
    { label: "Sample boundary", nodes: ["api", "queue", "agent", "db", "function", "tool"] },
  ],
  crossCutting: { label: "Sample concerns", items: ["Sample A", "Sample B"] },
  description:
    "Sample diagram, not a real system. A client calls an API and a partner sends it webhooks. The API writes to a queue that feeds a database, and calls an agent that runs a tool, which calls a function.",
  caption: "Sample caption. This diagram does not describe a real system.",
};

const content: CaseStudyContent = {
  title: "Template sample: every block, no real project",
  description: "Sample text to review the case study template. Nothing here describes real work.",
  role: "Sample role",
  period: "Sample period",
  domain: "Sample domain",
  contribution: "Sample contribution, one or two sentences long.",
  coverAlt: "Sample cover image, borrowed from the 2024 talk.",
  outcome: "Sample outcome, the main result in one line.",
  metrics: [
    { value: "00%", label: "Sample metric", note: "Sample note on how it was measured" },
    { value: "00 → 0", label: "Sample before and after" },
    { value: "0×", label: "Sample ratio" },
  ],
  sections: [
    {
      kind: "context",
      blocks: [
        {
          type: "paragraph",
          text: "Sample paragraph. It is long enough to check the reading width, the line height, and the space between this block and the next one in the article column.",
        },
        { type: "subheading", text: "Sample subheading" },
        { type: "paragraph", text: "Another sample paragraph under a subheading." },
      ],
    },
    { kind: "problem", title: "Sample custom heading", blocks: [{ type: "list", items: ["Sample item", "Another sample item"] }] },
    { kind: "contribution", blocks: [{ type: "list", ordered: true, items: ["Sample step", "Another sample step"] }] },
    { kind: "architecture", blocks: [{ type: "diagram", diagram }] },
    {
      kind: "decisions",
      blocks: [
        {
          type: "decision",
          title: "Sample decision",
          context: "Sample context for the decision.",
          decision: "Sample description of what was decided.",
          rationale: "Sample reason for the decision.",
          tradeoff: "Sample cost that was accepted.",
        },
        {
          type: "tradeoffs",
          title: "Sample comparison of options",
          options: [
            { name: "Sample option A", pros: ["Sample advantage"], cons: ["Sample drawback"], chosen: true },
            { name: "Sample option B", pros: ["Sample advantage", "Another one"], cons: ["Sample drawback"] },
          ],
        },
      ],
    },
    {
      kind: "decisions",
      id: "sample-second-of-a-kind",
      title: "Sample table and chat",
      blocks: [
        {
          type: "table",
          title: "Sample table",
          columns: ["Sample aspect", "Sample column A", "Sample column B"],
          rows: [["Sample row", "Sample cell", "Sample cell"]],
          caption: "Sample table caption.",
        },
        {
          type: "chat",
          chat: {
            title: "Sample chat",
            messages: [
              { from: "visitor", author: "Sample visitor", text: "Sample question." },
              { from: "operator", author: "Sample operator", text: "Sample answer." },
            ],
            draft: "Sample draft",
            assistant: { name: "Sample assistant", actions: [{ label: "Sample action", detail: "Sample detail" }] },
            description: "Sample chat illustration with a question, an answer, and one assistant action.",
            caption: "Sample caption. Conceptual illustration.",
          },
        },
      ],
    },
    // Empty on purpose: it must not render or appear in the table of contents.
    { kind: "implementation", blocks: [] },
    {
      kind: "reliability",
      blocks: [
        { type: "comparison", before: ["Sample state before"], after: ["Sample state after"], caption: "Sample caption." },
      ],
    },
    {
      kind: "results",
      blocks: [{ type: "image", src: sampleImage, alt: "Sample image, borrowed from the 2024 talk.", caption: "Sample image caption." }],
    },
    { kind: "learnings", blocks: [{ type: "paragraph", text: "Sample learning." }] },
  ],
  references: [{ label: "Sample reference", href: "https://example.com" }],
};

export const templateSample: CaseStudy = {
  slug: "template-sample",
  status: "draft",
  classification: "personal",
  technologies: ["Sample tech A", "Sample tech B"],
  cover: sampleImage,
  related: ["ai-copilot"],
  content: { es: content, en: content },
};
