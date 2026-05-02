## 2025-05-02 - Sidebar micro-UX and Accessibility Polish

**Learning:** Sidebar navigation items without labels (when collapsed) create cognitive friction; tooltips provide necessary affordances. Transitions (all-300 for layout, colors-200 for items) make the interface feel more responsive and high-quality.

**Action:** Always wrap collapsed icon-only buttons in Tooltips and provide clear `aria-label` for toggles. Use consistent transition durations for layout and interactive elements.

## 2025-05-02 - Next.js and TypeScript Build Integrity

**Learning:** Next.js static generation requires `useSearchParams` to be wrapped in a `<Suspense>` boundary. Typos in directives like `"user client"` break hydration. Implicit 'any' errors in callbacks and undefined properties on state objects frequently block builds.

**Action:** Verify all `useSearchParams` usages for Suspense wrappers. Check directive spelling. Use minimal TypeScript casting (`as any`) or interface definitions to unblock builds for focused UX tasks without triggering massive refactors.
