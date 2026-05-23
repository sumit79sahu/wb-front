## 2025-05-14 - Sidebar and Navbar micro-UX polish

**Learning:**
- Smooth transitions for sidebar width require fixed width classes (e.g., `w-[250px]`) instead of `min-w` to allow Tailwind's `transition-all` to animate correctly.
- Ant Design's `Tooltip` provides an easy way to give context for collapsed sidebar icons without cluttering the UI.
- Keyboard accessibility for custom trigger elements (like the navbar dropdown trigger) is improved by adding `role="button"`, `tabIndex={0}`, and clear `focus-visible` ring styles.
- The Redux `user` slice type inference can be tricky in this project, often requiring `(user as any)` to access properties like `permissions` or `first_name` without build-breaking TypeScript errors.

**Action:**
- Always use `w-[]` classes for sidebar width animations.
- Ensure all icon-only buttons have `aria-label` and `Tooltip`.
- Fix build errors (TypeScript and Next.js Suspense) before applying UX polish to ensure a stable environment for verification.
