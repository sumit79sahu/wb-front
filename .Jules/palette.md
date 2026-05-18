## 2025-05-15 - Sidebar Polish and Accessibility
**Learning:** Adding transitions to sidebar width changes requires using `w-` classes instead of `min-w-` to ensure smooth animation in Tailwind. Icon-only buttons should always have `Tooltip` and `aria-label` for accessibility.
**Action:** Use fixed width classes and `transition-all` for sidebar layouts; always wrap icon toggles with Ant Design Tooltips.
