import forgejo from "@/assets/apps/forgejo.svg.asset.json";
import hermes from "@/assets/apps/hermes-light.svg.asset.json";
import immich from "@/assets/apps/immich.svg.asset.json";
import obsidian from "@/assets/apps/obsidian.svg.asset.json";
import pihole from "@/assets/apps/pi-hole.svg.asset.json";
import proxmox from "@/assets/apps/proxmox.svg.asset.json";
import qbittorrent from "@/assets/apps/qbittorrent.svg.asset.json";
import radarr from "@/assets/apps/radarr.svg.asset.json";
import seerr from "@/assets/apps/seerr.svg.asset.json";
import sonarr from "@/assets/apps/sonarr.svg.asset.json";
import unraid from "@/assets/apps/unraid.svg.asset.json";
import vaultwarden from "@/assets/apps/vaultwarden-light.svg.asset.json";

export type Tone = "mint" | "violet" | "ember";

export type App = {
  id: string;
  name: string;
  role: string;
  stat: string;
  icon: string;
  ping: number;
  url: string;
};

export type Section = { id: string; label: string; tone: Tone; apps: App[] };

export const icons = {
  immich: immich.url,
  obsidian: obsidian.url,
  vaultwarden: vaultwarden.url,
  hermes: hermes.url,
  seerr: seerr.url,
  sonarr: sonarr.url,
  radarr: radarr.url,
  qbittorrent: qbittorrent.url,
  proxmox: proxmox.url,
  unraid: unraid.url,
  pihole: pihole.url,
  forgejo: forgejo.url,
};

const app = (
  id: keyof typeof icons,
  name: string,
  role: string,
  stat: string,
  ping: number,
): App => ({ id, name, role, stat, ping, icon: icons[id], url: `https://${id}.haven.lan` });

// Sample content: every number below is placeholder data for the mockup.
export const sections: Section[] = [
  {
    id: "everyday",
    label: "Everyday",
    tone: "mint",
    apps: [
      app("immich", "Immich", "Photos & memories", "48,210 photos", 14),
      app("obsidian", "Obsidian", "Notes & vault sync", "1,284 notes", 9),
      app("vaultwarden", "Vaultwarden", "Passwords", "312 logins", 7),
      app("hermes", "Hermes", "AI agent", "Idle", 31),
    ],
  },
  {
    id: "media",
    label: "Media",
    tone: "violet",
    apps: [
      app("seerr", "Seerr", "Requests", "3 pending", 22),
      app("sonarr", "Sonarr", "TV shows", "4 this week", 18),
      app("radarr", "Radarr", "Movies", "2 upcoming", 17),
      app("qbittorrent", "qBittorrent", "Downloads", "12.4 MB/s", 4),
    ],
  },
  {
    id: "systems",
    label: "Systems",
    tone: "ember",
    apps: [
      app("proxmox", "Proxmox", "Virtualization", "14 guests", 3),
      app("unraid", "Unraid", "Storage array", "62% of 48 TB", 5),
      app("pihole", "Pi-hole", "DNS & ad blocking", "18.2% blocked", 2),
      app("forgejo", "Forgejo", "Git forge", "27 repos", 11),
    ],
  },
];

export const allApps = sections.flatMap((s) => s.apps);

/** Deterministic wave so server and browser render the same chart. */
export const wave = (n: number, seed: number, base: number, amp: number) =>
  Array.from({ length: n }, (_, i) =>
    Math.round(
      base + amp * (Math.sin(i * 0.7 + seed) * 0.6 + Math.sin(i * 1.9 + seed * 3) * 0.4),
    ),
  );

export const vitals = [
  { label: "CPU", value: "11", unit: "%", note: "56 cores · 41°C", data: wave(28, 1, 14, 9), tone: "mint" as Tone },
  { label: "Memory", value: "52", unit: "%", note: "149 of 285 GB", data: wave(28, 4, 52, 5), tone: "violet" as Tone },
  { label: "Storage", value: "62", unit: "%", note: "29.8 of 48 TB", data: wave(28, 7, 60, 2), tone: "ember" as Tone },
  { label: "Network", value: "12.4", unit: "MB/s", note: "1.1 MB/s up", data: wave(28, 2, 30, 22), tone: "mint" as Tone },
];

export const nodes = [
  { name: "pve1", cpu: 18, mem: 64, guests: 6 },
  { name: "pve2", cpu: 7, mem: 41, guests: 5 },
  { name: "pve3", cpu: 9, mem: 53, guests: 3 },
];

export const pihole24h = wave(24, 3, 60, 34).map((v, i) => ({
  total: Math.max(12, v),
  blocked: Math.max(3, Math.round(Math.max(12, v) * (0.14 + (i % 5) * 0.02))),
}));

export const disks = [
  { name: "Parity", size: "16 TB", used: null, temp: 34 },
  { name: "Disk 1", size: "16 TB", used: 81, temp: 33 },
  { name: "Disk 2", size: "16 TB", used: 67, temp: 35 },
  { name: "Disk 3", size: "16 TB", used: 38, temp: 32 },
  { name: "Cache", size: "2 TB NVMe", used: 24, temp: 41 },
];

export const downloads = [
  { name: "ubuntu-26.04-desktop-amd64.iso", size: "5.9 GB", pct: 100, state: "Seeding", eta: "—" },
  { name: "debian-13.2.0-amd64-DVD-1.iso", size: "3.8 GB", pct: 84, state: "Downloading", eta: "2 min" },
  { name: "Fedora-Workstation-Live-43.iso", size: "2.3 GB", pct: 47, state: "Downloading", eta: "6 min" },
  { name: "archlinux-2026.12.01-x86_64.iso", size: "1.2 GB", pct: 12, state: "Downloading", eta: "11 min" },
  { name: "proxmox-ve_9.1-1.iso", size: "1.6 GB", pct: 0, state: "Queued", eta: "—" },
];

export const upcoming = [
  { day: "Mon", date: "28", title: "Harbor Lights", meta: "S02E05 · Sonarr", icon: icons.sonarr },
  { day: "Tue", date: "29", title: "Signal Fire", meta: "S01E08 · Sonarr", icon: icons.sonarr },
  { day: "Thu", date: "31", title: "The Quiet Orbit", meta: "Digital release · Radarr", icon: icons.radarr },
  { day: "Fri", date: "01", title: "Northbound", meta: "S04E01 · Sonarr", icon: icons.sonarr },
];

export const requests = [
  { title: "Paper Lanterns", by: "Maya", status: "Pending" },
  { title: "Low Tide", by: "Sam", status: "Pending" },
  { title: "The Cartographers", by: "Brad", status: "Approved" },
  { title: "Winter Garden", by: "Maya", status: "Available" },
];

export const commits = [
  { repo: "brad/homelab-infra", msg: "Bump Pi-hole and pin Unbound", when: "2h ago", hash: "a41f9c2" },
  { repo: "brad/haven-dashboard", msg: "Add storage array widget", when: "5h ago", hash: "7d03be1" },
  { repo: "brad/dotfiles", msg: "Tidy zsh aliases", when: "Yesterday", hash: "c9e2a70" },
  { repo: "brad/backup-scripts", msg: "Nightly restic snapshot to Unraid", when: "2 days ago", hash: "1b6f4d8" },
];

export const uptime = allApps.map((a) => ({
  ...a,
  pct: a.id === "hermes" ? "99.2" : "100",
  ticks: Array.from({ length: 30 }, (_, t) => (a.id === "hermes" && t === 17 ? "warn" : "ok")),
}));
