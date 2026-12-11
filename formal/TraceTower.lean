import Init.Data.Int.DivMod.Lemmas

/-!
Integer consequences of two classical local-field inputs cited in RAMIFICATION.md:
the exponent of the trace image of a fractional ideal and transitivity of the different.
The arguments below formalize the exponent arithmetic. The integers `e₁`, `e₂` and
`δ₁`, `δ₂` refer to the lower and upper steps of one tower of local fields.
-/

namespace AbsoluteShtuka

/-- Exponent of the trace image under the classical trace-ideal formula.
For positive ramification index, integer division rounds down, including at negative n. -/
def traceExponent (e δ n : Int) : Int := (n + δ) / e

/-- Transporting a fractional-ideal exponent twice gives the direct exponent. -/
theorem traceExponent_tower (e₁ e₂ δ₁ δ₂ n : Int) (he₂ : 0 < e₂) :
    traceExponent e₁ δ₁ (traceExponent e₂ δ₂ n) =
      traceExponent (e₂ * e₁) (δ₂ + e₂ * δ₁) n := by
  unfold traceExponent
  rw [← Int.add_assoc, Int.mul_comm e₂ δ₁, ← Int.ediv_ediv (Int.le_of_lt he₂)]
  rw [Int.add_mul_ediv_right _ _ (Int.ne_of_gt he₂)]

/-- The pullback/trace criterion for two consecutive lattice weights. -/
def admissible (e δ wLower wUpper : Int) : Prop :=
  0 ≤ e * wLower - wUpper ∧ e * wLower - wUpper ≤ δ

/-- If each adjacent pair is admissible, the endpoint pair satisfies the composite bound. -/
theorem admissible_tower (e₁ e₂ δ₁ δ₂ wK wL wM : Int) (he₂ : 0 ≤ e₂)
    (lower : admissible e₁ δ₁ wK wL) (upper : admissible e₂ δ₂ wL wM) :
    admissible (e₂ * e₁) (δ₂ + e₂ * δ₁) wK wM := by
  have split : e₂ * e₁ * wK - wM = (e₂ * wL - wM) + e₂ * (e₁ * wK - wL) := by
    rw [Int.mul_sub, Int.mul_assoc]
    omega
  unfold admissible
  rw [split]
  exact ⟨Int.add_nonneg upper.1 (Int.mul_nonneg he₂ lower.1),
    Int.add_le_add upper.2 (Int.mul_le_mul_of_nonneg_left lower.2 he₂)⟩

/-- Local colength after scalar extension and recomputation of the reduced contact source
and codifferent target. The indicator s is 1 at a contact and 0 elsewhere. -/
def recomputedColength (e δ s k : Int) : Int :=
  e * k + δ - (e - 1) * s

/-- The recomputation gives the same colength directly and through an intermediate field. -/
theorem recomputedColength_tower (e₁ e₂ δ₁ δ₂ s k : Int) :
    recomputedColength e₂ δ₂ s (recomputedColength e₁ δ₁ s k) =
      recomputedColength (e₂ * e₁) (δ₂ + e₂ * δ₁) s k := by
  unfold recomputedColength
  simp only [Int.sub_mul, Int.mul_sub, Int.mul_add, Int.one_mul, Int.mul_assoc]
  omega

/-- In the radical tower the assumed different exponent is n*d+d-1 and the starting
colength is zero. Division by d subtracts v(d)=n*d from the upstairs colength. -/
theorem radicalTower_colength (p : Int) (n : Nat) :
    let d := p ^ n
    let upstairs := recomputedColength d ((n : Int) * d + d - 1) 1 0
    upstairs = (n : Int) * d ∧ upstairs - (n : Int) * d = 0 := by
  dsimp [recomputedColength]
  simp only [Int.mul_zero, Int.zero_add, Int.mul_one]
  omega

end AbsoluteShtuka
