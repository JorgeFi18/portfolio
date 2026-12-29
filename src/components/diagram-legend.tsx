import type { EdgeKind } from "@/content/case-studies/types";

const samples: Record<EdgeKind, { width: number; dash?: string }> = {
  sync: { width: 1.5 },
  async: { width: 1.5, dash: "4 3" },
  agent: { width: 3, dash: "0.1 6" },
};

export function DiagramLegend({
  kinds,
  labels,
  className = "",
}: {
  kinds: EdgeKind[];
  labels: Record<EdgeKind, string>;
  className?: string;
}) {
  return (
    <span className={`flex flex-wrap gap-x-5 gap-y-1 text-xs ${className}`}>
      {kinds.map((kind) => (
        <span key={kind} className="inline-flex items-center gap-2">
          <svg viewBox="0 0 28 4" className="h-1 w-7" aria-hidden="true">
            <path
              d="M2 2 L26 2"
              stroke="currentColor"
              strokeWidth={samples[kind].width}
              strokeDasharray={samples[kind].dash}
              strokeLinecap={kind === "agent" ? "round" : undefined}
            />
          </svg>
          {labels[kind]}
        </span>
      ))}
    </span>
  );
}
