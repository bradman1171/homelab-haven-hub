import { ArrowUpRight, ShieldCheck, PackageOpen } from "lucide-react";

import { icons, sampleUpdates } from "@/lib/haven-data";
import { Label } from "./primitives";

export function Updates({ query }: { query: string }) {
  const needle = query.trim().toLowerCase();
  const visible = sampleUpdates.filter((u) => `${u.name} ${u.host} ${u.detail} ${u.priority}`.toLowerCase().includes(needle));
  return (
    <div className="space-y-4">
      <section className="aurora rounded-2xl border p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Label className="text-primary">PatchMon · update overview</Label>
            <h2 className="mt-2 font-display text-4xl">What needs an update</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">One place to review host packages, applications, and container updates.</p>
          </div>
          <span className="rounded-full border border-warning/25 bg-warning/10 px-3 py-1.5 font-mono text-xs text-warning">Sample preview</span>
        </div>
        <div className="mt-5 rounded-xl border border-warning/20 bg-background/50 p-3 text-sm text-muted-foreground">
          PatchMon is not connected. Everything below is an example—not a scan of your servers or a confirmed update.
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Example updates", value: sampleUpdates.length, icon: PackageOpen },
          { label: "Example security updates", value: sampleUpdates.filter((u) => u.priority === "Security").length, icon: ShieldCheck },
          { label: "Connection", value: "Not connected", icon: ArrowUpRight },
        ].map((item) => (
          <section key={item.label} className="orbit-panel min-w-0 rounded-2xl border p-4">
            <div className="flex items-center justify-between gap-2"><Label>{item.label}</Label><item.icon className="size-4 shrink-0 text-primary" aria-hidden /></div>
            <p className="mt-3 text-2xl font-medium">{item.value}</p>
          </section>
        ))}
      </div>

      <section aria-label="Example pending updates" className="orbit-panel rounded-2xl border p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-medium">Example pending updates</h3>
          <span className="font-mono text-xs text-muted-foreground">{visible.length} shown · sample data</span>
        </div>
        <ul className="divide-y">
          {visible.map((u) => (
            <li key={u.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 py-4 first:pt-0 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto]">
              <span className="grid size-10 place-items-center rounded-xl bg-background/60"><img src={u.icon} alt="" loading="lazy" width={24} height={24} className="size-6 object-contain" /></span>
              <div className="min-w-0"><p className="text-sm font-medium">{u.name}</p><p className="mt-1 text-xs text-muted-foreground">{u.detail}</p></div>
              <p className="col-start-2 font-mono text-xs text-muted-foreground sm:col-start-auto">{u.host}</p>
              <span className={`col-start-2 w-fit rounded-full px-2.5 py-1 text-xs sm:col-start-auto ${u.priority === "Security" ? "bg-warning/10 text-warning" : u.priority === "Feature" ? "bg-violet/10 text-violet" : "bg-primary/10 text-primary"}`}>{u.priority}</span>
            </li>
          ))}
        </ul>
        {visible.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">No example updates match that search.</p> : null}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed p-4">
        <p className="max-w-2xl text-sm text-muted-foreground">Real update results will appear here once your PatchMon server is connected. No updates can be installed from this preview.</p>
        <a href="https://patchmon.net/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-card px-4 text-sm text-primary"><img src={icons.patchmon} alt="" width={20} height={20} className="size-5" />PatchMon website<ArrowUpRight className="size-4" /></a>
      </div>
    </div>
  );
}