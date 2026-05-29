## 2026-05-29 - Sidebar Tooltips and Accessibility
**Learning:** Collapsed sidebars often lose context when labels are hidden. Ant Design Tooltips provide an easy way to restore this context without disrupting the layout. Consistent focus-visible styles are crucial for keyboard-only users to track their position in navigation. Standardizing on standard Tailwind utilities like `outline-none` instead of `outline-hidden` ensures better compatibility.
**Action:** Always wrap icon-only navigation buttons in tooltips and ensure toggle buttons have clear ARIA labels and focus-visible indicators.
