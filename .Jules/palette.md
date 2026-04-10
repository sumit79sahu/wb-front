## 2026-04-10 - Navigation Accessibility & Tooltips
**Learning:** Collapsed sidebars often suffer from "mystery meat navigation" where icons lack context. Non-semantic interactive elements (like divs used as dropdown triggers) are invisible to keyboard and screen reader users without proper ARIA roles and tab indices.
**Action:** Always provide Tooltips for icon-only buttons in collapsed states. Ensure custom interactive components have `role="button"`, `tabIndex={0}`, `aria-label`, and keyboard event handlers for 'Enter' and 'Space'.
