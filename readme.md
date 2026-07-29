# Three.js Ocean Shader

A custom, highly configurable GLSL water shader built with [Three.js](https://threejs.org/). 

This project simulates a stormy ocean surface using mathematics and noise functions directly on the GPU. It features an interactive debug panel, high-dynamic-range (HDRI) environment mapping, and distance-based alpha fading for seamless horizon blending.

## Features
- **Custom Shaders:** Written in GLSL (Vertex and Fragment shaders).
- **Perlin Noise:** Calculates realistic, organic wave crests and sea foam.
- **HDRI Environment:** Uses a realistic 360° skybox that the water fades into.
- **Edge Fading:** Distance-based alpha transparency hides the geometry edges seamlessly.
- **Interactive GUI:** Tweak wave speed, elevation, colors, and foam properties in real-time via `lil-gui`.

## Setup & Installation

Make sure you have [Node.js](https://nodejs.org/en/download/) installed.

```bash
# 1. Install dependencies
npm install

# 2. Run the local development server (usually localhost:5173 or 8080)
npm run dev

# 3. Build for production in the dist/ directory
npm run build
```

## Credits
Built as an extension and modification of the "Raging Sea" lesson from [Three.js Journey](https://threejs-journey.com/) by Bruno Simon.
