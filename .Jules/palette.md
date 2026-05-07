## 2025-05-14 - Navigation Polish & Accessibility
**Learning:** Collapsed sidebars (icon-only) significantly reduce cognitive load but create friction when icons are not universally recognizable. Ant Design `Tooltip` components effectively restore this context without layout shift. Additionally, standardizing `aria-label` for sidebar toggles (using "Expand sidebar" and "Collapse sidebar") ensures screen reader consistency.
**Action:** Always wrap icon-only navigation items in tooltips and provide explicit ARIA labels for state-toggling buttons.

**Learning:** Tailwind `transition-all` fails to animate smoothly if `!min-w` or `max-w` are used with arbitrary values that bypass the transition engine.
**Action:** Use fixed `w-` classes (e.g., `w-[80px]` vs `w-[250px]`) for sidebar containers to ensure fluid width transitions.

**Learning:** Critical directives like `"use client"` can be easily mistyped (e.g., `"user client"`), causing silent failures of React hooks in what appear to be functional components.
**Action:** Verify the presence of `"use client"` whenever Redux or state hooks are failing unexpectedly.
