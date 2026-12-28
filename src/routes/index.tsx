import { createFileRoute } from "@tanstack/react-router";

import { Apps } from "@/components/dashboard/Apps";
import { Hero } from "@/components/dashboard/Hero";
import { TopBar } from "@/components/dashboard/TopBar";
import { Widgets } from "@/components/dashboard/Widgets";
import { Updates } from "@/components/dashboard/Updates";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { sections } from "@/lib/haven-data";

export const Route = createFileRoute("/")({
  validateSearch: (search): { q?: string; tab?: string } => {
    const q = search["q"];
    const tab = search["tab"];
    return { ...(typeof q === "string" && q ? { q } : {}), ...(typeof tab === "string" && tab ? { tab } : {}) };
  },
  head: () => ({
    meta: [
      { title: "Orbit — Homelab dashboard" },
      {
        name: "description",
        content: "Orbit homelab dashboard: Immich, Obsidian, Vaultwarden, Proxmox, Unraid, Pi-hole and the rest of the stack on one screen.",
      },
      { property: "og:title", content: "Orbit — Homelab dashboard" },
      { property: "og:description", content: "Every self-hosted tool, its status and live stats on one screen." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { q = "", tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const needle = q.trim().toLowerCase();
  const visible = sections
    .map((s) => ({
      ...s,
      apps: s.apps.filter((a) => `${a.name} ${a.role} ${s.label}`.toLowerCase().includes(needle)),
    }))
    .filter((s) => s.apps.length > 0);

  return (
    <div className="min-h-screen">
      <TopBar
        query={q}
        onQuery={(value) => navigate({ to: ".", search: (prev) => { const { q: _q, ...rest } = prev; return value ? { ...rest, q: value } : rest; }, replace: true })}
      />
      <main className="mx-auto max-w-[112.5rem] space-y-4 px-4 py-5 sm:px-6">
        <h1 className="sr-only">Orbit homelab dashboard</h1>
        <Tabs value={tab === "updates" ? "updates" : "dashboard"} onValueChange={(value) => navigate({ to: ".", search: value === "updates" ? { tab: "updates" } : {} })}>
          <TabsList aria-label="Dashboard views" className="mb-2 h-auto border bg-card p-1">
            <TabsTrigger value="dashboard" className="min-h-10 px-5 data-[state=active]:text-primary">Dashboard</TabsTrigger>
            <TabsTrigger value="updates" className="min-h-10 px-5 data-[state=active]:text-primary">Updates</TabsTrigger>
          </TabsList>
          <TabsContent value="dashboard" className="space-y-4">
            {needle ? null : <Hero />}
            <Apps sections={visible} />
            {needle ? null : <Widgets />}
          </TabsContent>
          <TabsContent value="updates"><Updates query={q} /></TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
