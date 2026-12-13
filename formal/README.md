# Checked arithmetic calculations

Run the proofs with Lean 4.24.0 and the matching Mathlib release (`f897ebcf72cd16f89ab4577d0c826cd14afaafc7`). These commands use the prepared cloud environment.

```bash
export PATH="/workspace/.shtuka-lean/lean-4.24.0-linux/bin:$PATH"
cd /workspace/.shtuka-lean/mathlib4
lean -DwarningAsError=true /workspace/absolute-shtuka/formal/TraceTower.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/ConjugateAverages.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/SymmetricForm.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/FrobeniusSeven.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/CubicLift.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/Pointed.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/Orbifold.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/Connection.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/CubicDiscriminant.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/SzpiroConstant.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/FrobeniusSplit.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/LocalRecovery.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/PointedPlane.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/AffineDivision.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/OrderBits.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/DivisionDifferent.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/WeakBreak.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/LayerBounds.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/MarkThreshold.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/ProjectiveGap.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/JetBudget.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/OddDigit.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/InverseBranch.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/DivisionOrder.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/WildMark.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/FilteredMark.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/LogarithmicMark.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/SpacedResidues.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/StepanovJets.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/ArithmeticDigits.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/GlobalSections.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/WittComparison.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/JetTransfer.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/OrbitBalance.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/SquareContact.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/CubicTorsor.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/MaskBudget.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/JetPushout.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/JetPrecision.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/FrameDescent.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/IntrinsicTensor.lean
lake env lean -DwarningAsError=true /workspace/absolute-shtuka/formal/TransferQuotient.lean
```

On another machine, the same commands work from a Mathlib v4.24.0 checkout with its pinned Lean toolchain. Pass the paths to your local proof files. To prepare the required Mathlib modules, run the following from the Mathlib checkout.

```bash
lake exe cache get Mathlib/Analysis/SpecialFunctions/Log/Basic.lean Mathlib/Tactic/Positivity.lean Mathlib/Data/Nat/Factorial/Basic.lean Mathlib/Algebra/Order/Field/Defs.lean Mathlib/Tactic/Linarith.lean Mathlib/Algebra/Field/Defs.lean Mathlib/Logic/Function/Iterate.lean Mathlib/Tactic/Ring.lean Mathlib/Tactic/FieldSimp.lean Mathlib/AlgebraicGeometry/EllipticCurve/VariableChange.lean Mathlib/Algebra/Order/BigOperators/Group/Finset.lean Mathlib/Algebra/BigOperators/Ring/Finset.lean Mathlib/Computability/Partrec.lean Mathlib/Algebra/Module/Basic.lean Mathlib/Algebra/Module/LinearMap/Basic.lean Mathlib/Tactic/Abel.lean Mathlib/GroupTheory/QuotientGroup/Defs.lean Mathlib/Algebra/Group/End.lean Mathlib/Data/Fintype/BigOperators.lean Mathlib/Data/Finset/SymmDiff.lean Mathlib/Data/Finset/Max.lean Mathlib/Algebra/Group/Subgroup/Ker.lean Mathlib/Data/Int/ModEq.lean Mathlib/Data/Nat/Prime/Basic.lean Mathlib/RingTheory/Coprime/Lemmas.lean
```

[FrameDescent.lean](FrameDescent.lean) verifies the [common-unit obstructions](../research/descent/FRAME-DESCENT.md) for the replacements by $31P$ and $22P$ at 7, including the explicit certificates at 37 and 113. It handles all signed ratios of powers of 2 and 3 and proves the higher-precision implication given a character certificate. The existence of auxiliary primes and the implications from elliptic geometry remain paper arguments.

[JetPrecision.lean](JetPrecision.lean) verifies the two [supersingular precision thresholds](../research/deformation/JET-PRECISION.md) for the coefficients at powers of $p$, assuming integer recurrences, a leading residue and the stated units. The logarithm estimates, geometric identification and changes of Witt coordinates are paper arguments.

[JetPushout.lean](JetPushout.lean) checks the [gluing formula](../research/jets/JET-PUSHOUT.md) on abelian groups. After a base lift is given, it verifies the unique vertical coordinate, precisely which pairs are identified, invariance of the recurrence and the unique last-slot correction. It assumes exactness and the indicated maps. Faithfully flat descent, the geometric kernels and the Witt formulas require separate arguments.

[CubicTorsor.lean](CubicTorsor.lean) verifies the exponent tests in the [two affine charts](../research/heights/CUBIC-TORSOR.md), including the unique Laurent monomial with poles on both sides and the allocation of denominator powers. The translation class, differential and geometric conclusions are paper arguments.

[MaskBudget.lean](MaskBudget.lean) proves the geometric summation and the final [bound on decoding rules](../research/heights/MASK-BUDGET.md) under explicit height, rank and per-label inequalities. The determinant and rank arguments and the passage from the transport data remain outside Lean.

[SquareContact.lean](SquareContact.lean) checks the [square factor bounds](../research/heights/SQUARE-PROBES.md#a-square-factor-measures-the-problem). At a good prime the exponent in the square root of the largest square divisor bounds the Euler loss below and its multiple by 5/2 bounds it above. The upper factor is necessary at 5. The file also checks the weighted bounds, the split of denominator powers between two charts, the numerical contradiction from counting zeros, and the margin between the archimedean cost and the finite savings. It does not formalize the geometry, the construction of the integral matrices or the external obstruction.

[OrbitBalance.lean](OrbitBalance.lean) verifies the [finite height identity and conditional asymptotic bound](../research/jets/CONTACT-ATLAS.md#the-relation-to-the-global-height). It assumes the triple and cube factorizations over the reals. For the final theorem it additionally assumes a common quadratic upper bound on log height and the logarithmic abc inequalities on the sequence for every positive epsilon. It does not import or verify the upstream OpenAI proofs.

[IntrinsicTensor.lean](IntrinsicTensor.lean) checks five steps in the [intrinsic tensor calculation](../research/foundations/INTRINSIC-TENSOR.md). It proves the difference and ambiguity of the two multiples, equality of the quotient orbits under the kernel hypothesis, and the centroid and scalar uniqueness implications under trace separation. It does not establish the geometric hypotheses or the height bound.

[TransferQuotient.lean](TransferQuotient.lean) verifies 19 additive results for the [elliptic tangent quotient](../research/jets/MIXED-QUOTIENT.md) including the kernel sum, universal factorization and the [two-direction comparison](../research/jets/ABELIAN-QUOTIENT.md#two-directions-force-the-comparison). Commutation with removal between nonempty boxes and pair transposition forces one output map when the multipliers act injectively. A shear witnesses failure with just one direction. The normalized rows are inputs. The geometric quotient and higher-dimensional scalar classification are paper arguments.

[JetTransfer.lean](JetTransfer.lean) checks nine algebraic results in [the transfer calculation](../research/jets/JET-TRANSFER.md). They cover divisibility in the quadratic order, the two row operators and their iterates, the last two rows and the coefficient test. Rigidity of maps, the geometric image and the calculation of the special kernel and components are paper arguments.

[WittComparison.lean](WittComparison.lean) checks twenty-five results for the [comparison of two lifts](../research/jets/WITT-COMPARISON.md). They include the scalar ghost criterion for a given Frobenius lift, injectivity given regularity, finite precision, truncation versus shift and the recurrence for the divided character. For [field towers](../research/jets/JET-RIGIDITY.md#recovering-the-field-and-comparing-every-intermediate-step) they also cover the congruence after skipping ghosts, telescoping and the composition of weighted blocks. The identification of schemes, specialization of endomorphisms, analytic logarithm and global norm arguments are outside Lean.

[GlobalSections.lean](GlobalSections.lean) checks twenty arithmetic results for [global sections](../research/heights/GLOBAL-SECTIONS.md). They include the balanced pair minimum, forced levels, the final elementary exponent, the denominator bound, Newton cutoff, sharp degree threshold and counts of matching lifts. The elliptic geometry, valuation inputs, Minkowski argument and global estimates are outside Lean.

[ArithmeticDigits.lean](ArithmeticDigits.lean) checks nine arithmetic results for [integer-valued polynomials](../research/jets/ARITHMETIC-DIGITS.md) and [changing the model](../research/jets/ARITHMETIC-MODIFICATION.md). They cover the numerical density threshold given the group count, the best iterate, two ramification rules, the second layer bound, two formulas for cotangent lengths and the scaling and increments of the [Frobenius shift](../research/jets/FROBENIUS-SHIFT.md) assuming its one-step rule. The descent and Kodaira–Spencer arguments require the mathematical inputs stated in the notes.

[StepanovJets.lean](StepanovJets.lean) checks seven arithmetic steps for [invariant derivatives](../research/jets/STEPANOV-JETS.md). They include the rounding and coefficient inequalities, two second differences, the maximality argument given the change-of-frame and digit laws, and a valuation step for divided powers. The formal group, distribution identities, geometric evaluation maps and global estimates are outside Lean.

[LogarithmicMark.lean](LogarithmicMark.lean) verifies the coordinate ratio in [the log model](../research/foundations/LOGARITHMIC-MARK.md), the tame and mixed conductor identities, change through intermediate field indices, the [combination of two boundary congruences](../research/deformation/INERTIA-DIRECTION.md), and the [cubic order inequalities](../research/spectral/CUBIC-SPECTRUM.md) for every positive multiplicity. The different, monodromy and conductor inputs are proved in the notes. The proofs here do not formalize any analytic continuation or global growth assertion.

[FilteredMark.lean](FilteredMark.lean) checks the composition of the changes in upper index through intermediate fields, the truncation logic and the geometric sum in [the fixed-point area](../research/descent/FILTERED-MARK.md). The ramification groups, the comparison above the last break, the fixed fractions and the two alternatives for the finite count are inputs to this arithmetic verification.

[TraceTower.lean](TraceTower.lean) checks the exponent calculations underlying [the local trace test](../research/descent/RAMIFICATION.md#one-extra-condition-restores-the-minimum). It assumes the classical different tower law and trace-ideal formula through the expressions used for the exponents. Lean proves that successive floors equal the direct floor for every integer fractional-ideal exponent and positive ramification indices. It also proves that the admissibility bounds on adjacent weights imply the composite bound.

The same file checks the [colength calculation for a candidate comparison](../research/deformation/KS-HEIGHT.md#a-tower-test-for-a-candidate-comparison). With contact indicator `s`, the rule `k ↦ e*k + δ − (e−1)*s` composes through an intermediate field. For `d = p^n`, substituting `e = d`, `δ = n*d + d − 1`, `s = 1` and downstairs colength zero yields upstairs colength `n*d`. Subtracting `v(d) = n*d` for division by `d` gives zero. The local-field values of the different and valuation are inputs to this arithmetic proof.

[ConjugateAverages.lean](ConjugateAverages.lean) checks the coordinate argument in [the tower obstruction](../research/descent/TOWERS.md). Over any characteristic-zero field, the triples fixed by the last-two-entry swap with zero coordinate sum have the form `(-2b, b, b)`. Averaging first over the first/third swap, then over the second/third swap, divides the parameter by four. Lean proves by induction that repeating the pair of averages `n` times divides it by `4^n`. Identifying the permutations with field embeddings, deducing the global integrality obstruction and constructing an arithmetic Kodaira–Spencer map are outside these proofs.

[SymmetricForm.lean](SymmetricForm.lean) checks the scalar evaluation of the sixth tensor power on a tangent `v` at a finite parameter `x ≠ 0,1`. The logarithmic expression simplifies to `v^6/(x^4(1−x)^4)`. Lean verifies invariance under the two generators permuting the punctures, with the corresponding tangent transformations, over any field. For nonzero `a,b,c,R` with `a+b=c`, the substitutions `x=a/c` and `v=ab/(cR)` give `(abc)^2/R^6`. The radical interpretation of `R` and any analytic bound on this value require further input.

[FrobeniusSeven.lean](FrobeniusSeven.lean) verifies two polynomial identities for the degree-seven map with parameter `b²+b+7=0`. With `A=x²−bx+b`, `B=A(1−x)` and `D=bx²−bx+1`, the theorem `complement` proves `xA³+(1−x)B³=D³`. The theorem `derivative_factor` proves `(A+3xA′)D−3xAD′=bB²` using the displayed polynomials for both derivatives. Each proof factors the residual by `b²+b+7` in an arbitrary commutative ring. Interpreting the resulting rational map as a Frobenius lift requires additional arithmetic input.

[CubicLift.lean](CubicLift.lean) checks the function-field step in [the classification argument](../research/foundations/FROBENIUS.md#which-maps-could-preserve-this-tensor). Suppose the constant multiplier has a sixth root `r` in the constant field, write `d=R′ ≠ 0` and `g=R(1−R)/(x(1−x))`, and identify constants with their images in the function field. Lean proves the following equivalence. The tensor identity `d⁶=r⁶g⁴` holds precisely when there exist a constant `α` and a function `a` with `α⁶=r⁶`, `a³=g` and `d=αa²`. The proof constructs `a=αg/d`. Further proofs verify preservation of the cubic equation, the cube-root-of-unity ambiguity between lifts, and the fixed-translation condition for an affine map to commute with the deck action. One integer argument proves that the Eisenstein norm `m²−mn+n²` never equals 2 modulo 3. Another identity computes the factor `m²` on the seventh power of the second coordinate of the twisted cubic. The identification of all holomorphic lifts by complex uniformization and the degree–norm formula are inputs to the classification outside Lean.

[Pointed.lean](Pointed.lean) checks normalization on the cubic `u(t)w³=u(z)`, where `u(z)=z(1−z)`. On the open set where `z,t,R(z),R(t)` avoid the punctures, `L=a(z)/a(t)` has value one at the marked point and sends the source cubic to the cubic pointed at `R(t)`. For nonzero `α`, `d=αa²` and `g=a³`, Lean proves `L=g(z)d(t)/(g(t)d(z))` and `d(z)/L²=d(t)`. It also checks multiplicativity under composition, invariance under a common deck rescaling, and that the reduced factor `(u(z)/u(t))²` takes the second coordinate to `w⁷`. These are identities for the specified cover and its differential.

[Orbifold.lean](Orbifold.lean) proves the local root-level exponent identities for every positive level `N`. At depth `h`, the ceiling and floor of `h/N` differ by one exactly when `N` does not divide `h`. The two unnormalized rounding errors then sum to `N`. At `h=3k` and level three, both exponents equal `k`. The excess over one count at a positive contact is the positive part of `k−1`. For `N>h`, the pairing defect is one precisely at positive depth. Given the lifting condition `N ∣ eM` at contact multiplicity `e`, Lean proves that the admissible source orders `M` are the multiples of `N/gcd(N,e)` and identifies the least positive order at `e=3`. The logarithmic derivative calculation splits off `3/t` even with a local unit factor and checks that its residue is nonzero in characteristic zero. The interpretation using root stacks and orders of differential forms is geometric input.

[Connection.lean](Connection.lean) checks the scalar differential equation for the trial connection on `w³=u=t(1−t)` in characteristic zero. Given the chain rule `3w²w′=u′` and `w≠0`, the product rule for `U=w²ℓ` gives `U′−(2/3)(u′/u)U=w²ℓ′`. Thus the inhomogeneous equation with right side one is equivalent to `ℓ′=1/w²`. Lean also checks the transformation of `U` under the specified rescalings `w↦aw`, `ℓ↦αℓ`, and the connection on the graph `y=−xℓ`. The primitive, its choice of integration constant, and the global comparison remain geometric inputs.

[CubicDiscriminant.lean](CubicDiscriminant.lean) builds `Y²+mY=X³` as a Mathlib Weierstrass curve. Lean computes `c₄=0` and `Δ=−27m⁴`, proves nonsingularity when `m≠0` in characteristic zero, and verifies the isomorphism that divides `m` by a cube. For `e=v(3)` and `s=v(m) mod 3`, the exponent proof takes the scaled integral model bound `k≤3e+4s` and the implication `k>0 ⇒ f≥2` as inputs. It proves `k≤4f+3e` and sums this inequality with arbitrary nonnegative weights over a finite support. The additional congruence of discriminant valuations modulo twelve recovers `k=4s` away from three. This verifies the indicated family calculations. Relating the inputs to a number field’s reduction data and applying the logarithmic norm identity are outside the formalization.

### Computability of the benchmark constant

[SzpiroConstant.lean](SzpiroConstant.lean) proves the `ConstantComputable` conjunct of the public `SzpiroConjecture.lean` for all natural inputs. The five definitions used by this standalone proof match the archive verbatim. Recursion on height constructs the power tower, and composition with addition and multiplication constructs the explicit two-argument constant. Mathlib then supplies computability from primitive recursiveness. The two Diophantine inequalities in the public statement remain open here. [Released statement archive](https://alpo.ge/statements_only.tar.gz)

### Fixed lifts of a linearized Frobenius

[FrobeniusSplit.lean](FrobeniusSplit.lean) studies the block map $(x,t)\mapsto(Ax+tb,t)$ on a vector space extended by a single scalar coordinate. The lift of 1 is fixed precisely when $(1-A)x=b$. Assuming $A^2-aA+qI=0$ and $1-a+q\ne0$, Lean verifies that the inverse of $1-A$ on either side is $((1-a)I+A)/(1-a+q)$. This gives the unique fixed lift. Moving the reference lift by $s$ changes its computed coordinate by $-s$.

The same fixed point is unique for any map on the fiber above 1 whose specified iterate is $x\mapsto Ax+b$. The one-step map need not be linear. Lean also proves that any map intertwining two such affine maps preserves the fixed points, allowing distinct coefficient fields. The choice of Frobenius convention, the polynomial satisfied by its iterate, geometric comparisons and integrality are outside this formalization.

### Recovering a point from two readings

[LocalRecovery.lean](LocalRecovery.lean) builds the additive fiber product $H\times_{H/NH}G/NG$ for an additive homomorphism $L:G\to H$ and natural number $N$. For surjective $L$ every compatible pair $(h,[g])$ occurs. The two readings determine a unique element precisely when $\ker L\cap NG=0$. When $H$ has no $N$-torsion this is equivalent to $N$ killing $\ker L$. Lean constructs the additive isomorphism in this case and checks that every lift $x$ satisfying $N L(x)=h-L(g)$ gives the same inverse $g+N x$.

Killing the kernel without the hypothesis on $H$ would not suffice for reduction from $\mathbf Z/4$ to $\mathbf Z/2$ at $N=2$. Both 0 and 2 have identical readings. A logarithm lattice in a characteristic-zero vector space is torsion-free, so the stated hypothesis holds for positive $N$. Identifying the arithmetic kernel and choosing a sufficient division level remain outside this group-theoretic proof.

### A plane with a marked point

[PointedPlane.lean](PointedPlane.lean) checks the matrices in [the proposed normal form](../research/deformation/NORMAL-FORM.md), their fixed vector and its value under the plane equation. Over any commutative ring where $1+pt$ is a unit, Lean proves that the integral inverse matrix preserves the plane exactly when $pC=pB=0$. This works even when $p$ is a zero divisor. Lean also verifies the factorizations and the example $C=0$, $b=t^2+p^n$ giving $K=p^{n+1}$ and $B=p^n$. The choice of crystalline basis and the geometric interpretation of the three tests remain outside the proof.

### Dividing a mark and testing its affine Galois action

[AffineDivision.lean](AffineDivision.lean) takes a group $G$ acting on an additive group $V$ by $x\mapsto\rho(g)x+c(g)$, with the cocycle law as a hypothesis. When doubling is bijective and $z$ acts linearly by $-1$, centrality of $z$ makes $c(z)/2$ a common fixed point. Suppose a normal subgroup $N$ acts trivially on the linear part and $z$ is central only modulo $N$. If there is no common fixed point, some element of $N$ must then give a nonzero translation. Transitivity of the linear action on nonzero vectors implies that every translation occurs.

Lean also checks the commutator formula $(1-\rho(g))v$ for a translation by $v$ followed in the commutator by $g$. This yields all translations on $N\cap H$ for a second normal subgroup $H$ containing any lift of minus identity. A separate criterion works even in characteristic two. If $b\in H$ acts by translation and some $h\in G$ commutes with $b$ modulo $N$ but moves its translation vector, the commutator gives a nonzero translation on the intersection. Transitivity again gives all translations there. The identification of these groups with arithmetic images, the existence of the required elements, and passage to the inverse limit require separate proofs.

### Recovering a mark from order bits

[OrderBits.lean](OrderBits.lean) checks two steps of [the order test](../research/marks/ORDER-BITS.md). For surjective linear forms into a commutative ring, inclusion of the first kernel in the second forces the two forms to differ by a unit. For surjective integer linear forms $f,g$ and any fixed $p\ge2$, the condition $p^n\mid f(x)\Rightarrow p^n\mid g(x)$ at every input and every level holds exactly when $g=\pm f$.

For surjective additive maps $f,g:G\to D$ between finite abelian groups let $m=|g(\ker f)|$. Lean counts the inputs on which precisely one map vanishes. Their fraction is $2(m-1)/(|D|m)$. For a cyclic target of order $p^n$, if the residual image is generated by $p^r$ times a generator, Lean obtains $m=p^{\max(0,n-r)}$. For the maps $(x,y)\mapsto x+ay$ and $(x,y)\mapsto x+(a+up^r)y$ with $u$ coprime to $p$, it also proves the residual image condition itself. The identities use integer counts with denominators cleared.

The last proof checks the decoding step at 66,239. Given a projected generator of order 64 and vanishing of the target at 13, it shows vanishing at $j$ exactly for $j\equiv13\bmod32$. The point-order computations, the passage from Kummer actions to uniform test inputs, and Chebotarev density remain outside these proofs.

### Comparing local and global division costs

[DivisionDifferent.lean](DivisionDifferent.lean) verifies the average in [the division-field calculation](../research/division/DIVISION-DISCRIMINANT.md) from explicit costs and multiplicities at each torsion order. The proof evaluates the finite sum, gives the exact increment at each extra layer and proves the $5/7$ and $1$ bounds with arbitrary nonnegative weights. It assumes $b\ge7$ in the bounds. The identification of the costs with differents, comparison of number fields, transitivity and the height asymptotics are mathematical arguments in the notes.


### Conductors in the normal closure

[WeakBreak.lean](WeakBreak.lean) checks 13 steps of the [ramification calculation](../research/division/DISCRIMINANT-TOWER.md#computing-all-the-conductors). They include recovery of the upper jump from the permutation conductor equation, summation of relative conductors, the relative different at the first division step, and the weighted comparison of the normal closure with the point field. The group structure, filtration intervals, character counts and identification of the inputs with field invariants are hypotheses or mathematical arguments outside Lean. The proof gives no estimate on the unramified degree.

[LayerBounds.lean](LayerBounds.lean) checks seven inequalities for [counting the first layers and composite corrections](../research/orbits/LAYER-BOUNDS.md). These include the square bound for two competing estimates on one ideal, the powers $2j+1$ and $4j+1$ for the cost of a witness, and passage to finite sums. The geometric and sieve estimates, the connection with the orbit and the asymptotic bounds are proved separately in the note.

### When compatible data represent one point

[MarkThreshold.lean](MarkThreshold.lean) checks the [half-threshold argument](../research/foundations/ABSOLUTE-CANDIDATE.md#why-one-half-is-the-sharp-threshold). From compatible residues, the length laws, a positive lattice minimum, a finite packing bound and an eventual bound strictly below half the minimum, the proof constructs a single representative at every level. The norm geometry, finiteness of the Mordell–Weil group modulo a fixed integer, and Kummer classification enter separately.

[ProjectiveGap.lean](ProjectiveGap.lean) checks [recognition by projective heights](../research/marks/REDUCTION-HEIGHT.md) at the level of inequalities and incidence laws. It gives stabilization and uniqueness from the two-line separation inequality and slow growth, then the common projective line from three-row determinant bounds below the two-thirds threshold. The product formula, Chebotarev and the passage from a finite intersection to a section are outside the Lean proofs.

[JetBudget.lean](JetBudget.lean) verifies the combinatorial degree bounds for [interpolation by residue classes](../research/heights/CRT-DEPTH.md#interpolating-jets-by-residue-classes). The proofs count available bins, bound the number of times a surviving point misses a degree drop and show the recursion's division steps must terminate. The existence of the hyperplanes, terminal interpolation, determinant and asymptotic estimates are proved separately in the note.

[OddDigit.lean](OddDigit.lean) checks 19 steps of the [short first-layer test](../research/coefficients/ODD-DIGIT.md). They cover the value at 2 from the symmetries, the complement and scaling identities, cancellation of the even indices and Fermat quotients, reduction, divisibility and the logarithmic normalization. The CM symmetries, expansion and Taylor comparison are hypotheses. The geometric curvature calculation, the [higher coefficient congruences](../research/coefficients/RAW-COEFFICIENTS.md) and the global height bounds are outside this proof.

[InverseBranch.lean](InverseBranch.lean) proves six statements about [the divided log differential and inverse fibers](../research/foundations/DIAGONAL-FROBENIUS.md). Given the three local valuation rules, Lean proves the rational contact charge, the two possible shapes of individual inverse costs, separation of the two costs, uniqueness of the large branch from cardinality and total valuation, and the weighted mean bound. The local rules, fiber geometry, root product and uniform arithmetic bounds are inputs.

[DivisionOrder.lean](DivisionOrder.lean) checks five implications used in [the integral division calculation](../research/division/DIVISION-ORDER.md). Given the scaled trace duality of the order, it suffices to test integrality against 1 on multiples of the normalization. The proof also passes annihilators through surjections and evaluates the Smith layer recurrence, including enlarged central lattices and intermediate exponents. The identification of the orders, the local different, and the block elimination itself are arithmetic inputs.

[SpacedResidues.lean](SpacedResidues.lean) checks the two degree budgets and the distinctness of the residue representatives for [spaced interpolation](../research/heights/SPACED-RESIDUES.md). It does not formalize the polynomial ideal argument, the analytic estimates, or the application to radicals.

[WildMark.lean](WildMark.lean) checks two steps in the [wild inertia criterion](../research/descent/WILD-MARK.md#which-wild-extensions-actually-change-the-test). On the formal factor a nonempty common fixed locus stable under negation and the available translations must contain their orbit of zero. This assumes injectivity of doubling. The identification of inertia, the translation group and normality of the restricting subgroup are inputs.

## December 13 verification scope

These files check selected identities, implications and inequalities in the [current reconstruction](../research/foundations/ABSOLUTE-CANDIDATE.md#what-the-current-construction-explains). The geometric arguments, tensor comparison hypotheses and full height proofs remain outside these Lean checks.

[ArithmeticCircuits](ArithmeticCircuits.lean) · [ConicDistance](ConicDistance.lean) · [ConsecutiveIntegers](ConsecutiveIntegers.lean) · [DecodedComparison](DecodedComparison.lean) · [ExponentFlags](ExponentFlags.lean) · [InputMasks](InputMasks.lean) · [JointContacts](JointContacts.lean) · [MovingKS](MovingKS.lean) · [OrbitBox](OrbitBox.lean) · [OrderedTensor](OrderedTensor.lean) · [PeriodicPrecision](PeriodicPrecision.lean) · [ProfileInequality](ProfileInequality.lean) · [ProfileKummer](ProfileKummer.lean) · [TameReconstruction](TameReconstruction.lean) · [ToroidalOrders](ToroidalOrders.lean)
