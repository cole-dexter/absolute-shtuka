# Shtuka Observatory

An interactive 3D sculpture and arithmetic notebook investigating what a proposed absolute shtuka might encode. The live geometry is generated in the browser, with orbit, zoom, touch controls, site inspection, adjustable twist, a gold trace and PNG export.

## Run locally

Serve the static site directory using a local HTTP server. In the GitHub Pages layout the site directory is `docs`.

```sh
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000/. The viewer uses ES modules and requires HTTP for local use. All rendering and arithmetic run on the device. The site has no package installation, build step, cloud API or runtime CDN dependency.

## Models

- **Absolute candidate** is an artist’s interpretation of the local-lattice hypothesis. The work of Alpöge and collaborators as of December 10, 2026 does not give this sculpture a canonical three-dimensional topology.
- **[Legendre comparison](https://cole-dexter.github.io/absolute-shtuka/#comparison)** computes a marked period torus and its integral cycle transport. Walk a cycle around 0, 1 and infinity. Explore two degree-three quotient tori, see how loops permute all four possible kernels, and follow the marked cycle through each displayed isogeny. On the source fiber, switch arithmetic forms and compare a finite-field point count with an independent period computation of the ordinary Frobenius unit root modulo the square of the selected prime. Four simulated trace measurements distinguish 16 twists under an explicit ramification assumption.
- **Classical shtuka** realizes exact local orders on the projective line over the field of five elements. Switch between two inequivalent comparison maps with identical orders.
- **Arithmetic contacts** shows where a coprime triple meets the boundary. Switch between contact depth and the pole order of the elliptic j-invariant to see how the two measurements differ at 2. A separate ledger checks the product formula for the determinant of a rational two-dimensional comparison.

Read [the reconstruction and its limits](RESEARCH.md) for the definitions, original calculations, evidence and alternatives. Rendering uses WebGL 2 or WebGL 1, with a projected vector fallback when hardware acceleration is unavailable. Use arrow keys on the focused viewport to orbit, +/− to zoom and Escape to leave expanded view.

## GitHub Pages

The self-contained site can be published from the `main` branch, `/docs` folder. An empty `.nojekyll` file preserves the static site as written. Relative asset paths also work under a project subdirectory.

## Verification

With Node.js 22 or newer, run `node --test tests/*.mjs` to check the exact examples and generated geometry.
