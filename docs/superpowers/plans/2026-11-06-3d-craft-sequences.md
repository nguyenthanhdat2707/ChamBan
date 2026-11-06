# 3D Craft Sequences Implementation Plan

**Goal:** Replace prominent craft videos in the pottery and garment sash experiences with guided 3D demonstrations.

**Architecture:** Extend the existing pottery model with named construction stages and a controlled wave trace. Add a separate lightweight Three.js thread study to the garment deep view, returning to the existing sash model in the final step. Keep film URLs as optional source links only.

**Tech Stack:** Preact, TypeScript, Three.js, Vite.

**Spec:** The approved scope in the 2026-11-06 conversation, alongside `docs/superpowers/specs/2026-11-04-cham-experience-design.md`.

## Constraints

- Preserve story, touchpoints, deep reading, connection flow, and source boundaries.
- Label both demonstrations as interpretive, without claiming an exact historic reconstruction.
- Keep the main flow usable without WebGL and with reduced motion.
- Do not add dependencies or external 3D services.

## Tasks

- [x] Give the pottery model four visually distinct stages and bind them to the existing four-step guide. Keep the static finished vessel in story and point-reading modes.
- [x] Replace the guide's film block with a prominent 3D step control and optional links to the documentary sources.
- [x] Add a procedural 3D thread study for the sash deep view, with clear step controls and a final return to the garment model.
- [x] Remove video embeds and change the sash quick-view call to action to open the 3D demonstration.
- [x] Verify build, whitespace, laptop layout, step transitions, touchpoint and deep-reading paths in the browser.
