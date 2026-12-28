import { Pencil, Search, Settings } from "lucide-react";
import { useEffect, useRef } from "react";

export function HavenMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" className={className} aria-hidden>
      <path d="M16 6c4 4.500 4 10.500 0 15-4-4.500-4-10.500 0-15Z" />
      <path d="M5.500 12c5 1 9 4.500 10.500 9-5 .5-9.500-3-10.500-9Z" />
      <path d="M26.500 12c-5 1-9 4.500-10.500 9 5 .5 9.500-3 10.500-9Z" />
      <path d="M8 25.500q8 2.500 16 0" />
    </svg>
  );
}

export function TopBar({ query, onQuery }: { query: string; onQuery: (q: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (e.key === "/" && el?.tagName !== "INPUT" && el?.tagName !== "TEXTAREA") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid max-w-[1800px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <HavenMark className="size-7 text-primary" />
          <span className="font-display text-2xl leading-none">Haven</span>
        </div>
        <label className="mx-auto flex w-full max-w-md items-center gap-2.5 rounded-full border bg-card px-4 py-2 text-sm focus-within:border-primary/60">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={input}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search your tools"
            aria-label="Search your tools"
            className="min-w-0 flex-1 bg-transparent outline-hidden placeholder:text-muted-foreground"
          />
          <kbd className="hidden rounded-md border px-1.5 font-mono text-[11px] text-muted-foreground sm:inline">/</kbd>
        </label>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Edit board" className="hidden size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground sm:grid">
            <Pencil className="size-4" />
          </button>
          <button type="button" aria-label="Settings" className="hidden size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground sm:grid">
            <Settings className="size-4" />
          </button>
          <span className="ml-1 grid size-9 place-items-center rounded-full bg-violet/20 text-xs font-semibold text-violet ring-1 ring-violet/30">
            BR
          </span>
        </div>
      </div>
    </header>
  );
}
