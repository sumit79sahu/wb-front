## 2025-05-14 - Navigation Accessibility and Feedback
**Learning:** Icon-only buttons in navigation (like sidebar toggles) lack immediate context for both sighted users (missing tooltips) and screen reader users (missing ARIA labels). Collapsed sidebars also hide menu labels, making navigation harder without tooltips.
**Action:** Always wrap icon-only buttons with Ant Design `Tooltip` and provide a descriptive `aria-label`. Use conditional tooltips for sidebar items that only show when the sidebar is collapsed.
