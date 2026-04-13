## 2025-05-15 - Improving Navigation Accessibility and Visual Feedback

**Learning:** Custom interactive elements (like the `Flex` trigger for the `NavbarDropdown`) often miss standard keyboard accessibility. Using `role="button"`, `tabIndex={0}`, and an `onKeyDown` handler to simulate a click on 'Enter' or 'Space' ensures that all users, including those relying on assistive technology or keyboard navigation, can interact with the menu.

**Action:** Always verify that custom UI elements have proper ARIA roles and keyboard listeners. Additionally, for icon-heavy or collapsible navigation, use tooltips to provide clarity and prevent user confusion when text labels are hidden.
