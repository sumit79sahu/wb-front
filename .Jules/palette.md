## 2025-05-15 - Improving Sidebar Accessibility and Visual Feedback
**Learning:** In sidebar designs that support collapsing, icon-only buttons need both tooltips for visual guidance and explicit aria-labels for screen readers. Using Ant Design's Tooltip with a conditional title (`collapsed ? label : undefined`) is a clean way to manage this without extra DOM elements.
**Action:** Always ensure collapsed navigation states include tooltips and ARIA labels. Use smooth transitions for width changes to make the interface feel less abrupt.
