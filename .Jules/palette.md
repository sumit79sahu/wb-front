## 2025-05-15 - Enhancing Navigation Accessibility and Feedback

**Learning:** Custom interactive elements built with basic layout components (like `Flex` or `div`) often lack critical accessibility features such as keyboard support (`tabIndex`, key listeners) and ARIA roles. Additionally, icon-only buttons in collapsed navigation states can lead to user confusion without descriptive tooltips or labels.

**Action:**
1. Always wrap custom triggers in `button` elements or provide explicit `role="button"`, `tabIndex={0}`, and `onKeyDown` handlers for Enter/Space keys.
2. Use `focus-visible` Tailwind classes (e.g., `focus-visible:ring-2`) to ensure focus indicators are visible for keyboard users while remaining subtle for mouse users.
3. Implement conditional tooltips (using Ant Design's `Tooltip` or similar) for navigation items that become icon-only in collapsed states.
4. Provide descriptive `aria-label` attributes for all icon-only buttons (e.g., "Collapse sidebar", "Expand sidebar").
5. Add smooth CSS transitions (`transition-all`, `transition-colors`) to state changes like sidebar resizing and hover/focus states to improve perceived responsiveness.
