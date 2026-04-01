## 2026-04-01 - Tooltip Visibility in Playwright
**Learning:** Ant Design tooltips require a brief delay (at least 500ms-2000ms) after a hover action for the animation to complete and the tooltip to be captured in a screenshot.
**Action:** Use `page.wait_for_timeout(2000)` after `hover()` in verification scripts for Ant Design components.
