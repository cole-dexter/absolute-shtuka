import Mathlib.AlgebraicGeometry.EllipticCurve.VariableChange
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset

/-! The marked j=0 cubic and the arithmetic of its local Szpiro estimate.
The local numerical bound for the minimum uses the scaled integral model as a witness.
The weighted theorem assumes the minimum and conductor exponents have those properties. -/

namespace AbsoluteShtuka.CubicDiscriminant

/-- The integral equation Y² + mY = X³, defined over any commutative ring. -/
def marked {R : Type*} [CommRing R] (m : R) : WeierstrassCurve R :=
  ⟨0, 0, m, 0, 0⟩

theorem invariants {R : Type*} [CommRing R] (m : R) :
    (marked m).c₄ = 0 ∧ (marked m).Δ = -27 * m ^ 4 := by
  simp [marked, WeierstrassCurve.c₄, WeierstrassCurve.Δ, WeierstrassCurve.b₂,
    WeierstrassCurve.b₄, WeierstrassCurve.b₆, WeierstrassCurve.b₈]
  ring

/-- The marked equation is nonsingular in characteristic zero when m is nonzero. -/
theorem discriminant_ne_zero {K : Type*} [Field K] [CharZero K] {m : K} (hm : m ≠ 0) :
    (marked m).Δ ≠ 0 := by
  rw [(invariants m).2]
  exact mul_ne_zero (by norm_num) (pow_ne_zero _ hm)

/-- Vanishing of c₄ persists in every admissible change of model. -/
theorem changed_c₄ {R : Type*} [CommRing R] (m : R) (C : WeierstrassCurve.VariableChange R) :
    (C • marked m).c₄ = 0 := by
  rw [WeierstrassCurve.variableChange_c₄, (invariants m).1, mul_zero]

/-- Dividing the parameter by a cube is an isomorphism of Weierstrass equations. -/
theorem scale_model {R : Type*} [CommRing R] (m : R) (v : Rˣ) :
    (⟨v,0,0,0⟩ : WeierstrassCurve.VariableChange R) • marked m =
      marked ((↑v⁻¹ : R)^3 * m) := by
  ext <;> simp [marked, WeierstrassCurve.variableChange_a₁, WeierstrassCurve.variableChange_a₂,
    WeierstrassCurve.variableChange_a₃, WeierstrassCurve.variableChange_a₄,
    WeierstrassCurve.variableChange_a₆]

/-- The scaled parameter has order s in {0,1,2}, even for negative original order. -/
theorem scaled_order (v : ℤ) :
    v - 3 * (v / 3) = v % 3 ∧ 0 ≤ v % 3 ∧ v % 3 ≤ 2 := by omega

/-- k is the minimal discriminant order, f the conductor exponent, and e=v(3).
The hypotheses are the scaled integral model bound and additive reduction at bad places. -/
theorem local_bound (v : ℤ) {k f e : ℕ}
    (model : k ≤ 3*e + 4*(v%3).toNat) (additive : 0 < k → 2 ≤ f) :
    k ≤ 4*f + 3*e := by
  by_cases good : k = 0
  · simp [good]
  · have := additive (by omega)
    omega

/-- Away from 3 the scaled model order is at most eight. If all integral model
orders agree modulo twelve, no smaller nonnegative representative is possible. -/
theorem minimal_away_from_three (v : ℤ) (k : ℕ)
    (model : k ≤ 4*(v%3).toNat) (residue : (k : ℤ)%12 = (4*(v%3))%12) :
    (k : ℤ) = 4*(v%3) := by
  omega

/-- Sum the local inequalities over a finite support with arbitrary nonnegative
weights in a linearly ordered field, in particular log norms divided by field degree. -/
theorem weighted_bound {ι K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]
    (places : Finset ι) (v : ι → ℤ) (k f e : ι → ℕ) (w : ι → K)
    (weights : ∀ p ∈ places, 0 ≤ w p)
    (model : ∀ p ∈ places, k p ≤ 3*e p + 4*(v p%3).toNat)
    (additive : ∀ p ∈ places, 0 < k p → 2 ≤ f p) :
    (∑ p ∈ places, (k p : K)*w p) ≤
      4*(∑ p ∈ places, (f p : K)*w p) + 3*(∑ p ∈ places, (e p : K)*w p) := by
  rw [Finset.mul_sum, Finset.mul_sum, ← Finset.sum_add_distrib]
  apply Finset.sum_le_sum
  intro p hp
  have bound : (k p : K) ≤ 4*(f p : K) + 3*(e p : K) := by
    exact_mod_cast local_bound (v p) (model p hp) (additive p hp)
  calc
    (k p : K)*w p ≤ (4*(f p : K) + 3*(e p : K))*w p := mul_le_mul_of_nonneg_right bound (weights p hp)
    _ = _ := by ring

end AbsoluteShtuka.CubicDiscriminant
