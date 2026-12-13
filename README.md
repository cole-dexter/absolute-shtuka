# Shtuka Observatory

**[Explore the five experiments](https://cole-dexter.github.io/absolute-shtuka/) · [Open the 48-prime atlas](https://cole-dexter.github.io/absolute-shtuka/#transfer/atlas) · [Explore the 3D transfer model](https://cole-dexter.github.io/absolute-shtuka/#transfer)** · [Take the guided tour](https://cole-dexter.github.io/absolute-shtuka/#tour) · [Read the proposed definition](research/foundations/ABSOLUTE-CANDIDATE.md) · [Browse research by subject](research/README.md)

At the 21st multiple of one elliptic point, two primes meet the same boundary for the first time. At **163** the contact is one layer deep. At **181** it is two. Why does one prime contribute an extra factor, and how could a single mathematical object record the difference?

Shtuka Observatory is an interactive 3D viewer and an independent research project on absolute shtukas. It pairs visual models with exact arithmetic, mathematical arguments and selected Lean proofs. Our [elliptic construction](research/jets/JET-TRANSFER.md) is a candidate for review. The [public sources we checked](research/RESEARCH.md#what-is-public) leave Levent Alpöge’s proposed definition unspecified.

[![What is an absolute shtuka? Three rings show the first contacts at 21P, with 181 highlighted.](docs/media/reconstruction.jpg)](https://cole-dexter.github.io/absolute-shtuka/)

**December 13 research update.** [Start with the three parts of the candidate](research/foundations/ABSOLUTE-CANDIDATE.md#what-the-current-construction-explains). We can encode a marked elliptic curve in [one tensor](research/foundations/ORDERED-TENSOR.md) and recover repeated-prime weight from [integral maps](research/foundations/GLOBAL-WEIGHTS.md). The [bound for the entire orbit](research/heights/TWO-SLOT-BOUND.md) depends on external tensor geometry. A [one-variable lifting estimate](research/heights/ARTIN-HASSE.md) would give a separate proof and remains open.

**Which tensors does the diagram force?** The [new derivation](research/foundations/INTRINSIC-TENSOR.md) recovers the trace tensor from functions on the jet schemes. On our cubic two global outputs determine three possible marks with identical boundary contacts. The [exact test](scripts/check_intrinsic_tensor.py) compares all three through 21 multiples. The log size of a finite nilradical measures exactly the first-contact excess. Deriving its asymptotic bound directly from the comparison maps remains open.

**What can arithmetic tensors recover?** Our [norm experiment](research/foundations/NORM-TENSOR.md) distinguishes two cubic fields that agree through the quadratic test. Using OpenAI’s adelic comparison rules, [three local samples](research/foundations/NORM-TENSOR.md#a-three-site-experiment-that-recovers-a-marked-field) recover the depths of a scalar mark above 31. The tensor is additional structure in this proposal. The independent global height bound remains open.

**How much structure can the arrows recover?** Our [semiabelian candidate](research/foundations/ABSOLUTE-CANDIDATE.md#a-candidate-for-semiabelian-groups-at-good-primes) now covers tori and higher-dimensional abelian varieties. [Compare three examples interactively](docs/structure.html). At 5 the Jacobian of $y^2=x^5+x^2+2$ needs four ghosts. The least one-shift multiplier is 25, and [the derivative explains the extra factor of 5](research/jets/ABELIAN-QUOTIENT.md). [Two prime directions](research/foundations/EMPTY-CORNER.md) recover the missing group and the rational base in this model. On sections the [obstruction to a global point](research/descent/QUOTIENT-DESCENT.md) survives every fixed finite extension. The [height calculation](research/heights/TRANSLATION.md) rules out lifting translation by permutations in a proposed three-matrix argument. These are project derivations for review.

**December 12 update.** The [new OpenAI manuscripts](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026) give an independent approach to related questions. We used their Witt weights and Euler differential to [compare two integral lattices on the same line](research/jets/CONTACT-ATLAS.md). The resulting finite module measures how much depth a single differential misses. Its normalized size is unchanged in field towers. Our [Lean proof](formal/OrbitBalance.lean) checks the orbit bound **assuming** a logarithmic abc inequality and the stated arithmetic inputs. We have not independently rebuilt OpenAI’s proof library.

**What can the tower remember?** On our cubic, replacing $P$ by $31P$ only at 5 gives [a false global mark](research/descent/WITT-FRAMES.md#one-false-mark-on-the-original-curve). All orders of the additive comparison accept it with Frobenius kept modulo 25. Order three with Frobenius modulo 125 detects it. We [derive how many digits are recoverable](research/deformation/JET-PRECISION.md) at supersingular primes and [show why ordinary primes differ](research/descent/WITT-FRAMES.md#ordinary-reduction-changes-the-answer). At 7 the same substitution passes every local test of this kind. We [rule it out using 5 and 11](research/descent/FRAME-DESCENT.md#three-first-order-tests) if the derivatives respect one global integral line. The [simultaneous transfers](research/jets/MIXED-QUOTIENT.md) determine that line over the integral base. The [refined candidate](research/foundations/ABSOLUTE-CANDIDATE.md#which-comparisons-belong-to-one-object) requires compatibility when primes are removed.

**Can every finite test pass for the wrong point?** Yes, if the global change of differential can vary between lists. We [classify the false matches](research/descent/PROFINITE-FRAMES.md) on this cubic. One changes the local point at $3/8$ of primes in natural density. For a change at 7 alone, we [compute how large a field is needed](research/descent/FIELD-COST.md) to conceal it. On the three-punctured line at 59, [one additional constant](research/spectral/FRAME-SPECTRUM.md) distinguishes two marks that share an entire family of local Euler factors.

**A finite description at every order.** We [reconstruct the special fibre of the elliptic jet](research/jets/JET-PUSHOUT.md) from a finite group scheme map. The same calculation specifies which Witt coordinates become global functions. [Testing 625 lifts at 5](scripts/check_jet_pushout.py) shows that counting the kernel alone misses a necessary Frobenius correction. On our original curve, [a different test at 5](research/jets/JET-PUSHOUT.md#a-map-that-a-point-search-cannot-see) recovers the full map even though its only geometric point is zero.

**What happens when a dial has no global zero?** We [compute the obstruction](research/heights/CUBIC-TORSOR.md) on the cubic and recover the first elliptic logarithm digit in both cases. The lowest degree of a global function varying along the lifts jumps from one to $p$ at inert primes. [Try adding ε](https://cole-dexter.github.io/absolute-shtuka/#research/arithmetic-digits?p=5&jet=1&eps=1) in the Witt comparison to see the difference. Our [new determinant argument](research/heights/CUBIC-WRONSKIAN.md) makes every point off the three boundaries eligible as a target at sufficiently large auxiliary primes.

**A step inside the height argument.** We [derive a two-slot polynomial construction](research/heights/CUBIC-JETS.md) for this cubic family. The same Frobenius displacement that moves the dials enters the proof, and we show why dropping it would fail. We then [reduce the orbit estimate to OpenAI’s finite obstruction theorem](research/heights/SQUARE-PROBES.md). This route avoids assuming abc directly. The full obstruction remains an external input. We independently cover two restricted cases involving [second-slot degrees](research/heights/WITT-DEGREE.md) and [the number of decoding rules](research/heights/MASK-BUDGET.md). A [new reduction using lattice volumes](research/heights/FRAME-HEIGHT.md) would suffice for the orbit if one can bound the height of a single Witt jet at zero.

## Five experiments with one marked curve

Start with [163 and 181](https://cole-dexter.github.io/absolute-shtuka/#lab/contacts/1). Then inspect the [four tensor slices](https://cole-dexter.github.io/absolute-shtuka/#lab/tensor/3) encoding the marked curve. Change the [depth at 5](https://cole-dexter.github.io/absolute-shtuka/#lab/digits/15) and the [precision in a ramified extension](https://cole-dexter.github.io/absolute-shtuka/#lab/fields/2). Finally, [compare 21 ranks](https://cole-dexter.github.io/absolute-shtuka/#lab/growth/21). Gold bars give lower bounds. The seven unresolved cofactors leave the exact fractions open at four ranks.

Use **Copy link** to share a reading. Open **How the measurement works** for the formula or **Read derivation** for the full argument.

## [3D model library](https://cole-dexter.github.io/absolute-shtuka/#collection)

| Open a scene | What to look for |
| --- | --- |
| [The contact atlas](https://cole-dexter.github.io/absolute-shtuka/#transfer/atlas) | Pick a prime and change the Witt slot. At 163 one strand remains in slot 2. At 181 it takes until slot 4. The 48 verified primes are a partial sample. |
| [The woven model](https://cole-dexter.github.io/absolute-shtuka/#unified) | Follow the triple $3+125=128$ to a torus and a pendulum. Solid paths connect worked examples. Dashed links represent our hypotheses. |
| [The connected jet station](https://cole-dexter.github.io/absolute-shtuka/#unified/jets) | Read the two dials alongside the other experiments. The elliptic orbit here uses a separate curve from the Legendre torus. |
| [Classical legs](https://cole-dexter.github.io/absolute-shtuka/#base/legs) | Two comparison rules can give the same zeros and pole with the same orders. Change the field to see when the objects become equivalent. |
| [Jet transfer](https://cole-dexter.github.io/absolute-shtuka/#transfer) | Compare the product $163\cdot181=29{,}503$ with $163\cdot181^2=5{,}340{,}043$ when the second contact at 181 is included. |
| [Trace a jet](https://cole-dexter.github.io/absolute-shtuka/#transfer/jet) | Move two inputs on a cyclic subgroup of order 19. Check which coordinates survive one or two Frobenius shifts. |
| [Arithmetic digits](https://cole-dexter.github.io/absolute-shtuka/#research/arithmetic-digits?jet=2) | For the moving point, the first two Witt components modulo the prime are $(23,60)$ at 163 and $(0,73)$ at 181. The initial zero reveals the extra layer. |
| [Two tests at 53](https://cole-dexter.github.io/absolute-shtuka/#research/lift53?digit=37) | Switch from digit 37 to 47. The number of geometric components rises from 53 to 2,809 while the marked point leaves the group. |

Drag to orbit, scroll or pinch to zoom, and select a marker to inspect it. With the canvas focused, use the arrow keys and **+** or **−**. The [viewer guide](research/RESEARCH-GUIDE.md#tour-and-controls) covers controls, sharing and image export.

## What the comparison measures

For an elliptic curve over the rationals and a good prime $p\ge5$, arithmetic jet spaces $J_m E$ record successive arithmetic data about a point. Witt Frobenius $F$ shifts a sequence of ghost coordinates by dropping its first term.

**Our derivation.** Among integral maps $s:J_1 E\to J_{r+1}E$ over $\mathbf Z_{(p)}$ preserving the origin and satisfying $F^r\circ s=[D]$, we obtain a unique map at the least positive multiplier $D=p^r$. At order two in several primes, the minimum is their product. This recovers the *radical*, counting each selected prime once. The construction covers curves with and without complex multiplication.

- [Classification and proof](research/jets/JET-TRANSFER.md) · [Compatibility in field towers](research/jets/JET-TRANSFER.md#the-comparison-through-intermediate-fields) · [When a pointed lift exists](research/jets/JET-RIGIDITY.md)
- [Witt coordinates and the two lifts](research/jets/WITT-COMPARISON.md) · [Arithmetic Kodaira–Spencer theory](research/deformation/HIGHER-KS.md) · [Comparison across primes](research/jets/JET-OPERATORS.md)

**Open problem.** On the curve $Y^2=X^3+576$, follow the multiples of $P=(-15/4,183/8)$. Write $r_p$ for the first multiple that reduces to one of $O,(0,24),(0,-24)$ at $p$, and $k_p$ for the number of layers beyond that first contact. Our target [height estimate](research/orbits/FIXED-ORBIT.md) is

$$
\sum_{p\ge5,\ r_p=n} k_p\log p=o(n^2).
$$

The least multiplier gives an exact way to express this discrepancy. We now have a [conditional route across the entire orbit](research/jets/CONTACT-ATLAS.md#the-relation-to-the-global-height). Deriving it from the candidate itself remains open. Our [tests against the announcement](research/benchmarks/RELEASE-TESTS.md) and [benchmarks](research/benchmarks/BENCHMARKS.md) explain the limited consequences established so far. The project makes no claim to have proved abc, Vojta’s conjecture or ERH.

## Find your way around

| Folder | What you’ll find |
| --- | --- |
| [Research library](research/README.md) | Reading lists by subject, the [research overview](research/RESEARCH.md) and the [viewer guide](research/RESEARCH-GUIDE.md). |
| [Formal proofs](formal/README.md) | Lean files, the results they check and the arguments that still need mathematical review. |
| [Calculations](scripts/) | Python, SageMath and PARI/GP checks for the worked examples. |
| [Interactive site](docs/) | The 3D viewer, research experiments and images served by GitHub Pages. |
| [Viewer tests](tests/) | Tests for the geometry, arithmetic and interactive controls. |

## Run locally

The static viewer needs no build step. From the repository root, run

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory docs
```

Open [the local experiments](http://127.0.0.1:3000/). GitHub Pages serves [docs/](docs/) from the `main` branch. The viewer uses WebGL with a canvas fallback and locally served fonts.

## Reproduce the calculations

Run the arithmetic checks and viewer tests with Python 3.10+ and Node.js 22.7+. This suite uses only the standard libraries and runs offline.

```sh
python3 scripts/check_all.py
```

For the atlas, run `python3 scripts/check_atlas.py` to certify the primes and `python3 scripts/check_slot_orders.py` to recover the strands from local equations. Run `python3 scripts/check_cubic_jets.py` to compare the cubic formula with the elliptic logarithm and solve the auxiliary polynomial at 139. The [two-chart test](scripts/check_cubic_torsor.py) covers inert primes and the [Wronskian test](scripts/check_cubic_wronskian.py) checks the smaller polynomial at 139. Run `python3 scripts/check_four_halves.py` for the [quartic height calculation](research/heights/FOUR-HALVES.md). For a focused check, [the kernel script](scripts/check_jet_kernel.py) tests 625 curve lifts at 5. [The operator script](scripts/check_jet_operators.py) checks the two shifts and composition across fields. See the [full command list](research/RESEARCH-GUIDE.md#reproduce-the-calculations) for the browser, SageMath and PARI/GP checks.

[Lean 4.24.0 with Mathlib](formal/README.md) verifies selected algebraic steps, including [the row calculations](formal/JetTransfer.lean) and [the Witt congruences](formal/WittComparison.lean). The geometric arguments and global estimates require separate mathematical review.

## Contribute

[Open an issue](https://github.com/cole-dexter/absolute-shtuka/issues) with the relevant note or scene, inputs and calculation. For a viewer problem, include a share link, browser and reproduction steps.

[MIT license](LICENSE) · [DM Sans](docs/fonts/dm-sans-LICENSE.txt) and [Newsreader](docs/fonts/newsreader-LICENSE.txt) under the SIL Open Font License.
