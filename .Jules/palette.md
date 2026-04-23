## 2025-05-15 - Sidebar and Navbar Accessibility
**Learning:** Custom interactive elements (like `Flex` containers used as dropdown triggers or custom buttons) often lack necessary accessibility markers like `role`, `tabIndex`, and keyboard event handlers. Additionally, icon-only buttons need `aria-label` and `Tooltip` for clarity.
**Action:** Always verify custom interactive components for ARIA roles and keyboard support. Add `aria-label` and Ant Design `Tooltip` to all icon-only action buttons.

## 2025-05-15 - Next.js "use client" Directives
**Learning:** Typos in directives like `"user client"` instead of `"use client"` go unnoticed by some linters but completely break React hook functionality in Next.js, leading to silent failures or unexpected behavior.
**Action:** Specifically check the directive at the top of client-side components if hooks are behaving strangely.

## 2025-05-15 - Ant Design Menu Item Pattern
**Learning:** Nesting a `<button>` inside an Ant Design `Menu` item `label` can cause inconsistent styling and focus issues. Ant Design provides an `onClick` prop directly on the menu item object.
**Action:** Prefer `onClick` on the menu item object and use a simple string or fragment for the `label`.
