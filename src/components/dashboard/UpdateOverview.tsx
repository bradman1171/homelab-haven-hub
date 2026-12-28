import { Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { icons, sampleUpdates, updateExecution } from "@/lib/haven-data";
import { cn } from "@/lib/utils";
import { Panel } from "./primitives";

export function UpdateOverview() {
  return (
    <Panel title="Updates to apply" icon={icons.patchmon} meta="PatchMon · Sample preview">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl text-primary">{sampleUpdates.length}</span>
            <span className="text-sm text-muted-foreground">example updates</span>
          </div>
          <dl className="mt-4 space-y-3">
            {[
              { label: "Security", color: "bg-warning" },
              { label: "Feature", color: "bg-primary" },
              { label: "Maintenance", color: "bg-violet" },
            ].map(({ label, color }) => {
              const count = sampleUpdates.filter((update) => update.priority === label).length;
              return (
                <div key={label}>
                  <div className="mb-1.5 flex justify-between gap-3 text-xs">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-mono">{count}</dd>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-foreground/8" aria-hidden>
                    <div className={cn("h-full rounded-full", color)} style={{ width: `${(count / (sampleUpdates.length || 1)) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
        <ul aria-label="Example updates to apply" className="grid gap-2 sm:grid-cols-2">
          {sampleUpdates.map((update) => (
            <li key={update.id} className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl border bg-background/40 p-3">
              <img src={update.icon} alt="" loading="lazy" className="size-6" />
              <div className="min-w-0">
                <p className="text-sm font-medium">{update.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{update.host} · {update.detail}</p>
                <p className={cn("mt-1 text-[11px]", update.priority === "Security" ? "text-warning" : "text-muted-foreground")}>{update.priority}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 grid gap-4 border-t pt-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
        <div className="min-w-0 space-y-1.5">
          <p className="text-sm font-medium">Hermes · all available update sources</p>
          <p className="text-xs text-muted-foreground">Planned handoff: Orbit → n8n → Hermes → SSH updates</p>
          <p className="text-xs text-muted-foreground">PatchMon is not connected. These are examples, not automatically detected updates.</p>
          <p id="apply-updates-unavailable" className="text-xs text-warning">{updateExecution.unavailableReason}</p>
        </div>
        {/* Deliberately disabled: no executor exists and sample entries must never trigger host updates. */}
        <Button type="button" disabled aria-describedby="apply-updates-unavailable" className="min-h-11 w-full sm:w-auto">
          <Wrench aria-hidden /> Apply updates
        </Button>
      </div>
    </Panel>
  );
}

