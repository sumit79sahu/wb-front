## 2025-05-15 - Navigation Accessibility and Feedback Polish
**Learning:** Icon-only toggle buttons (like sidebar collapse/expand) require both visual (Tooltips) and programmatic (ARIA labels) identifiers for optimal UX. Transitions on layout containers (like the Sidebar) should use `transition-all` with a consistent duration (e.g., `duration-300`) to prevent jarring layout shifts.
**Action:** Always check for `aria-label` on buttons without text and ensure `focus-visible` rings are visible for keyboard users in navigation components.
