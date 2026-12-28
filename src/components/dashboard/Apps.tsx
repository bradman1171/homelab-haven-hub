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
    <div className="space-y-3">
      {sections.map((s) => (
        <section key={s.id} aria-label={s.label} className={`${toneClass[s.tone]} orbit-panel grid min-w-0 gap-3 rounded-2xl border p-3 lg:grid-cols-[9rem_minmax(0,1fr)]`}>
          <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] content-start items-center gap-2 px-1 py-1.5 lg:grid-cols-[auto_minmax(0,1fr)] lg:pt-3">
            <span className="size-1.5 rounded-full bg-(--tone)" />
            <Label className="min-w-0 text-(--tone)">{s.label}</Label>
            <span className="shrink-0 font-mono text-[11px] text-muted-foreground lg:col-start-2">
              {s.apps.length} tools
            </span>
          </header>
          <ul className={`tool-grid grid min-w-0 gap-2 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,10.5rem),1fr))] ${s.id === "media" ? "xl:grid-cols-5" : ""}`}>
            {s.apps.map((a) => (
              <li key={a.id} className="min-w-0">
                <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                  className="orbit-tile group relative grid h-full min-w-0 grid-cols-[auto_minmax(0,1fr)] content-start gap-x-2.5 gap-y-2 rounded-xl border p-2.5 transition duration-200 motion-safe:hover:-translate-y-0.5 hover:border-(--tone)/50 focus-visible:outline-2 focus-visible:outline-ring"
                >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-foreground/6 ring-1 ring-foreground/8">
                      <img src={a.icon} alt="" className="size-6 object-contain" />
                    </span>
                  <div className="min-w-0">
                    <p className="wrap-break-word text-sm font-medium leading-5">{a.name}</p>
                    <p className="mt-0.5 text-xs leading-4 text-muted-foreground">{a.role}</p>
                  </div>
                  <div className="col-span-2 mt-auto flex min-w-0 items-center gap-1.5 border-t pt-2 font-mono text-[10px] text-muted-foreground">
                    <span className={`size-1.5 shrink-0 rounded-full ${a.stat === "Planned" ? "bg-warning" : "bg-success"}`} />
                    <span className="min-w-0 truncate">{a.stat}</span>
                    <span className="ml-auto shrink-0">{a.ping > 0 ? `${a.ping} ms` : "—"}</span>
                    <ArrowUpRight className="size-3 shrink-0 text-muted-foreground transition group-hover:text-(--tone)" aria-hidden />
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
