## 2025-05-14 - Navigation Accessibility & Clarity
**Learning:** Icon-only navigation and custom interactive containers (like Flex-based dropdown triggers) often lack proper semantic roles, keyboard support, and visual labels, creating friction for both mouse and keyboard users. Ant Design Tooltips provide an easy way to restore labels for collapsed UI elements without sacrificing space.
**Action:** Always wrap icon-only buttons in Tooltips when collapsed, and ensure custom interactive elements have 'role="button"', 'tabIndex={0}', and an 'onKeyDown' handler for 'Enter'/'Space' keys.
