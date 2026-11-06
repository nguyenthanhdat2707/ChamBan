# Chạm Bản Refactor and UI/UX Implementation Plan

**Goal:** Make the current prototype easier to maintain while fixing verified image state and interaction issues.

**Architecture:** Keep the existing Preact and Three.js scenes. Move routing into a small typed module and component, give the garment journey its own component, and keep display state close to the view it controls. Avoid changing cultural content or visual direction.

**Tech Stack:** TypeScript, Preact, Three.js, Vite.

**Spec:** `docs/superpowers/specs/2026-11-04-cham-experience-design.md`; current chapter additions in `docs/superpowers/specs/2026-11-05-cham-ban-preserve-and-contribute-design.md`.

**Constraints:** Preserve the current dirty worktree; add no dependencies; do not commit or push; keep the 3D and reading flows, source labels, and fallbacks.

## Tasks

- [x] Extract route parsing/navigation into `src/routing.ts`, app composition into `src/App.tsx`, and garment journey into `src/ChamExperience.tsx`. Keep `src/main.tsx` as the bootstrap.
- [x] Give each journey image its own failure state, keyed by image source.
- [x] Make the artifact deep reading screen modal for keyboard users, with focus entry, Escape, focus containment, and return focus.
- [x] Improve small interactive text and focus visibility while retaining the existing visual language and laptop layout.
- [x] Run `npm run build` and verify the homepage, both journey types, deep reading, and responsive layout in a real browser. The missing-image branch was inspected in code but could not be simulated in the browser tooling.
