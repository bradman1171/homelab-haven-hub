import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/haven-data";

export const toneClass: Record<Tone, string> = {
  mint: "tone-mint",
  violet: "tone-violet",
  ember: "tone-ember",
};

export function Panel({
  title,
  icon,
  meta,
  tone = "mint",
  className,
  children,
}: {
  title: string;
  icon?: string;
  meta?: ReactNode;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("orbit-panel min-w-0 rounded-2xl border p-4 sm:p-5", toneClass[tone], className)}>
      <header className="mb-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2.5 gap-y-1.5">
        {icon ? <img src={icon} alt="" loading="lazy" className="size-5 shrink-0" /> : null}
        <h2 className={`min-w-0 text-sm font-medium ${icon ? "" : "col-span-2"}`}>{title}</h2>
        {meta ? (
          <span className="col-span-2 font-mono text-[11px] text-muted-foreground">{meta}</span>
        ) : null}
      </header>
      {children}
    </section>
  );
}

export function Meter({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-foreground/8", className)}>
      <div className="h-full rounded-full bg-(--tone)" style={{ width: `${value}%` }} />
    </div>
  );
}

export function Spark({ data, className }: { data: number[]; className?: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data.map(
    (v, i) => `${(i / (data.length - 1)) * 100},${27 - ((v - min) / (max - min || 1)) * 24}`,
  );
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden className={cn("text-(--tone)", className)}>
      <polygon points={`0,30 ${pts.join(" ")} 100,30`} fill="currentColor" opacity="0.12" />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground", className)}>
      {children}
    </span>
  );
}
