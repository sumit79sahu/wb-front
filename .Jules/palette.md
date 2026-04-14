## 2026-04-14 - Tooltips for Collapsed Sidebar
**Learning:** Icon-only navigation in a collapsed sidebar can be ambiguous. Ant Design's `Tooltip` provides a simple way to restore labels on hover without altering the layout.
**Action:** Always wrap icon-only navigation items in a `Tooltip` when the sidebar is collapsed. Use `placement="right"` for standard sidebars to avoid obscuring the menu.

## 2026-04-14 - Sidebar Transitions
**Learning:** Abrupt changes in sidebar width feel jarring. Adding a smooth CSS transition improves the perceived quality of the application.
**Action:** Apply `transition-all duration-300` (or specifically for width/min-width) to the main sidebar container.
