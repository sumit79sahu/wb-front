## 2026-03-20 - Enhanced Dropdown Accessibility
**Learning:** Custom interactive triggers for UI library components like Ant Design's Dropdown need explicit ARIA roles, tab indexing, and keyboard event handlers (onKeyDown) to be truly accessible, as the library may only handle mouse interactions by default on non-native trigger elements.
**Action:** Always add role="button", tabIndex={0}, and an onKeyDown handler for 'Enter' and 'Space' when using a non-interactive element as a dropdown trigger.
