import { ChartColumn, FileText, PenLine, Smile, Sparkles } from "lucide-react";
import type { ChatIllustration } from "@/content/case-studies/types";

const actionIcons = [FileText, PenLine, ChartColumn];

// A drawing, not a working chat: it is exposed as one image with a description.
export function ChatFigure({ chat }: { chat: ChatIllustration }) {
  return (
    <figure>
      <div role="img" aria-label={chat.description} className="border border-line text-base leading-snug">
        <p className="border-b border-line px-4 py-3 text-sm font-medium">{chat.title}</p>
        <div className="space-y-3 px-4 py-5">
          {chat.messages.map((message) => {
            const visitor = message.from === "visitor";
            return (
              <div key={message.text} className={`flex flex-col ${visitor ? "items-start" : "items-end"}`}>
                <span className="mb-1 text-xs text-muted">{message.author}</span>
                <p className={`max-w-[85%] px-3 py-2 ${visitor ? "border border-line" : "bg-chip"}`}>{message.text}</p>
              </div>
            );
          })}
        </div>
        <div className="border-t border-line px-4 py-3">
          <p className="text-muted">{chat.draft}</p>
          <div className="mt-4 flex items-center gap-3">
            <Smile className="size-5 text-muted" strokeWidth={1.75} aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 bg-ink px-2.5 py-1 text-sm font-medium text-paper">
              <Sparkles className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              {chat.assistant.name}
            </span>
          </div>
          <ul className="mt-3 divide-y divide-line border border-line">
            {chat.assistant.actions.map((action, index) => {
              const Icon = actionIcons[index % actionIcons.length];
              return (
                <li key={action.label} className="flex gap-3 px-3 py-2.5">
                  <Icon className="mt-0.5 size-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-medium">{action.label}</span>
                    <span className="block text-sm text-muted">{action.detail}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">{chat.caption}</figcaption>
    </figure>
  );
}
