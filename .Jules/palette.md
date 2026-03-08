## 2025-05-22 - Conditional Tooltips for Collapsed Navigation
**Learning:** Adding tooltips to sidebar items only when the sidebar is collapsed avoids redundant information for mouse users while providing necessary context when labels are hidden.
**Action:** Use `title={collapsed ? label : undefined}` in Ant Design Tooltips for sidebar items.

## 2025-05-22 - Improving Accessibility for Icon-Only Navigation Buttons
**Learning:** Icon-only buttons for sidebar toggles (collapse/expand) require explicit ARIA labels and tooltips to be both accessible to screen readers and intuitive for sighted users.
**Action:** Always wrap icon-only navigation buttons in `Tooltip` and provide `aria-label`.
