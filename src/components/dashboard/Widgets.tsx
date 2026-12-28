import {
  commits,
  disks,
  downloads,
  icons,
  nodes,
  pihole24h,
  requests,
  sampleUpdates,
  upcoming,
  uptime,
} from "@/lib/haven-data";
import { cn } from "@/lib/utils";
import { Label, Meter, Panel } from "./primitives";

function UpdateOverview() {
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
      <div className="mt-5 border-t pt-4">
        <p className="text-xs text-muted-foreground">PatchMon is not connected. These are examples, not automatically detected updates.</p>
      </div>
    </Panel>
  );
}

function Proxmox() {
  return (
    <Panel title="Proxmox cluster" icon={icons.proxmox} tone="ember" meta="3 / 3 nodes">
      <div className="space-y-4">
        {nodes.map((n) => (
          <div key={n.name} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5">
            <div className="row-span-2">
              <p className="font-mono text-sm">{n.name}</p>
              <p className="text-xs text-muted-foreground">{n.guests} guests</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 font-mono text-[11px] text-muted-foreground">CPU</span>
              <Meter value={n.cpu} className="flex-1" />
              <span className="w-9 text-right font-mono text-xs">{n.cpu}%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 font-mono text-[11px] text-muted-foreground">RAM</span>
              <Meter value={n.mem} className="tone-violet flex-1" />
              <span className="w-9 text-right font-mono text-xs">{n.mem}%</span>
            </div>
          </div>
        ))}
      </div>
      <dl className="mt-5 grid grid-cols-3 gap-2 border-t pt-4 text-center">
        {[
          ["9", "VMs"],
          ["5", "Containers"],
          ["0", "Stopped"],
        ].map(([v, l]) => (
          <div key={l}>
            <dd className="font-display text-3xl leading-none">{v}</dd>
            <dt className="mt-1 text-xs text-muted-foreground">{l}</dt>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

function PiHole() {
  const max = Math.max(...pihole24h.map((h) => h.total));
  return (
    <Panel title="Pi-hole" icon={icons.pihole} tone="ember" meta="last 24 hours">
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">
        {[
          ["23,651", "Queries"],
          ["4,305", "Blocked"],
          ["18.2%", "Block rate"],
          ["417k", "Domains on list"],
        ].map(([v, l]) => (
          <div key={l}>
            <p className="font-display text-3xl leading-none">{v}</p>
            <p className="mt-1 text-xs text-muted-foreground">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex h-20 items-end gap-1" role="img" aria-label="Queries per hour, with the blocked share highlighted">
        {pihole24h.map((h, i) => (
          <div
            key={i}
            className="flex flex-1 flex-col justify-end overflow-hidden rounded-sm bg-foreground/12"
            style={{ height: `${(h.total / max) * 100}%` }}
          >
            <div className="bg-(--tone)" style={{ height: `${(h.blocked / h.total) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>24h ago</span>
        <span>now</span>
      </div>
    </Panel>
  );
}

function Unraid() {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <Panel title="Unraid array" icon={icons.unraid} tone="ember" meta="parity valid · 12d ago">
      <div className="flex items-center gap-5">
        <div className="relative size-24 shrink-0">
          <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden>
            <circle cx="40" cy="40" r={r} fill="none" strokeWidth="7" className="stroke-foreground/8" />
            <circle
              cx="40"
              cy="40"
              r={r}
              fill="none"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={`${c * 0.62} ${c}`}
              className="stroke-(--tone)"
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-display text-3xl">62%</span>
        </div>
        <div className="min-w-0">
          <p className="font-display text-3xl leading-none">29.8 TB</p>
          <p className="mt-1 text-sm text-muted-foreground">used of 48 TB · 18.2 TB free</p>
        </div>
      </div>
      <ul className="mt-5 space-y-2.5">
        {disks.map((d) => (
          <li key={d.name} className="grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-3 text-xs">
            <span className="font-mono">{d.name}</span>
            {d.used === null ? (
              <span className="truncate text-muted-foreground">{d.size} · healthy</span>
            ) : (
              <Meter value={d.used} />
            )}
            <span className="font-mono text-muted-foreground">{d.temp}°C</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Downloads() {
  return (
    <Panel title="qBittorrent" icon={icons.qbittorrent} tone="violet" meta="↓ 12.4 MB/s  ↑ 1.1 MB/s" className="md:col-span-2 xl:col-span-5">
      <ul className="divide-y">
        {downloads.map((d) => (
          <li key={d.name} className="py-2.5 first:pt-0 last:pb-0">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
              <p className="truncate font-mono text-xs">{d.name}</p>
              <span
                className={cn(
                  "font-mono text-[11px]",
                  d.state === "Seeding" ? "text-success" : d.state === "Queued" ? "text-muted-foreground" : "text-(--tone)",
                )}
              >
                {d.state}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <Meter value={d.pct} className={cn("flex-1", d.state === "Seeding" && "tone-mint")} />
              <span className="w-28 text-right font-mono text-[11px] text-muted-foreground">
                {d.pct}% · {d.size}
              </span>
              <span className="hidden w-14 text-right font-mono text-[11px] text-muted-foreground sm:inline">{d.eta}</span>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function ComingUp() {
  return (
    <Panel title="Coming up" icon={icons.sonarr} tone="violet" meta="this week" className="xl:col-span-4">
      <ul className="space-y-2">
        {upcoming.map((u) => (
          <li key={u.title} className="flex items-center gap-3 rounded-xl bg-background/60 p-2.5">
            <div className="grid w-11 shrink-0 place-items-center rounded-lg bg-(--tone)/12 py-1.5">
              <span className="font-mono text-[10px] uppercase text-(--tone)">{u.day}</span>
              <span className="font-display text-xl leading-none">{u.date}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{u.title}</p>
              <p className="truncate text-xs text-muted-foreground">{u.meta}</p>
            </div>
            <img src={u.icon} alt="" loading="lazy" className="size-5 shrink-0 opacity-80" />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Requests() {
  return (
    <Panel title="Seerr requests" icon={icons.seerr} tone="violet" meta="3 pending" className="xl:col-span-3">
      <ul className="divide-y">
        {requests.map((r) => (
          <li key={r.title} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{r.title}</p>
              <p className="text-xs text-muted-foreground">asked by {r.by}</p>
            </div>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 font-mono text-[11px]",
                r.status === "Pending" && "bg-warning/15 text-warning",
                r.status === "Approved" && "bg-(--tone)/15 text-(--tone)",
                r.status === "Available" && "bg-success/15 text-success",
              )}
            >
              {r.status}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Forgejo() {
  return (
    <Panel title="Forgejo activity" icon={icons.forgejo} tone="ember" meta="27 repos" className="xl:col-span-4">
      <ol className="relative space-y-4 before:absolute before:inset-y-1 before:left-[3px] before:w-px before:bg-border">
        {commits.map((c) => (
          <li key={c.hash} className="relative pl-5">
            <span className="absolute left-0 top-1.5 size-[7px] rounded-full bg-(--tone)" />
            <p className="truncate text-sm">{c.msg}</p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
              {c.repo} · {c.hash} · {c.when}
            </p>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

function Uptime() {
  return (
    <Panel title="Uptime" tone="mint" meta="last 30 days" className="xl:col-span-8">
      <ul className="grid gap-x-6 gap-y-3 min-[560px]:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
        {uptime.map((u) => (
          <li key={u.id} className="grid grid-cols-[1rem_minmax(0,1fr)_3rem] items-center gap-x-2 gap-y-1.5 min-[440px]:grid-cols-[1rem_7rem_minmax(0,1fr)_3rem]">
            <img src={u.icon} alt="" loading="lazy" className="size-4" />
            <span className="truncate text-sm">{u.name}</span>
            <span className="col-span-3 row-start-2 flex h-4 gap-[2px] min-[440px]:col-span-1 min-[440px]:row-start-auto" aria-hidden>
              {u.ticks.map((t, i) => (
                <span key={i} className={cn("flex-1 rounded-[2px]", t === "ok" ? "bg-success/70" : "bg-warning")} />
              ))}
            </span>
            <span className="col-start-3 row-start-1 text-right font-mono text-[11px] text-muted-foreground min-[440px]:col-start-4">{u.pct}%</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function Widgets() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 px-1 pt-4">
        <Label>At a glance</Label>
        <span className="h-px flex-1 bg-border" />
      </div>
      <UpdateOverview />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Proxmox />
        <PiHole />
        <Unraid />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        <Downloads />
        <ComingUp />
        <Requests />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        <Forgejo />
        <Uptime />
      </div>
    </div>
  );
}
