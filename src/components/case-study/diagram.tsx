import {
  Bot,
  Boxes,
  Cloud,
  Database,
  FileText,
  Globe,
  Plug,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { DiagramLegend } from "@/components/diagram-legend";
import type { Copy } from "@/content/copy";
import type { Diagram, DiagramNode, EdgeKind, NodeKind } from "@/content/case-studies/types";

const nodeIcons: Record<NodeKind, LucideIcon> = {
  client: Globe,
  service: Boxes,
  external: Plug,
  database: Database,
  queue: Workflow,
  cloud: Cloud,
  agent: Bot,
  tool: Wrench,
  document: FileText,
  people: Users,
};

const strokes: Record<EdgeKind, { width: number; dash?: string }> = {
  sync: { width: 1.5 },
  async: { width: 1.5, dash: "6 6" },
  agent: { width: 3.5, dash: "0.1 7.9" },
};

// x is a percentage of the width and y is in pixels, so text keeps its size on any screen.
const rowHeight = 124;
const nodeHeight = 60;
const nodeShare = 0.8;
const boundaryGap = 20;

type Direction = "up" | "down" | "left" | "right";

const opposite: Record<Direction, Direction> = { up: "down", down: "up", left: "right", right: "left" };

const arrows: Record<Direction, string> = {
  down: "-translate-x-1/2 -translate-y-full",
  up: "-translate-x-1/2 rotate-180",
  right: "-translate-x-full -translate-y-1/2 -rotate-90",
  left: "-translate-y-1/2 rotate-90",
};

export function CaseStudyDiagram({ diagram, copy }: { diagram: Diagram; copy: Copy }) {
  const columns = Math.ceil(Math.max(...diagram.nodes.map((node) => node.col)));
  const rows = Math.max(...diagram.nodes.map((node) => node.row));
  const height = rows * rowHeight;
  const cell = 100 / columns;
  const halfNode = (cell * nodeShare) / 2;
  const x = (node: DiagramNode) => (node.col - 0.5) * cell;
  const y = (node: DiagramNode) => (node.row - 0.5) * rowHeight;

  const byId = new Map(diagram.nodes.map((node) => [node.id, node]));
  const find = (id: string) => {
    const node = byId.get(id);
    if (!node) throw new Error(`Diagram refers to an unknown node: "${id}"`);
    return node;
  };

  const edges = diagram.edges.map((edge) => {
    const from = find(edge.from);
    const to = find(edge.to);

    if (from.row === to.row) {
      const sign = to.col > from.col ? 1 : -1;
      const start = x(from) + sign * halfNode;
      const end = x(to) - sign * halfNode;
      const direction: Direction = sign > 0 ? "right" : "left";
      return {
        ...edge,
        d: `M${start} ${y(from)} L${end} ${y(to)}`,
        start: { x: start, y: y(from), direction: opposite[direction] },
        end: { x: end, y: y(to), direction },
        middle: { x: (start + end) / 2, y: y(from) },
      };
    }

    const sign = to.row > from.row ? 1 : -1;
    const start = y(from) + (sign * nodeHeight) / 2;
    const end = y(to) - (sign * nodeHeight) / 2;
    const bend = (start + end) / 2;
    const direction: Direction = sign > 0 ? "down" : "up";
    return {
      ...edge,
      d: `M${x(from)} ${start} C${x(from)} ${bend} ${x(to)} ${bend} ${x(to)} ${end}`,
      start: { x: x(from), y: start, direction: opposite[direction] },
      end: { x: x(to), y: end, direction },
      middle: { x: (x(from) + x(to)) / 2, y: bend },
    };
  });

  const arrowheads = edges.flatMap((edge) => {
    const id = `${edge.from}-${edge.to}`;
    return [{ id, ...edge.end }, ...(edge.twoWay ? [{ id: `${id}-back`, ...edge.start }] : [])];
  });

  const boundaries = (diagram.boundaries ?? []).map((boundary) => {
    const inside = boundary.nodes.map(find);
    const left = Math.min(...inside.map(x)) - cell / 2;
    const right = Math.max(...inside.map(x)) + cell / 2;
    const top = Math.min(...inside.map(y)) - nodeHeight / 2 - boundaryGap;
    const bottom = Math.max(...inside.map(y)) + nodeHeight / 2 + boundaryGap;
    const labelY = boundary.labelAt === "bottom" ? bottom : top;
    return { label: boundary.label, labelY, left, width: right - left, top, height: bottom - top };
  });

  const kinds = (Object.keys(strokes) as EdgeKind[]).filter((kind) =>
    diagram.edges.some((edge) => edge.kind === kind),
  );

  return (
    <figure>
      <div
        className="overflow-x-auto"
        {...(columns > 3 ? { tabIndex: 0, role: "group", "aria-label": diagram.caption ?? diagram.description } : {})}
      >
        <div
          role="img"
          aria-label={diagram.description}
          className="relative"
          style={{ height, minWidth: columns > 3 ? `${columns * 7}rem` : undefined }}
        >
          {boundaries.map((boundary) => (
            <div
              key={boundary.label}
              className="absolute border border-line"
              style={{
                left: `${boundary.left}%`,
                width: `${boundary.width}%`,
                top: boundary.top,
                height: boundary.height,
              }}
            />
          ))}

          <svg
            viewBox={`0 0 100 ${height}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full text-muted"
            aria-hidden="true"
          >
            {edges.map((edge) => (
              <path
                key={`${edge.from}-${edge.to}`}
                d={edge.d}
                className={edge.kind === "sync" ? undefined : "flow"}
                fill="none"
                stroke="currentColor"
                strokeWidth={strokes[edge.kind].width}
                strokeDasharray={strokes[edge.kind].dash}
                strokeLinecap={edge.kind === "agent" ? "round" : undefined}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* After the lines, so an arrow that crosses the border doesn't strike through the text. */}
          {boundaries.map((boundary) => (
            <span
              key={boundary.label}
              className="absolute ml-3 -translate-y-1/2 bg-paper px-1.5 text-[11px] whitespace-nowrap text-muted"
              style={{ left: `${boundary.left}%`, top: boundary.labelY }}
            >
              {boundary.label}
            </span>
          ))}

          {arrowheads.map((arrow) => (
            <svg
              key={arrow.id}
              viewBox="0 0 10 8"
              className={`absolute h-2 w-2.5 text-ink ${arrows[arrow.direction]}`}
              style={{ left: `${arrow.x}%`, top: arrow.y }}
              aria-hidden="true"
            >
              <path d="M0 0 L10 0 L5 8 Z" fill="currentColor" />
            </svg>
          ))}

          {edges.map((edge) =>
            edge.label ? (
              <span
                key={`${edge.from}-${edge.to}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 bg-paper px-1 text-[11px] whitespace-nowrap text-ink"
                style={{ left: `${edge.middle.x}%`, top: edge.middle.y }}
              >
                {edge.label}
              </span>
            ) : null,
          )}

          {diagram.nodes.map((node) => {
            const Icon = nodeIcons[node.kind];
            return (
              <div
                key={node.id}
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border bg-paper px-1 text-center ${
                  node.kind === "external" ? "border-dashed border-ink/50" : "border-line"
                }`}
                style={{
                  left: `${x(node)}%`,
                  top: y(node),
                  width: `${cell * nodeShare}%`,
                  height: nodeHeight,
                }}
              >
                <span className="flex items-center gap-1.5 text-xs leading-tight font-medium text-ink sm:text-sm sm:leading-tight">
                  <Icon className="hidden size-3.5 shrink-0 sm:block" strokeWidth={1.75} aria-hidden="true" />
                  {node.label}
                </span>
                {node.detail ? (
                  <span className="mt-0.5 text-[11px] leading-tight text-muted">{node.detail}</span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
      {diagram.crossCutting ? (
        <p className="mt-3 border border-line px-3 py-2.5 text-center text-sm leading-snug">
          <span className="text-muted">{diagram.crossCutting.label}: </span>
          {diagram.crossCutting.items.join(" · ")}
        </p>
      ) : null}
      <figcaption className="mt-4 text-sm text-muted">
        {kinds.length > 1 ? (
          <DiagramLegend kinds={kinds} labels={copy.diagram.legend} className="mb-2" />
        ) : null}
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
