import { useEffect, useState } from "react";
import { Server } from "lucide-react";

import { allApps, serverName, vitals } from "@/lib/haven-data";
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
      <section aria-label="Server clock" className="aurora relative min-w-0 overflow-hidden rounded-2xl border lg:col-span-6">
        <div className="dotgrid absolute inset-0 opacity-35" aria-hidden />
        <div className="pointer-events-none absolute right-3 top-3 size-48 max-w-[80%] rounded-full border border-primary/8 sm:size-56" aria-hidden>
          <div className="absolute inset-8 rounded-full border border-primary/8" />
          <div className="absolute inset-16 rounded-full border border-primary/8" />
        </div>
        <div className="@container relative flex h-full min-h-56 flex-col justify-between gap-5 p-5 sm:min-h-64 sm:p-6">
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
              {allApps.length} shortcuts · demo status
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">up 54d 6h</span>
          </div>
        </div>
      </section>

      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:col-span-6 lg:grid-cols-2">
        {vitals.map((v) => (
          <section
            key={v.label}
            className={`${toneClass[v.tone]} orbit-panel min-w-0 flex flex-col justify-between overflow-hidden rounded-2xl border`}
          >
            <div className="min-w-0 p-4 pb-2 sm:p-5 sm:pb-2">
              <Label>{v.label}</Label>
              <p className="mt-2 font-display text-4xl leading-none xl:text-5xl">
                {v.value}
                <span className="ml-1 font-sans text-sm text-muted-foreground">{v.unit}</span>
              </p>
              <p className="mt-2 font-mono text-[11px] text-muted-foreground">{v.note}</p>
            </div>
            <Spark data={v.data} className="h-8 w-full sm:h-12" />
          </section>
        ))}
      </div>
    </div>
  );
}
