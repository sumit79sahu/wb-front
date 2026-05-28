## 2026-05-28 - Navbar Dropdown Accessibility
**Learning:** Ant Design Dropdown triggers using custom Flex components need explicit role="button", tabIndex={0}, and aria-labels to be fully keyboard accessible. Using 'hover' as an additional trigger alongside 'click' improves mouse-user discoverability.
**Action:** Always ensure custom trigger components have appropriate ARIA roles and tab indices; prefer using the 'onClick' prop of Menu items over nesting buttons for better styling and accessibility.
