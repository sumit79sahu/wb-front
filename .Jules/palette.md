## 2025-05-14 - Sidebar navigation tooltips and accessibility polish
**Learning:** Icon-only buttons (like a collapsed sidebar toggle) lack context for screen readers and visual clarity for users. Adding tooltips and ARIA labels provides immediate affordance and accessibility. Consistent focus-visible styles (e.g., using a brand-colored ring) enhance keyboard navigation.
**Action:** Always include `aria-label` and Ant Design `Tooltip` for icon-only action buttons. Use `focus-visible:ring-2` with the brand color (#0096FF) and `transition-all` for a polished interactive feel.
