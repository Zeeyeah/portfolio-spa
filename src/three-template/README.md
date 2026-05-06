# `src/three-template/` (copyable 3D template)

Everything in this folder is intended to be portable.

## What you get

- **R3F Canvas wrapper**: `ThreeCanvas.tsx`
- **Multi-viewport `<View />` demo**: `views/MultiViewDemo.tsx`
- **Scene contents**: `Experience.tsx`
- **GLSL example**: `shaders/*` + `components/WaveMesh.tsx`
- **Model loader**: `components/ImportedModel.tsx` (`useGLTF`)
- **Asset typings**: `types/assets.d.ts`

## How to use in your own page

Import the view component:

```tsx
import { MultiViewDemo } from "@/three-template/views/MultiViewDemo";
```

Render it in any client component page:

```tsx
"use client";

export default function Page() {
  return <MultiViewDemo />;
}
```

## Adding your own model

Put `my-model.glb` in:

- `public/models/my-model.glb`

Then set `modelUrl` in `views/MultiViewDemo.tsx`:

```ts
return "/models/my-model.glb";
```

