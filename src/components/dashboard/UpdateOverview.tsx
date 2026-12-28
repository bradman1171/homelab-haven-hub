import { Unplug, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { icons, sampleUpdates, updateExecution } from "@/lib/haven-data";
import { cn } from "@/lib/utils";

export function UpdateOverview() {
  return (
    <section aria-labelledby="update-overview-title" className="orbit-panel tone-mint min-w-0 rounded-2xl border p-4 sm:p-5">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <img src={icons.patchmon} alt="" loading="lazy" className="size-5 shrink-0" />
          <h2 id="update-overview-title" className="text-sm font-medium">Updates to apply</h2>
        </div>
        <span className="rounded-full border bg-background/40 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">Sample preview</span>
      </header>
      <div className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <div className="min-w-0 rounded-xl border bg-primary/4 p-3">
          <div className="flex items-center gap-3">
            <span className="font-display text-4xl leading-none text-primary">{sampleUpdates.length}</span>
            <div>
              <p className="text-sm font-medium">example updates</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">PatchMon overview</p>
            </div>
          </div>
          <dl className="mt-3 space-y-2">
            {[
              { label: "Security", color: "bg-warning" },
              { label: "Feature", color: "bg-primary" },
              { label: "Maintenance", color: "bg-violet" },
            ].map(({ label, color }) => {
              const count = sampleUpdates.filter((update) => update.priority === label).length;
              return (
                <div key={label}>
                  <div className="mb-1 flex justify-between gap-3 text-[11px]">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-mono">{count}</dd>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-foreground/8" aria-hidden>
                    <div className={cn("h-full rounded-full", color)} style={{ width: `${(count / (sampleUpdates.length || 1)) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
        <ul aria-label="Example updates to apply" className="grid content-start gap-1.5 sm:grid-cols-2">
          {sampleUpdates.map((update) => (
            <li key={update.id} className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 rounded-lg border bg-background/30 px-3 py-2.5">
              <img src={update.icon} alt="" loading="lazy" className="size-5 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <p className="text-xs font-medium">{update.name}</p>
                  <span className={cn("rounded-md px-1.5 py-0.5 text-[10px]", update.priority === "Security" ? "bg-warning/10 text-warning" : update.priority === "Feature" ? "bg-primary/10 text-primary" : "bg-violet/10 text-violet")}>{update.priority}</span>
                </div>
                <p className="mt-1 break-words text-[11px] text-muted-foreground">{update.host} · {update.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 grid gap-3 border-t pt-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0">
          <p className="text-xs font-medium">Hermes · all available update sources</p>
          <div className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
            <Unplug aria-hidden className="mt-0.5 size-3 shrink-0 text-warning" />
            <p id="apply-updates-unavailable"><span className="text-warning">Not connected.</span> Samples only—not automatically detected. {updateExecution.unavailableReason}</p>
          </div>
        </div>
        {/* Deliberately disabled: no executor exists and sample entries must never trigger host updates. */}
        <Button type="button" disabled aria-describedby="apply-updates-unavailable" className="min-h-11 w-full sm:w-auto">
          <Wrench aria-hidden /> Apply updates
        </Button>
      </div>
    </section>
  );
}

