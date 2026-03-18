## 2025-05-14 - Icon Button Accessibility & Guidance
**Learning:** Icon-only buttons without tooltips or ARIA labels create "silent" UI where users (especially those using screen readers) have to guess the function of an element. Using Ant Design Tooltips conditionally based on the sidebar's `collapsed` state prevents redundant information while ensuring clarity in minimized views.
**Action:** Always wrap icon-only navigation toggles in `Tooltip` components and provide explicit `aria-label` attributes that match the tooltip text.
