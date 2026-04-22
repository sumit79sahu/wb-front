# Palette's Journal 🎨

## 2026-04-22 - Sidebar and Navbar Accessibility & Micro-interactions
**Learning:** Icon-only buttons and custom interactive elements (like the navbar user dropdown) often lack ARIA labels and keyboard accessibility. Additionally, state transitions (like sidebar collapsing) benefit from smooth CSS transitions to feel less abrupt.

**Action:**
- Fix directive typos that prevent Client Component features from working.
- Add `aria-label` to all icon-only toggle buttons.
- Enhance custom triggers with `role="button"`, `tabIndex={0}`, and `onKeyDown` handlers.
- Use Tailwind's `transition-all` and `duration-300` for layout changes.
- Use Ant Design's `Tooltip` to provide clarity for collapsed sidebar items.
