# Orbit update handoff for Hermes

## Intent

The single **Apply updates** button is for Hermes to coordinate **all available update sources**, not just updates to Hermes. The update overview is under **At a glance** on the main dashboard. There is no separate Updates tab.

The owner confirmed **SSH** as the connection method and **local homelab hosting** for Orbit. The exact execution host and access configuration still need confirmation.

## Current implementation

- `src/lib/haven-data.ts`: `sampleUpdates` supplies illustrative entries; `updateExecution` describes the intended all-source scope and the disconnected capability state. Neither is an API or a job queue.
- `src/components/dashboard/UpdateOverview.tsx`: displays the chart, tool list and disabled Apply updates button. The button has no execution handler.
- `src/components/dashboard/Widgets.tsx`: places the overview in At a glance.
- `src/test/update-application.test.tsx`: ensures sample updates cannot be applied from the UI.

**No update commands run.** PatchMon and Hermes task delivery are not connected. Do not treat the example IDs, hosts or release descriptions as verified update targets. There is no MCP server or remote task endpoint configured for this capability.

## Integration work still required

1. Orbit will run inside the homelab. Confirm the exact Hermes execution host and how an approved job reaches it. SSH is the confirmed execution method, not evidence of a task API. Do not infer an endpoint or SSH target from the Hermes shortcut or a sample host name. Do not spawn an SSH subprocess from the Lovable-hosted app; its server runtime does not support subprocess execution. A local Hermes runner is a proposed execution boundary, not an installed service.
2. Connect live update inventories for the owner's available sources, with stable source and target IDs and actual versions. PatchMon findings and execution capabilities must be verified separately.
3. Establish owner authentication and authorization before accepting any request to update private servers. Never expose execution through a public, unauthenticated MCP tool or endpoint.
4. Use one server-side handoff for both UI and any future authenticated agent tools. Validate the caller and resolve approved targets against the latest live inventory; never accept arbitrary shell commands from a browser or tool input.
5. Before submitting, show the live targets and possible restarts for confirmation. Only then dispatch a single deduplicated request to Hermes covering the available sources; report unsupported targets rather than silently skipping them.
6. Return per-source and per-target results. Do not mark an update applied until Hermes confirms completion and a fresh inventory verifies it. Preserve failures and partial completion.

## SSH execution boundaries

- Keep SSH private keys with the execution service, never in frontend code, tool arguments, logs or task results.
- Verify SSH host keys against trusted configuration. Never disable host-key checking.
- Use configured, allowlisted source adapters and targets with least-privilege update permissions. Do not construct shell commands from sample names, host labels or arbitrary user input.
- For each available source, the runner must discover the appropriate update mechanism, apply only the confirmed inventory and return a result. Host packages, container images and application releases are different mechanisms; a single blanket package-manager command does not cover them all.
- Do not expose SSH or private update execution publicly as a workaround for missing authentication. Choose and verify the authenticated handoff after deployment and access are confirmed.

The integration design above is proposed work, not an implemented protocol. Do not enable the button merely by changing the disconnected metadata: first implement and verify the authenticated execution path.