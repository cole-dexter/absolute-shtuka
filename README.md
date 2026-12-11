# Shtuka Observatory

What can a few marked places tell you about a whole mathematical object? Shtuka Observatory is an interactive 3D guide to that question. Start with a woven sculpture, follow one thread to a marked place, then switch to examples where you can calculate exactly what happens there.

**[Explore the unified model](https://cole-dexter.github.io/absolute-shtuka/#unified)** · [See the bare form](https://cole-dexter.github.io/absolute-shtuka/#unified/bare) · [Take the animated tour](https://cole-dexter.github.io/absolute-shtuka/#tour)

## See how the models connect

[![A cutaway woven shell connected to models of prime contacts, a complex torus and a pendulum. Dashed strands represent proposed links. Solid strands trace worked examples.](docs/media/unified-model.jpg)](https://cole-dexter.github.io/absolute-shtuka/#unified)

Start at the strip carrying the whole triple on the lower rim and follow its gold path to the torus. The fraction **3/128** from the triple **3 + 125 = 128** selects an elliptic curve. Follow the turquoise branch to the pendulum. A release angle of about **17.6°** selects that same curve, and the swing traces one of its real ovals. The dashed threads show the proposed links back to the woven center. Tap a small ring or choose a part under **Inspect the model** for a closer view and its calculation. [Explore the connections](https://cole-dexter.github.io/absolute-shtuka/#unified)

The **4D rotation** control lets you see a higher-dimensional construction at work. The torus is intrinsically a surface. We place it in four real coordinates, turn it there, then project the result into three dimensions. Its outline can change while its period ratio and arithmetic stay fixed. Dragging the camera lets you orbit the resulting 3D scene.

## The bare form

[![One ribbed surface twists around a central opening and flares into three mouths.](docs/media/bare-form.jpg)](https://cole-dexter.github.io/absolute-shtuka/#unified/bare)

From the exploded model, choose **Bare form** to watch the pieces fold together into a continuous surface. Choose **Exploded view** to follow the assembly in reverse. For a landmark, follow the larger of the two beaded rings on the far right. Its opening stays visible as the hoop unrolls into the right-hand sleeve. The smaller ring moves into the recessed inner edge. Elsewhere, follow the fold across each piece as it changes shape. Five body sections meet the three collars along shared edges. Move the **Assembly** slider to **50%** and let go, or [open the sculpture paused halfway](https://cole-dexter.github.io/absolute-shtuka/#unified/bare?assembly=50). Drag the sculpture to inspect the loose edges from behind, then move the slider toward **100%** to see those edges meet. **Play** resumes the motion and **Pause** holds the current pose. The shape, the way the pieces meet, and the number of openings are choices made for this portrait.

## How to read the shell

[![Reading the shell. The inner weave represents the whole object, the blue grid gives each place an address, and a copper thread leads to one marked contact.](docs/media/shell-guide.jpg)](https://cole-dexter.github.io/absolute-shtuka/#base)

In arithmetic geometry, a *local* question asks what happens near one point or at one prime. A *global* question asks how those observations fit together. The shell gives you a way to move between the two viewpoints. Choose **Inner weave**, then **One contact**, to follow the same object from the whole to one marked place. [Open the cutaway shell](https://cole-dexter.github.io/absolute-shtuka/#base)

| What you see | How to read it |
| --- | --- |
| A weave inside the cutaway | Imagine all the local data as one object. The dashed gold trace on the cutaway weave stands for a rule that would compare those data. |
| A copper thread running out to a ringed patch | Follow it to inspect one place where the comparison could change the local data. In a classical shtuka, such a marked place is called a *leg*. |
| The blue gridded shell | The surface gives each patch a visible address. Its curvature, the distance to the weave, and the choice of three patches belong to the illustration. |

To give a patch a concrete meaning, switch to the classical example. It uses arithmetic modulo 5, and its comparison rule multiplies by `t(t − 1)`. At `t = 1` the factor `t − 1` vanishes once, so that leg has order +1. Now double the multiplier. The two zeros and the pole stay in the same places, with the same orders, yet at `t = 2` the answer changes from 2 to 4. Over the field of five elements these are different objects. In the leg inspector, enlarge the coefficient field: the first extension that identifies them has 625 elements. The three local orders stay fixed throughout. [Inspect the classical legs](https://cole-dexter.github.io/absolute-shtuka/#base/legs) · [Switch the multiplier](https://cole-dexter.github.io/absolute-shtuka/#tour/classical-multiplier)

On December 10, Peter Scholze said that he understood Alpöge to mean a hypothetical shtuka over Spec ℤ. He singled out the proposed arithmetic base and its notion of infinitesimal change as especially relevant for Diophantine questions. He has no knowledge of the unpublished construction and says the key definition may be separate. In the viewer, the shell gives places an address. The Hodge-line experiment shows what a change of base point actually does in a known family. [Scholze’s first-hand account](https://mathoverflow.net/a/519575) · [Move the Hodge line](https://cole-dexter.github.io/absolute-shtuka/#comparison/hodge)

The woven portrait’s A, B and C pin three questions to the drawing. They carry no assigned mathematical order. At a known p-adic leg one can do better. In a local line, requiring one or two powers of a parameter ξ selects successively smaller lattices. Move the selector to see how many residue-field layers the change costs. [Inspect a known local modification](https://cole-dexter.github.io/absolute-shtuka/#observatory/local)

The absolute-shtuka sculpture is an independent interpretation inspired by Levent Alpöge’s December 2026 announcement of a candidate definition. The December 7 statement archive leaves the proposed comparison unspecified. The worked examples use established mathematics and state the assumptions behind each calculation. [Research notes and sources](RESEARCH.md#what-is-public)

## Choose an experiment

| Start here | Something you can try |
| --- | --- |
| [Base and fiber](https://cole-dexter.github.io/absolute-shtuka/#base/family) | A point on the parameter sphere selects a whole elliptic curve, drawn as a torus. Switch to the plane to keep the same curve in a new chart. Move the point to see the curve change. |
| [Physical pendulum](https://cole-dexter.github.io/absolute-shtuka/#base/pendulum) | Play the swing. The angle and velocity of the bob determine the moving point on the curve. Increase the release angle and compare the predicted periods. |
| [Arithmetic contacts](https://cole-dexter.github.io/absolute-shtuka/#arithmetic) | At prime 5, the number 3/128 meets the boundary value 1. The difference is 125/128, so three factors of 5 give the contact a depth of three. |
| [Legendre comparison](https://cole-dexter.github.io/absolute-shtuka/#comparison) | Carry a loop around a puncture or map the torus onto a second torus. In the point-count experiment below it, flip the twist from +1 to −1. The two curves have the same complex shape, yet the number of points modulo 7 changes from 12 to 4. |
| [Tangent rulers at 3](https://cole-dexter.github.io/absolute-shtuka/#comparison/rulers) | Measure a change **along the parameter line**. On the selected branch, one unit at 3/128 maps to three at 27/32. Reverse the map and one unit goes to a third. Open **Check the arithmetic** to see how each ruler is calibrated. |
| [The Hodge line](https://cole-dexter.github.io/absolute-shtuka/#comparison/hodge) | Change an infinitesimal direction in the base. Compare how the line of holomorphic differentials responds at the two marked elliptic curves. |
| [Differentials across the quotient](https://cole-dexter.github.io/absolute-shtuka/#comparison/norms) | Read what the degree-three map does to an integral differential at 3, then see how the same map changes its squared norm on the complex torus. |
| [Fixed primes, growing height](https://cole-dexter.github.io/absolute-shtuka/#research/height) | Change the triple while keeping the same four prime readings. Track how close the real point is to the boundary and how large its numerator and denominator become. |

### One prime through three questions

Keep prime **5** selected in the example `3 + 125 = 128` and switch readings. Each scene uses a different piece of information about the same prime.

| Reading | What 5 contributes |
| --- | --- |
| [abc](https://cole-dexter.github.io/absolute-shtuka/#principles/abc) | The *radical* counts each distinct prime dividing the triple once. Although 125 = 5³, the factor at 5 is just 5. The full radical is 2 × 3 × 5 = 30. |
| [Vojta](https://cole-dexter.github.io/absolute-shtuka/#principles/vojta) | A contact of depth three contributes 3 log 5 to the full count. Counting that place once gives log 5 in the *truncated* count. |
| [Generalized Riemann hypothesis (GRH)](https://cole-dexter.github.io/absolute-shtuka/#principles/grh) | The chosen Dirichlet character assigns +1 to 5. At `s = 2` this supplies the factor 25/24 to an infinite product. GRH concerns the nontrivial zeros of the resulting L-function. |

Add 7 in the last scene. It divides none of the three integers, yet it supplies a factor to the same L-function. [Compare the three readings side by side](docs/media/prime-readings.jpg)

## Tour and controls

The 20-stop tour includes the Hodge-line and differential-unit experiments, then finishes with the exploded view and the bare form. On desktop the guide sits below the sculpture, the model inspector sits to its right, and the final bare form opens across the full workbench. On a phone, **Back** and **Next** stay directly below it. Use **Chapters** to jump to any experiment, including during a demonstration. **Pause** stops the demonstration in place. **Exit tour** or **Escape** returns to manual viewing. With reduced motion enabled, the tour starts paused and scene changes appear immediately.

During the tour, an arrow points to the feature being discussed and follows it as you rotate the model. In the shell lesson, choose **Follow the weave to a marked place** to trace a copper thread from the fabric to ring A. In the Vojta lesson, the arrow moves from three fine hoops to the single gold collar counted at prime 5. Lessons about numerical readings point to the relevant result in its panel. Use **Annotations** to hide or restore these guides. [Follow the copper thread](https://cole-dexter.github.io/absolute-shtuka/#tour/shell-contacts) · [Compare the two counts](https://cole-dexter.github.io/absolute-shtuka/#tour/vojta-truncation)

The **Dark mode** switch in the header changes the page and the 3D background to OLED black. The viewer follows your system theme until you use the switch, then remembers your choice on this browser.

Drag to orbit and pinch or scroll to zoom. Tap a mark or choose it from the list to inspect it. With the canvas focused, use the arrow keys to orbit and **+** or **−** to zoom. **Save image** exports the scene as a PNG.

## Run locally

This is a static site with no install or build step. From the repository root, serve the `docs/` directory with Python 3.

```sh
python3 -m http.server 8000 --directory docs
```

Open [localhost:8000](http://localhost:8000/). GitHub Pages serves the same directory from `main`. The renderer uses WebGL with a canvas fallback. To check the arithmetic, geometry, and tour controls, run the tests with Node.js 22.7 or newer.

```sh
node --test tests/*.mjs
```

To report a mathematical correction, include the scene, inputs, and calculation. For a display or control problem, include the scene link, browser, and steps to reproduce it. [Open an issue](https://github.com/cole-dexter/absolute-shtuka/issues)
