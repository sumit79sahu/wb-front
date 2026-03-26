## 2024-05-20 - Navigation Accessibility & Feedback
**Learning:** Collapsed sidebars and icon-only buttons create navigation friction for screen reader users and those relying on visual cues. Standard tooltips and explicit ARIA labels are essential for maintaining context when text labels are hidden.
**Action:** Always provide `aria-label` for icon-only buttons and conditional tooltips for collapsed navigation elements. Ensure custom interactive elements have proper ARIA roles and keyboard listeners (Enter/Space) for parity with native buttons.
