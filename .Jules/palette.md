## 2025-05-14 - Sidebar Discoverability & Accessibility
**Learning:** Icon-only navigation (like a collapsed sidebar) can be mysterious to users and inaccessible to screen readers if not properly labeled. Using Tooltips with corresponding ARIA labels provides immediate visual feedback for mouse users and clear context for keyboard/screen reader users.
**Action:** Always wrap icon-only buttons in `Tooltip` components and provide an `aria-label`. Use conditional logic to only apply these when the labels are otherwise hidden (e.g., when collapsed).
