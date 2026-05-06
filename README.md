# Next.js + React Three Fiber Template

This repo was converted into a **Next.js (App Router)** template using:

- **React Three Fiber** (`@react-three/fiber`)
- **drei** (including **`<View />` multi-viewport support**)
- **GLSL file imports** (`*.glsl`, `*.vert`, `*.frag`) via `raw-loader + glslify-loader`
- **Model/asset imports** (`*.glb`, `*.gltf`, `*.hdr`, `*.mp3`, etc.) via webpack asset rules (or use `/public`)
- **GSAP** for animation
- **Postprocessing** via `@react-three/postprocessing`

All 3D template code lives under `src/three-template/`.

## Quick start

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Project structure

- **App entry**: `src/app/page.tsx`
- **3D template folder (copy/use this as a unit)**: `src/three-template/`
  - **`views/MultiViewDemo.tsx`**: UI that demonstrates two `<View />` regions in one WebGL canvas
  - **`ThreeCanvas.tsx`**: Shared `<Canvas />` setup (camera, DPR, event routing)
  - **`Experience.tsx`**: “Scene contents” rendered into each `<View />` slot (lights, shader mesh, model, post FX)
  - **`components/WaveMesh.tsx`**: GLSL shader material + GSAP click animation
  - **`components/ImportedModel.tsx`**: GLB/GLTF loader wrapper (`useGLTF`)
  - **`shaders/*`**: Example GLSL files
  - **`types/assets.d.ts`**: TypeScript module declarations for GLSL and asset imports

## How `<View />` works (multi-viewport)

This template uses the stable drei pattern:

- You render **DOM `<View />` elements** where you want your 3D content to appear (these create “viewports”).
- You render **one single R3F `<Canvas />`** (WebGL context) that renders **`<View.Port />`**.
- Anything you put inside each DOM `<View>` is rendered into that view’s bounds.

See `src/three-template/views/MultiViewDemo.tsx`:

- Two view slots:
  - `<View className="viewSlot"> ... </View>`
  - `<View className="viewSlot"> ... </View>`
- One canvas overlay:
  - `<ThreeCanvas> <View.Port /> </ThreeCanvas>`

### Why the Canvas is absolutely-positioned

The `<Canvas />` is rendered as an overlay (`position: absolute; inset: 0`) so the DOM layout defines the view bounds, and the WebGL canvas can “paint into” those regions.

## GLSL support

You can import GLSL as strings and use them in `shaderMaterial`:

- Shaders live in: `src/three-template/shaders/`
- Example usage: `src/three-template/components/WaveMesh.tsx`

GLSL import support is wired in `next.config.mjs`:

- `raw-loader` returns the shader source as a string
- `glslify-loader` enables glslify transforms (optional)

## Model importing support (GLB/GLTF)

You can load models in two common ways:

### Option A: Put models in `/public`

- Place: `public/models/my-model.glb`
- Load with: `url="/models/my-model.glb"`

Update `modelUrl` inside `src/three-template/views/MultiViewDemo.tsx`.

### Option B: Import model files from code (webpack asset rule)

`next.config.mjs` includes an asset rule so imports like this work:

```ts
import modelUrl from "./my-model.glb";
```

Then pass `modelUrl` to `ImportedModel`.

The loader component is `src/three-template/components/ImportedModel.tsx` and uses `useGLTF` from drei.

## Postprocessing

Post FX are configured in `src/three-template/Experience.tsx` using:

- `@react-three/postprocessing` (React wrapper)
- `postprocessing` (core library)

Included effects:

- SMAA
- N8AO
- Bloom
- Vignette
- ToneMapping (ACES Filmic)

## GSAP

GSAP is used in `src/three-template/components/WaveMesh.tsx` to animate the mesh scale on click.

If you want timeline-based animations, create a `useEffect` and clean up with `ctx.revert()` or kill tweens on unmount.

## Common gotchas (Next.js + WebGL)

- **Client Components**: Anything that touches WebGL or the browser (`window`, `document`, R3F `Canvas`) must be in a file with `"use client"`.
- **Flicker during HMR**: During hot reload, `<View />` regions can briefly unmount/remount. `MultiViewDemo` delays mounting the canvas by one tick to avoid a “fullscreen canvas” flash.
- **Asset paths**: `/public/*` is served from the root (`/models/...`, `/textures/...`).
- **Performance**: Keep `dpr={[1, 2]}` and use postprocessing carefully on low-end devices.

## Scripts

- `npm run dev`: dev server
- `npm run build`: production build
- `npm run start`: run production build
- `npm run typecheck`: TypeScript check
- `npm run lint`: ESLint

