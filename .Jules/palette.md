## 2026-03-31 - [Navigation Polish & Accessibility]
**Learning:** Icon-only toggles and collapsed sidebar items lack affordance and screen reader context without tooltips and ARIA labels. Using Ant Design's `Tooltip` with a conditional `title` prop allows for a clean implementation that only shows when needed (e.g., when the sidebar is collapsed).
**Action:** Always provide `aria-label` for icon buttons and wrap collapsed navigation items in tooltips to maintain usability in compact modes.
