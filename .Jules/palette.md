## 2025-05-14 - Sidebar Smooth Transitions & Accessibility
**Learning:** Abrupt layout shifts when toggling sidebars can be jarring. Adding CSS transitions along with `whitespace-nowrap` and `overflow-x-hidden` ensures a smooth "slide" effect that feels more polished. Accessibility for toggle buttons is often overlooked; `aria-label` and `focus-visible` rings are essential for keyboard users.
**Action:** Always pair width transitions with `overflow-x-hidden` on the parent and `whitespace-nowrap` on children to prevent text wrapping during the animation.
