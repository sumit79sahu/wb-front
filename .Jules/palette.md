## 2025-05-14 - Navigation Accessibility and Guidance
**Learning:** Icon-only buttons in collapsed navigation states require both visual (tooltips) and structural (aria-labels) affordances to maintain usability and accessibility.
**Action:** Always wrap icon-only buttons in Ant Design `Tooltip` components and provide conditional `aria-label` attributes that only activate when labels are hidden to avoid redundancy for screen readers.
