## 2026-06-25 - Sidebar tooltips and accessibility enhancements
**Learning:** Collapsed sidebars often leave users guessing about icon meanings. Ant Design's Tooltip provides an easy way to restore these labels visually on hover without breaking the "collapsed" aesthetic. Additionally, icon-only buttons require explicit ARIA labels and focus-visible styles to be truly accessible for keyboard and screen reader users.
**Action:** Always wrap icon-only menu items in Tooltips when collapsed and ensure all toggle buttons have descriptive aria-labels and high-contrast focus rings.
