import { describe, expect, it } from "vitest";
import { allApps, uptime } from "@/lib/haven-data";

describe("Planned tools", () => {
  it("lists Wolf as planned for Proxmox without claiming measured uptime", () => {
    expect(allApps.find((a) => a.id === "wolf")).toMatchObject({
      name: "Wolf",
      role: "Headless gaming · Proxmox",
      stat: "Planned",
      url: "https://github.com/games-on-whales/wolf",
    });
    expect(uptime.some((a) => a.id === "wolf")).toBe(false);
  });
});
