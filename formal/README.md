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
```

On another machine, the same commands work from a Mathlib v4.24.0 checkout with its pinned Lean toolchain. Pass the paths to your local proof files. To prepare the required Mathlib modules, run the following from the Mathlib checkout.

```bash
lake exe cache get Mathlib/Algebra/Field/Defs.lean Mathlib/Logic/Function/Iterate.lean Mathlib/Tactic/Ring.lean Mathlib/Tactic/FieldSimp.lean
```

[TraceTower.lean](TraceTower.lean) checks the exponent calculations underlying [the local trace test](../RAMIFICATION.md#one-extra-condition-restores-the-minimum). It assumes the classical different tower law and trace-ideal formula through the expressions used for the exponents. Lean proves that successive floors equal the direct floor for every integer fractional-ideal exponent and positive ramification indices. It also proves that the admissibility bounds on adjacent weights imply the composite bound.

The same file checks the [colength calculation for a candidate comparison](../KS-HEIGHT.md#a-tower-test-for-a-candidate-comparison). With contact indicator `s`, the rule `k ↦ e*k + δ − (e−1)*s` composes through an intermediate field. For `d = p^n`, substituting `e = d`, `δ = n*d + d − 1`, `s = 1` and downstairs colength zero yields upstairs colength `n*d`. Subtracting `v(d) = n*d` for division by `d` gives zero. The local-field values of the different and valuation are inputs to this arithmetic proof.

[ConjugateAverages.lean](ConjugateAverages.lean) checks the coordinate argument in [the tower obstruction](../TOWERS.md). Over any characteristic-zero field, the triples fixed by the last-two-entry swap with zero coordinate sum have the form `(-2b, b, b)`. Averaging first over the first/third swap, then over the second/third swap, divides the parameter by four. Lean proves by induction that repeating the pair of averages `n` times divides it by `4^n`. Identifying the permutations with field embeddings, deducing the global integrality obstruction and constructing an arithmetic Kodaira–Spencer map are outside these proofs.

[SymmetricForm.lean](SymmetricForm.lean) checks the scalar evaluation of the sixth tensor power on a tangent `v` at a finite parameter `x ≠ 0,1`. The logarithmic expression simplifies to `v^6/(x^4(1−x)^4)`. Lean verifies invariance under the two generators permuting the punctures, with the corresponding tangent transformations, over any field. For nonzero `a,b,c,R` with `a+b=c`, the substitutions `x=a/c` and `v=ab/(cR)` give `(abc)^2/R^6`. The radical interpretation of `R` and any analytic bound on this value require further input.

[FrobeniusSeven.lean](FrobeniusSeven.lean) verifies two polynomial identities for the degree-seven map with parameter `b²+b+7=0`. With `A=x²−bx+b`, `B=A(1−x)` and `D=bx²−bx+1`, the theorem `complement` proves `xA³+(1−x)B³=D³`. The theorem `derivative_factor` proves `(A+3xA′)D−3xAD′=bB²` using the displayed polynomials for both derivatives. Each proof factors the residual by `b²+b+7` in an arbitrary commutative ring. Interpreting the resulting rational map as a Frobenius lift requires additional arithmetic input.

[CubicLift.lean](CubicLift.lean) checks the function-field step in [the classification argument](../FROBENIUS.md#which-maps-could-preserve-this-tensor). Suppose the constant multiplier has a sixth root `r` in the constant field, write `d=R′ ≠ 0` and `g=R(1−R)/(x(1−x))`, and identify constants with their images in the function field. Lean proves the following equivalence. The tensor identity `d⁶=r⁶g⁴` holds precisely when there exist a constant `α` and a function `a` with `α⁶=r⁶`, `a³=g` and `d=αa²`. The proof constructs `a=αg/d`. Further proofs verify preservation of the cubic equation, the cube-root-of-unity ambiguity between lifts, and the fixed-translation condition for an affine map to commute with the deck action. One integer argument proves that the Eisenstein norm `m²−mn+n²` never equals 2 modulo 3. Another identity computes the factor `m²` on the seventh power of the second coordinate of the twisted cubic. The identification of all holomorphic lifts by complex uniformization and the degree–norm formula are inputs to the classification outside Lean.

[Pointed.lean](Pointed.lean) checks normalization on the cubic `u(t)w³=u(z)`, where `u(z)=z(1−z)`. On the open set where `z,t,R(z),R(t)` avoid the punctures, `L=a(z)/a(t)` has value one at the marked point and sends the source cubic to the cubic pointed at `R(t)`. For nonzero `α`, `d=αa²` and `g=a³`, Lean proves `L=g(z)d(t)/(g(t)d(z))` and `d(z)/L²=d(t)`. It also checks multiplicativity under composition, invariance under a common deck rescaling, and that the reduced factor `(u(z)/u(t))²` takes the second coordinate to `w⁷`. These are identities for the specified cover and its differential.
