## 2025-05-14 - Navigation Accessibility & Polish
**Learning:** Custom interactive elements in Ant Design/React apps often lack necessary ARIA roles and keyboard support (Enter/Space) when implemented with standard HTML tags like `Flex` or `div`. Icon-only buttons are also frequently missing accessible names.
**Action:** Always provide `role="button"`, `tabIndex={0}`, and an `onKeyDown` handler for custom clickable elements. Ensure all icon-only toggles have `aria-label` and `Tooltip` for better discoverability and accessibility.
