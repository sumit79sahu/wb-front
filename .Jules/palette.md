## 2025-05-22 - Accessibility and Interaction Polish

**Learning:** Interactive elements like sidebar toggles and user dropdowns often lack proper ARIA labels and keyboard support when built with custom containers (like Flex) or icon-only buttons. Transitions for layout changes (like sidebar collapse) are essential for a smooth feel.

**Action:**
- Always wrap icon-only buttons in tooltips and provide `aria-label`.
- Ensure custom trigger elements have `role="button"`, `tabIndex={0}`, and handle `onKeyDown`.
- Apply CSS transitions for state-driven layout changes.
- Fix typos in directives (e.g., `"user client"` -> `"use client"`) as they can break client-side functionality.
