import { ArrowUpRight } from "lucide-react";

import type { Section } from "@/lib/haven-data";
import { Label, toneClass } from "./primitives";

export function Apps({ sections }: { sections: Section[] }) {
  if (sections.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
        No tools match that search.
      </p>
    );
  }
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      {sections.map((s) => (
        <section key={s.id} aria-label={s.label} className={`${toneClass[s.tone]} min-w-0 rounded-2xl border bg-card p-3 ${s.id === "media" ? "lg:col-span-2" : ""}`}>
          <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-1 pb-3 pt-1.5 sm:px-2">
            <span className="size-1.5 rounded-full bg-(--tone)" />
            <Label className="min-w-0 text-(--tone)">{s.label}</Label>
            <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
              {s.apps.length} tools
            </span>
          </header>
          <ul className={`grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 ${s.id === "media" ? "sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : s.apps.length % 3 === 0 ? "xl:grid-cols-3" : ""}`}>
            {s.apps.map((a) => (
              <li key={a.id} className="min-w-0">
                <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex h-full min-w-0 flex-col gap-2.5 rounded-xl border bg-background/60 p-3 transition duration-200 hover:-translate-y-0.5 hover:border-(--tone)/50 hover:bg-(--tone)/6 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-foreground/6 ring-1 ring-foreground/8">
                      <img src={a.icon} alt="" className="size-6 object-contain" />
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition group-hover:text-(--tone)" />
                  </div>
                  <div className="min-w-0">
                    <p className="min-h-10 wrap-break-word text-sm font-medium leading-5">{a.name}</p>
                    <p className="min-h-8 text-xs leading-4 text-muted-foreground">{a.role}</p>
                  </div>
                  <div className="mt-auto flex items-center gap-1.5 border-t pt-2 font-mono text-[10px] text-muted-foreground">
                    <span className={`size-1.5 shrink-0 rounded-full ${a.stat === "Planned" ? "bg-warning" : "bg-success"}`} />
                    <span className="min-w-0 truncate">{a.stat}</span>
                    <span className="ml-auto shrink-0">{a.ping > 0 ? `${a.ping} ms` : "—"}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
