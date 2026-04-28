## 2025-05-14 - Sidebar and Navbar Accessibility
**Learning:** Icon-only buttons and complex triggers like the user profile dropdown require explicit ARIA labels and keyboard support (role, tabIndex, onKeyDown) to be truly accessible. Ant Design Tooltips should be conditionally shown for collapsed sidebar items to avoid visual clutter in expanded mode.
**Action:** Always wrap icon-only toggles in a Tooltip with a descriptive title and add aria-label. For custom triggers in Dropdowns, ensure keyboard interactivity is manually implemented and the Dropdown trigger includes both 'hover' and 'click'.

## 2025-05-14 - Smooth State Transitions
**Learning:** Abrupt changes in sidebar width or hover states can feel jarring. Adding small transitions (300ms for layout, 200ms for colors) significantly improves the perceived quality of the UI.
**Action:** Apply `transition-all duration-300` to layout containers that change size and `transition-colors duration-200` to interactive elements.
