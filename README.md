# Shtuka Observatory

An interactive 3D guide to shtukas and elliptic curves. How much can you learn about a global object from what happens at a few marked places? Rotate a woven model of a proposed *absolute shtuka*, then follow a single thread through examples where the comparison can be calculated exactly.

**[Take the animated tour](https://cole-dexter.github.io/absolute-shtuka/#tour)** · [Open the 3D viewer](https://cole-dexter.github.io/absolute-shtuka/) · [Primes & global questions](https://cole-dexter.github.io/absolute-shtuka/#principles) · [Base, fibers & legs](https://cole-dexter.github.io/absolute-shtuka/#base) · [Try the Legendre experiment](https://cole-dexter.github.io/absolute-shtuka/#comparison) · [Read the research notes](RESEARCH.md)

[![A woven sculpture with three marked sites beside a period torus with a gold cycle.](docs/media/viewer-preview.jpg)](https://cole-dexter.github.io/absolute-shtuka/)

For a physical example, open the [pendulum](https://cole-dexter.github.io/absolute-shtuka/#base/pendulum), press **Play swing**, and increase the release angle to see how much longer each swing takes. [View all four scenes together](docs/media/base-fibers-legs.jpg).

## Take the guided tour

Sixteen stops connect the proposed weave and shell to examples you can calculate. Watch the pendulum and its point move together, follow prime 5 through abc and Vojta, or see two complex tori with the same shape give different point counts at 7. Each stop has a demonstration you can replay. Use **Chapters** to jump anywhere, or copy the address to share that stop.

Choose **Explore manually** on arrival to skip the guide. During a tour, **Exit tour** or **Escape** hands you the current model and camera. **Play tour** plays the demonstrations and advances between stops. You can pause, move the camera, or go backward at any time. The guide respects your device’s reduced-motion setting.

The [tangent rulers at prime 3](https://cole-dexter.github.io/absolute-shtuka/#tour/tangent-rulers) measure how the parameter changes on one branch of the degree-three correspondence. One unit at 3/128 maps to three units at 27/32. **Reverse** sends one unit back to one third of a unit. Open **Check the arithmetic** for the units and derivative used to place the marks.

## Follow one prime through three questions

The sculpture and shell can label their three marks with the primes of the worked example. Select a mark and follow its link to keep that prime in view. Start at **5** in the example `3 + 125 = 128`. Each reading uses a different property of this same prime.

| Reading | What 5 contributes |
| --- | --- |
| [abc](https://cole-dexter.github.io/absolute-shtuka/#principles/abc) | Since 125 = 5³, the radical includes 5 once. The full radical is 2 × 3 × 5 = 30. |
| [Vojta](https://cole-dexter.github.io/absolute-shtuka/#principles/vojta) | The point 3/128 meets the boundary value 1 at 5 with depth three. Counting that contact once contributes log 5 to the truncated count, the same log 5 that appears in log 30. |
| [GRH](https://cole-dexter.github.io/absolute-shtuka/#principles/grh) | For the Dirichlet character χ₋₄, the value at 5 is +1. Its Euler factor at s = 2 is 25/24. GRH concerns the nontrivial zeros of the full L-function. |

Add **7** to see a prime outside the triple’s boundary that still supplies an Euler factor. [Compare the three renderings side by side](docs/media/prime-readings.jpg). The local calculations are exact. Identifying these marked primes as legs of a proposed absolute shtuka remains a hypothesis.

## Follow the gold thread

1. Open the [Legendre comparison](https://cole-dexter.github.io/absolute-shtuka/#comparison). The default example, `3 + 125 = 128`, gives an elliptic curve with parameter λ = 3/128. Its complex points form the torus on screen.
2. Under **Cyclic isogeny**, select **Quotient by ⟨τ/3⟩**. This map sends the curve to one with parameter λ′ = 27/32. The gold loop winds three times around its image. The viewer draws its path once and labels it **×3**.
3. Select **Around 0**. Following a loop around a puncture in the parameter space changes the gold winding from (0, 3) to (2, 3). **Clear** takes you back.
4. Scroll to **One complex torus, two arithmetic forms**. At prime 7, switch **Quadratic twist** from +1 to −1. The source curve’s point count changes from 12 to 4 while its complex torus looks the same.

## What each model shows

A classical shtuka carries a bundle and a rule comparing it with its Frobenius pullback. The marked places where that rule can have zeros, poles, or other modifications are called its *legs*.

| Model | What to look for |
| --- | --- |
| **Absolute candidate** | The woven surface represents a collection of local lattices. The three marked sites and the gold comparison thread illustrate one possible arrangement. |
| **Base, fibers & legs** | Compare the nested-shell thought experiment with a torus fiber over the punctured Riemann sphere. Track an ideal pendulum’s motion as a point on a Legendre curve. In the classical shtuka over the field of five elements, inspect the marked zeros and pole. |
| **Primes & global questions** | Switch among three readings of the same marked primes. Compare a boundary contact’s depth, its contribution to a radical, and a local factor of a Dirichlet L-function. |
| **Legendre comparison** | A computed period ratio shapes the torus. Transport cycles around three punctures, explore degree-three quotients, and compare a point count with a period calculation of Frobenius. |
| **Classical shtuka** | Two different comparison maps over the field of five elements have the same two zeros and one pole. Switch between them to see what the shared silhouette leaves out. |
| **Arithmetic contacts** | For a coprime triple, inspect which primes meet 0, 1, or ∞. Switch to the pole order of the elliptic j-invariant to see how the same prime can register differently. |

The absolute view is an independent visual interpretation. Levent Alpöge’s December 7, 2026 release announced a candidate notion of absolute shtuki. Its 41 public Lean files omit the definition. The research notes date the evidence, cite the announcement, and work through the mathematics behind the other views. [Sources and scope](RESEARCH.md#what-is-public)

## Using the viewer

Drag to orbit and pinch or scroll to zoom. Tap a marked site to inspect it. With the canvas focused, use the arrow keys to orbit and **+** or **−** to zoom. **Save image** exports the current view as a PNG.

## Run locally

The viewer is a static site. All geometry and arithmetic run in the browser. From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8000 --directory docs
```

Open [localhost:8000](http://localhost:8000/). GitHub Pages serves the same `docs/` directory from `main`. The renderer uses WebGL with a canvas fallback.

To check the arithmetic and geometry, run the test suite with Node.js 22 or newer.

```sh
node --test tests/*.mjs
```

For a mathematical correction or a rendering bug, include the model, selected inputs, and what you expected to see. [Open an issue](https://github.com/cole-dexter/absolute-shtuka/issues)
