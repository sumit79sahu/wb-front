## 2026-05-08 - Sidebar and Navbar Accessibility & Polish
**Learning:** Icon-only buttons for critical actions (like collapsing/expanding sidebars) lack context for screen readers and visual hover feedback for mouse users. Fixed width transitions are more predictable than min-width for layout-heavy components like sidebars.
**Action:** Always wrap icon-only buttons in Ant Design `Tooltip` and provide an `aria-label`. Use fixed `w-[]` classes with `transition-all` for smooth sidebar resizing.
