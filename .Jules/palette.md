
## 2025-05-14 - Navigation Tooltips and Accessibility
**Learning:** Icon-only navigation buttons lack clear affordance and are inaccessible to screen readers without explicit labels and tooltips. Ant Design's Tooltip component provides a consistent way to add these labels without altering the layout.
**Action:** Always wrap icon-only buttons in a Tooltip and provide an aria-label. For collapsible sidebars, ensure tooltips are only active when the sidebar is in its collapsed state to avoid redundant labels.
