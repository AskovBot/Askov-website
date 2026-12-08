import { escapeHtml } from "../site.js";
import type { FaqItem } from "../data/faq.js";

export function faqList(items: FaqItem[]): string {
  return `<div class="faq-list">
  ${items
    .map(
      (item) => `<details class="faq-item">
    <summary>${escapeHtml(item.question)}</summary>
    <p>${escapeHtml(item.answer)}</p>
  </details>`,
    )
    .join("\n  ")}
</div>`;
}
