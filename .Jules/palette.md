## 2025-05-15 - Sidebar Polish and Build Stability
**Learning:** Adding micro-UX improvements like transitions and tooltips to complex components like a Sidebar often reveals underlying TypeScript gaps. Providing a central state interface (e.g., `UserState`) is cleaner than local `any` casting.
**Action:** Always check for existing Redux slice definitions and enhance them with proper interfaces before using `useAppSelector` in polished components. Wrap `useSearchParams` in `Suspense` early to avoid build-time static generation failures.
