## 2025-05-31 - Sidebar Polish: Transitions, Tooltips, and Focus States
**Learning:** Animating sidebar width with Tailwind's `transition-all` requires `overflow-x-hidden` on the container and `whitespace-nowrap` on child labels to prevent jittery text wrapping during the animation. Additionally, maintaining `!min-w` alongside `w` properties ensures layout stability in flexbox environments.
**Action:** Always combine `transition-all` with `overflow-hidden`, `whitespace-nowrap`, and `shrink-0` on internal elements for smooth sidebar transitions.
