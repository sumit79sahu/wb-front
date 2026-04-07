## 2025-05-15 - Enhance Sidebar Accessibility and Feedback
**Learning:** When using a collapsible sidebar, icon-only states significantly benefit from both `aria-label` for screen readers and Ant Design `Tooltip` for visual clarity. Adding smooth CSS transitions (`transition-all`) to the sidebar container makes the state change feel more deliberate and less jarring.
**Action:** Always wrap collapsed navigation icons in tooltips and ensure buttons have descriptive `aria-label` attributes.
