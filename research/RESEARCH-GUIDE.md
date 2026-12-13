# Research and viewer guide

[Current reconstruction and its limits](foundations/ABSOLUTE-CANDIDATE.md#what-the-current-construction-explains) · [Conditional orbit bound](heights/TWO-SLOT-BOUND.md) · [Open lifting problem](heights/ARTIN-HASSE.md)

[Project overview](../README.md) · [Open the transfer model](https://cole-dexter.github.io/absolute-shtuka/#transfer) · [Read the proposed definition](foundations/ABSOLUTE-CANDIDATE.md) · [Check the public sources](RESEARCH.md#what-is-public)

The Observatory combines established mathematics, calculations by this project and visual hypotheses. Each research note gives the assumptions for its results. The model of an absolute shtuka is an independent proposal. The announced proofs and definition have yet to be identified in the [public materials we checked](RESEARCH.md#can-we-verify-a-replication).

| I want to… | Start here |
| --- | --- |
| Try the five experiments | [Prime contacts](https://cole-dexter.github.io/absolute-shtuka/) · [Ordered tensor](foundations/ORDERED-TENSOR.md) · [Digits](foundations/ARITHMETIC-DIAGONAL.md) · [Field precision](descent/WILD-PRECISION.md) · [Growth certificates](marks/RANK-CERTIFICATES.md) |
| Follow the latest derivation | [Arithmetic jets](#arithmetic-jets) · [The tested definition](jets/JET-TRANSFER.md) · [Field changes](jets/JET-TRANSFER.md#the-comparison-through-intermediate-fields) |
| Compare a curve with its marked point | [Recognizing a mark](#recognizing-a-mark) · [The two tests at 53](https://cole-dexter.github.io/absolute-shtuka/#research/lift53?digit=37) |
| Investigate the missing height inequality | [The orbit of 3/128](#the-orbit-of-3128) · [Local data and descent](#local-data-and-descent) |
| Check what the announced results would imply | [Tests against the release](#tests-against-the-release) · [Overview of the eight items](benchmarks/RELEASE-TESTS.md#reading-the-eight-items) |
| Find an experiment | [How to read the shell](#how-to-read-the-shell) · [Experiment index](#choose-an-experiment) · [Tour and controls](#tour-and-controls) |
| Reproduce a result | [Run locally](#run-locally) · [Python and Node.js](#reproduce-the-calculations) · [SageMath, PARI/GP and Lean](#independent-research-checks) |

## Arithmetic jets

**Beyond elliptic curves.** In [What survives a shift?](../docs/structure.html) switch between the elliptic curve, the cubic norm-one torus and a genus-two Jacobian. Select a row to trace its exact coefficients. Compare the transfer and quotient, then include 31 in the mark experiment. Reading two digits restores the lost signal. Keeping just the [2-primary family](descent/QUOTIENT-DESCENT.md#a-family-invisible-at-every-order) removes the signal at every precision. Run `python3 scripts/check_abelian_quotient.py`, `python3 scripts/check_torus_quotient.py` and `python3 scripts/check_translation.py` for the [general transfer](jets/ABELIAN-QUOTIENT.md), [torus tests](jets/TORUS-QUOTIENT.md) and [matrix obstruction](heights/TRANSLATION.md).

**One comparison that works beyond complex multiplication.** Take two consecutive points in arithmetic jet coordinates. How cheaply can we move them back through $r$ Frobenius shifts? Our [classification](jets/JET-TRANSFER.md), illustrated in the [transfer model](https://cole-dexter.github.io/absolute-shtuka/#transfer), gives a unique map at the least multiplier $p^r$ for any elliptic curve over the rationals with good reduction at $p\ge5$. At order two in several primes the minimum is [exactly their product](jets/JET-TRANSFER.md#simultaneous-shifts-give-the-radical-exactly). The same smooth group measures the deformation of the curve and the return of its mark. Try [Two tests at 53](https://cole-dexter.github.io/absolute-shtuka/#research/lift53?digit=37), then change 37 to 47. The geometric component count rises from 53 to 2,809 while the mark leaves the group. This is a candidate within arithmetic jet theory. The global height inequality and the identification with Alpöge’s definition remain open.

**Can we derive the Frobenius lift from the model?** Our [shortest proposal for the cubic](jets/JET-RIGIDITY.md#one-diagram) puts two lifts of the mark into a single arithmetic jet space. One holds the point fixed. Requiring the other to lift the entire curve and preserve the origin forces its Frobenius orbit. It also [selects the Eisenstein field and gives the comparison in towers](jets/JET-RIGIDITY.md#recovering-the-field-and-comparing-every-intermediate-step). The [difference in Witt coordinates](jets/WITT-COMPARISON.md) detects the extra contact at 181. Open [Arithmetic digits → Compare two lifts of the mark in Witt jets](https://cole-dexter.github.io/absolute-shtuka/#research/arithmetic-digits?jet=2). We chose the jet framework. The public sources do not establish that Alpöge uses it.

**How far does this reach?** In the product metric the [smallest algebraic comparison across primes](jets/JET-OPERATORS.md) recovers the radical to a vanishing logarithmic error at exact rank. The missing lower bound is equivalent to the original height problem. A [test of actual integer evaluations](heights/TRANSLATED-EVALUATIONS.md) rules out a range of cancellation arguments. The [excluded eighth powers](benchmarks/OCTIC-TEST.md) and a [failed positivity test after restoring the trivial character](spectral/SPECTRAL-RESTORATION.md) give separate checks against the announced targets.

**One model, three constructions.** On the elliptic curve above $3/128$ we can build [the same arithmetic model](foundations/GRADED-MODEL.md) by testing where sections take integral values, writing equations over the integers away from 2 and 3, or modifying the curve one residue digit at a time. Four evaluations detect every repeated contact via a gcd. At rank 21 both 163 and 181 enter at curve degree 189. Only 181 returns at degree 34,209 among this pair. Open [Arithmetic digits](https://cole-dexter.github.io/absolute-shtuka/#research/arithmetic-digits) and compare the thresholds for a local polynomial and a section on the whole curve. [Definition and limits](foundations/ABSOLUTE-CANDIDATE.md#a-proposed-definition-in-the-cubic-example) · [Field test](jets/ARITHMETIC-DIGITS.md) · [Local Kodaira–Spencer calculation](jets/ARITHMETIC-MODIFICATION.md) · [Why Frobenius must change levels](jets/FROBENIUS-SHIFT.md)

**Can the same sections be small at infinity?** Our [global calculation](heights/GLOBAL-SECTIONS.md) produces a single small rational section in each degree $d$ divisible by three. At any fixed mark over the Eisenstein field the order of vanishing eventually grows at least as fast as $\sqrt d$ up to a constant depending on the mark. A [degree obstruction](heights/GLOBAL-SECTIONS.md#a-lower-limit-on-the-degree-for-this-method) shows why a direct coefficient estimate at the moving mark needs exponential degree even to improve the elementary height bound. Our [two-center test](heights/MULTICENTER.md) isolates precisely the layers that still need a bound.

## Recognizing a mark

**[Our elliptic candidate](foundations/ABSOLUTE-CANDIDATE.md#a-proposed-definition-in-the-cubic-example)** starts with a curve and a Galois action on three coordinates. The first two track the curve’s division points. Can the third come from a single global mark? [A height test on the reductions](marks/REDUCTION-HEIGHT.md) answers this without assuming the mark or a list of rational points. It forces the [integral extensions](foundations/ABSOLUTE-CANDIDATE.md) and their [Frobenius comparisons even at ramified good primes](foundations/PRISMATIC-BASE.md). This is an independent definition for the elliptic case. Alpöge’s definition remains unidentified. [One explicit matrix](deformation/NORMAL-FORM.md) · [Which columns are possible?](deformation/LOCAL-EXTENSIONS.md) · [A proposed real motion and its limits](foundations/FROBENIUS-FLOW.md)

**Can every finite test pass and the global test fail?** Open [One global mark](https://cole-dexter.github.io/absolute-shtuka/#research/continuity). Compare using twice a generator everywhere with using it only in the 2-division tower. At level 20 the two readings are 2 and 10. The mixed choice reduces to zero at [exactly four fifths of primes in the limit](marks/MIXED-DENSITY.md). Our check through one million found 15,678 nonzero readings at 78,496 good primes.

**Can we identify a point by testing it?** On a fixed curve we found infinitely many marks with identical Galois image groups and unbounded heights. Keeping just the parity of each reduced order, together with the prime, [recovers a primitive mark up to sign](marks/ORDER-BITS.md) in our family. Open [Finding a mark](https://cole-dexter.github.io/absolute-shtuka/#research/parity?j=12&step=4). It takes [five adaptive questions or 31 fixed ones](marks/ORDER-BITS.md#how-many-primes-do-we-need) to distinguish all 32 candidates. Open [Dividing a point](https://cole-dexter.github.io/absolute-shtuka/#research/affine?p=5) and switch targets to see how the extra coordinate changes the answer. [Division theorem](marks/AFFINE-DIVISION.md) · [9,585-prime test](marks/AFFINE-TESTS.md)

**An experiment that distinguishes three questions.** At 53 the point can keep its order and Frobenius can lift on the curve, yet the lifted map moves that point. One digit later, keeping the point’s order requires coefficient 105204 and lifting Frobenius requires 133294. Open [Two tests at 53](https://cole-dexter.github.io/absolute-shtuka/#research/lift53?digit=37) and compare 37 with 47. Under [Same point modulo 53](https://cole-dexter.github.io/absolute-shtuka/#research/depth), try changing just the mark. [Arithmetic Kodaira–Spencer](deformation/ARITHMETIC-KS.md) · [All higher digits](deformation/HIGHER-KS.md) · [Independent modular polynomial check](deformation/MODULAR-CHECK.md)

## The orbit of 3/128

**The height question.** On the orbit of $3/128$, what does it cost to include every conjugate of one global division point? The [fixed-orbit calculation](orbits/FIXED-ORBIT.md) separates a vanishing discriminant error from the unknown growth of an [unramified extension](division/DISCRIMINANT-TOWER.md). The open estimate would give qualitative abc for [every primitive positive triple with $abc=6u^3$](marks/RANK-CERTIFICATES.md). We can now prove that [odd depths must occur at all three labels](ranks/SPLIT-COUNT.md) along prime multiples of any fixed rank. An odd depth could still be three or more. [Where the weight can concentrate](ranks/CM-RANK.md) · [What determinants miss](heights/RANK-DETERMINANT.md) · [Average over varying inputs](orbits/AVERAGE-DEPTH.md)

**What can the local comparison predict?** A [finite sum with $\lfloor p/3\rfloor$ terms](coefficients/HYPERGEOMETRIC.md) tests the first extra layer at every good prime. At 181 the two parts are 132 and 49. They cancel modulo 181. A second calculation gives the next digit and proves there is exactly one extra layer. The shorter odd sum agrees with elliptic division polynomials at all 5,131 good primes through 50,000. Open [New contact shares → Why does 181 add a layer?](https://cole-dexter.github.io/absolute-shtuka/#research/shares?n=21) at level 21. Select **Odd indices** to use 30 terms at 181. Switch to 163 and move the marked line to see why the same matrix can give different answers.

**Where do new primes occur?** Our [counting argument](ranks/NEAR-RANKS.md) gives many split primes of odd depth at every label for almost every index $n$, even requiring first rank at least $n^{1-\eta}$ for any fixed $0<\eta<1$. It gives a separate result at exact rank. The proof uses [products of Frobenius elements](orbits/GENERAL-RECIPROCITY.md). [The extension to any finite list of moduli](ranks/ALL-MODULI.md) supplies separate witnesses for each test. [A return argument](orbits/ODD-ORBIT.md) uses older contacts. At a relative density $1/12$ of prime ranks, a [real sign test](ranks/INERT-SECTORS.md) forces odd depth at two different inert primes per label. At split primes [a formula from Katz values](coefficients/KATZ-VALUE.md) gives the entire extra depth. None of the counts forces depth one.

**How large is the radical?** Write $L=2\log n$, $J=\log L$. Our [cubic factorization](ranks/CUBIC-SECTORS.md) and [determinant estimate](heights/SPACED-RESIDUES.md) give $\log R_n\ge(7-o(1))LJ$ at every index, with coefficients $21/2$ at composite indices and $11$ at split prime indices. $R_n$ counts primes in the full triple once, including returns. For [first contacts alone](ranks/EXACT-SECTORS.md) we obtain the same prime-index bounds and separate estimates for products and powers. [Changing the interpolation basis](heights/EXTERIOR-COST.md) leaves an obstruction to reaching the required quadratic scale. These are project derivations for review.

**Try the factorization.** Open [Cubic descent](https://cole-dexter.github.io/absolute-shtuka/#research/sectors?d=4&p=193). At level 4 the linear factor selects 167 and the quadratic factor selects 193 and 5113. At level 10, 61 returns from level 2. The two factor tests explain which primes are new.

**How much can we learn without contact primes?** [A determinant bound](marks/REDUCTION-HEIGHT.md#the-height-problem-on-two-disjoint-sets-of-primes) recovers the heights of the first 21 multiples from 564 primes at which none of them reaches the boundary. [The decoder](marks/REDUCTION-HEIGHT.md#decoding-with-incorrect-readings) recovers all 21 points even when the readings at 12 primes are secretly negated. At large ranks this separates the height estimate into two disjoint sets of primes. The lower bound on the distinct contact primes remains open.

**One check across different ranks.** The extra layer at prime 181 first appears at rank 21. It predicts a [congruence on products of Frobenius elements](orbits/RANK-RECIPROCITY.md) at ranks 181 and 32,761. The three boundary labels give the same normalized leading digit 71 at both ranks. This restricts the depths without bounding their sum.

**How large would the primes have to be?** At every rank $n$ the [layer estimates](orbits/LAYER-BOUNDS.md) control the entire weight when $p(1+k_p)$ stays below $n^{4-\delta}$ at split primes or $n^{3-\delta}$ at inert primes. Here $k_p$ counts the extra layers and $\delta>0$ is fixed. An [interpolation argument](heights/CRT-DEPTH.md) handles arbitrarily deep contacts below any fixed polynomial cutoff when the radical is sufficiently small. The total contribution from larger primes remains open. [A check on a preprint bound](division/RATIONAL-LOCALIZATION.md) · [When primes interact](orbits/CROSS-RANK.md) · [Counting the extra maps](division/COMPOSITE-SELMER.md)

## Local data and descent

**How can Frobenius measure movement?** Our [reconstruction](RESEARCH.md#what-the-new-model-actually-does) turns a fraction into a point on an elliptic curve. A connection and a Frobenius comparison select a local displacement. We can recover its digits and explain both a ramification failure and an obstruction to combining exact values globally. Open [First differences](https://cole-dexter.github.io/absolute-shtuka/#research/jet) and move the iterations slider. In [Dividing the mark](https://cole-dexter.github.io/absolute-shtuka/#research/division), choose residue degree 3 to see all nine thirds return. [What the mark remembers](deformation/MARKED-EXTENSION.md) · [Geometric object](foundations/ORBIFOLD.md) · [Local theorem and its limits](descent/LOCAL-DIRECTION.md)

**What does one connection remember?** On the orbit of $3/128$, a [rank-three connection](coefficients/ODD-DIGIT.md) defined over the rationals detects the first extra layer through its $p$-curvature. Its [Taylor coefficients recover the whole elliptic logarithm and Frobenius scalar](coefficients/RAW-COEFFICIENTS.md#the-entire-logarithm-from-the-connection) to arbitrary precision at every good prime. [Two proofs](coefficients/TRACE-PRIMITIVES.md) cover ordinary and supersingular primes. Among rational marks, the logarithm leaves [three choices](coefficients/RAW-COEFFICIENTS.md#which-object-does-this-recover). One reduction at 5 distinguishes them. A [five-coordinate calculation](coefficients/RATIONAL-CURVATURE.md) works with general rational parameters. The [reconstruction over rings](descent/COEFFICIENT-DESCENT.md) determines the pointed map and its divided differential before choosing a field. These are project derivations, open to independent review.

**How can a differential count a prime just once?** Pull back a log differential by each prime's own Frobenius map, then divide by that prime. For rational triples the [denominator recovers the radical](foundations/DIAGONAL-FROBENIUS.md) away from 2 and 3. At rank 21 it charges 163 and 181 once each. The global multiplication map charges 181 twice. [A single inverse branch](foundations/DIAGONAL-FROBENIUS.md#how-much-does-one-inverse-branch-cost) accounts for the extra cost. Open [Inverse branches](https://cole-dexter.github.io/absolute-shtuka/#research/branches?p=181&k=1) to see how one branch carries half the cost at 181.

**Can those local directions be glued?** [The inertia direction](deformation/INERTIA-DIRECTION.md) defines a functional on log differentials up to exactly the contact order at a single branch. Requiring one global map to match the residues after a common rescaling can force its norm to grow at least as fast as the square root of the radical. This happens even when every contact is simple. The counterexample rules out this normalization.

**What survives a wild change of field?** Consider all ways to divide the mark by a high power of a prime. As the ramification groups shrink, more solutions become fixed. Count the distinct fixed sets, skipping the empty set and the full set. Our [filtered comparison](descent/FILTERED-MARK.md) recovers the original extra depth by this count, even if the new field already contains some divisions. Keeping the interval lengths gives an exact formula for the global conjugacy cost. Its growth is still unknown.

**Can the trace detect that same branch?** Divide the integral trace by the multiplier on the elliptic differential. The [least denominator at every division level](division/DIVISION-ORDER.md) detects the extra layers, and these denominators multiply exactly through intermediate levels. The [wild inertia test](descent/WILD-MARK.md) reads the depth directly from the Galois action and bounds its change under ramification. Passing to any torsion field of the curve leaves the reading unchanged. Passing to a field containing a division of the mark can increase it. A [cyclic extension](division/CYCLIC-JUMP.md) can even change the total by order $n^2$ while adding arbitrarily little to the logarithmic root discriminant. [PARI/GP](../scripts/verify_division_order.gp) finds one irreducible factor of degree 163 at 163 and two factors of degrees 1 and 180 at 181. We can bound the average cost of these branches [at almost every rank](orbits/ALL-LAYERS.md). Bounding the sum of the largest costs remains open.

**What does field extension change?** In [ramified towers](descent/RAMIFIED-DESCENT.md) a logarithm can descend while its point does not. The [supersingular comparison](deformation/KS-RECOVERY.md) recovers a curve and mark after choosing an extra endomorphism. Its predictions for 144 CM invariants agree with the class polynomials.

## Tests against the release

**Can we verify a replication?** We can recover the same degree-seven map from the elliptic group law and from explicit equations. Within our cubic family, adding a marked point determines a unique lift compatible with composition and field extension. The public sources still leave Alpöge’s definition unspecified. [Evidence and limits](RESEARCH.md#can-we-verify-a-replication) · [Pointed comparison](foundations/POINTED.md) · [New contact primes and the height gap](orbits/ITERATES.md)

**Can the model solve problems in the release?** [Read the benchmark results](benchmarks/BENCHMARKS.md). On a varying family without complex multiplication we derive restricted [Serre uniformity](benchmarks/NONCM-IMAGE.md), [torsion](benchmarks/NONCM-TORSION.md) and [height bounds](benchmarks/NONCM-HEIGHT.md). Earlier we derived restricted [Szpiro](benchmarks/SZPIRO-TEST.md), [torsion](benchmarks/CM-TORSION.md) and [height-gap](orbits/HEIGHT-GAP.md) statements. For the integer multiples of the point from 3/128 we isolate an [exact obstacle to abc](orbits/DIVISION-DEPTH.md). Try [Torsion over CM fields](https://cole-dexter.github.io/absolute-shtuka/#research/cm) with coefficients 16, 1 and 576. Under [New contact shares](https://cole-dexter.github.io/absolute-shtuka/#research/shares?n=21), compare levels 14, 20 and 21. The additional bar shows how much weight survives counting each prime once. [Verification of all 21 bounds](marks/RANK-CERTIFICATES.md#finite-certificates)

**Can one definition account for abc, Vojta and ERH?** Our [logarithmic model](foundations/LOGARITHMIC-MARK.md) takes compatible roots of $x$ and $1-x$. The geometric differential gives the point's height. The inertia action counts each prime once. The Euler product separates the field's zeta function from a finite correction that changes with the mark. Open [The logarithmic mark](https://cole-dexter.github.io/absolute-shtuka/#research/log-mark) to compare $3/128$ with $1/16$. The heights differ even though the finite correction is identical. [What the released claims would imply](benchmarks/RELEASE-TESTS.md) · [The higher-dimensional calculation](spectral/SPECTRAL-CONTACTS.md) · [Why its signed spectrum fails positivity](spectral/SPECTRAL-POLES.md)

**How many derivatives give independent conditions?** The [original post and its eight entries](benchmarks/RELEASE-TESTS.md#reading-the-eight-items) point to Stepanov’s method for the newer spectral argument. Our [calculation on the elliptic curve](jets/STEPANOV-JETS.md) finds the largest factors we can remove from the derivatives while still allowing any change of local frame. At 5 this leaves exactly 25 independent conditions modulo 5, even with infinitely many derivatives at a point. Open [Repeated derivatives at 5](https://cole-dexter.github.io/absolute-shtuka/#research/derivatives?a=29) to see why fixing a frame can give five more. The [orbit test](jets/STEPANOV-JETS.md#an-exact-test-on-the-fixed-orbit) separates the number of primes from their repeated layers.

**A sharper test on one orbit.** We can now replace the large division algebra in the growth question by [one cubic field at each exact rank](spectral/CUBIC-SPECTRUM.md). The index of a specified order measures the missing term within a factor of $3/2$ in logarithms. A positive weighted count of zeta zeros gives the field discriminant exactly. The required lower bound is open even if one assumes the zeros lie on the critical line. [Restricted Artin and Dedekind results](spectral/SPECTRAL-TEST.md) · [Why finite positivity tests can succeed](spectral/CONDUCTOR-MOMENTS.md)

## See how the models connect

[![Gold A, copper B and silver C mark the woven center. The surrounding stations include prime contacts, a complex torus and a pendulum. Dashed strands represent proposed links. Solid strands trace worked examples.](../docs/media/unified-model.jpg)](https://cole-dexter.github.io/absolute-shtuka/#unified)

Start at the strip carrying the whole triple on the lower rim and follow its gold path to the torus. The fraction **3/128** from the triple **3 + 125 = 128** selects an elliptic curve. Follow the turquoise branch to the pendulum. A release angle of about **17.6°** selects that same curve, and the swing traces one of its real ovals. The dashed threads show the proposed links back to the woven center. Tap a small ring or choose a part under **Inspect the model** for a closer view and its calculation. [Explore the connections](https://cole-dexter.github.io/absolute-shtuka/#unified)

The [other gold branch](https://cole-dexter.github.io/absolute-shtuka/#unified/jets) leads to the two dials at 163 and 181. Here the fraction lifts to a point on a different elliptic curve. [Start the transfer lesson](https://cole-dexter.github.io/absolute-shtuka/#tour/jet-transfer) to reveal a second band. In [Trace a jet](https://cole-dexter.github.io/absolute-shtuka/#transfer/jet), move the sliders to change two points in a cyclic subgroup of order 19. The copper clocks disappear under the shift. The last two clocks show the original inputs multiplied by the least multiplier, modulo 19.

The **4D rotation** control lets you see a higher-dimensional construction at work. The torus is intrinsically a surface. We place it in four real coordinates, turn it there, then project the result into three dimensions. Its outline can change while its period ratio and arithmetic stay fixed. Dragging the camera lets you orbit the resulting 3D scene.

## Three points, one image

On the left torus, the gold bead and its two pale neighbors map to one point on the right. Drag **Target path** through a full turn. The gold bead on the right comes home. The one on the left reaches its neighbor’s starting position. [Move the three points](https://cole-dexter.github.io/absolute-shtuka/#correspondence) · [Watch the guided demonstration](https://cole-dexter.github.io/absolute-shtuka/#tour/three-to-one)

Try counting every contact prime twice. The tangent and area ratios still agree, since the same primes occur on both sides. Now choose **Full contact depth**. For the original pair, the tangent ratio becomes 27/100 while the area ratio stays 3. Across the rational degree-three family, adding a second test involving pullback and field trace singles out counting once among positive integer weights that depend only on the prime and depth and use the same rule after extension. This conditional calculation leaves the absolute comparison and the global height estimate open. [Derivation and hypotheses](RESEARCH.md#when-two-tests-force-one-count-per-prime)

## The bare form

[![One ribbed body with three marked rims. Gold A is at upper left, copper B at lower left, and silver C at right.](../docs/media/bare-form.jpg)](https://cole-dexter.github.io/absolute-shtuka/#unified/bare)

Choose **Bare form** and watch the woven center. Its fabric becomes the body of the sculpture. Three small rings on that fabric mark places A, B and C. Each ring opens into its own rim. The shell supplies an address map, and the surrounding stations are worked examples. They recede where they stand. For instance, the two beaded rings at the far right count points on elliptic curves over the field of seven elements.

To follow one correspondence, choose **Place A** under **Trace**, then scrub the **Assembly** slider in either direction. The gold mark on the weave stays with the gold rim, even if you pause and orbit. B has a copper rim and C a pale silver one. The three openings and the overall shape are choices for this illustration. [Open the sculpture paused halfway](https://cole-dexter.github.io/absolute-shtuka/#unified/bare?assembly=50)

## How to read the shell

[![Reading the shell. The inner weave represents the whole object, the blue grid gives each place an address, and a copper thread leads to one marked contact.](../docs/media/shell-guide.jpg)](https://cole-dexter.github.io/absolute-shtuka/#base)

In arithmetic geometry, a *local* question asks what happens near one point or at one prime. A *global* question asks how those observations fit together. The shell gives you a way to move between the two viewpoints. Choose **Inner weave**, then **One contact**, to follow the same object from the whole to one marked place. [Open the cutaway shell](https://cole-dexter.github.io/absolute-shtuka/#base)

| What you see | How to read it |
| --- | --- |
| A weave inside the cutaway | Imagine all the local data as one object. The dashed gold trace on the cutaway weave stands for a rule that would compare those data. |
| A copper thread running out to a ringed patch | Follow it to inspect one place where the comparison could change the local data. In a classical shtuka, such a marked place is called a *leg*. |
| The blue gridded shell | The surface gives each patch a visible address. Its curvature, the distance to the weave, and the choice of three patches belong to the illustration. |

To give a patch a concrete meaning, switch to the classical example. It uses arithmetic modulo 5, and its comparison rule multiplies by `t(t − 1)`. At `t = 1` the factor `t − 1` vanishes once, so that leg has order +1. Now double the multiplier. The two zeros and the pole stay in the same places, with the same orders, yet at `t = 2` the answer changes from 2 to 4. Over the field of five elements these are different objects. Enlarge the coefficient field in the leg inspector to see why the first extension that identifies them has 625 elements. The three local orders stay fixed throughout. [Inspect the classical legs](https://cole-dexter.github.io/absolute-shtuka/#base/legs) · [Switch the multiplier](https://cole-dexter.github.io/absolute-shtuka/#tour/classical-multiplier)

On December 10, 2026, Peter Scholze said that he understood Alpöge to mean a hypothetical shtuka over Spec ℤ. He singled out the proposed arithmetic base and its notion of infinitesimal change as especially relevant for Diophantine questions. He has no knowledge of the unpublished construction and says the key definition may be separate. In the viewer, the shell gives places an address. The Hodge-line experiment shows what a change of base point actually does in a known family. [Scholze’s first-hand account](https://mathoverflow.net/a/519575) · [Move the Hodge line](https://cole-dexter.github.io/absolute-shtuka/#comparison/hodge)

The woven portrait’s A, B and C pin three questions to the drawing. They carry no assigned mathematical order. At a known p-adic leg one can do better. In a local line, requiring one or two powers of a parameter ξ selects successively smaller lattices. Move the selector to see how many residue-field layers the change costs. [Inspect a known local modification](https://cole-dexter.github.io/absolute-shtuka/#observatory/local)

The absolute-shtuka sculpture is an independent interpretation inspired by Levent Alpöge’s December 2026 announcement of a candidate definition. The December 7 statement archive leaves the proposed comparison unspecified. The worked examples use established mathematics and state the assumptions behind each calculation. [Research notes and sources](RESEARCH.md#what-is-public)

**A comparison we can write down.** On a cubic cover of the parameter sphere, a family of maps reduces to Frobenius at specified primes. A degree-seven example sends 5 to 5 modulo 7, yet sends the original parameter 3/128 to a point with nine extra contact primes. The calculation shows why controlling a differential at one prime still leaves a global height question. [Explicit map and its scope](foundations/FROBENIUS.md)

## What changes over a larger field?

[Try the field experiments](https://cole-dexter.github.io/absolute-shtuka/#research/fields). In **Closest lift**, the original and extended fields give the same normalized product of discriminant and contact primes. Yet a new shift can land more than a thousand times closer to the ideal value. Turn on the average requirement and the original winner returns. **One count** follows powers that vanish under repeated squaring. **Degree two** compares the lengths of finite flat subgroups with the pullback of a differential.

In **Trace down**, one shift passes the test over the rationals but fails at 2 in two intermediate fields. Then move between two cubic fields. Each round trip leaves a quarter of the previous displacement. We derive a finite test for which shifts can survive every intermediate average. [Try the averages](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=tower&field=5) · [Worked examples](descent/TOWERS.md) · [General criterion](descent/DESCENT.md)

[Derivations and limits](descent/RAMIFICATION.md) · [What one tame test can certify](orbits/CONTACTS.md) · [All quadratic fields for three curves](descent/QUADRATIC.md)

## Choose an experiment

| Start here | Something you can try |
| --- | --- |
| [Jet transfer](https://cole-dexter.github.io/absolute-shtuka/#transfer) | Compare 163 and 181. Both enter at rank 21 and only 181 adds an extra factor. [Integral recurrence](jets/JET-TRANSFER.md#a-smooth-integral-recurrence) |
| [Two Witt components](https://cole-dexter.github.io/absolute-shtuka/#research/arithmetic-digits?jet=2) | Find the first nonzero coordinate for the moving mark at 5, 163 and 181. [Compare the computation](jets/WITT-COMPARISON.md#reading-a-mark) |
| [Two tests at 53](https://cole-dexter.github.io/absolute-shtuka/#research/lift53?digit=37) | Switch from digit 37 to 47. The number of geometric components increases even though the mark leaves the group. [Why the tests separate](jets/JET-TRANSFER.md#the-same-object-tests-the-mark) |
| [Base and fiber](https://cole-dexter.github.io/absolute-shtuka/#base/family) | A point on the parameter sphere selects a whole elliptic curve, drawn as a torus. Switch to the plane to keep the same curve in a new chart. Move the point to see the curve change. |
| [Physical pendulum](https://cole-dexter.github.io/absolute-shtuka/#base/pendulum) | Play the swing. The angle and velocity of the bob determine the moving point on the curve. Increase the release angle and compare the predicted periods. |
| [Arithmetic contacts](https://cole-dexter.github.io/absolute-shtuka/#arithmetic) | At prime 5, the number 3/128 meets the boundary value 1. The difference is 125/128, so three factors of 5 give the contact a depth of three. |
| [Legendre comparison](https://cole-dexter.github.io/absolute-shtuka/#comparison) | Carry a loop around a puncture or map the torus onto a second torus. In the point-count experiment below it, flip the twist from +1 to −1. The two curves have the same complex shape, yet the number of points modulo 7 changes from 12 to 4. |
| [Tangent rulers at 3](https://cole-dexter.github.io/absolute-shtuka/#comparison/rulers) | Measure a change **along the parameter line**. On the selected branch, one unit at 3/128 maps to three at 27/32. Reverse the map and one unit goes to a third. Open **Check the arithmetic** to see how each ruler is calibrated. |
| [The Hodge line](https://cole-dexter.github.io/absolute-shtuka/#comparison/hodge) | Change an infinitesimal direction in the base. Compare how the line of holomorphic differentials responds at the two marked elliptic curves. |
| [Differentials across the quotient](https://cole-dexter.github.io/absolute-shtuka/#comparison/norms) | Read what the degree-three map does to an integral differential at 3, then see how the same map changes its squared norm on the complex torus. |
| [Isogenies over number fields](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies) | Try degrees 5 and 7 at ramified primes. Then [try degree 2](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies?map=two) and adjoin √2 to reverse the discrepancy. [Proof, assumptions and counterexamples](descent/ISOGENIES.md) |
| [One condition per prime](https://cole-dexter.github.io/absolute-shtuka/#research/nodes) | Switch 2, 3 and 5 on and off. Watch 30 possible remainders narrow to one, then check whether the closest choices on the two curves correspond. |
| [Fixed primes, growing height](https://cole-dexter.github.io/absolute-shtuka/#research/height) | Change the triple while keeping the same four prime readings. Track how close the real point is to the boundary and how large its numerator and denominator become. |
| [Cubic twists at 7](https://cole-dexter.github.io/absolute-shtuka/#research/frobenius?t=2) | Change the twist to see three possible Frobenius traces. Then mark a point to determine the correction on the cover. |
| [Fixed cubic twist](https://cole-dexter.github.io/absolute-shtuka/#research/height?view=twist&multiple=3) | Follow three points on the same curve. Remove the cube factors from each product abc and see which contact primes disappear. [Symmetric differential and height calculation](foundations/SYMMETRY.md) · [Arithmetic Kodaira–Spencer test](deformation/KS-HEIGHT.md) |

### One prime through three questions

Keep prime **5** selected in the example `3 + 125 = 128` and switch readings. Each scene uses a different piece of information about the same prime.

| Reading | What 5 contributes |
| --- | --- |
| [abc](https://cole-dexter.github.io/absolute-shtuka/#principles/abc) | The *radical* counts each distinct prime dividing the triple once. Although 125 = 5³, the factor at 5 is just 5. The full radical is 2 × 3 × 5 = 30. |
| [Vojta](https://cole-dexter.github.io/absolute-shtuka/#principles/vojta) | A contact of depth three contributes 3 log 5 to the full count. Counting that place once gives log 5 in the *truncated* count. |
| [Generalized Riemann hypothesis (GRH)](https://cole-dexter.github.io/absolute-shtuka/#principles/grh) | The chosen Dirichlet character assigns +1 to 5. At `s = 2` this supplies the factor 25/24 to an infinite product. GRH concerns the nontrivial zeros of the resulting L-function. |

Add 7 in the last scene. It divides none of the three integers, yet it supplies a factor to the same L-function. [Compare the three readings side by side](../docs/media/prime-readings.jpg)

## Tour and controls

**All models** opens an illustrated index of the scenes. Use the model selector or its arrows to switch without reopening the index. Choosing A, B or C on a phone displays its explanation below the sculpture. **Research notes** has a contents list with direct links to each experiment and a bibliography grouped by source.

The 22-stop tour includes the Hodge line, differential units, the three-to-one map, Frobenius transfer, the exploded view and the bare form. On desktop the guide sits below the sculpture, the model inspector sits to its right, and the final bare form opens across the full workbench. On a phone, **Back** and **Next** stay directly below it. Use **Chapters** to jump to any experiment, including during a demonstration. **Pause** stops the demonstration in place. **Exit tour** or **Escape** returns to manual viewing. With reduced motion enabled, the tour starts paused and scene changes appear immediately.

In manual view, scrubbing or pausing the assembly updates the link to the displayed percentage. You can share the exact step you are inspecting.

During the tour, an arrow points to the feature being discussed and follows it as you rotate the model. In the shell lesson, choose **Follow the weave to a marked place** to trace a copper thread from the fabric to ring A. In the Vojta lesson, the arrow moves from three fine hoops to the single gold collar counted at prime 5. Lessons about numerical readings point to the relevant result in its panel. Use **Annotations** to hide or restore these guides. [Follow the copper thread](https://cole-dexter.github.io/absolute-shtuka/#tour/shell-contacts) · [Compare the two counts](https://cole-dexter.github.io/absolute-shtuka/#tour/vojta-truncation)

The **Dark mode** switch in the header changes the page and the 3D background to OLED black. The viewer opens in light mode on your first visit. Once you use the switch, this browser remembers your selection.

Drag to orbit and pinch or scroll to zoom. Tap a mark or choose it from the list to inspect it. With the canvas focused, use the arrow keys to orbit and **+** or **−** to zoom. **Save image** exports the scene as a PNG.

## Run locally

This is a static site with no install or build step. The viewer serves its own model thumbnails and local variable fonts, [DM Sans](../docs/fonts/dm-sans-LICENSE.txt) and [Newsreader](../docs/fonts/newsreader-LICENSE.txt), under the SIL Open Font License. From the repository root, serve the `docs/` directory with Python 3.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory docs
```

Open [127.0.0.1:3000](http://127.0.0.1:3000/). GitHub Pages serves the same directory from `main`. The renderer uses WebGL with a canvas fallback.

## Reproduce the calculations

From a fresh checkout with Python 3.10+ and Node.js 22.7+, run all the independent arithmetic checks and viewer tests with one command. No package installation or network access is required.

```sh
python3 scripts/check_all.py
```

The checks cover explicit curves, valuation identities, residue counts, size bounds and viewer behavior. The general arguments are in the linked notes. For a narrower check, run one of the following.

```sh
python3 scripts/check_five.py
python3 scripts/check_seven.py
python3 scripts/check_two.py
python3 scripts/check_flat.py
python3 scripts/check_lifts.py
python3 scripts/check_quadratic.py
python3 scripts/check_towers.py
python3 scripts/check_frobenius_jet.py
python3 scripts/check_benchmarks.py
python3 scripts/check_reconstruction.py
python3 scripts/check_local_extensions.py
python3 scripts/check_reduction_height.py
python3 scripts/check_disjoint.py
python3 scripts/check_affine.py
python3 scripts/check_average.py
python3 scripts/check_fixed_orbit.py
python3 scripts/check_layers.py
python3 scripts/check_all_layers.py
python3 scripts/check_inert_sectors.py
python3 scripts/check_spaced_residues.py
python3 scripts/check_wild_mark.py
python3 scripts/check_filtered_mark.py
python3 scripts/check_logarithmic_mark.py
python3 scripts/check_spectral_test.py
python3 scripts/check_stepanov_jets.py
python3 scripts/check_arithmetic_digits.py
python3 scripts/check_global_sections.py
python3 scripts/check_witt_comparison.py
python3 scripts/check_jet_pushout.py
python3 scripts/check_inert_pushout.py
python3 scripts/check_inert_precision.py
python3 scripts/check_witt_frames.py
python3 scripts/check_frame_descent.py
python3 scripts/check_mixed_quotient.py
python3 scripts/check_field_cost.py
python3 scripts/check_profinite_frames.py
python3 scripts/check_frame_spectrum.py
python3 scripts/check_frame_height.py
python3 scripts/check_jet_operators.py
python3 scripts/check_jet_kernel.py
python3 scripts/check_translated_evaluations.py
python3 scripts/check_octic_test.py
python3 scripts/check_spectral_restoration.py
python3 scripts/check_graded_model.py
python3 scripts/check_jet_radius.py
python3 scripts/check_multicenter.py
python3 scripts/check_coupled_derivatives.py
python3 scripts/check_spectral_poles.py
python3 scripts/check_cubic_discriminants.py
python3 scripts/check_smith_moments.py
python3 scripts/check_interaction_chains.py
python3 scripts/check_exterior_cost.py
python3 scripts/check_cubic_sectors.py
python3 scripts/check_exact_sectors.py
python3 scripts/check_determinant.py
python3 scripts/check_jet_limit.py
python3 scripts/check_jet_budget.py
python3 scripts/check_hypergeometric.py
python3 scripts/check_odd_digit.py
python3 scripts/check_curvature_digit.py
python3 scripts/check_coefficient_map.py
python3 scripts/check_rational_curvature.py
python3 scripts/check_moment_test.py
python3 scripts/check_odd_orbit.py
node --test tests/*.mjs
```

The benchmark check reconstructs all 60 rows in the contact plot from exact rational points. Run `python3 scripts/check_benchmarks.py --write-data` to regenerate the data. To audit a downloaded copy of the [statement archive](https://alpo.ge/statements_only.tar.gz), run `python3 scripts/verify_public_archive.py /path/to/statements_only.tar.gz`. This checks its digest and compares the definitions used in the computability proof without running the archive.

For an optional browser regression check, run `python3 scripts/verify_viewer.py` with the Python Playwright package and Chromium installed. It starts a temporary loopback server, checks keyboard navigation, pin explanations and marked-point links, then steps through the tour at phone and desktop widths.

### Independent research checks

The optional SageMath and PARI/GP scripts check the sextic nearest lifts, cubic covers and ramification calculations. In the prepared cloud environment run them from the repository root in a subshell.

```bash
(
  export PATH="/workspace/.shtuka-tools/cas/bin:$PATH"
  export DOT_SAGE=/workspace/.shtuka-tools/sage-dot XDG_CACHE_HOME=/workspace/.shtuka-tools/cache
  sage -python scripts/verify_tower.py
  sage -python scripts/verify_frobenius.py
  sage -python scripts/verify_frobenius_shift.py
  gp -fq -s 256M scripts/verify_frobenius_shift.gp
  sage -python scripts/verify_diagonal.py
  sage -python scripts/verify_cm_torsion.py
  sage -python scripts/verify_ideal_mass.py
  sage -python scripts/verify_modular_tower.py
  sage -python scripts/verify_affine_image.py
  sage -python scripts/verify_ks_recovery.py
  sage -python scripts/verify_empty_corner.py
  gp -fq scripts/verify_average.gp
  gp -fq scripts/verify_ramified_descent.gp
  gp -fq scripts/verify_division_disc.gp
  gp -fq scripts/verify_division_order.gp
  gp -fq scripts/verify_cubic_discriminants.gp
  gp -fq -s 192M scripts/verify_spectral_contacts.gp
  gp -fq scripts/verify_unramified.gp
  gp -fq scripts/verify_rank_certificates.gp
  gp -fq scripts/verify_affine_density.gp
  gp -fq scripts/verify_order_bits.gp
  gp -fq scripts/verify_non_cm.gp
  gp -fq scripts/verify_higher_ks.gp
  gp -fq scripts/verify_symmetry.gp
  gp -fq scripts/verify_logarithm.gp
  gp -fq scripts/verify_localization.gp
  gp -fq scripts/verify_cross_rank.gp
  gp -fq scripts/verify_reciprocity.gp
  gp -fq scripts/verify_general_reciprocity.gp
  gp -fq scripts/verify_scalar_tests.gp
  gp -fq scripts/verify_return_tests.gp
  gp -fq scripts/verify_hypergeometric.gp
  gp -fq scripts/verify_curvature_jets.gp
  gp -fq scripts/verify_raw_coefficients.gp
  gp -fq scripts/verify_mixed.gp
  gp -fq scripts/verify_division_depth.gp
)
```

If SageMath 10.7 and PARI/GP 2.17.4 are already on your path, skip the two environment-specific export lines. [The separate modular polynomial test](deformation/MODULAR-CHECK.md#reproduce-the-finite-check) needs the linked coefficient file. The final GP script searches good primes up to a million for the marked point’s elliptic Wieferich condition. To compare the generated order probes with the checked-in [viewer records](../docs/order-witnesses.js) without overwriting them, run `gp -fq scripts/order_probes.gp | diff - docs/order-witnesses.js`.

Lean 4.24.0 and Mathlib check the trace and colength arithmetic, cubic averaging, the sixth differential identities, the pointed lift algebra, root orders, scalar identities for the trial connection, cubic discriminant calculations and computability of the released Szpiro constant. The Lean proofs include the quadratic-order row test, shift multipliers, finite Witt ghost congruences, precision and shift identities, arithmetic for the Frobenius shift, balanced evaluations, digit thresholds, Newton interpolation, derivative scaling and the rank jump, the logarithmic line and cubic index inequalities, the fixed-point area calculation, odd-index cancellation, the inverse-branch count, trace duality deductions, Smith layer counts, interpolation degree budgets, the lattice and projective recognition arguments under their stated hypotheses, Frobenius splitting, the local recovery lemma, plane identities, the abstract group argument for translations, the order tests, the conductor sums, the discriminant gap inequalities and the power bounds for contact layers. The geometric theorems still require the mathematical arguments in the notes. [Proof scope and commands](../formal/README.md)

To report a mathematical correction, include the scene, inputs, and calculation. For a display or control problem, include the scene link, browser, and steps to reproduce it. [Open an issue](https://github.com/cole-dexter/absolute-shtuka/issues)
