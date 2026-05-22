## 2024-05-22 - Improved Sidebar Accessibility and Feedback

**Learning:** When a sidebar is collapsed to an icon-only state, users lose the textual context of navigation items. Providing both a visual `Tooltip` and a programmatic `aria-label` ensures that both sighted and screen-reader users can still navigate effectively. Toggle buttons should also have descriptive labels ("Expand sidebar" vs "Collapse sidebar") to clarify their state-dependent action.

**Action:** Always wrap icon-only buttons in `Tooltip` components and provide `aria-label` when the text label is hidden. Ensure toggle buttons have state-specific labels.
