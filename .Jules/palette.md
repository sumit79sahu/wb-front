## 2025-05-14 - Sidebar tooltips for collapsed state
**Learning:** Icon-only navigation can be confusing for users without text labels. Adding tooltips provides immediate clarity while maintaining a clean, collapsed UI. In Ant Design, Tooltips should be conditionally enabled based on the collapsed state to avoid redundant information in the expanded view.
**Action:** Use Ant Design's `Tooltip` with `placement="right"` for collapsed sidebars. Ensure the tooltip title is `null` when expanded to prevent it from showing over the text label.
