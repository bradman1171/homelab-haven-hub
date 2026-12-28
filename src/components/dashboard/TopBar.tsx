import { Pencil, Search, Settings } from "lucide-react";
import { useEffect, useRef } from "react";
import orbitLogo from "@/assets/orbit-logo.png.asset.json";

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
          <img src={orbitLogo.url} alt="Orbit logo" width={32} height={32} className="size-8 shrink-0 rounded-lg" />
          <span className="font-display text-2xl leading-none">Orbit</span>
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
