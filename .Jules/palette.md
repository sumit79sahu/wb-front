## 2025-05-22 - Sidebar Polish
**Learning:** Transitioning width in Tailwind requires the `width` property (`w-[]`) rather than `min-width` (`min-w-[]`) for the `transition-all` utility to animate smoothly. Ant Design's `Tooltip` is an excellent choice for icon-only buttons in collapsed navigation states.
**Action:** Use `transition-all duration-300` and fixed widths for sidebar animations; always provide `aria-label` for buttons that become icon-only when collapsed.
