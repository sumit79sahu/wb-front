## 2026-04-11 - Sidebar Accessibility and Clarity
**Learning:** Collapsible sidebars often hide labels, leaving only icons. This reduces clarity for sighted users (who might not recognize every icon) and accessibility for screen reader users (who miss the textual context). Adding tooltips and ARIA labels provides the necessary context in both cases.
**Action:** Always wrap collapsed sidebar icons in tooltips and ensure all icon-only buttons have descriptive `aria-label` attributes.
