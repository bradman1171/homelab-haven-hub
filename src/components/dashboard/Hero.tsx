import { useEffect, useState } from "react";
import { Server } from "lucide-react";

import { serverName, vitals } from "@/lib/haven-data";
import { Label, Spark, toneClass } from "./primitives";

function greeting(h: number) {
  if (h < 5) return "Up late";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export function Hero() {
  // The clock is filled in after load so the server and browser never disagree on the time.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now
    ? now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).split(" ")
    : ["0:00", ""];
  const date = now
    ? now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    : " ";

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <section aria-label="Server clock" className="orbit-clock-sky relative isolate min-w-0 overflow-hidden rounded-2xl border lg:col-span-6">
        <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden>
          <svg viewBox="0 0 600 320" preserveAspectRatio="xMaxYMid slice" className="h-full w-full">
            <defs>
              <radialGradient id="orbit-planet-surface" cx="30%" cy="22%" r="80%">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.32" />
                <stop offset="55%" stopColor="var(--primary)" stopOpacity="0.07" />
                <stop offset="100%" stopColor="var(--background)" stopOpacity="0.9" />
              </radialGradient>
              <linearGradient id="orbit-ring-light" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop stopColor="var(--primary)" stopOpacity="0.65" />
                <stop offset="55%" stopColor="var(--violet)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <g fill="var(--foreground)">
              <circle cx="50" cy="40" r="1" opacity="0.3" /><circle cx="230" cy="24" r="1" opacity="0.3" />
              <circle cx="320" cy="65" r="1.5" opacity="0.5" /><circle cx="560" cy="25" r="1" opacity="0.5" />
              <circle cx="550" cy="225" r="1.5" opacity="0.4" /><circle cx="360" cy="270" r="1" opacity="0.5" />
              <circle cx="270" cy="210" r="1" opacity="0.2" /><circle cx="475" cy="285" r="1" opacity="0.4" />
            </g>
            <g transform="translate(465 135) rotate(-28)">
              <ellipse rx="170" ry="86" fill="none" stroke="var(--primary)" strokeOpacity="0.07" strokeDasharray="2 9" />
              <ellipse rx="138" ry="53" fill="none" stroke="var(--primary)" strokeOpacity="0.12" />
              <circle r="72" fill="url(#orbit-planet-surface)" stroke="var(--primary)" strokeOpacity="0.22" />
              <ellipse rx="115" ry="32" fill="none" stroke="url(#orbit-ring-light)" strokeWidth="2" />
              <ellipse rx="122" ry="36" fill="none" stroke="var(--primary)" strokeOpacity="0.12" />
              <circle cx="-130" cy="-18" r="4" fill="var(--primary)" opacity="0.7" />
              <circle cx="-130" cy="-18" r="9" fill="var(--primary)" opacity="0.08" />
            </g>
            <path d="M360 270 430 240 475 285 550 225" fill="none" stroke="var(--primary)" strokeOpacity="0.08" />
          </svg>
        </div>
        <div className="@container relative flex h-full min-h-56 flex-col justify-between gap-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/8 px-2.5 py-1.5 text-xs font-medium text-primary">
              <Server className="size-3.5" aria-hidden />
              {serverName}
            </span>
            <Label className="text-[10px] tracking-[0.08em]">{now ? `${greeting(now.getHours())}, Brad` : "Welcome back, Brad"}</Label>
          </div>
          <div>
            <p className={`orbit-clock whitespace-nowrap font-display leading-[0.85] tracking-tight transition-opacity duration-500 ${now ? "" : "opacity-0"}`}>
              {time[0]}
              <span className="ml-3 align-top text-[0.28em] text-muted-foreground">{time[1]}</span>
            </p>
            <p className="mt-3 text-sm text-foreground/80 sm:text-base">{date}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-foreground/8 pt-3">
            <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              Monitoring not connected
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">Demo data</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="server-vitals-title" className="orbit-panel min-w-0 rounded-2xl border p-4 sm:p-5 lg:col-span-6">
        <header className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 id="server-vitals-title" className="flex items-center gap-2 text-sm font-medium">
            <Server aria-hidden className="size-4 text-primary" /> Server vitals
          </h2>
          <span className="rounded-full border bg-background/40 px-2 py-1 font-mono text-[10px] text-muted-foreground">Demo data</span>
        </header>
        <dl className="divide-y divide-border">
          {vitals.map((v) => (
            <div key={v.label} className={`${toneClass[v.tone]} grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-3 sm:grid-cols-[minmax(0,1fr)_5rem_6rem] sm:gap-x-4`}>
              <div className="min-w-0">
                <dt className="text-xs font-medium">{v.label}</dt>
                <p className="mt-1 break-words font-mono text-[10px] text-muted-foreground">{v.note}</p>
              </div>
              <Spark data={v.data} className="hidden h-7 w-full sm:block" />
              <dd className="text-right font-display text-3xl leading-none tabular-nums">
                {v.value}<span className="ml-1 font-sans text-[11px] text-muted-foreground">{v.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
