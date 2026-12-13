# What can we reconstruct about an absolute shtuka?

[Current reconstruction and its limits](foundations/ABSOLUTE-CANDIDATE.md#what-the-current-construction-explains) · [Conditional orbit bound](heights/TWO-SLOT-BOUND.md) · [Open lifting problem](heights/ARTIN-HASSE.md)

Picture a single rule that works across a curve. At a few marked points it can behave differently. A classical shtuka gives this idea precise meaning. **If you know where the changes happen and how large they are, can you recover the rule?** Even in the simple classical example below, two different rules give the same visible marks.

“Absolute shtuka” here refers to the candidate in Levent Alpöge’s December 2026 announcement. The shell is this project's interpretation. The classical example, the arithmetic of a rational point, and the elliptic-curve experiments each have their own definitions. You can check their calculations independently. [Guided tour](https://cole-dexter.github.io/absolute-shtuka/#tour) · [Public sources](#what-is-public)

## How much local structure can we recover?

**Our derivation for review.** At every finite order we [reconstruct the special fibre](jets/JET-PUSHOUT.md) of the elliptic jet by gluing a curve and an additive Witt group along one finite group scheme. The gluing map records which torsion points lift. Its image determines which Witt components are global functions on the extension. At supersingular primes all the geometric point values on the finite kernel vanish, yet the gluing is essential. We need the full group scheme to see it.

**What extends beyond elliptic curves?** Our [semiabelian proposal](foundations/ABSOLUTE-CANDIDATE.md#a-candidate-for-semiabelian-groups-at-good-primes) specifies the maps allowed in a comparison. [Two directions](jets/ABELIAN-QUOTIENT.md#two-directions-force-the-comparison) force one output map. [The descent calculation](descent/QUOTIENT-DESCENT.md) identifies the obstruction on global sections. The existing [elliptic height problem](heights/TRANSLATION.md) remains open within our construction.

**Which structure is necessary?** In the [additive comparison](descent/WITT-FRAMES.md) every lift of the same supersingular special curve gives an isomorphic unmarked tower, even after all residue field extensions. Keep the recurrence targets with their two shifts modulo $p^N$, and order $m$ determines the normalized varying coefficient precisely modulo $p^{\min(N,\lfloor m/2\rfloor+1)}$. The [proof with a fixed frame](deformation/JET-PRECISION.md) uses the formal logarithm. With a mark this rules out [a substitution at 5](descent/WITT-FRAMES.md#one-false-mark-on-the-original-curve) that survives all orders at precision two. At ordinary primes a unit can still identify any two unmarked towers of equal Frobenius-lifting depth. This ambiguity has a global consequence. The same substitution at 7 passes every local order and precision. If the derivatives come from one integral line automorphism for each finite test, [at most five primes suffice to detect any change at 7](descent/FRAME-DESCENT.md#consequence-and-limits) on the original cubic with all other marks fixed. The [simultaneous quotient](jets/MIXED-QUOTIENT.md) derives the line for the integral diagram. The separate special fibres admit comparisons that fail the test.

## How do local comparisons fit together?

Our [refined proposal](foundations/ABSOLUTE-CANDIDATE.md#which-comparisons-belong-to-one-object) keeps the maps that remove primes from the integral diagram. They force one scalar across all boxes. Allowing the scalar to vary between finite lists leaves [two $3$-adic parameters](descent/PROFINITE-FRAMES.md) of false matches on the cubic. In one example the underlying point changes at a set of primes of density $3/8$ and its reduction never changes. An independent [formal extension test](jets/FORMAL-SCALARS.md) imposes additional congruences on the scalar at every order.

Any finite set of changed marks can be detected even over a [fixed number field](descent/UNIT-DETECTION.md). Letting the field vary changes the answer. For $[22]P$ at 7 the [minimum field degree](descent/FIELD-COST.md) increases sevenfold per digit in a family of tests. A different [example using Euler factors](spectral/FRAME-SPECTRUM.md) shows how much arithmetic information one fixed constant can contribute on the three-punctured line.

## Why the first jet enters the height estimate

[The two-slot proof](heights/CUBIC-JETS.md) · [The integral matrices](heights/SQUARE-PROBES.md) · [The ordinary correction over ramified fields](deformation/ORDINARY-LOG.md) · [Four halves of one point](heights/FOUR-HALVES.md)

**Our derivation for review.** Move from the three signed entries of the triple to their cube roots after removing fixed coefficients. This places the problem on another elliptic curve mapping to our original one. At a split auxiliary prime its first arithmetic jet has a scalar coordinate. We [identify that coordinate](heights/CUBIC-JETS.md#return-to-the-original-elliptic-curve) with the same Frobenius displacement used in the viewer, up to an explicit unit. Counting zeros proves the base point alone cannot replace it in our homogeneous construction.

At an inert prime this scalar cannot be defined by a global choice of zero. We [compute the obstruction](heights/CUBIC-TORSOR.md) and find a global function of degree $p$ along each fibre, with differential equal to the invariant differential from the base. Both rules recover the same first logarithm digit on rational marks. A [determinant on the curve](heights/CUBIC-WRONSKIAN.md) now lets every eligible point serve as a target in both cases.

We use this construction to compare three integral matrices across an entire list of marks. Assuming OpenAI’s finite obstruction for these matrices gives the fixed-orbit estimate. Our earlier argument used abc directly. The new argument derives the input to a theorem within that proof. Our independent arguments exclude [low second-slot degree](heights/WITT-DEGREE.md) and [a small number of output masks](heights/MASK-BUDGET.md) under explicit hypotheses. A [new determinant reduction](heights/FRAME-HEIGHT.md) allows unrestricted second-slot degree and would give the orbit estimate from a height bound on one univariate jet at zero. The required height bound and a proof of the full obstruction remain open.

## From one point to three boundaries

[Explore the contact atlas](https://cole-dexter.github.io/absolute-shtuka/#transfer/atlas) · [Exact calculation](jets/CONTACT-ATLAS.md) · [Logarithmic differentials in wild towers](deformation/EULER-LENGTH.md) · [Matrix measurements](heights/MATRIX-PROFILE.md)

We recover two distinct sublattices of a single cotangent line on the marked cubic. Ordinary expansion through degree two recovers contact depth. A logarithmic differential detects whether that contact order survives modulo the prime. After any finite field extension their quotient has the same normalized logarithmic size. Controlling its growth is equivalent to our fixed-orbit estimate. The [conditional argument](jets/CONTACT-ATLAS.md#the-relation-to-the-global-height) uses an external abc estimate. The unproved step in our construction is to supply this control intrinsically.

## Recovering two readings from one group

[Compare the prime contacts](https://cole-dexter.github.io/absolute-shtuka/#transfer) · [Trace the transfer in ghosts](https://cole-dexter.github.io/absolute-shtuka/#transfer/jet) · [Read the model assumptions](https://cole-dexter.github.io/absolute-shtuka/#research/transfer)

**A more general candidate.** The [first-jet comparison](jets/JET-TRANSFER.md) works even for elliptic curves without complex multiplication over the rationals. Among all origin-preserving maps from the first jet into order $r+1$ that return an integer multiple of the input after $r$ Frobenius shifts, the least positive multiplier is $p^r$. Exactly one map realizes it. Its image has a smooth closure defined by the integral Frobenius recurrence. In ordinary reduction the geometric component count reads how far the curve lifts Frobenius. Membership of the constant mark reads its contact depth. At 53 these tests give opposite answers on two deformations. At 5 an [independent check](../scripts/check_jet_kernel.py) of 625 curves gives kernel sizes 1, 5 and 25 in precisely the predicted classes.

The [least integer at order two](jets/JET-TRANSFER.md#simultaneous-shifts-give-the-radical-exactly) across several primes is exactly their radical. This statement needs neither a complex metric nor CM. It does require the choice of arithmetic jet spaces, the shift and an elliptic curve. Turning the resulting comparison into a height inequality remains open.

## A definition to test on the cubic

Our most economical geometric candidate is [a diagram of two lifts](jets/JET-RIGIDITY.md). Fix the elliptic curve, the recognized global mark and relative arithmetic jet theory. The fixed locus of the Witt shifts gives the integral model for the mark. The requirement of a section of the initial projection preserving the origin forces the other lift, including its behavior in every intermediate field. For the cubic the least possible field for those native sections is the Eisenstein field. Conjugation descends the diagram. Ordinary jets over the rationals fail this section test.

**Established theory.** [Borger's relative Witt vectors](https://arxiv.org/abs/0801.1691) and [arithmetic jet spaces](https://arxiv.org/abs/1006.0092) supply the ambient object. The invariant logarithm of the divided multi-prime generator is the formal expression in [Buium and Simanca, Theorem 3.7](https://arxiv.org/pdf/0805.0256#page=22). These sources do not connect those constructions to the announcement.

**Project deductions.** The [fixed locus and additive splitting](jets/WITT-COMPARISON.md) give the first obstruction torsor and every contact digit. Our [operator classification and norm minimum](jets/JET-OPERATORS.md) recover the radical to a vanishing logarithmic error at exact rank. A [rigidity argument](jets/JET-RIGIDITY.md#no-universal-projection-onto-the-fixed-locus) rules out projecting unrestricted jets naturally to the fixed locus. At the moving point we have an [exact minimum for first-stage evaluations](heights/TRANSLATED-EVALUATIONS.md#the-exact-minimum-at-the-first-modification). Comparing it with the height uniformly in the rank remains open.

**Independent checks against the release.** The [octic test](benchmarks/OCTIC-TEST.md) explains why an excluded exponent cannot be added even after prescribing local quadratic algebras. For our signed comparison at $3/128$ a [certified negative test](spectral/SPECTRAL-RESTORATION.md) survives adding back the trivial character at levels 11 and 13. This rules out a proposed way to obtain positive spectra. It has no implication against ERH for individual fields.

## One arithmetic model from sections

**Our proposal in the cubic example.** Keep the [marked elliptic extension](foundations/ABSOLUTE-CANDIDATE.md#a-proposed-definition-in-the-cubic-example). At each prime of good reduction read $b_p$ from the connected part of multiplication by $p$. Require sections to take integral values on all points over the unramified integer ring with residue size $b_p$. We derive [generators and relations](foundations/GRADED-MODEL.md) for this graded ring and identify its Proj with an inverse limit of [modifications](jets/ARITHMETIC-MODIFICATION.md). The operations are defined over the rational integers away from 2 and 3. Over any number field the sections of the model pick out precisely the points defined over its intersection with the Eisenstein field.

On the [arithmetic line](jets/ARITHMETIC-DIGITS.md), taking highest-degree terms recovers the local derivative lattice. On the curve, [one small global section](heights/GLOBAL-SECTIONS.md) has order at least $c\sqrt d\,e^{-2h(P)/3}-1$ at every Eisenstein mark $P$ simultaneously. Here $d$ is the degree on the curve, divisible by three, and $h$ is the projective height in the fixed plane model. The constant is independent of the mark. The proof uses the local determinant, Newton interpolation, Minkowski and the product formula. Keeping only the first modification at every prime gives the same leading size. For a bound using one evaluation and the coefficient norm, [the degree left after removing the common boundary zeros](heights/GLOBAL-SECTIONS.md#a-lower-limit-on-the-degree-for-this-method) must grow at least exponentially in the square of the orbit index to improve the elementary upper bound.

At the three boundary points and the moving mark, [four evaluations](foundations/GRADED-MODEL.md#the-fixed-orbit-as-a-sequence-of-four-evaluations) read the excess exactly. The degree steps contributing to the excess can be identified by gcds. A bound on their total size over all degrees is missing. The [Frobenius comparison](jets/FROBENIUS-SHIFT.md) is forced to change levels. Over the specified unramified ring its pullback on the scaled differential has a unit multiplier, and the level gain after ramification equals the torsion length of a separate cotangent construction.

The new local [Kodaira–Spencer test](jets/ARITHMETIC-MODIFICATION.md#a-group-extension-that-detects-a-frobenius-obstruction) describes an obstruction to lifting Frobenius in ordinary reduction. It gives no global tangent on the arithmetic base. These statements concern our choices of inputs and norm.

## What can we recover from the mention of Stepanov?

**Our elliptic test.** The [December 7 post](#what-is-public) explicitly mentions Stepanov’s method. The earlier November note gives an example of obtaining multiplicity from elliptic derivatives. We can [construct a system of integral derivatives in two ways](jets/STEPANOV-JETS.md). One uses the largest powers that can be removed while respecting changes of local frame. The other closes the functions vanishing at the mark under $f\mapsto f^b/p$, where $b$ is the length of the connected kernel of multiplication by $p$ after reduction. They are dual. [Divided multiplication](jets/STEPANOV-JETS.md#a-canonical-comparison-on-this-neighborhood) projects onto the elliptic logarithm in the limit.

[Continuous evaluation at division points](jets/JET-RADIUS.md) recovers the excess even after adjoining those points to the base. A separate [test with two lists of derivatives](heights/MULTICENTER.md) isolates the excess with zero error using unequal lengths. For the earlier spectral work the [paired calculation](jets/COUPLED-DERIVATIVES.md) warns against rescaling derivatives independently at two embeddings.

On our orbit the same family of sections measures the number of contact primes by a rank change and their full multiplicities by a determinant. At rank 21 the two readings distinguish the extra layer at 181. [The comparison of their growth](jets/STEPANOV-JETS.md#an-exact-test-on-the-fixed-orbit) remains open. This tests one possible ingredient. There is no public identification of these derivatives with Alpöge's construction.

## Can the three announced targets come from one comparison?

**Project derivation.** Start with the compatible roots of $x$ and $1-x$. Keeping the marked extension gives [three quantities](foundations/LOGARITHMIC-MARK.md). The line of logarithmic differentials recovers the height. The inertia matrix has rank one exactly at a contact. The Euler product separates the Dedekind zeta function from a finite correction. In the local viewer open **Research notes → The logarithmic mark**. The points $3/128$ and $1/16$ have the same correction and different heights.

On a higher-dimensional pair, [one tensor of marked extensions](foundations/LOGARITHMIC-MARK.md#a-genuine-representation-for-the-general-contact-test) counts a crossing once by a power of its monodromy. A [signed sum of discriminants](spectral/SPECTRAL-CONTACTS.md) recovers the same count from finite covers. [The released Vojta inequality](benchmarks/RELEASE-TESTS.md) would imply qualitative bounded-degree abc already on our elliptic pair if one allows a factor of three in field degree. This implication is conditional.

A [local direction](deformation/INERTIA-DIRECTION.md) comes from primitive inertia, with an exact precision at each crossing. One natural global lift fails even on triples with squarefree product. After normalizing by the positive radical, prescribing these directions up to fixed rational weights forces the norm to be at least a constant times the square root of the radical on an infinite family.

For all fields generated within either the [radical towers](foundations/LOGARITHMIC-MARK.md#two-announced-spectral-conclusions-on-these-covers) or the [CM division towers](spectral/SPECTRAL-TEST.md) under the stated hypotheses, classical theorems give the restricted Artin and Dedekind conclusions. A [growing range of ERH tests](spectral/CONDUCTOR-MOMENTS.md) can pass from large discriminant alone. Our [signed spectrum calculation](spectral/SPECTRAL-POLES.md) shows that the degree-zero combination giving the positive radical has infinitely many orders of each sign. In particular it fails the full moment positivity test, irrespective of whether ERH holds for each field. The global height bound and ERH remain open. We have no public basis for attributing this model to Alpöge.

## Recognizing one point without assuming it

**December 12, 2026 · Our reconstruction.** Start with an elliptic curve and a [Galois action on its Tate modules with one extra coordinate](marks/REDUCTION-HEIGHT.md#a-definition-from-the-generic-action-alone). At a good prime, Frobenius on the division points at other primes usually gives one point on the finite curve. Let this point specify a line in projective coordinates. Enlarge the height of every line that misses it, charging the log of the prime norm with the usual field normalization. Let the set of primes grow.

[We prove](marks/REDUCTION-HEIGHT.md) that the cheapest line has sublinear cost in the total log weight exactly when the extra coordinate comes from a unique global point. We may search over all algebraic lines. This forces the [integral comparison at every good prime](foundations/PRISMATIC-BASE.md), including primes omitted in the test. An [independent lattice criterion](foundations/ABSOLUTE-CANDIDATE.md) has a sharp half threshold. Its [continuity interpretation](foundations/FROBENIUS-FLOW.md) measures the canonical height on a real torus. An arithmetic Kodaira–Spencer class on a common base is still missing.

**A control.** Use $2H$ in the tower at 2 and zero everywhere else. Each finite collection of levels admits a rational mark. Their common extension has [minimum cost tending to one fifth of the prime weight](marks/MIXED-DENSITY.md), so it fails the global test. Open **Research notes → One global mark** in a local build to compare the compatible residues. The infinite test distinguishes our objects from more general division towers. It cannot establish equivalence with an unpublished definition.

## Can one connection describe the arithmetic at all good primes?

**Project result for the cubic cover.** Use the point $(0,1)$ on $y^2=1-4z^3$. For the mark of $3/128$ a [single rank-three connection](coefficients/ODD-DIGIT.md) has a nonzero $p$-curvature matrix at this point at every prime $p\ge5$. An extra layer occurs exactly when the kernel contains a specified line. Try **Research notes → New contact shares → Why does 181 add a layer?** in a local build and change the line. The curvature stays fixed. At 163 the original line misses the kernel and at 181 it lies inside.

For higher powers we keep the characteristic-zero Taylor expansions. [Two coefficients at consecutive prime powers](coefficients/RAW-COEFFICIENTS.md) determine how many extra layers occur up to any prescribed cutoff. With the normalizing coefficients they also recover the full Frobenius scalar and elliptic logarithm. We give two arguments, one by [isogeny trace](coefficients/TRACE-PRIMITIVES.md) and one by [Laurent and Taylor expansions](coefficients/RAW-COEFFICIENTS.md#second-proof-by-laurent-coefficients). At 181 the second test gives exactly one extra layer. A [positive moment formula](coefficients/MOMENT-TEST.md) explains why a natural family of determinants fails to detect some of the cancellations.

A [rank-five variant for rational marks](coefficients/RATIONAL-CURVATURE.md) recovers the quotient map on good residue disks. The [integral formula before specialization](descent/COEFFICIENT-DESCENT.md) recovers the pointed Frobenius map and divided differential and composes through towers of fields. Two limits matter for reconstruction. Infinitely many [nonisomorphic connections with the same poles](coefficients/RATIONAL-CURVATURE.md#even-the-polar-divisor-can-be-fixed) have identical curvature readings at the test point. And even the full logarithms [leave torsion and some profinite choices undetermined](coefficients/RAW-COEFFICIENTS.md#which-object-does-this-recover). These local results supply a test of the elliptic model. The common arithmetic base and the global bound remain unknown.

## What does it cost to use a single global point?

The [global division-point field](division/DIVISION-DISCRIMINANT.md) includes all conjugate choices of a division point. Compare its discriminant on the contact primes with the minimum obtained by realizing the prescribed logarithms separately in each completion. Write $E_n=\sum_{r_p=n}k_p\log p$ for the weight lost by ignoring the extra $k_p$ layers at first contact. We now get the following [estimate on the fixed orbit](orbits/FIXED-ORBIT.md) for every $\varepsilon>0$.
$$
 D_{\rm pt}(M_n)-D_{\rm loc}(M_n)=E_n+O_\varepsilon(n^{-1+\varepsilon}).
$$
The [normal closure over the torsion field](division/DISCRIMINANT-TOWER.md) has a largest unramified subextension of degree $\exp(2E_n)$. The relative discriminant sees only a vanishing additional cost. For this curve [class group maps](orbits/FIXED-ORBIT.md#a-class-group-test-independent-of-the-division-point) recover the entire missing term at prime-power levels specified without knowing the depths. Bounding their combined size is open. By [two-descent and a generator calculation](marks/RANK-CERTIFICATES.md), the desired $E_n=o(n^2)$ is equivalent to qualitative abc for all primitive positive triples with $abc=6u^3$.

| Test | What we learned | Limitation |
| --- | --- | --- |
| [One cubic field per rank](spectral/CUBIC-SPECTRUM.md) | The logarithm of the index of a specified cubic order lies between $E_n$ and $3E_n/2$. The field discriminant is given by a weighted sum over zeros. | Multiplicities divisible by three disappear from the field discriminant. The required growth of the weighted sum remains open. |
| [Filtered comparison](descent/FILTERED-MARK.md) | The number of distinct nonempty proper fixed sets at a high division level recovers $k_p$ after any finite field extension. Integrating the moved fraction whenever a lift is fixed gives the exact discriminant difference after normalization. | We assume the tower of this rational mark and retain ramification groups. The sum of the lengths still needs a global bound. |
| [The distribution of Smith factors](division/SMITH-MOMENTS.md) | The normalized log factors tend to zero in every $L^r$ with $1\le r=o(\log n)$. | The maximum can escape these estimates. |
| [Interactions between primes](orbits/INTERACTION-CHAINS.md) | The mass of sufficiently long chains of full or multiple torsion layers decays geometrically, without restricting prime size. | A deep prime may have few interactions. |
| [Cyclic extensions](division/CYCLIC-JUMP.md) | The wild inertia reading can increase by order $n^2$ across one cyclic step even as the ratio of root discriminants tends to 1. | Counterexample to a proposed relative bound. The fields vary and the original rational estimate stays open. |
| [Wild inertia](descent/WILD-MARK.md) | The last level with a wild-fixed lift gives $k_p$. This is unchanged by every tame field extension. | A wild extension can increase the reading. Its normalized different bounds the increase. |
| [Integral trace on the division fiber](division/DIVISION-ORDER.md) | With the differential normalization, the least denominator has log $E_n$ at $M_n$. Denominators multiply through every intermediate level. | The mean log Smith factor tends to zero. The largest log factor is the open term. |
| [One layer from Frobenius](foundations/DIAGONAL-FROBENIUS.md) | Each prime's divided logarithmic differential charges exactly one copy of the prime at a rational contact. Its eventual cost is field independent. | The sum of mean inverse-branch costs [tends to zero at almost every rank](orbits/ALL-LAYERS.md). The largest branch carries every excess layer. |
| [Radical of the full triple](ranks/CUBIC-SECTORS.md) | For $L=2\log n$, $J=\log L$, the log radical is at least $(7-o(1))LJ$ in general. The leading lower coefficients are $21/2$ at composite indices and $11$ at split prime indices. | Includes old primes. [A basis-independent cost](heights/EXTERIOR-COST.md) limits the [spaced determinant](heights/SPACED-RESIDUES.md) when the whole interpolation space is charged. |
| [Distinct primes at first contact](ranks/EXACT-SECTORS.md) | The same bounds hold at prime indices after deleting all returns. At powers of 2 and 3 the respective lower coefficients are 4 and 6. [Ranks with no small factor](ranks/ROUGH-RANKS.md) admit a bound in terms of the least prime factor. | The scale is still far below $n^2$. The [split-prime result](ranks/CUBIC-SECTORS.md#split-primes-alone-at-every-rank) forces a new split prime at every sufficiently large rank, with no assertion of depth one. |
| [Every depth below a cutoff](orbits/ALL-LAYERS.md) | For each positive $T_n=o(\log n)$, split primes up to $T_n n^2$ and inert primes up to $T_n n$ carry $o(n^2)$ total first-contact weight at a set of ranks of density one. | The result allows exceptional ranks and leaves larger primes untreated. |
| [Inert primes from real signs](ranks/INERT-SECTORS.md) | At a relative density $1/12$ of prime ranks, all six sectors have odd total inert depth. | Every odd depth could be at least three. |
| [Katz values](coefficients/KATZ-VALUE.md) | For split primes, applying the rank-one formula gives valuation $2k_p$ at a specified character. | No independent evaluation of those values or sum bound. |
| [How many layers can be counted?](orbits/LAYER-BOUNDS.md) | At every rank, contacts with $p(1+k_p)\le n^{4-\delta}$ at split primes or $\le n^{3-\delta}$ at inert primes have negligible total weight for fixed $\delta>0$. | Very deep contacts and large exceptional primes can both escape. |
| [Height from primes with no contact](marks/REDUCTION-HEIGHT.md#the-height-problem-on-two-disjoint-sets-of-primes) | Recover the heights of the first $n$ multiples from split primes of rank greater than $n$. A certificate works through 21. | A lower bound on the weight of the distinct contact primes remains open. |
| [Testing one extra layer](coefficients/HYPERGEOMETRIC.md) | A rational sum of $\lfloor p/3\rfloor$ terms works at split and inert primes. A series inverse tests every deeper layer. | We cannot bound the weight of primes where the sum vanishes. |
| [First ranks near the index](ranks/NEAR-RANKS.md) | At almost every $n$, each label has at least $(\log n)^{1.03972-\varepsilon}$ split primes of odd depth with first rank at least $n^{1-\eta}$ for each fixed $0<\eta<1$. | These can be returns. [The extension](ranks/ALL-MODULI.md) allows every fixed finite list of moduli. |
| [Exact ranks](ranks/NEAR-RANKS.md#proof-at-exact-rank) | For $\gg_\varepsilon Y/(\log Y)^\varepsilon$ ranks in $(Y/2,Y]$, each label has at least $(\log Y)^{0.54930-\varepsilon}$ new split primes of odd depth and as many of depth prime to three. | The two sets can be disjoint. [Signed products](orbits/GENERAL-RECIPROCITY.md) allow cancellation. |
| [Between ranks](orbits/RANK-RECIPROCITY.md) | At every power of a prime $p\ge7$, products over other primes at each label recover $k_p$ and one common normalized digit. | Signed exponents allow cancellation. |
| [Inert primes on average](orbits/LAYER-BOUNDS.md#inert-primes-at-almost-all-ranks) | A divisor count raises the inert cutoff beyond the cubic scale for almost all ranks. | The estimate permits exceptional ranks and primes. |
| [Checking a class group bound](division/RATIONAL-LOCALIZATION.md) | At 181 the global generator maps to zero modulo $pE(\mathbf Q_p)$. Two non-CM examples confirm that subtracting one can give a false upper bound. | The comparison concerns the specified preprint version. It leaves density questions open. |
| [Combining primes at one rank](orbits/CROSS-RANK.md) | At rank 2 the combined field has $11^2$ equivariant maps although the marked excess is zero. [One localization map per prime](division/COMPOSITE-SELMER.md) controls the discrepancy. | Removing the extra maps still leaves the size of the marked subgroup to bound. |
| [Odd depths at prime multiples](ranks/SPLIT-COUNT.md) | For fixed $m$ and every sufficiently large prime $\ell$, each label at rank $m\ell$ has an odd-depth witness. | The depth could exceed one. Faltings' theorem gives no explicit threshold here. |
| [Concentration at one rank](ranks/CM-RANK.md) | On products of consecutive split primes, even $(\log n)^{o(1)}$ primes together carry negligible weight. | Prime ranks and widespread first extra layers remain possible. |
| [Interpolation determinants](heights/RANK-DETERMINANT.md) | We compute all Smith factors and check 325 valuations. Separate local points can match every labelled mass estimate while losing almost the entire weight. | These local points have no claimed common rational origin. |
| [Finite certificates](marks/RANK-CERTIFICATES.md#finite-certificates) | Exact zero excess at ranks 1–16 and 18. Rank 21 has $\log181\le E_{21}\le0.160W_{21}$. | One 144-digit composite remains at rank 21. |
| [Average contact loss](orbits/AVERAGE-DEPTH.md) | We bound the total excess with an exponential tail for four maps and check the means on 194,748 fractions. | Varying the input does not settle any one infinite orbit. |
| [Concentration by prime size](heights/CRT-DEPTH.md) | Near the general lower bound for the radical, each label must have a single new prime carrying a positive fraction of the height. | Extends the [earlier determinant](orbits/DEPTH-BOUNDS.md). A larger radical can still coexist with a large excess. |
| [Descent in wildly ramified towers](descent/RAMIFIED-DESCENT.md) | In the level-$i$ Galois closure, a formal mark can require its class modulo $p^i$ even for one step of descent. | The formal subgroup and full logarithm lattice can differ at anomalous primes. |
| [Supersingular lifts](deformation/KS-RECOVERY.md) | An auxiliary endomorphism separates the curve and mark. Independent checks matched 144 CM invariants and 1,236 differences by valuation. | The class polynomials check the curve. Choosing an endomorphism adds data. |
| [Taylor coefficients of a proposed q-integer comparison](jets/JET-LIMIT.md) | We compute the minimum determinant exactly. Infinitely many triples require the highest input coefficient for the proposed bound. | This tests an independent proposal with an added Taylor restriction. |

The local arguments use established formal groups, Kummer theory and deformation theory. The estimates and tests are our deductions. None selects a unique absolute base. The [Lean checks](../formal/README.md) cover stated algebraic parts of the proofs.

## Testing the reconstruction beyond complex multiplication

For $E_A:y^2+y=x^3+Ax$ with $A$ an integer prime to 3 we can now test [four large-image conclusions](benchmarks/NONCM-IMAGE.md) from the released Serre question. The [torsion bounds](benchmarks/NONCM-TORSION.md) use only the linear part. The [height bounds](benchmarks/NONCM-HEIGHT.md) assume a condition on the discriminant that holds for a relative density-one set of coefficients. These are restricted mathematical derivations, independent of our proposed arithmetic base.

| What extra information do we keep? | Result |
| --- | --- |
| The marked fiber of division by $n$ | [For a large subfamily](marks/PRIMITIVE-MARK.md), every division of $(0,0)$ has [degree $n^2$](marks/AFFINE-DIVISION.md) even after adjoining every torsion point and every CM field. |
| Only the group of possible matrices | [All levels together can miss unbounded heights](marks/AFFINE-DIVISION.md#can-the-image-determine-the-height). [Counts at 9,585 primes](marks/AFFINE-TESTS.md) check the predicted frequencies. |
| Which primes give odd reduced order | [One bit at each prime determines a primitive mark up to sign](marks/ORDER-BITS.md) on a known curve in this family. We [distinguish 32 candidates](marks/ORDER-BITS.md#how-many-primes-do-we-need) with five adaptive queries. A fixed list needs 31. |

The last test uses classical Kummer theory. To distinguish our definition from others carrying the same marked 1-motive, we would need a prediction that depends on the specific comparison map or arithmetic base.

## An independent definition in the elliptic case

[The first definition](foundations/RECONSTRUCTION.md) starts from a marked point and puts the comparisons on a product of unramified local integer rings. The [local column calculation](deformation/LOCAL-EXTENSIONS.md) determines exactly which extensions it sees there. It specifies a single modification there, what changes under field extension, and what data recover the mark. This is a particular choice of arithmetic base. The definition concerns the realizations of marked elliptic curves. We cannot infer a definition in other settings from the announcement.

**Start with the three tests.** An elliptic curve with exactly $p$ points over $\mathbf F_p$ and a nonzero mark has a particularly simple [three-by-three matrix](deformation/NORMAL-FORM.md). Among lifts modulo $p^{n+1}$ with their special fiber identified, exactly $p$ retain the mark’s order and admit a group lift of Frobenius. Exactly one admits a group lift that fixes the mark. The two separate tests lose one digit at every precision.

| Question | What can be recovered? |
| --- | --- |
| How does the curve vary? | [A first-order Frobenius obstruction](deformation/ARITHMETIC-KS.md), [the whole ordinary deformation using auxiliary points](deformation/HIGHER-KS.md), and [a separate coordinate from a modular polynomial](deformation/MODULAR-CHECK.md). |
| What does the mark add? | [A logarithm and a finite division class](foundations/RECONSTRUCTION.md#exact-reconstruction-at-one-place) determine it on a known curve. Even an arbitrarily large fixed collection of division levels alone can miss [unbounded depth](orbits/NON-CM.md#even-one-fixed-curve-suffices). |
| Does every collection of local answers descend? | [A counterexample](foundations/RECONSTRUCTION.md#a-condition-on-the-whole-vector) survives every finite extension. Geometric diagrams with integral Betti data and a descent cocycle do descend. [Ramified scalar lattices](descent/LOG-LATTICES.md) require a separate calculation. |
| Where could the height estimate fail? | [Weights by CM ideal](ranks/IDEAL-MASS.md) and [a cutoff for split primes](ranks/CM-CUTOFF.md) restrict the possible support of the exceptional contribution. Repeated powers at large primes remain uncontrolled. |

The Serre–Tate classification, Grothendieck–Messing theory and the full faithfulness theorem for Ogus realizations are established input. The model, its tests and the explicit calculations are our derivations. Identifying the model with the unpublished definition would be speculative.

## Testing the released problems

The [benchmark report](benchmarks/BENCHMARKS.md) checks the exact hypotheses of several questions in the December 7 archive. We obtain a [sharp discriminant bound on our twists](benchmarks/SZPIRO-TEST.md), [torsion counts over all CM fields together](benchmarks/CM-TORSION.md), and [a point-height gap and rank-dependent count](orbits/HEIGHT-GAP.md). The torsion and gap results work for all elliptic curves with $j=0$. The proofs use established mathematics and our explicit comparisons. Agreement on this class cannot identify an unpublished construction.

The most informative test involves the marked point $P$ belonging to $3/128$. At 181 its 21st multiple first meets a label to depth six. Our [division-depth calculation](orbits/DIVISION-DEPTH.md) proves why this happens, predicts a change in the share of new contact weight at every third index, and reduces qualitative abc on the orbit to an estimate on local divisibility. We have not established that estimate.

## What the new model actually does

Imagine writing a fraction in base 7, starting with its units digit. A map that looks like Frobenius fixes that digit. The second digit can change. For $3/128$, the map takes 5 to 19 modulo 49. Is that tiny mismatch a clue to a whole direction of motion?

**Our answer in one model is yes.** Take $w^3=t(1-t)$. The three choices of $w$ put the fraction on an elliptic curve, where points can be added and subtracted. There is a special torsion point near each lift, picked out by the action of Frobenius on the residue field. Measure displacement from it using the elliptic logarithm. Converting the displacement back to the $t$ coordinate cancels the ambiguity between the three lifts. Repeating our degree-seven map recovers the displacement one digit at a time. [Two calculations of the same five digits](descent/LOCAL-DIRECTION.md#recovering-all-digits-from-a-rational-map)

* **What holds the information?** A line tracks infinitesimal motion and a second coordinate records a primitive of its differential. Together they form a bundle with a connection. On our fixed parameter stack the relevant space of extension classes has dimension one. Frobenius alone permits distinct local answers. Adding this connection selects a unique locally analytic one. [Construction](foundations/ORBIFOLD.md#a-two-dimensional-trial-object) · [Uniqueness and counterexample](descent/LOCAL-DIRECTION.md#why-the-connection-matters)
* **Why might there be another coordinate?** At an inert prime the two-coordinate comparison cannot be the square of a semilinear one-step Frobenius on the same unramified fiber. Keeping the conjugate direction solves that fiber test. This leads back to an established rank-three object, the first de Rham elliptic logarithm sheaf. Our dual connection upstairs is a quotient of it. [Determinant test](foundations/ORBIFOLD.md#why-a-third-direction-is-a-natural-test) · [Identification and references](foundations/ORBIFOLD.md#a-known-object-behind-the-third-direction)
* **What can the extra coordinate see?** For $3/128$ at 7 the curve’s nine points killed by 3 are all fixed. Every third of its marked point moves by the same nonzero shift. We get a precise law for the field extensions in which the mark is divisible by any power of three. In the other direction, our base-7 digits classify local division by powers of seven in a chosen frame. [The marked extension and its arithmetic](deformation/MARKED-EXTENSION.md)

* **How far does it reach?** At every good unramified contact, one factor of the prime is necessary and sufficient to make our normalized functional integral. This even detects depth three. In a tame cubic at 7 it misses the trace dual by one layer. And even fractions indistinguishable modulo 49 can have infinitely many linearly independent exact displacements. [Integral theorem](descent/LOCAL-DIRECTION.md#an-integral-test-that-sees-every-unramified-contact) · [Tame failure](descent/LOCAL-DIRECTION.md#the-first-ramification-failure) · [Global obstruction](descent/LOCAL-DIRECTION.md#even-finitely-many-fixed-periods-do-not-suffice)

**Interpretation.** The calculation gives a reason to study an extension with a moving point. It explains why one might see good local formulas without getting a small global scalar. The choice of this geometry is speculative. We have neither an identification with Alpöge's candidate nor the missing height inequality.


## Reconstruction as of December 11, 2026

**Established starting point.** The Legendre family has a relative Kodaira–Spencer map. A field extension gives pullback and trace, and the different controls integral duality. None of those facts chooses an arithmetic direction at a number-field point. [Relative calculation](#a-global-comparison-we-can-recover-on-the-legendre-family) · [Base differential test](deformation/KS-HEIGHT.md)

**Our derivations.** We tested how much of a comparison can be specified from the section, its symmetries and the fields of definition.

* For integral shifts, requiring both inclusion and normalized trace through every intermediate field gives a largest compatible additive group. We give a finite test for it. In the splitting field of the cube root of 10 its rank falls from six to two, even though the normalized degree stays fixed. Each of the three curves has exactly three closest lifts before this restriction. [Examples and proof](descent/TOWERS.md) · [General theorem](descent/DESCENT.md) · [Trace down](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=tower)
* For the parameter line, applying relative Kodaira–Spencer to the Legendre discriminant produces the first nowhere-vanishing tensor on the open line invariant under all six relabelings, up to scale. Its cubic cover loses a first-order direction under trace. The same calculation reformulates rational abc on one elliptic curve over fields of degree at most three. Its simplest denominator-clearing rule fails the proposed norm bound. [Symmetry and the cubic cover](foundations/SYMMETRY.md) · [Fixed twist experiment](https://cole-dexter.github.io/absolute-shtuka/#research/height?view=twist&multiple=3) · [Lean proof scope](../formal/README.md)
* Using the same cover, we construct commuting Frobenius lifts over the Eisenstein integers away from 2 and 3. At one prime above 7 the explicit map reduces to $x\mapsto x^7$. Over characteristic zero it scales the symmetric tensor but adds six boundary preimages. At $3/128$ the image acquires nine new contact primes. This is a Lattès construction on the parameter sphere, separate from the earlier degree-seven elliptic isogeny test. [Formulas, classification and descent limits](foundations/FROBENIUS.md)

* [Marking the section](foundations/POINTED.md) removes the cube-root ambiguity. The pointed comparison has differential multiplier $R'(t)$. Its pullback on reduced log lattices fails integrality by exactly $k-1$ at a new contact of depth $3k$. A rational tangent field transported up to a constant scalar is impossible for even one such map of degree greater than one.
* [Iterating the comparison](orbits/ITERATES.md) from $3/128$ gives a new prime ideal at each of the three labels at every sufficiently late step. Each label takes a third of the asymptotic new depth. A prime at step $n$ forces the residue group order to be divisible by $3\cdot7^n$. [What we can verify](#can-we-verify-a-replication)

**Speculative reconstruction.** A candidate could attach a logarithmic line to a marked section, retain its reduced contact quotient and pair it with the trace dual of the integer ring. This gives exact pullback and trace laws on lattices of maps. Selecting one map functorially is harder. With unscaled trace and equivariance the only choice across all fields is zero. With scalar extension the archimedean norm estimate is still missing. An absolute construction would need to specify the arithmetic base, its twist or correspondence, a comparison away from the legs and how it produces a nonzero direction with an independently controlled norm. We have no evidence identifying the model choices here with Alpöge's. [Tower test and the missing inequality](deformation/KS-HEIGHT.md#what-would-constitute-a-new-estimate)

**Field extensions · December 11** · [Try the experiments](https://cole-dexter.github.io/absolute-shtuka/#research/fields) · [Follow the proofs](descent/RAMIFICATION.md). Why does the degree-two comparison fail? What selects one count per contact? How far can the nearest integral shift move? The follow-up calculations include explicit good models at 2, a [sharp test for field-dependent counts](orbits/CONTACTS.md) and [a classification over quadratic fields](descent/QUADRATIC.md).

[Test four isogenies](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies) · [Read the number-field proof](descent/ISOGENIES.md). The tangent comparison extends to all odd degrees with the three points of order two carried along. The worked examples cover tame and wild ramification. A degree-two quotient shows why losing a marked point matters.

**December 11, 2026.** Three calculations sharpen the question. The two measurements in our [degree-three family](#why-the-tangent-and-area-ratios-agree-for-a-whole-family) agree even when we count every prime twice. A [second, conditional test](#when-two-tests-force-one-count-per-prime) singles out counting once for a class of tangent lattices. A [separate calculation with nodes](#one-condition-per-prime) recovers an index of 30 and shows how a map can miss the nearest integral choice. These are checks on known elliptic curves and on our hypotheses about a possible comparison. The proposed absolute base, comparison operator and uniform height bound remain open.

## Can we verify a replication?

**Only inside a specified model.** We can reconstruct the degree-seven comparison from two independent descriptions and prove its pointed lift is unique. We cannot currently certify equivalence to Alpöge's unpublished proposal. The [released statements and first-hand clarification](#what-is-public) give no criterion selecting this model.

| Question | Evidence | Conclusion |
| --- | --- | --- |
| Can we prove conclusions in the release? | [Restricted Szpiro, torsion and height-gap results](benchmarks/BENCHMARKS.md) and a [Lean proof of the computability clause](../formal/SzpiroConstant.lean) | The same conclusions have explanations in established CM theory. This gives a test of scope, with no identification of the author's method. |
| What needs the marked extension? | [The local depth at every multiple](orbits/DIVISION-DEPTH.md) | At a newly arriving prime, the excess over one normalized layer is the local divisibility depth of the original point. |
| Do our numerical inputs agree with a released statement? | `AbcInequalityFields.lean`, lines 17–21 and 45–47, in the [author's archive](https://alpo.ge/statements_only.tar.gz) | The normalized height, radical and discriminant terms agree. No bound follows from the definitions alone. |
| Have we reproduced the same map independently? | Expand the three quadratics, then start over with the elliptic group law on the generic point. | Both coordinates agree. Composing with the conjugate in either order gives multiplication by seven. [Exact checks](../scripts/verify_frobenius.py) |
| Does agreement downstairs identify the cover? | Six twists over the field of seven elements have the same base map and sixth-tensor multiplier. | They have three different Frobenius traces. A base map alone cannot identify the arithmetic lift. [Try the test](https://cole-dexter.github.io/absolute-shtuka/#research/frobenius) |
| What extra condition gives uniqueness? | Choose a marked section and require the map of cubic covers to preserve it. | The pointed lift is uniquely determined, composes, and survives scalar extension. This assumes the cover family and a specified base map. [Derivation](foundations/POINTED.md) · [Lean scope](../formal/README.md) |
| Does the construction imply the announced height result? | The iterated comparison measures repeated prime factors of an explicit sextic. | Even on one orbit the required excess bound is missing. The released statement asks for an inequality across all points and fields of a given degree. [Exact gap](orbits/ITERATES.md#the-precise-unproved-step-for-this-orbit) |

**Concrete check of the released inputs.** For $t=3/128$, the absolute logarithmic height is $\log128$ in both $\mathbf Q$ and $F=\mathbf Q(\sqrt[3]{10})$. The nonunit test on $t$ or $t-1$ counts precisely the primes over $2,3,5$. The normalized radical plus discriminant term in `AbcStatement.SharpInequalityAt` is $\log30$ over $\mathbf Q$ and $\log(90\cdot300)/3=\log30$ over $F$. Yet the nearest integral lift changes on all three of our test curves. The statement permits the additive constant to depend on degree. It makes no claim selecting the nearest lift or its metric. [Field arithmetic](descent/QUADRATIC.md#a-tame-cubic-that-changes-all-three)

**What would settle the identification.** Given an authoritative definition, compare the arithmetic base and its maps first. Then construct mutually inverse translations up to isomorphism for objects and morphisms, checking the legs, comparison off the legs, integral structures, metrics and their behavior under field extension. Alternatively prove a uniqueness theorem from an authoritative list of defining properties and verify every hypothesis. Matching a finite set of values or even proving a shared consequence does not imply such an equivalence.

## Which connections in the unified model can be calculated?

The [unified scene](https://cole-dexter.github.io/absolute-shtuka/#unified) is a conjectural portrait of the whole assembled around one explicit example. A dashed strand takes you from the proposed comparison to an analogy. Each solid mathematical connection identifies a shared input or a specific operation. The turquoise branch follows the pendulum's energy equation.

| Connection | What supplies it |
| --- | --- |
| Arithmetic contacts to the complex torus | The rational point from $3+125=128$ supplies the parameter $\lambda=3/128$ in $E_\lambda:y^2=z(z-1)(z-\lambda)$. The contact depths at $2,3,5$ are $7,1,3$. |
| Source torus to the quotient | A chosen cyclic subgroup of order three specifies an isogeny. On the displayed branch the target parameter is $27/32$. Pullback compares invariant differentials on these two curves. A separate calculation compares tangent units on the parameter line. |
| Source and quotient curves to the count at seven | At 7 the two marked parameters agree, since $27/32-3/128=105/128$. The two reductions have exactly the same equation, and the identity of each reduces to its point at infinity. Choose 7 as an additional prime of good reduction. The original curve has 12 points over $\mathbf F_7$. Its twist by $-1$ has 4. The traces $-4,+4$ differ by the quadratic character value $\chi_{-4}(7)=-1$. The Dirichlet example uses that same character to form its own Euler factors. |
| Ideal pendulum to the real curve | Choose $\theta_0=2\arcsin\sqrt{3/128}$. The angle and angular velocity map to the bounded oval of $E_{3/128}(\mathbf R)$ by the energy relation below. |

The complex torus has two independent real parameters. The display puts the two periodic directions on a product of circles in the unit 3-sphere in $\mathbf R^4$. The ratio of the second circle’s radius to the first is $\operatorname{Im}(\tau)\approx 2.07353$, giving the marked rectangular torus with period ratio $\tau\approx 2.07353i$. Rotating in four coordinates and projecting stereographically changes its 3D appearance. Curve parameters, local counts and the marked cycle classes stay fixed. The embedding dimension belongs to this construction. The announcement supplies no spatial embedding for the proposed absolute object.

### The topology chosen for the bare form

The sculpted surface has one handle and three open rims. Imagine cutting three disks from the skin of a torus, then drawing each cut edge outward into a flared tube. You can follow the surface from any rim to any other. These choices describe the mesh in this viewer. In a classical shtuka, a leg marks a place where a modification is allowed. Drawing such a place as an opening is our visual convention. [Turn the bare form](https://cole-dexter.github.io/absolute-shtuka/#unified/bare)

The assembly preserves the identities chosen in the drawing. The woven center supplies the body, and each mark A, B or C on the weave supplies the rim with the same letter. The shell serves as an address map. The classical modification orders, the prime contact depths, the two elliptic curves, the counts over the field of seven elements and the pendulum remain examples with their own meanings. The published statement archive supplies no map identifying any of them with a piece of the proposed absolute object. [Archive inventory, item 6](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

## Three meanings of the fabric

| View | What has a mathematical meaning | What the artist chooses |
| --- | --- | --- |
| Classical shtuka | A bundle, a comparison with its Frobenius pullback, the marked places and the orders of its local modifications | The embedding in three dimensions, strand count, lighting and physical twist |
| Arithmetic example | A rational point on the three-punctured line, the primes where it meets the boundary, its contact orders, its height and radical | The placement and scale of primes around the sculpture |
| Proposed absolute object | The question of whether a single arithmetic construction supplies such local and global data | The connected sculpture as a conjectural portrait. Its silhouette and number of apparent turns carry no confidence estimate |

**Read the shell from the inside out.** The weave gathers the data of one imagined object. The outer surface acts as a map of places where you could inspect it. Follow an outward thread to its patch. That endpoint represents a place where the comparison rule may change the local data. The sphere, its size and the length of the thread simply make the relationship visible. The cutaway lets you see both ends. [Open the shell](https://cole-dexter.github.io/absolute-shtuka/#base)

**What a shell address can mean.** The closed points of $\operatorname{Spec}\mathbb Z$ are the finite primes $(p)$. Its generic point $(0)$ has residue field $\mathbb Q$. For an arithmetic example, the prime $2$ is an address on that base. Reducing the *section* $[3:128]$ there gives $[1:0]=\infty$ on the projective line over $\mathbb F_2$. The real absolute value on $\mathbb Q$ is another kind of place, supplied in an archimedean measurement such as the integral below. A Weil-type base as envisaged by Scholze would supply additional structure. The default sculpture’s A, B and C are illustrative positions with no assigned prime, order of modification or metric. [Eisenbud and Harris, *The Geometry of Schemes*, §II.4.1](https://pi.math.cornell.edu/~mike/7670-fa20/cornell-only/the-geometry-of-schemes.pdf#page=89) · [Scholze’s answer](https://mathoverflow.net/questions/518553/would-a-shtuka-over-operatornamespec-bbb-z-prove-effective-results-in-numbe#519575)

In the classical model the mathematical “twist” is the pullback of a bundle along the Frobenius map on its parameter space. The comparison is invertible away from its marked places, called *legs*. At a leg you can record what changes. For example, the multiplier $t(t-1)$ vanishes once at $t=1$. The leg is the marked point itself. The length of its drawn branch is one way to display the order of vanishing. [See the classical legs](https://cole-dexter.github.io/absolute-shtuka/#base/legs) · [Scholze and Weinstein, *Berkeley Lectures on p-adic Geometry*, Definition 11.1.1](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf#page=100)

## How the picture connects to a measurement

**A sphere of parameters.** Add one point, $\infty$, to the complex plane and you obtain the Riemann sphere. Stereographic projection gives a plane coordinate away from that point. In the Legendre family the coordinate $\lambda$ selects the curve $E_\lambda$ with equation $y^2=x(x-1)(x-\lambda)$. The smooth family omits $0,1,\infty$. At $\lambda=1/2$, for example, the whole complex torus is the fiber over that single point. The projection sends every point of the torus to $1/2$. The gap drawn between torus and base is room for the illustration. [Ponce Campuzano, *Riemann Sphere*](https://complex-analysis.com/content/riemann_sphere.html) · [Husemöller, *Elliptic Curves*, Chapter 4, §1](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Husemoller.pdf#page=109)

**Where a leg lives.** A leg of a classical shtuka over a parameter space $S$ selects a point on its curve $X$ for each parameter. Its graph in $S\times X$ marks a place where the comparison with the Frobenius pullback may change a local lattice. In our example over $\mathbf F_5$, multiplication by $t(t-1)$ gives orders $+1,+1,-2$ at $0,1,\infty$. The Legendre family uses the same three labels for punctures in a different parameter space. In the shell cutaway, connecting lines make the analogy visible. Assigning the shell to spacetime or its marks to physical laws would require a separate physical model. [Scholze and Weinstein, Definition 11.1.1](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf#page=100)

**Something you can time.** An ideal pendulum of length $L$ released from rest at angle $\theta_0$ from the downward vertical picks out $\lambda=\sin^2(\theta_0/2)$. Its full oscillation takes $T=4\sqrt{L/g}\,K(\sqrt\lambda)$, where $K$ is the same complete elliptic integral used to shape the displayed period torus. To see the link directly, substitute $x=\lambda\sin^2 u$ in the integral of $dx/y$ along the positive branch of $E_\lambda$ from $x=0$ to $x=\lambda$. It gives $2K(\sqrt\lambda)$. At $\theta_0=90^\circ$ the selected parameter is $1/2$. Taking $L=1$ metre and $g=9.81$ metres per second squared gives a full period of about $2.368$ seconds, roughly 18% longer than the small-angle prediction. This is a way to test the elliptic integral against a clock.

**Follow the bob around the real oval.** During the swing let $z=\sin^2(\theta/2)$ and $y=\tfrac12\sqrt{L/g}\,dz/dt$. Conservation of energy gives $\dot\theta^2=4(g/L)(\lambda-z)$. Since $(dz/d\theta)^2=z(1-z)$, the measured angle and velocity determine a point satisfying $y^2=z(1-z)(\lambda-z)=z(z-1)(z-\lambda)$ with $0\leq z\leq\lambda$. At either extreme of the swing the point reaches $(\lambda,0)$, and at each crossing of the vertical it reaches $(0,0)$. The reflected states $(\theta,\dot\theta)$ and $(-\theta,-\dot\theta)$ have the same image. Thus the bob traces the compact real oval twice in one full oscillation. This observable belongs to the Legendre example. Connecting it to the proposed absolute shtuka would require further evidence. [Romik, *MAT 119B*, §1.14.2, p. 38](https://www.math.ucdavis.edu/~romik/teaching-pages/mat119b/lecturenotes-119B.pdf#page=38) · [NIST DLMF §19.2](https://dlmf.nist.gov/19.2)

## What is public

**December 12, 2026.** The [OpenAI release](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026) presents independent arguments and Lean material for abc, truncated Vojta and ERH. See [the source comparison and scope of verification](jets/CONTACT-ATLAS.md#how-far-the-public-evidence-goes). We found no definition of Alpöge’s item six in the twelve new manuscripts. Statements below describing an open height problem refer to the independent derivation within this project.

**Scope of the latest comparison.** The renewed check of the [statements archive](https://alpo.ge/statements_only.tar.gz) and the author's [public page](https://alpo.ge/) supplied no definition of item 6. We compared the exclusion in the released four-term equation with the independent [Serious Integers calculation](benchmarks/OCTIC-TEST.md#what-was-released-and-what-we-add). That calculation, like ours, is external to the announcement.

**Reading the original December 7 post.** [Alpöge’s post](https://x.com/__alpoge__/status/2130080183470411888) calls item 6 “a plausible candidate notion of absolute shtuki”. He says finding “the right definition” made everything ready. He leaves open which definition this denotes and which results use it. One explicit methodological clue concerns the newer spectral proof, “also via stepanov”. We now [test multiplicity in a determinant](jets/STEPANOV-JETS.md) separately from the [positivity criterion](spectral/SPECTRAL-TEST.md). [All eight items and what we can test](benchmarks/RELEASE-TESTS.md#reading-the-eight-items)

**How we checked the wording.** The direct X page returned 403. [X’s official embed](https://publish.twitter.com/oembed?url=https%3A%2F%2Ftwitter.com%2F__alpoge__%2Fstatus%2F2130080183470411888) confirms the author, date, permalink and opening through the start of item 4. We read the [full text via a public mirror](https://api.fxtwitter.com/__alpoge__/status/2130080183470411888) and compared the list and key phrases with the Waterloo report on [page 2](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf#page=2) and [page 16](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf#page=16). The reports of results in the post still require proofs.

**An earlier derivative calculation.** [Banks, §§2.3 and 6](https://arxiv.org/pdf/2612.09198v1#page=20) discusses couplings between derivatives in the earlier Dirichlet GRH work. We checked the [definitions in that public Lean source](jets/COUPLED-DERIVATIVES.md#what-comes-from-the-public-sources) and tested a two-variable specialization. This is evidence for how that earlier method handles divisibility. The renewed check of [the author's page](https://alpo.ge/) and [statement archive](https://alpo.ge/statements_only.tar.gz) yielded no public definition linking that method to item six.

**Source check, December 12.** The author’s [archive](https://alpo.ge/statements_only.tar.gz) still has the digest and counts below. The homepage and arXiv materials checked gave no definition. In [Scholze’s *Geometry and Higher Category Theory*, Lecture IX, pp. 85–86](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=85), the proposed geometry has a multiplicative real action tied to Frobenius. We [compare two possible realizations](foundations/FROBENIUS-FLOW.md) and show where each fails to supply a common base.

**Source check, December 11.** We downloaded the archive again and verified the digest, Lean file and line counts below. A case-insensitive search for `shtuk` found no occurrence in the Lean sources. The author's homepage and arXiv searches for Alpoge and the phrases “absolute shtuka” or “absolute shtuki” yielded no later definition in the material checked. The X permalink returned HTTP 403, so we relied on the catalogue for the announcement's item list. [Author's page](https://alpo.ge/) · [Waterloo catalogue](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/) · [arXiv author query](https://export.arxiv.org/api/query?search_query=au%3AAlpoge&sortBy=submittedDate&sortOrder=descending&max_results=12)

**Related research.** In [*On Serre’s uniformity question and the Bombieri–Lang conjecture*, version 2, December 9](https://arxiv.org/pdf/2612.13015v2#page=1), George C. Țurcaș obtains a large-image threshold depending only on the field degree for arbitrary non-CM elliptic curves, assuming weak Bombieri–Lang. Our [calculation](benchmarks/NONCM-IMAGE.md) is unconditional on a specific family of rational geometric classes and their twists over number fields. It leaves the general question open.

**Other public controls.** Pasten’s [December 1 preprint](https://arxiv.org/abs/2612.02284) gives a subexponential bound related to abc. Our [interpolation estimate](heights/CRT-DEPTH.md) uses its arc estimate. Bachmann’s [December 6 preprint](https://arxiv.org/abs/2612.09531) concerns classical base-two non-Wieferich primes. We found a [shift rank obstruction](coefficients/HYPERGEOMETRIC.md#a-test-for-a-determinant-approach) to transferring the same simplification to the elliptic sum. We also tested the [q-integer proposal](jets/JET-LIMIT.md) against its own determinant inequalities. These sources are independent of Alpöge’s definition.

Brox's subsequent CP-082 reports a restricted exceptional-grid counting result. It leaves the independent marked degree lower bound and higher supported comparison open. This is a report of the checkpoint's stated scope. Our arguments below use neither the counting result nor any unpublished proof. [CP-082, pinned snapshot](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/a8adec04d058dcc97df31891845b288eeced5bef/checkpoints/CP-082-dual-digit-excision-and-exceptional-grid.md)

On December 7, 2026, Levent Alpöge announced a candidate notion of absolute shtuki as item six. His statements-only archive contains 41 Lean files totaling 7,424 lines. All 41 final theorems end in `sorry`, the placeholder for a proof. Item six has no corresponding definition in the release. The archive's SHA-256 is `8320c39d8c43ba74d4ba5d3b2e3bb87a6340764d1c2e5d923d3f99f848636796`. [Announcement](https://x.com/__alpoge__/status/2130080183470411888) · [Original archive](https://alpo.ge/statements_only.tar.gz) · [Waterloo catalogue](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

**Scholze’s December 10 clarification.** After speaking with Alpöge, Peter Scholze understood “absolute shtuka” to mean the hypothetical shtuka over $\operatorname{Spec}\mathbb Z$ that he has been developing. Scholze emphasized the *space over which the object is defined*. For Diophantine problems he envisions a Weil-type version of the arithmetic base with its own differentials and an arithmetic Kodaira–Spencer class. Such a class would describe how a family varies along directions on that base. Scholze said he had no knowledge of the mathematical content of Alpöge’s claims and that the key definition in the announcement could be a different definition. This gives the viewer a reason to distinguish the base, the fiber above a point, and the change of the fiber as that point moves. The ordinary Legendre family below realizes all three operations in a setting we can calculate. [Scholze’s answer](https://mathoverflow.net/questions/518553/would-a-shtuka-over-operatornamespec-bbb-z-prove-effective-results-in-numbe#519575)

**What the released formulas actually measure.** In `SharpMordellConjecture.lean`, lines 88–105, `HasUnitMass` bounds an archimedean integral of the $2/m$ power of a local coefficient for an $m$-pluriform, summed over sheets, for $m\ge1$. At $m=1$ this gives the squared $L^2$ norm. The finite-place condition `IsIntegralForm` tests valuations against $m$th powers of logarithmic derivatives. The ensuing height condition sums local logarithms of nonzero evaluations, with only finitely many non-unit finite evaluations. These are explicit ingredients in a *statement*. The December 9 reconstruction commissioned by Michael O. Rubinstein asks whether an independent global estimate on such forms could explain a cluster of Diophantine claims. Its authors leave the estimate open. They find no corresponding evidence for this mechanism in the three spectral files. [Alpöge’s Lean archive](https://alpo.ge/statements_only.tar.gz) · [*Forty-one statements and a missing definition*, §§1, 9, 12 and 14](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf)

**What an independent reconstruction can test.** José Brox’s project studies elliptic periods and arithmetic extension classes for the Legendre parameter $x=a/c$. Checkpoint CP-077, posted on December 10 Pacific time, studies a proposed local chart $Z^M=\epsilon t^\ell$, $W^M=1-Z$. At a point where $t,Z,W$ are nonzero, hold $\epsilon$ fixed and differentiate. The responses obey $M\,d\log Z=\ell\,d\log t$ and $M\,d\log W=-Z\,d\log Z/(1-Z)$. These identities can be checked directly in characteristic zero. They constrain motion on that chart. The checkpoint still lists the identification of the absolute base and an independently derived global degree inequality as open. [Brox, CP-077, pinned snapshot](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/92e672e1e732db10de6f344844d8217245a28688/checkpoints/CP-077-original-moment-ks-root-fixed-duality.md)

**Other leads checked December 11.** Alpöge’s [announcement as quoted in the Waterloo report, p. 16](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf#page=16) also mentions Stepanov’s method for the newer ERH claim. The released statement is about Dedekind zeta functions of every number field. His [November note, pp. 1–4](https://alpo.ge/remark.pdf) uses chains of theta lifts to model multiplicity in earlier work. Neither reference identifies such a chain as the twist operator for an absolute shtuka. We found no public definition or proof package in the materials checked.

Two independent computations sharpen the tests. [Brox’s AHE27 draft](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/3185b14c88e6aaf33e7a283df496f46a78d64ef6/research/arithmetic-hodge-extension/14-three-isogeny-dyadic-transport.md) studies when a degree-two quotient changes the smallest integral representative. [Our field-extension example](descent/ISOGENIES.md#a-separate-test-of-the-nearest-integral-lift) shows how the nearest choice can split in two. Separately, [rain-1’s calculation at level 1265](https://github.com/rain-1/shtuka-quest/blob/acaf18f6df59bc74c2bfcf1fab8a71f0060e3751/notes/three-prime-frobenius/README.md) gives a finite correspondence for 1 + 8 = 9 whose individual factors realize Frobenius at selected places over 5, 11 and 23. This still leaves open how to obtain a single global comparison with a bound on heights.

## A classical test that two different shtukas can have one picture

Fix $X=\mathbb P^1_{\mathbb F_5}$, $S=\operatorname{Spec}\mathbb F_5$, and the trivial line bundle $E$. Frobenius on $S$ is the identity. On the complement of its zeros and poles, multiplication by a nonzero rational function $f(t)$ gives a comparison between $E$ and its twist. The order at a zero is positive, the order at a pole is negative, and the degree of the principal divisor is zero.

The viewer uses $f=t(t-1)$ and $2f=2t(t-1)$. Their local orders at $0,1,\infty$ are $+1,+1,-2$, respectively. At infinity put $u=1/t$ and write $f=u^{-2}(1-u)$ to see the double pole. The physical twist control in the viewer affects the embedding and has no effect on this calculation. Every point of the curve sees the same order for these two functions. Yet the resulting shtukas are nonisomorphic **over this fixed base**, with legs and curve fixed. Any automorphism of the underlying line bundle is multiplication by a constant $u\in\mathbb F_5^\times$. An isomorphism intertwining the two comparisons would require $uf=(2f)u$, which is impossible. This statement concerns objects over $\mathbb F_5$. Changing the parameter field can change the isomorphism question. In a rank-one picture that records only local orders the two examples coincide. We have lost the unit in the comparison. [Definition underlying the calculation, §11.1](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf)

**Changing the field can identify the two rules.** Over $\mathbb F_{625}=\mathbb F_5[u]/(u^4-2)$, multiplication by $u$ intertwines the comparison $2f$ with $f$. Indeed $u(2f)=f u^5$, since the parameter Frobenius now sends $u$ to $2u$. Four iterations return $u$. This is the smallest extension degree that works: any such $u$ must satisfy $u^{5^n}=2^n u=u$ over $\mathbb F_{5^n}$, so $4\mid n$. Conversely a root of $u^4=2$ has order 16, and $16\mid 625-1$ gives one in the multiplicative group of $\mathbb F_{625}$. The three marked orders stay unchanged throughout this base extension.

Even the determinant fails to capture local structure in higher rank. On the trivial rank-two bundle take $\Phi_m=\operatorname{diag}(t^m,t^{-m})$ for $m\ge1$. All these comparisons have determinant one and exactly two nontrivial places, $0$ and $\infty$. In a local basis the two exponents, in decreasing order, are $(m,-m)$ at either place. Thus the same support and global determinant accommodate arbitrarily different local modifications. These statements follow by directly substituting $1/t$ as a local parameter at infinity.

### One mixed-characteristic leg we can describe exactly

Fix a prime $p$. Take an algebraically closed perfectoid field $C$ of characteristic zero over $\mathbb Q_p$, such as $\mathbb C_p$, and its characteristic-$p$ tilt $C^\flat$. Recovering $C$ as an *untilt* picks a degree-one point $P$ on the Fargues–Fontaine curve $X_{C^\flat,\mathbb Q_p}$. Its completed local ring $R=B_{\rm dR}^+(C)$ is a discrete valuation ring with residue field $C$. Choose a uniformizer $\xi$. Here the powers of $\xi$ measure order at $P$. In particular $p$ is invertible in $R$. [Gaitsgory, *The Relative Fargues–Fontaine Curve II*, §§4.2.4–4.2.5](https://www.math.ias.edu/~lurie/ffcurve/Lecture3-RelativeCurveII.pdf) · [Scholze and Weinstein, Lecture 12](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf#page=115)

For $m\ge0$, the inclusion $\mathcal O_X(-mP)\hookrightarrow\mathcal O_X$ is an isomorphism away from $P$. At $P$ its completed stalk is $\xi^mR\subset R$. The quotient $R/\xi^mR$ has length $m$, because each of the $m$ successive layers $\xi^iR/\xi^{i+1}R$ is a copy of $C$. A different uniformizer gives the same lattice. This also supplies an input to a genuine one-leg local shtuka: Scholze–Weinstein’s Proposition 12.4.6 classifies the objects over $\operatorname{Spa}(C^\flat)$ with the specified leg by pairs $(T,\Xi)$. Here one can take $T=\mathbb Z_p$ and $\Xi=\xi^mR\subset B_{\rm dR}(C)$. Each choice of $m$ modifies data at this same single place. How such local examples at different primes might belong to the announced absolute construction remains open. [Inspect the local modification](https://cole-dexter.github.io/absolute-shtuka/#observatory/local) · [Scholze and Weinstein, Proposition 12.4.6](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf#page=116)

## An exact arithmetic reconstruction from one triple

For coprime positive integers $a+b=c$, reduce the section $[a:c]$ of $\mathbb P^1_{\mathbb Z}$ at each finite prime. At a prime dividing $a$, $b$ or $c$, the section meets $0$, $1$ or $\infty$, respectively. At each such prime, the corresponding factor's exponent is the intersection multiplicity. The three integers are pairwise coprime, so these cases are disjoint. The symbol $\infty$ here is a **point on the projective line**. A finite prime can reduce to that point. The real absolute value on $\mathbb Q$ is a separate archimedean place. [Arithmetic radical and height conventions, §II](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

With $3+125=128$ and $x=3/128$, the three contacts are as follows.

| Prime | Boundary met | Local coordinate and its order | Contribution to the logarithmic radical |
| --- | --- | --- | --- |
| 2 | $\infty$ | $v_2(1/x)=7$ | $\log 2$ |
| 3 | $0$ | $v_3(x)=1$ | $\log 3$ |
| 5 | $1$ | $v_5(x-1)=3$ | $\log 5$ |

The multiplicities are $7,1,3$. The reduced support contributes $\log 30$ and the logarithmic height is $\log 128$. These are reconstructible features of the arithmetic point. Calling the three primes the legs of an absolute shtuka would additionally require a definition connecting arithmetic sections to such objects.

## One prime in three global questions

In the [primes and global questions view](https://cole-dexter.github.io/absolute-shtuka/#principles), choose a coprime positive triple $a+b=c$ and write $x=[a:c]$. A marked prime records a verifiable event in the reduction of $x$. For example, $3+125=128$ gives $x-1=-125/128$ and $v_5(x-1)=3$. Thus the point meets the boundary $1$ modulo $5^3$ and separates from it modulo $5^4$. The placement of a marker on the mesh is illustrative. Whether an absolute shtuka attaches a formal leg there is an open question in this reconstruction.

**abc and Vojta share an exact count.** Take $X=\mathbf P^1_{\mathbf Q}$ and $D=[0]+[1]+[\infty]$, with all finite primes included in the counting function. The full finite boundary count weights each contact by its depth and sums to $\log(abc)$. Vojta’s level-one truncation counts each contact prime once, giving $N_D^{(1)}(x)=\log\operatorname{rad}(abc)$. The log-canonical divisor $K_X+D$ has degree $-2+3=1$. Its height agrees with the standard projective height $h(x)=\log c$ up to a bounded normalization. Here the truncated height inequality specializes, after reparametrizing $\varepsilon$, to $\log c\le (1+\varepsilon)\log\operatorname{rad}(abc)+O_\varepsilon(1)$. For our example the two displayed quantities are $\log128$ and $\log30$. The uniform bound over triples is the global assertion. The truncated Vojta conjecture also treats other varieties and divisors. [Paul Vojta, *A more general abc conjecture*, §2](https://arxiv.org/pdf/math/9806171#page=7)

**Dirichlet GRH uses Euler factors.** Fix the primitive character $\chi_{-4}$ modulo four. Its values at $2,3,5$ are $0,-1,+1$. In the Gaussian integers $2=-i(1+i)^2$ ramifies, $3$ stays prime, and $5=(2+i)(2-i)$ splits. In the convergent Euler product for $L(s,\chi_{-4})$, the local factors at $s=2$ are $1,9/10,25/24$, with product $15/16$. The character is fixed independently of the triple. The triple only selects primes to inspect in an infinite product. For example, $7$ contributes $49/50$ even though it divides none of $3,125,128$. The Dirichlet GRH statement concerns the nontrivial zeros of the analytically continued $L$-function in $0<\Re(s)<1$, requiring $\Re(s)=1/2$. A finite product at $s=2$ gives no test of those zeros. [Keith Conrad, *The Gaussian integers*, §9](https://kconrad.math.uconn.edu/math5230f12/handouts/Zinotes.pdf#page=32) · [NIST DLMF §25.15](https://dlmf.nist.gov/25.15)

The same character also appears in the [Legendre comparison](https://cole-dexter.github.io/absolute-shtuka/#comparison). At a good odd prime, changing the elliptic curve’s quadratic twist from $d=+1$ to $d=-1$ multiplies its Frobenius trace by $\chi_{-4}(p)$. At $x=3/128$ this takes $-4$ to $+4$ at $7$ and leaves $-2$ unchanged at $13$. That identity explains one concrete link between the models. The public December release supplies no rule assigning one leg to each announced result. [Point-count derivation below](#a-global-comparison-we-can-recover-on-the-legendre-family) · [Waterloo inventory and source archive](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

**Hold the viewer’s four prime readings fixed.** Brox observes that balanced triples can have bounded real cusp height while their arithmetic height grows. The following family also preserves the exact finite readings in this exhibit. Put $s=(256\cdot9\cdot625\cdot7)t$ and $(a,b,c)=(3+122s,125+122s,128+244s)$ for any integer $t\ge0$. The triple is primitive since $b-a=122$ and $\gcd(a,122)=\gcd(3,122)=1$. Reducing $c$ modulo $256$, $a$ modulo $9$, and $b$ modulo $625$ shows that the contact depths remain $7,1,3$ at $2,3,5$. At $7$ the marked parameter is always $5$, so the Legendre curve still has $12$ points and trace $-4$.

The real distance from $a/c$ to $1/2$ is $61/c$. The real cusp height $\log(c/a)$ tends to $\log 2$, while the projective height $\log c$ grows without bound. At $t=1$, for example, $11\mid b$ and $13\mid c$. These extra primes illustrate exactly what the finite display misses. More generally, multiplying $s$ by any chosen additional prime powers preserves the corresponding projective residues of the starting triple to that finite precision. The real cusp height measures proximity to the boundary. For $0<a/c<1$ the real summand $\log\max(1,|a/c|)$ of the usual projective height is exactly zero. The experiment holds four finite readings fixed and keeps the real cusp height bounded. The full abc radical includes every prime divisor. [Try the family](https://cole-dexter.github.io/absolute-shtuka/#research/height) · [Brox’s reconstruction](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/tree/92e672e1e732db10de6f344844d8217245a28688)

## A candidate interface and a way to test it

A simple rational comparison makes several of the proposed ingredients explicit. This is a test object developed here. Write $V=\mathbb Q^2$, take the standard local lattice $L_p=\mathbb Z_p^2$ for each finite prime $p$, and choose the standard Euclidean metric on $V\otimes\mathbb R$. For a given $x\in\mathbb Q\setminus\{0,1\}$, define

$$T_x=\operatorname{diag}(x,1-x),\qquad L'_p=T_xL_p.$$

As an automorphism of $V$, $T_x$ comes from a single rational matrix. Locally, the two labeled directions change by $v_p(x)$ and $v_p(1-x)$. Both changes vanish away from the reduced boundary. Its determinant $x(1-x)$ satisfies the product formula with $|p|_p=p^{-1}$. For $x=3/128$, the determinant is $375/16384=3\cdot5^3/2^{14}$. Its local log absolute values add to zero after including the real place. Anyone can reproduce the test from these integers.

This construction retains the additive constraint $x+(1-x)=1$ in its two specified coordinates. It gives a baseline against which a proposed comparison can be tested. The coordinate choice supplied that constraint by hand. A candidate theory would have to explain what selects such data intrinsically and how they transform under an allowed change of frame or base.

There are two independent questions about the proposal.

1. **A specified arithmetic pullback and comparison.** Give an ambient category or base, an operation $\sigma$, an object $E$, and a map between $\sigma^*E$ and $E$ away from marked places. Specify the equivalences of such data and any local constraints. Exhibit what happens after specialization to known examples. This would determine which strands in different local descriptions represent one and the same global object.
2. **What theorem would connect it to Diophantine estimates?** Once a candidate object is defined, a further theorem would be needed for the advertised application. Over the rationals it would have to give a bound of the shape $h(x)\le(1+\varepsilon)\log\operatorname{rad}(abc)+C_\varepsilon$ with $C_\varepsilon$ independent of the triple. The product formula gives an equality for each scalar determinant. The height uses positive parts of local logarithms. Cancellation of their signed sum alone gives no bound of this form. Over general number fields the normalizations and discriminant terms require their own comparison. [Announced statements and normalization](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

For a proposed absolute comparison, the classical examples ask whether its global invariant distinguishes comparisons with identical local orders. The elliptic isogeny below gives a different test. An independently defined map compares integral differentials at every finite prime and their areas at infinity. An arithmetic construction would have to explain which such maps enter the global bound and how their contributions combine.

## A global comparison we can recover on the Legendre family

**December 10, 2026.** Let $U=\mathbf P^1_{\mathbf Q}\setminus\{0,1,\infty\}$ and $E_x:y^2=z(z-1)(z-x)$. There is an actual rank-two integral local system on $U(\mathbf C)$ whose fiber is $H_1(E_x(\mathbf C),\mathbf Z)$. Transport identifies the cycles along any specified path. The displayed equation already defines a family over $\mathbb Q$ and its étale cohomology carries arithmetic Galois actions. Complex cycle transport alone leaves its quadratic twists indistinguishable. Brox’s dated reconstruction singles out this family and identifies a missing global operation even after constructing local comparisons. The Waterloo reconstruction describes constraints on norms and leaves the arithmetic comparison unspecified. [Brox, checkpoint CP-045, pinned December 10 snapshot](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/dadffaafa8543a4715dec9fd496d13d68b6ee19d/checkpoints/CP-045-collision-relative-comparison.md) · [Waterloo, December 9, §§9 and 14](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf)

**How moving a base point changes its fiber.** On $E_\lambda:y^2=z(z-1)(z-\lambda)$ put $\omega=dz/y$ and $\eta=z\,dz/y$. Their classes form a basis of the first de Rham cohomology on each smooth fiber. The holomorphic differentials span the line generated by $\omega$. The Kodaira–Spencer map records how this line moves within cohomology when $\lambda$ changes. In the direction $\partial_\lambda$ it sends $\omega$ to

$$\frac{[\eta]}{2\lambda(\lambda-1)}\quad\text{in }H^1_{\rm dR}(E_\lambda)/\langle\omega\rangle.$$

To verify it, differentiate at fixed $z$ to get $\partial_\lambda\omega=\omega/[2(z-\lambda)]$. On the fiber one has $2\,d(z(z-1)/y)=(z-\lambda-\lambda(\lambda-1)/(z-\lambda))\omega$. Dropping this exact differential gives $\nabla_{\partial_\lambda}\omega=(\eta-\lambda\omega)/[2\lambda(\lambda-1)]$ in cohomology. Taking the quotient removes the multiple of $\omega$. The nonzero class measures an actual first-order change of elliptic curve along its parameter line. Its coefficient depends on the displayed coordinate and basis. Obtaining an analogous arithmetic class would require the differential theory on the proposed arithmetic base. [Kedlaya, *Recent results on p-adic computation of zeta functions*, slide 18](https://helper.ipam.ucla.edu/publications/scws1/scws1_6220.pdf#page=35) · [Scholze’s description of the arithmetic question](https://mathoverflow.net/questions/518553/would-a-shtuka-over-operatornamespec-bbb-z-prove-effective-results-in-numbe#519575)

**Why two local shears determine the third.** Use positively oriented based loops and column vectors. In a symplectic basis the Legendre monodromies at 0 and 1 are squared transvections $T_v(u)=u+2\det(v,u)v$ on primitive vanishing cycles $v,w$. The local monodromy at infinity has trace $-2$. Write $N_v(u)=\det(v,u)v$. Its trace is zero, and $N_vN_w(u)=\det(v,w)\det(w,u)v$, with trace $-\det(v,w)^2$. Consequently
$$
\operatorname{tr}(T_vT_w)=2-4\det(v,w)^2.
$$
The product and its inverse have the same trace in $\mathrm{SL}_2$. The trace at infinity therefore forces $|\det(v,w)|=1$. Reversing the sign of a vanishing cycle leaves its transvection unchanged, so an oriented pair is an integral basis. Within these hypotheses the ordered tuple is determined up to simultaneous change of integral symplectic basis. In the viewer’s loop convention the chronological word $0,1,\infty$ acts by
$$
M_\infty M_1 M_0=I,\qquad
M_0=\begin{pmatrix}1&2\\0&1\end{pmatrix},\quad
M_1=\begin{pmatrix}1&0\\-2&1\end{pmatrix},\quad
M_\infty=(M_1M_0)^{-1}=\begin{pmatrix}-3&-2\\2&1\end{pmatrix}.
$$
These are exact homology actions. A different choice of based loops can change the formulas. [Stix, §5.1, Lemma 16 and Remark 17](https://www.math.uni-frankfurt.de/~stix/research/preprints/STIX-birSCoverQthmAB20140227.pdf) · [Katz, Chapter 15, local classes](https://web.math.princeton.edu/~nmk/mellin398.pdf)

**One complex torus, two arithmetic forms.** For $0<x<1$, normalize the first period to 1. The other is $\tau=iK(\sqrt{1-x})/K(\sqrt{x})$, where $K$ uses the elliptic modulus. Gauss’s arithmetic-geometric mean gives $\operatorname{Im}\tau=\operatorname{AGM}(1,\sqrt{1-x})/\operatorname{AGM}(1,\sqrt{x})$. Opposite edges of the period rectangle are identified. Its torus embedding in three dimensions illustrates that identification. [NIST DLMF 19.8.5](https://dlmf.nist.gov/19.8.E5) · [NIST DLMF 23.15](https://dlmf.nist.gov/23.15)

Put $g(z)=z(z-1)(z-x)$. The families $y^2=g(z)$ and $y^2=-g(z)$ become isomorphic over $\mathbf Q(i)$ by $y\mapsto i y$. Their complex cycle transports and period ratios agree. At $x=3/128$, reduction gives $x=5$ at both primes in the table. Count solutions by testing every $y,z\in\mathbf F_p$ and adding the point at infinity. The Frobenius trace is $a_p=p+1-\#E(\mathbf F_p)$.

| Good prime | Points, original | Points, twisted | Frobenius traces |
| --- | ---: | ---: | --- |
| 7 | 12 | 4 | $-4,+4$ |
| 13 | 16 | 16 | $-2,-2$ |

Here $-1$ is a square modulo 13 and a nonsquare modulo 7. At good odd primes, the quadratic character sum for $a_p$ is multiplied by the character of $-1$ under this twist. Thus complete complex monodromy still leaves a detectable arithmetic ambiguity.

**An obstruction on the base.** Every nonconstant algebraic self-map of $U$ has degree one. Extend it to a rational map of degree $d$ on the projective line and base-change to $\mathbf C$. All preimages of the three punctures lie among those same three points. The ramification contribution over the punctures is at least $3d-3$, whereas Riemann–Hurwitz gives total ramification $2d-2$. Hence $d=1$. A characteristic-zero global self-map of this base cannot supply a degree-$p$ Frobenius lift. For example, $t^p=1$ gives $p$ distinct roots in characteristic zero which coalesce in characteristic $p$. Formal local lifts, correspondences and operations on another factor remain possible. [Stacks Project, 0C1B](https://stacks.math.columbia.edu/tag/0C1B)

**A test for a proposed comparison.** If a candidate specifies two pullbacks of a bundle with connection to a correspondence, require its comparison to intertwine their connections and identify the local monodromies there. A candidate for arithmetic descent must also predict which good-prime Frobenius data belong to each twist. An intrinsic rule selecting the correspondence and an independently established global height estimate remain missing. These calculations provide tests for a future definition, without identifying the Legendre system with Alpöge’s announced object.

**Conditional arithmetic descent.** Fix the geometric Legendre representation, its chosen identification, its determinant, and one existing rank-two $\ell$-adic extension to $\pi_1(U_{\mathbf Q})$. For any second extension, $\rho_2(g)\rho_1(g)^{-1}$ centralizes the geometric image because both induce the same conjugation there. Commuting with the two displayed shears forces a matrix to be scalar. Equal determinants force that scalar to be $\pm1$. The resulting scalars form a character trivial on geometric monodromy, hence a quadratic character of $G_{\mathbf Q}$ (including the trivial character). Conversely every such twist preserves these data. [Geometric fundamental-group exact sequence](https://stacks.math.columbia.edu/tag/0BTX)

Impose the additional hypothesis that this character is unramified outside $2,3,5$ at finite places. Its 16 possibilities have squareclasses generated by $-1,2,3,5$. For $x=3/128$ the computed traces at $7,13,17,31$ are $(-4,-2,6,8)$. The quadratic-character signs of those four generators, in that order, are $(-,+,-,-),(+,-,+,-),(+,+,-,-),(-,+,-,+)$ respectively at the four primes. Encoding minus by 1 gives a matrix of rank four over $\mathbf F_2$. These four simulated probes distinguish all 16 twists within the model. If ramification is restricted further to 2, only $1,-1,2,-2$ remain, and $7,13$ suffice. No such ramification restriction or trace measurements for an absolute shtuka have been supplied.

**Local transport test.** On a regular simply connected complex chart, write horizontal solutions as $Y'=A(t)Y$. For a specified holomorphic pullback $t\mapsto\sigma(t)$, an invertible comparison taking pulled-back solutions to solutions satisfies $F'=A(t)F-\sigma'(t)F A(\sigma(t))$. A prescribed invertible $F(t_0)$ fixes a unique local solution wherever the two connections are regular. Descent across loops requires compatible holonomies. This calculation neither selects the pullback nor supplies an integral arithmetic normalization.

### Recovering an ordinary Frobenius eigenvalue from the period series

On a known Legendre fiber, a period calculation predicts an arithmetic quantity that can be checked by counting points. Write $F_N(z)=\sum_{k=0}^{N-1}\binom{2k}{k}^2(z/16)^k$. At a good ordinary odd prime let $s$ be the Teichmüller lift of the reduced parameter through precision $p^2$. The signed quotient $(-1)^{(p-1)/2}F_{p^2}(s)/F_p(s^p)$ computes the untwisted Frobenius unit eigenvalue modulo $p^2$; multiply by the quadratic character of $d$ for the constant twist. The denominator is a unit on the ordinary locus. Supersingular fibers have no unit root. [Beukers and Vlasenko, equation (1) and Remark 3.3](https://arxiv.org/pdf/1907.10390) · [Kedlaya, Theorems 0.3.5 and 0.3.8](https://assets.cambridge.org/97810091/23341/excerpt/9781009123341_excerpt.pdf)

At $x=3/128$ and $p=7$, the residue is 5 and $s=19\pmod{49}$. Direct sums give numerator 2 and denominator 39, hence the signed quotient is $-2/39=10\pmod{49}$. Independently, counting points gives $T^2+4T+7$, whose unique unit root modulo 49 is 10. The opposite quadratic twist gives 39 by both methods. This calculation recovers one local eigenvalue to stated precision, with the Legendre family and its normalization as inputs. It supplies neither a global arithmetic comparison matrix nor a bound on heights.

### Which local defect should deform the fabric?

For $x=a/c$ with coprime $a+b=c$, the classical Legendre formula reduces to $j=2^8(a^2+ab+b^2)^3/(abc)^2$. At a prime dividing $abc$, the factor $a^2+ab+b^2$ is a unit by coprimality. Writing $d=v_p(abc)$, the valuation of $j$ is therefore $-2d$ at odd contact primes and $8-2d$ at 2. The arithmetic view can switch between the contact depth and the pole order $\max(0,-v_p(j))$ of the global invariant. For $1+8=9$, the contact at 2 has depth 3, while $v_2(j)=2$ and its pole order is zero. This does not certify good reduction of the displayed Weierstrass model at 2. [Silverman, The Arithmetic of Elliptic Curves, Chapter III, Proposition 1.7](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf)

### A global comparison on the cyclic isogeny correspondence

For each odd prime $p$, consider triples $(E,\eta,C)$ over $\mathbf C$, with $\eta$ an ordered basis of $E[2]$ and $C\subset E[p]$ a line. The two projections send a triple to $\alpha=(E,\eta)$ and $\beta=(E/C,q\eta)$, where $q:E\to E/C$ is the quotient. Its odd degree preserves the level-two marking. Work on the moduli stack, or add auxiliary fine level prime to $2p$, to retain the actual families. The coarse Legendre parameter alone forgets the automorphism $[-1]$. For the integral Betti local system $\mathcal H=H^1$, pullback gives a global map $q^*:\beta^*\mathcal H\to\alpha^*\mathcal H$ commuting with parallel transport. Composing with the dual isogeny's pullback in either order gives $pI$ because $[p]^*$ multiplies $H^1$ by $p$. [Parson, *Moduli of elliptic curves*, p. 9](https://math.stanford.edu/~conrad/vigregroup/vigre03/moduli.pdf#page=9) · [Sutherland, §7.3](https://math.mit.edu/classes/18.783/2013/LectureNotes7.pdf#page=3)

The $p+1$ lines in $E[p]\simeq\mathbf F_p^2$ give $p+1$ kernels per complex fiber. For $E_\tau=\mathbf C/(\mathbf Z+\tau\mathbf Z)$ with $\tau$ purely imaginary and positive imaginary part, quotienting by $\langle 1/p\rangle$ gives the rectangular torus with parameter $p\tau$, via $z\mapsto pz$. Quotienting by $\langle\tau/p\rangle$ gives $\tau/p$, via $z\mapsto z$. In the displayed period bases the maps on cycles are $\operatorname{diag}(p,1)$ and $\operatorname{diag}(1,p)$. The other $p-1$ kernels come from $\langle(\tau+k)/p\rangle$ for $1\le k<p$. [Hecke correspondences, §20.1](https://www.math.columbia.edu/~woodbury/research/ecnotes.pdf#page=40)

**Why a single quotient cannot be chosen globally on the Legendre base.** Modulo odd $p$, the two monodromies $M_0,M_1$ above have unique invariant lines $\langle(1,0)\rangle$ and $\langle(0,1)\rangle$, respectively. A global continuous choice would give a line fixed by both. Thus the correspondence has no section over $U(\mathbf C)$. For $p=3$, the viewer's four possible kernels are permuted as the parameter travels around the punctures. The whole correspondence carries the comparison. Identifying an operation with the announced construction would require a definition selecting it and specifying its arithmetic local conditions. A global height theorem is a further question about what that construction implies.

**Explicit four-sheeted example.** At $p=3$, the common abscissa $z$ of $P,-P$ specifies their cyclic kernel. The four abscissas solve $3z^4-4(1+x)z^3+6xz^2-x^2=0$. [Debry, §1, division polynomials](https://jtnb.centre-mersenne.org/item/10.5802/jtnb.881.pdf#page=4)
Substitution shows that $z=1/(1-t^2)$ and $\alpha(t)=x=(2t+1)/[(1-t)(1+t)^3]$ solve the quartic. This degree-four map has four sheets over $U(\mathbf C)$, after removing the six points $t=\infty,-2,-1,-1/2,0,1$ over the punctures.
For $g(z)=z(z-1)(z-x)$, Vélu's formula sends each marked root $r$ to $f(r)=2g(z)/(z-r)^2+2(1+x)-4z-r$. The target Legendre parameter is therefore $\beta(t)=(f(x)-f(0))/(f(1)-f(0))=(2t+1)^3/[(1-t)^3(1+t)]$. [Bostan, Morain, Salvy and Schost, Vélu’s formulas](https://www.ams.org/mcom/2008-77-263/S0025-5718-08-02066-8/S0025-5718-08-02066-8.pdf#page=9)
At $t=-5$, the source is $3/128$, its selected kernel has $z=-1/24$, and the target is $27/32$. The involution $t\mapsto -(t+2)/(2t+1)$ exchanges $\alpha,\beta$ and sends this example to $t=-1/3$, with the endpoints reversed.
The two shears modulo 3 act by three-cycles with different fixed kernels. They generate $A_4$, the rotation group of a tetrahedron, on the four sheets.

**One rational isogeny compares finite lattices and archimedean area.** Write $E=E_{3/128}$, $E'=E_{27/32}$. The abscissa $-1/24$ determines the kernel pair $\{P,-P\}$ over $\mathbb Q$ as a set, so the quotient map $q$ is defined over $\mathbb Q$. On the normalized Vélu quotient the marked roots above $0,1,3/128$ become $-25/24,29/24,329/384$. Their first spacing is $9/4$. Translation and a rational scaling by $s=3/2$ give Legendre coordinates on $E'$. In detail, if $X,Y$ are the normalized quotient coordinates, set $z'=(X+25/24)/s^2$, $y'=Y/s^3$. Normalized Vélu pullback preserves $dX/Y$, so, with the displayed sign for $y'$, $q^*\omega'=(3/2)\omega$ for $\omega=dz/y$ and $\omega'=dz'/y'$. [Vélu normalization in Bostan, Morain, Salvy and Schost, §§2 and 3](https://www.ams.org/mcom/2008-77-263/S0025-5718-08-02066-8/S0025-5718-08-02066-8.pdf)

For a holomorphic differential on the complex fiber, write $A_E(\omega)=\tfrac i2\int_{E(\mathbb C)}\omega\wedge\overline{\omega}$ for its squared $L^2$ norm. The map $q$ covers the target three times. Thus $3 A_{E'}(\omega')=A_E(q^*\omega')=(3/2)^2 A_E(\omega)$, giving a target-to-source ratio of $3/4$.

To make a comparison intrinsic at finite primes, choose generators $\nu,\nu'$ of the two Néron differential lattices over $\mathbb Z$. These generators are unique up to sign. At $3$ the two Legendre equations are integral, with discriminant valuations $2$ and $6$ by $\Delta(\lambda)=16\lambda^2(1-\lambda)^2$. Both valuations are less than 12, so the models are minimal at 3. The coordinate forms differ from local minimal generators only by units there. Hence the multiplier $3/2$ has local index 3. At every prime $p\ne3$ the isogeny and its dual act integrally on Néron differentials, and their composite acts by $3$, a unit. Both maps therefore have index one at $p$. Globally $q^*\nu'=\pm3\nu$ and $A_{E'}(\nu')/A_E(\nu)=3^2/3=3$. [Dokchitser and Dokchitser, *Local invariants of isogenous elliptic curves*, §4](https://arxiv.org/pdf/1208.5519)

| Chosen differential | Absolute pullback multiplier | Target / source squared $L^2$ norm |
| --- | ---: | ---: |
| Legendre coordinate forms | $3/2$ | $3/4$ |
| Integral Néron generators | $3$ | $3$ |

The integral generators give an independently defined finite-to-archimedean comparison for this particular elliptic isogeny. The calculation assumes a chosen kernel. A uniform comparison over arithmetic points sufficient for the announced height bounds remains open in this reconstruction.

**What the two rulers measure.** The winding number counts how a loop on the torus maps through the quotient. The rulers instead measure an infinitesimal change in the parameter of the family. To reproduce the display, use the tangent unit $u_x=ab/(cR)$ in the coordinate $x=a/c$, with $b=c-a$ and $R=\operatorname{rad}(abc)$ the product of the distinct primes dividing $abc$. This is the unit chosen for this arithmetic model.

At $t=-5$, both triples have $R=30$. Their units are $25/256$ at $3/128$ and $9/64$ at $27/32$. Differentiating the two parameter formulas above gives $\alpha'(-5)=25/1536$ and $\beta'(-5)=9/128$. A forward tangent is therefore multiplied by $\beta'/\alpha'=108/25$, giving

$$\frac{108}{25}\cdot\frac{25}{256}=\frac{27}{64}=3\cdot\frac{9}{64}.$$

The forward map reaches every third target tick. The reverse map sends one target tick to one third of a source tick. The factor three is invertible at every prime other than 3, which singles out 3 as the prime where the two integral tangent lattices differ under this map. The underlying branch and the ruler units are specified inputs to this calculation. [Try the tangent rulers](https://cole-dexter.github.io/absolute-shtuka/#tour/tangent-rulers)

**The deformation commutes with the isogeny.** Start with $\omega'$ on the target. Pull it back first, or first differentiate it as the target parameter moves. Both routes land in the same source line $H^1_{\rm dR}(E)/\langle\omega\rangle$. To see how pullback acts on this quotient, use the local coordinate $h=-z/y$ at infinity. On either curve, $\omega=(2+O(h^2))\,dh$ and $\eta=(2h^{-2}+O(1))\,dh$. The residue of $(\int\omega)\eta$ is therefore $4$ in both frames, giving the same nonzero cup pairing. Pullback scales this pairing by the degree $3$. Since $q^*\omega'=(3/2)\omega$, it follows that $q^*[\eta']=2[\eta]$ in the quotient. [Residue formula for the de Rham pairing, §6](https://javier.fresan.perso.math.cnrs.fr/xups.pdf#page=123)

Write $v=u_x\partial_x$ and $v'=u_{x'}\partial_{x'}$ for the two tangent ticks. The correspondence sends $v$ to $3v'$. Substituting each tick into the Legendre Kodaira–Spencer formula gives coefficients $-32/15$ on the source and $-8/15$ on the target. This gives the following equality in the source quotient.

$$\mathrm{KS}_E(v)(q^*\omega')=\tfrac32\!\left(-\tfrac{32}{15}\right)[\eta]=-\tfrac{16}{5}[\eta]
=2\cdot3\!\left(-\tfrac{8}{15}\right)[\eta]=q^*\big(\mathrm{KS}_{E'}(3v')(\omega')\big).$$

Here differentiating a moving scalar multiplier adds a multiple of $\omega$, which disappears in the quotient. The equality tests the chosen isogeny and the deformation of its two Legendre fibers in a common frame.

**Where arithmetic Frobenius appears in the formula.** Reduce the two rational functions on this chart modulo 3. Since $2t+1=1-t$ there, cancellation gives $\alpha(t)=(1+t)^{-3}$ and $\beta(t)=(1+t)^{-1}$. Thus $\alpha=\beta^3$ as functions in $\mathbf F_3(t)$. On the open set where both parameters give smooth fibers this is the transpose of the Frobenius graph in the parameter line. The reversed correspondence exchanges the two projections. This computation on one chart does not describe the full integral model. In particular, the displayed rational example $3/128\mapsto27/32$ specializes to the puncture 0 at 3. Its separate ordinary Frobenius experiment uses the good prime 7. [Milne, *Modular Functions and Modular Forms*, §10](https://www.jmilne.org/math/CourseNotes/MF.pdf#page=105)

### Why the tangent and area ratios agree for a whole family

[Compare the two measurements](https://cole-dexter.github.io/absolute-shtuka/#correspondence) · [Try full contact depth](https://cole-dexter.github.io/absolute-shtuka/#correspondence?rule=depth)

The agreement at $3/128$ extends to **every rational point of the degree-three chart away from its six cusps**. Write $t=m/n$ in lowest terms with $n>0$. Let $\alpha,\beta$ be the source and target parameters above, and put $d=\gcd(2m+n,n-m)\in\{1,3\}$. Write each parameter $x=a_x/c_x$ in lowest terms with $c_x>0$, set $b_x=c_x-a_x$ and $R_x=\operatorname{rad}(|a_x b_x c_x|)$. Allow signed numerators outside the interval $(0,1)$.

The two triples have the same radical. With the tangent unit $u_x=x(1-x)c_x/R_x$ and integral Néron differentials $\nu_x$, we get

$$
\frac{\beta'(t)}{\alpha'(t)}\frac{u_\alpha}{u_\beta}
=\frac{A_{E_\beta}(\nu_\beta)}{A_{E_\alpha}(\nu_\alpha)}
=\frac{d^2}{3}.
$$

| $t$ | Source | Target | Common radical | Target ticks per source tick and target / source squared norm |
| --- | --- | --- | ---: | ---: |
| $-5$ | $3/128$ | $27/32$ | 30 | $3$ |
| $-1/3$ | $27/32$ | $3/128$ | 30 | $1/3$ |
| $-4$ | $7/135$ | $343/375$ | 210 | $1/3$ |

**Where the ruler comes from.** On the parameter line with boundary $D=\{0,1,\infty\}$, a logarithmic tangent field preserves the ideal of each boundary point. On the finite chart the field $x(1-x)\partial_x$ generates this lattice. Near infinity, in $y=1/x$, it becomes $(1-y)\partial_y$. To be logarithmic there it needs a factor of $y$. Along the section $[a_x:c_x]$, this costs exactly $v_p(c_x)$ powers of each denominator prime $p$. The pulled-back logarithmic tangent lattice therefore has generator $c_x x(1-x)\partial_x$ up to sign. Allowing one extra denominator factor at each distinct contact prime gives the viewer’s $u_x\partial_x$. This is the four-marked-point case of the reduced motion construction. [Brox, Chapter 53, LT1–LT2](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/a8adec04d058dcc97df31891845b288eeced5bef/manuscript/53-log-tangent-modification.md)

**Which primes survive reduction?** Before cancellation the two triples are

$$
\begin{aligned}
&\big(n^3(2m+n),\ -m^3(2n+m),\ (n-m)(n+m)^3\big),\\
&\big(n(2m+n)^3,\ -m(2n+m)^3,\ (n-m)^3(n+m)\big).
\end{aligned}
$$

Coprimality of $m,n$ leaves only the pair $2m+n,n-m$ as a possible common factor of numerator and denominator. Their gcd divides $3n$ and is coprime to $n$. The two cancellation factors are therefore $d$ and $d^3$. All primes other than 3 occur in the same support. If $d=3$, write $m=n+3k$. Then $(2m+n,2n+m,n-m)/3=(n+2k,n+k,-k)$. Exactly one entry vanishes modulo 3 because $3\nmid n$. Thus 3 survives in both reduced triples as well. This proves $R_\alpha=R_\beta$.

**Comparing tangents.** Put $s=(t-1)/(t+1)$. The reduced denominators and the derivatives of the two displayed maps give

$$
\frac{c_\alpha}{c_\beta}=\frac{d^2}{s^2},
\qquad
\frac{\beta'\alpha(1-\alpha)}{\alpha'\beta(1-\beta)}=\frac{s^2}{3}.
$$

Multiplying these identities gives the tangent ratio. In the four displayed examples $t<-2$, both parameters belong to $(0,1)$. The kernel abscissa $1/(1-t^2)$ is negative, giving the purely imaginary kernel pair on the complex torus with its real period normalized to one. In unit-square coordinates the quotient is $(u,v)\mapsto(u,3v)$ modulo one. A target circuit has three lifts, each advancing by one third of a period. This topological degree is always three even when the tangent ratio is $1/3$.

**Checking the area independently.** Substitution in Vélu’s formula above gives $f(1)-f(0)=s^2$. Thus the quotient is defined over $\mathbf Q$ with $q^*\omega_\beta=\pm s\omega_\alpha$ in the Legendre frames. At 3 put $r_x=v_3(c_x)$ and $k_x=\lceil r_x/2\rceil$. The change $(X,Y)=(3^{2k_x}z,3^{3k_x}y)$ gives an integral minimal equation. For $r_x>0$ its invariant $c_4=16\cdot3^{4k_x}(1-x+x^2)$ has valuation $4k_x-2r_x\in\{0,2\}$. For $r_x=0$ either the discriminant or $c_4$ is a unit. A local minimal differential is therefore $3^{-k_x}\omega_x$ up to a unit. [Silverman, VII.1, Remark 1.1 and Proposition 1.3](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=205)

The ratio $c_\alpha/c_\beta$ is a square, so the two $r_x$ have the same parity. Hence

$$
v_3(s)+k_\alpha-k_\beta
=v_3(s)+\tfrac12v_3(c_\alpha/c_\beta)=v_3(d).
$$

At all other primes the integral pullbacks for the isogeny and its dual compose to multiplication by the unit 3. Thus $q^*\nu_\beta=\pm d\nu_\alpha$ globally. Integrating over the degree-three cover gives the claimed squared norm ratio $d^2/3$. [Dokchitser and Dokchitser, Lemma 4.2](https://arxiv.org/pdf/1208.5519#page=8)

**What the agreement leaves undetermined.** Replacing $R_x$ by $R_x^j$ in both rulers gives the same ratio for *every* integer $j$, including zero. A test restricted to these isogenies cannot tell whether to count each contact prime once, twice or at all. The missing arithmetic construction would need an independent reason for the level-one count and a uniform bound across different supports.

### When two tests force one count per prime

Can a second test distinguish the radical from other ways of weighting a contact? Here is a conditional result for rank-one rulers. At a prime $p$ and depth $k\ge1$ let $w_p(k)$ be a **positive integer**, with $w_p(0)=0$. Allow any dependence on $p$ and $k$, using the same rule over finite extensions of $\mathbf Q_p$. For rational $x$ put

$$
W_x=\prod_p p^{w_p(v_p(a_x b_x c_x))},\qquad u_x^{(w)}=x(1-x)c_x/W_x.
$$

Consider two requirements on this rule.

1. **Isogeny comparison.** For every rational branch above, the tangent ratio computed with $u^{(w)}$ equals the ratio of the squared Néron norms.
2. **Pullback and trace.** At depth $k$ enlarge the pulled-back logarithmic tangent lattice $L$ over $\mathbf Z_p$ to $M=p^{-w_p(k)}L$. For any finite extension $F/\mathbf Q_p$ with uniformizer $\pi$ and ramification index $e$, the contact now has depth $ek$. Recompute $M_F=\pi^{-w_p(ek)}(L\otimes_{\mathbf Z_p}\mathcal O_F)$. For the dual cotangent lattices $N=M^\vee$ and $N_F=M_F^\vee$, require that pullback sends $N$ into $N_F$ and that coefficientwise field trace sends $N_F$ back into $N$.

The trace dual of $\mathcal O_F$ is the inverse different $\mathfrak D^{-1}$, where $\mathfrak D=(\pi^\delta)$. Since $N_F$ is an $\mathcal O_F$-module, the second test says exactly that
$N\otimes\mathcal O_F\subseteq N_F\subseteq\mathfrak D^{-1}(N\otimes\mathcal O_F)$. In a basis of $L^\vee$ the exponents in these three lattices are $e w_p(k)$, $w_p(ek)$ and $e w_p(k)-\delta$. Thus the test becomes the following pair of inequalities. [Sutherland, Definition 12.2](https://math.mit.edu/classes/18.785/2017fa/LectureNotes12.pdf#page=1)

$$
0\le e w_p(k)-w_p(ek)\le\delta .
$$

The second requirement models the ramified pullback comparison in [Brox, LT2](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/a8adec04d058dcc97df31891845b288eeced5bef/manuscript/53-log-tangent-modification.md). We impose it here as a hypothesis.

**Within this class the unique rule passing both tests is $w_p(k)=1$ at every positive depth.** This rule works because the two radicals agree and $e-1\le\delta$.

To prove uniqueness, the first test forces $W_\alpha=W_\beta$ by the derivative and denominator identities above. Unique prime factorization gives equality of the weights at each prime separately. For odd $p$, take $t=-p^k$. Only the factor $m$ in the two triples is divisible by $p$, giving depths $3k$ and $k$. At $p=2$, take $t=-2^k$ with $k\ge2$. The additional factor $2n+m$ has valuation one, giving depths $3k+1$ and $k+3$. Consequently, for each fixed prime there is a sequence of arbitrarily large depths $r$ with constant weight,

$$
w_p(3^j)=w_p(1)\quad(p\text{ odd}),\qquad
w_2(4+3^j)=w_2(5)\quad(j\ge0).
$$

For any index $e\ge2$ we can choose a totally ramified extension with $\delta\le e$. Take a root $\pi$ of the Eisenstein polynomial $T^e+pT+p$. It generates the ring of integers and is a uniformizer. The different is generated by $e\pi^{e-1}+p$. With $v_F(\pi)=1$ the two terms have unequal valuations $e v_p(e)+e-1$ and $e$, giving $\delta=e-1$ or $e$. [Sutherland, Theorem 11.5](https://math.mit.edu/classes/18.785/2017fa/LectureNotes11.pdf#page=1) · [Proposition 12.22 and Theorem 12.25](https://math.mit.edu/classes/18.785/2017fa/LectureNotes12.pdf#page=8)

Now fix any $k\ge1$. Apply the second test at depth $k$ with index $r$ from the sequence, then at depth $r$ with index $k$ (using the identity extension when $k=1$). We obtain

$$
r\big(w_p(k)-1\big)\le w_p(rk)\le k\,w_p(r).
$$

The right side stays fixed as $r$ grows, so $w_p(k)\le1$. Positive integrality gives equality.

**Where the hypotheses matter.** If zero weights are allowed, the argument still gives the upper bound. One can ignore any fixed set of primes and count all others once, passing both tests. Conversely the full-depth rule $w_p(k)=k$ passes the ramification test with zero loss but fails the isogeny test. A constant weight of two at every contact passes the isogeny test but fails under tame ramification. These tests select a truncation under stated assumptions. They supply neither an arithmetic Kodaira–Spencer map for the proposed absolute base nor a bound on heights.

**The next estimate.** For a positive primitive triple, evaluate $d\log x$, $d\log(1-x)$ and $d\log(x/(1-x))$ on the selected tangent $u_x\partial_x$. The three outputs are $b_x/R_x$, $-a_x/R_x$ and $c_x/R_x$. Their maximum absolute value is exactly $c_x/R_x$. The six permutations of the punctures permute the three forms up to signs. Bounding this maximum by $C_\varepsilon R_x^\varepsilon$ uniformly over triples is precisely the rational abc estimate. The two tests recover the denominator within our class of rulers. Controlling the size of this evaluated tangent independently is the remaining difficulty.

**What changes if the field matters?** Above 2, cap the depth at the valuation of 2 in the local field. Count once at other contacts. This rule agrees with the radical over the rationals and passes both tests for all marked odd-degree maps, yet it counts twice at some ramified contacts. The exact trace quotient and the discriminant can tell these rules apart. [Derivation and examples](descent/ISOGENIES.md#why-counting-each-prime-once-still-needs-an-assumption) · [Compare the counts](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies?map=three&extend=1&rule=cap)

### One condition per prime

[Try the node experiment](https://cole-dexter.github.io/absolute-shtuka/#research/nodes)

The two triples $3+125=128$ and $27+5=32$ have the same radical, 30. We can recover that number as an index, then ask whether the degree-three map carries the best integral choice on one curve to the best choice on the other.

**Two twisted curves.** Write the triples as $a+b=c$. Use $y^2=x(x-a)(x-c)$, a common quadratic twist by 2 of the displayed Legendre pair since both denominators represent 2 modulo squares. Substituting $x=4X,\ y=8Y+4X$ gives

$$
Y^2+XY=X^3-\frac{a+c+1}{4}X^2+\frac{ac}{16}X.
$$

For the equation $F=0$, solve $F=F_X=F_Y=0$ modulo each bad prime. The invariant $c_4$ is a unit there, so both equations are minimal with multiplicative reduction.

| $a/c$ | $c_4$ | Minimal discriminant | Node at 2 | At 3 | At 5 |
| --- | ---: | --- | --- | --- | --- |
| $3/128$ | 16009 | $2^6 3^2 5^6$ | $(0,0)$ | $(0,0)$ | $(2,4)$ |
| $27/32$ | 889 | $2^2 3^6 5^2$ | $(0,0)$ | $(0,0)$ | $(3,1)$ |

Set $\omega=dX/(2Y+X)$ and $v=[X\omega]$. On the minimal regular model compare the two-term complexes from functions to dualizing or ordinary differentials. In the dualizing lattice $L=\mathbb Z\omega+\mathbb Zv$, the truncated ordinary lattice $U$ selects lifts $v+m\omega$ with

$$
m\equiv-X_{\mathrm{node}}\pmod p.
$$

Indeed, at a regular-model node with local equation $rs=p$ after étale localization, ordinary differentials map to $(r,s)$ times a dualizing generator. All geometric nodes over the same prime map to the same plane singular point. Thus the coefficient $X+m$ must vanish there only modulo $p$, regardless of discriminant depth. This is the semistable calculation in [Brox’s independent reconstruction, AHE1–2](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/a8adec04d058dcc97df31891845b288eeced5bef/research/arithmetic-hodge-extension/01-integral-weierstrass-lift-and-certified-size.md), with the conductor comparison in [Cais, Theorem 6.7](https://arxiv.org/pdf/0806.2688#page=28).

The Chinese remainder theorem gives $m\in-12+30\mathbb Z$ on the source and $m'\in12+30\mathbb Z$ on the target. In each case the ordinary lattice is generated by $30\omega$ and one allowed lift, hence has index 30.

**Pulling back the lifts.** The Legendre coordinates are $z=X/32$ and $z'=X'/8$. For the same kernel as above, $X(P)=-4/3$. In these new coordinates the [Vélu formula](https://www.ams.org/mcom/2008-77-263/S0025-5718-08-02066-8/S0025-5718-08-02066-8.pdf#page=9) gives

$$
X_V(Q)=X(Q)+X(Q+P)+X(Q-P)-2X(P),\qquad X'=(X_V+100/3)/9.
$$

Here $\omega$ is the Legendre coordinate form $dz/y_{\rm Leg}$ divided by $\sqrt c$. The multiplier becomes $(3/2)\sqrt{128/32}=3$. Translations are homotopic to the identity on the complex torus, so $[X_V\omega]=3v+(8/3)\omega$. Hence

$$
q^*\omega'=3\omega,\qquad q^*v'=v+12\omega,\qquad m=12+3m'.
$$

This hits $48+90\mathbb Z$, every third allowed source lift.

**Which lift is closest?** Put $A=\frac i2\int\omega\wedge\bar\omega$. Write $v=\gamma\omega-(\pi/A)\bar\omega$ in complex cohomology, using $\gamma$ for the coefficient denoted by $\alpha$ in the experiment. To verify the normalization, the local parameter $h=-X/Y$ gives $\omega=(1+O(h))\,dh$ and $X\omega=(h^{-2}+O(1))\,dh$. The latter principal part is $d(-1/h)$, giving a primitive lift by the integral Čech correction at infinity. The residue pairing of $\omega$ with $v$ is 1. Thus the complex cup product is $2\pi i$, whereas the product with $\bar\omega$ is $-2iA$, giving the stated antiholomorphic coefficient. The same normalization follows from the [Legendre period relation](https://dlmf.nist.gov/23.2.E14). Minimizing the Hodge norm of $v+m\omega$ amounts to minimizing $|\gamma+m|$. On the source’s compact real oval, the weighted average $\int X\omega/\int\omega=\gamma-\pi/A$ lies strictly between 0 and $3/4$, so $\gamma$ is real.

To bound the source area, let $M=\operatorname{AGM}(1,\sqrt{125/128})$ and $D=\operatorname{AGM}(1,\sqrt{3/128})$. The [period formula](https://dlmf.nist.gov/19.8.E5) gives $A=(\pi/(\sqrt{32}M))^2 M/D$. We have $M>0.98$ and $D<0.49$ by two arithmetic-mean iterations starting with $\sqrt{3/128}<0.16$. Thus $A>\pi^2/16$ and $0<\gamma<3/4+16/\pi<6$. Comparing the holomorphic coefficients under pullback gives $\gamma'=(\gamma+12)/3\in(4,6)$.

The nearest lifts are therefore $-12$ and $-18$. Pulling back $-18$ gives $-42$, exactly **one step of 30** from $-12$. Since $\gamma+12+3m'=3(\gamma'+m')$, the pulled-back choice minimizes the distance among reachable source lifts. The spacing of that subset is 90. Its closest point is at most 45 from the ideal real shift, and the unrestricted closest source lift is strictly less than 15 away. Their separation is a multiple of 30 strictly below 60. Thus this example attains the largest possible separation under these spacing and uniqueness conditions. A uniform estimate over varying arithmetic points, and a link to Alpöge’s unpublished definition, remain open.
