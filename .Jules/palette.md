## 2025-05-14 - Navigation Accessibility and Clarity
**Learning:** Tooltips are essential for collapsed sidebars, but must be paired with explicit `aria-label` and `focus-visible` states to ensure the interface is both clear for mouse users and accessible for keyboard/screen-reader users.
**Action:** Always wrap icon-only navigation buttons in tooltips and add corresponding `aria-label`, `role="button"`, and `tabIndex={0}` if not using a native button.
