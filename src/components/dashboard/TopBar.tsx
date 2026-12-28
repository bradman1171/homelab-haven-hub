import { Pencil, Search, Settings } from "lucide-react";
import { useEffect, useRef } from "react";
import profileAvatar from "@/assets/brad-profile-avatar.png.asset.json";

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
      <div className="mx-auto grid max-w-[112.5rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <img src={profileAvatar.url} alt="Brad's profile avatar" width={40} height={40} className="size-10 shrink-0 rounded-full object-cover ring-1 ring-primary/25" />
          <span className="min-w-0 font-display text-xl leading-tight sm:text-2xl">Brad's Homelab</span>
        </div>
        <label className="col-span-2 row-start-2 mx-auto flex min-h-11 w-full items-center gap-2.5 rounded-full border bg-card px-4 py-2 text-sm focus-within:border-primary/60 sm:col-span-1 sm:row-start-auto sm:max-w-md">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={input}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search your tools"
            aria-label="Search your tools"
            className="min-w-0 flex-1 bg-transparent text-base outline-hidden placeholder:text-muted-foreground sm:text-sm"
          />
          <kbd className="hidden rounded-md border px-1.5 font-mono text-[11px] text-muted-foreground sm:inline">/</kbd>
        </label>
        <div className="col-start-2 row-start-1 flex items-center gap-1 sm:col-start-3">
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
