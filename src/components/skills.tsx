import { icons } from "@/components/icons";
import type { Copy } from "@/content/copy";
import { Section } from "@/components/section";
import { delay } from "@/lib/motion";

export function Skills({ copy }: { copy: Copy }) {
  return (
    <Section
      id={copy.sections.skills}
      title={copy.skillsSection.title}
      intro={copy.skillsSection.intro}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {copy.skillGroups.map((pillar, index) => {
          const Icon = icons[pillar.icon];
          return (
            <div key={pillar.label} data-reveal style={delay((index % 2) * 100)}>
              <div className="group h-full border border-line p-6 transition-colors duration-300 hover:border-accent hover:bg-blush md:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-chip text-ink">
                    <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-2xl tracking-tight text-ink">{pillar.label}</h3>
                </div>
                <p className="mt-4 leading-relaxed text-ink">{pillar.statement}</p>
                <dl className="mt-6 divide-y divide-line/60 border-t border-line/60 text-sm">
                  {pillar.groups.map((group) => (
                    <div key={group.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-2.5">
                      <dt className="text-muted">{group.label}</dt>
                      <dd className="text-ink">{group.items.join(" · ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
