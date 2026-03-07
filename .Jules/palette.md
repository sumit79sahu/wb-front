## 2025-05-15 - Sidebar Toggle Accessibility
**Learning:** Icon-only buttons for navigation toggles (expand/collapse) lack context for screen readers and visual guidance for mouse users on hover.
**Action:** Always wrap navigation toggle icon-buttons in an Ant Design `Tooltip` with descriptive titles ('Collapse sidebar' / 'Expand sidebar') and provide corresponding `aria-label` attributes.
