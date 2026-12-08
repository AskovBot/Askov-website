import { escapeHtml } from "../site.js";

export interface Step {
  title: string;
  text: string;
}

export function steps(steps: Step[]): string {
  return `<ol class="steps">
  ${steps
    .map(
      (step) => `<li>
    <strong>${escapeHtml(step.title)}</strong>
    <p>${escapeHtml(step.text)}</p>
  </li>`,
    )
    .join("\n  ")}
</ol>`;
}
