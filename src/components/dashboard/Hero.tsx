import { useEffect, useState } from "react";

import { allApps, homelabDomain, vitals } from "@/lib/haven-data";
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
      <section className="aurora relative overflow-hidden rounded-3xl border lg:col-span-7">
        <div className="dotgrid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative flex h-full min-h-72 flex-col justify-between gap-8 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <Label>{now ? `${greeting(now.getHours())}, Brad` : "Welcome back, Brad"}</Label>
            <Label className="hidden sm:inline">{homelabDomain}</Label>
          </div>
          <div>
            <p className={`font-display text-[clamp(5rem,13vw,10.5rem)] leading-[0.85] tracking-tight transition-opacity duration-500 ${now ? "" : "opacity-0"}`}>
              {time[0]}
              <span className="ml-3 align-top text-[0.28em] text-muted-foreground">{time[1]}</span>
            </p>
            <p className="mt-4 text-lg text-foreground/80">{date}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border bg-background/50 px-3 py-1.5 text-sm backdrop-blur-sm">
              <span className="live-dot size-2 rounded-full bg-success" />
              {allApps.length} shortcuts · demo status
            </span>
            <div className="flex items-center gap-1" aria-hidden>
              {allApps.map((a) => (
                <span key={a.id} title={a.name} className="h-5 w-1.5 rounded-full bg-success/80" />
              ))}
            </div>
            <span className="ml-auto font-mono text-xs text-muted-foreground">up 54d 6h</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4 lg:col-span-5">
        {vitals.map((v) => (
          <section
            key={v.label}
            className={`${toneClass[v.tone]} flex flex-col justify-between overflow-hidden rounded-2xl border bg-card`}
          >
            <div className="p-5 pb-2">
              <Label>{v.label}</Label>
              <p className="mt-2 font-display text-5xl leading-none">
                {v.value}
                <span className="ml-1 font-sans text-sm text-muted-foreground">{v.unit}</span>
              </p>
              <p className="mt-2 truncate font-mono text-[11px] text-muted-foreground">{v.note}</p>
            </div>
            <Spark data={v.data} className="h-12 w-full" />
          </section>
        ))}
      </div>
    </div>
  );
}
