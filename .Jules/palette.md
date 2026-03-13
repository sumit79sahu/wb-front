## 2026-03-13 - [Navigation Accessibility and Affordance]
**Learning:** Icon-only navigation buttons and collapsed sidebar items lack descriptive labels for screen readers and context for sighted users. Conditional tooltips and ARIA labels provide clarity without visual clutter in the expanded state.
**Action:** Always wrap icon-only buttons in `Tooltip` and provide `aria-label`. For sidebar items, apply `Tooltip` and `aria-label` conditionally based on the collapsed state to avoid redundancy when text labels are visible.
