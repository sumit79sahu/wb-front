## 2025-05-15 - Sidebar & Navbar Accessibility Polish

**Learning:** Icon-only buttons (like sidebar toggles) lack inherent labels for screen readers and clarity for sighted users when in a collapsed state.

**Action:** Always add `aria-label` to icon-only buttons and wrap them in an Ant Design `Tooltip` when their purpose might be ambiguous (e.g., when a label is hidden in a collapsed sidebar). Ensure consistent naming for similar actions across different components (e.g., "Collapse sidebar" / "Expand sidebar").

## 2025-05-15 - Interactive State Feedback

**Learning:** Buttons and interactive elements benefit from explicit focus-visible states and smooth transitions to feel more responsive and high-quality.

**Action:** Use Tailwind's `focus-visible:ring-2` for consistent keyboard navigation feedback and `transition-all` or `transition-colors` to avoid abrupt state changes.
