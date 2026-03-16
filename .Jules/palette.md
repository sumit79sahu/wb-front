## 2025-05-14 - Enhanced Navigation Toggle Accessibility and Feedback
**Learning:** Icon-only buttons for critical navigation actions (like sidebar toggling) often lack clear labels for screen readers and visual hints for mouse users. Combining `aria-label` with Ant Design's `Tooltip` provides a dual-layer improvement.
**Action:** Always wrap icon-only navigation toggles in Tooltips and provide descriptive `aria-label` attributes. Use directional placements like `right` for sidebars and `bottom` for top bars.
