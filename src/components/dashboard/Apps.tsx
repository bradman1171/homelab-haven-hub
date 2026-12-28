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
    <div className="grid gap-4 xl:grid-cols-3">
      {sections.map((s) => (
        <section key={s.id} className={`${toneClass[s.tone]} rounded-2xl border bg-card p-3`}>
          <header className="flex items-center gap-2 px-2 pb-3 pt-1.5">
            <span className="size-1.5 rounded-full bg-(--tone)" />
            <Label className="text-(--tone)">{s.label}</Label>
            <span className="ml-auto font-mono text-[11px] text-muted-foreground">
              {s.apps.length} tools
            </span>
          </header>
          <ul className="grid grid-cols-2 gap-2">
            {s.apps.map((a) => (
              <li key={a.id}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative flex h-full flex-col gap-4 rounded-xl border bg-background/60 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-(--tone)/50 hover:bg-(--tone)/6 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-foreground/6 ring-1 ring-foreground/8">
                      <img src={a.icon} alt="" className="size-7" />
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground opacity-0 transition group-hover:opacity-100 group-hover:text-(--tone)" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-base font-medium">{a.name}</p>
                    <p className="truncate text-sm text-muted-foreground">{a.role}</p>
                  </div>
                  <div className="mt-auto flex items-center gap-2 border-t pt-3 font-mono text-[11px] text-muted-foreground">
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
