import { escapeHtml } from "../site.js";
import type { Capability } from "../data/capabilities.js";

export function capabilityCard(capability: Capability): string {
  return `<article class="card">
  <h3>${escapeHtml(capability.title)}</h3>
  <p>${escapeHtml(capability.description)}</p>
</article>`;
}

export function featureGrid(capabilities: Capability[]): string {
  return `<div class="grid">
  ${capabilities.map((capability) => capabilityCard(capability)).join("\n  ")}
</div>`;
}
