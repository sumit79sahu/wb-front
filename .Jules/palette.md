## 2025-03-09 - Accessible Icon-Only Navigation
**Learning:** Icon-only buttons (like collapsed sidebar items) need both visual tooltips for mouse users and explicit `aria-label` attributes for screen readers to ensure full accessibility.
**Action:** Always pair `Tooltip` with `aria-label` on icon-only interactive elements. Use conditional logic for `aria-label` if the text label is sometimes visible to avoid redundancy.
