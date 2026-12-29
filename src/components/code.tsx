import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import type { Copy } from "@/content/copy";
import { profile } from "@/content/profile";
import { Section } from "@/components/section";
import { delay } from "@/lib/motion";

const linkClass =
  "group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:decoration-ink";

export function Code({ copy }: { copy: Copy }) {
  const section = copy.codeSection;

  return (
    <Section id={copy.sections.code} title={section.title} intro={section.intro}>
      <div className="grid gap-4 md:grid-cols-2">
        {copy.repos.map((repo, index) => (
          <article
            key={repo.name}
            data-reveal
            style={delay((index % 2) * 120)}
            className="flex flex-col border border-line p-6 md:p-8"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-muted uppercase">{repo.kind}</p>
            <h3 className="mt-4 font-serif text-2xl tracking-tight break-words text-ink">{repo.name}</h3>
            <dl className="mt-5 flex-1 space-y-4 leading-relaxed">
              {(["problem", "architecture", "decision"] as const).map((key) => (
                <div key={key}>
                  <dt className="text-sm font-medium text-ink">{section[key]}</dt>
                  <dd className="mt-1 text-muted">{repo[key]}</dd>
                </div>
              ))}
            </dl>
            {repo.note ? <p className="mt-4 text-sm text-muted italic">{repo.note}</p> : null}
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={copy.ui.technologies}>
              {repo.stack.map((item) => (
                <li key={item} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <ExternalLink href={repo.href} label={section.repoLabel} context={repo.name} />
              {repo.talk ? (
                <a href={`#${repo.talk.id}`} className={linkClass}>
                  {repo.talk.label}
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
      {profile.github ? (
        <div className="mt-8">
          <ExternalLink href={profile.github} label={section.moreLabel} />
        </div>
      ) : null}
    </Section>
  );
}

function ExternalLink({ href, label, context }: { href: string; label: string; context?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      <GitHubIcon className="size-4" />
      {label}
      {context ? <span className="sr-only">: {context}</span> : null}
      <ArrowUpRight
        className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </a>
  );
}
