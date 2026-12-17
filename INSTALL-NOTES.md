# SOLENNE Stage 4 — Combined project

This folder contains the complete project assembled from Stage 1, followed by the file additions/replacements from Stages 2, 3 and 4.

## Run locally

1. Install Node.js 22.12 or newer (Node 22 LTS is recommended for this project).
2. Open this `solenne` folder in VS Code.
3. Open the integrated terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).
5. To check the production build, run:

   ```bash
   npm run build
   ```

## Controls

- Drag to orbit.
- Scroll to zoom.
- Right-drag to pan.
- Use the on-screen buttons to switch between exterior, top-down and courtyard views.
- Toggle the roof and room labels to inspect the plan.

## Important

This is an architectural concept blockout, not a construction drawing. Structural engineering, drainage, accessibility, climate response and local building-code compliance have not been assessed.

The project uses React 19, Vite 8, Three.js and React Three Fiber 9. The package versions are recorded in `package.json`; install dependencies with `npm install` rather than copying `node_modules` from another computer.
