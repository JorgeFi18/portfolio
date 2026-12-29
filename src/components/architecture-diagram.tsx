import {
  Bot,
  Boxes,
  Database,
  Globe,
  Plug,
  Server,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Copy } from "@/content/copy";
import { delay } from "@/lib/motion";

type NodeId = keyof Copy["diagram"]["nodes"];
type EdgeKind = keyof Copy["diagram"]["legend"];

// Coordinates live in a 100 x 120 space shared by the SVG and the HTML labels.
const height = 120;

const nodes: { id: NodeId; icon: LucideIcon; x: number; y: number; primary?: boolean }[] = [
  { id: "users", icon: Users, x: 28, y: 6 },
  { id: "web", icon: Globe, x: 28, y: 25 },
  { id: "integrations", icon: Plug, x: 75, y: 25 },
  { id: "gateway", icon: Server, x: 50, y: 48, primary: true },
  { id: "services", icon: Boxes, x: 27, y: 70 },
  { id: "agents", icon: Bot, x: 76, y: 70 },
  { id: "data", icon: Database, x: 18, y: 93 },
  { id: "jobs", icon: Workflow, x: 51, y: 93 },
  { id: "tools", icon: Wrench, x: 83, y: 93 },
];

const edges: { d: string; kind: EdgeKind }[] = [
  { d: "M28 6 L28 25", kind: "sync" },
  { d: "M28 25 C28 38 50 35 50 48", kind: "sync" },
  { d: "M75 25 C75 38 50 35 50 48", kind: "async" },
  { d: "M50 48 C50 60 27 58 27 70", kind: "sync" },
  { d: "M50 48 C50 60 76 58 76 70", kind: "sync" },
  { d: "M27 70 C27 82 18 81 18 93", kind: "sync" },
  { d: "M27 70 C27 82 51 81 51 93", kind: "async" },
  { d: "M76 70 C76 82 83 81 83 93", kind: "agent" },
];

const railY = 112;

const strokes: Record<EdgeKind, { width: number; dash?: string }> = {
  sync: { width: 0.45 },
  async: { width: 0.5, dash: "4 4" },
  agent: { width: 1.1, dash: "0.1 5.9" },
};

export function ArchitectureDiagram({ copy }: { copy: Copy }) {
  const { diagram } = copy;

  return (
    <figure className="relative mx-auto w-full max-w-[24rem] sm:max-w-md lg:max-w-none">
      <div role="img" aria-label={diagram.aria} className="relative aspect-[5/6]">
        <svg
          viewBox={`0 0 100 ${height}`}
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <rect
            x={0.5}
            y={36}
            width={99}
            height={83}
            rx={3}
            className="intro-fade"
            fill="none"
            stroke="var(--line)"
            strokeWidth={0.35}
          />
          {edges.map(({ d, kind }, index) => (
            <g key={d}>
              <path
                d={d}
                pathLength={100}
                className={kind === "sync" ? "draw" : "flow"}
                style={delay(350 + index * 100)}
                fill="none"
                stroke="var(--muted)"
                strokeWidth={strokes[kind].width}
                strokeDasharray={strokes[kind].dash}
                strokeLinecap={kind === "agent" ? "round" : undefined}
              />
              {kind === "sync" ? <Packet path={d} index={index} /> : null}
            </g>
          ))}
          <path d={`M4 ${railY} L96 ${railY}`} stroke="var(--line)" strokeWidth={0.45} />
          <Packet path={`M4 ${railY} L96 ${railY}`} index={edges.length} seconds={7} />
        </svg>

        <span
          className="absolute left-[4%] -translate-y-1/2 bg-paper px-1.5 text-[11px] text-muted"
          style={{ top: `${(36 / height) * 100}%` }}
          aria-hidden="true"
        >
          {diagram.cloud}
        </span>

        {nodes.map(({ id, icon: Icon, x, y, primary }, index) => (
          <div
            key={id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${(y / height) * 100}%` }}
            aria-hidden="true"
          >
            <div className="intro flex flex-col items-center" style={delay(400 + index * 80)}>
              <span
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-paper px-2.5 py-1 text-xs font-medium text-ink shadow-[0_10px_28px_-18px_rgb(38_38_38/0.55)] sm:text-sm ${
                  primary ? "border-accent ring-2 ring-accent/40" : "border-line"
                }`}
              >
                <Icon className="hidden size-3.5 min-[380px]:block" strokeWidth={1.75} />
                {diagram.nodes[id].label}
              </span>
              <span className="mt-0.5 whitespace-nowrap rounded-sm bg-paper px-1 text-[10px] text-muted sm:text-[11px]">
                {diagram.nodes[id].detail}
              </span>
            </div>
          </div>
        ))}

        <span
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-paper px-2 text-[11px] font-medium text-ink sm:text-xs"
          style={{ top: `${(railY / height) * 100}%` }}
          aria-hidden="true"
        >
          {diagram.crossCutting}
        </span>
      </div>

      <figcaption className="intro-fade mt-5 text-center text-sm text-muted" style={delay(1200)}>
        <span className="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs">
          {(Object.keys(strokes) as EdgeKind[]).map((kind) => (
            <span key={kind} className="inline-flex items-center gap-2">
              <svg viewBox="0 0 28 4" className="h-1 w-7" aria-hidden="true">
                <path
                  d="M2 2 L26 2"
                  stroke="currentColor"
                  strokeWidth={kind === "agent" ? 3 : 1.5}
                  strokeDasharray={kind === "sync" ? undefined : kind === "async" ? "4 3" : "0.1 6"}
                  strokeLinecap={kind === "agent" ? "round" : undefined}
                />
              </svg>
              {diagram.legend[kind]}
            </span>
          ))}
        </span>
        {diagram.caption}
      </figcaption>
    </figure>
  );
}

function Packet({ path, index, seconds }: { path: string; index: number; seconds?: number }) {
  return (
    <circle r={1.1} className="packet intro-fade" style={delay(1100 + index * 100)} fill="var(--accent)">
      <animateMotion
        dur={`${seconds ?? 3 + (index % 3) * 0.6}s`}
        begin={`${-index * 0.8}s`}
        repeatCount="indefinite"
        path={path}
      />
    </circle>
  );
}
