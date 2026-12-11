import Mathlib.Algebra.Ring.Commute
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! Function-field algebra behind the cubic-cover classification in FROBENIUS.md. -/

namespace AbsoluteShtuka.CubicLift

variable {C F : Type*} [Field C] [Field F]

/-- Let d=R', g=R(1−R)/(x(1−x)), and let r be a chosen sixth root of the
constant tensor multiplier. The polynomial identity for the tensor is equivalent
to the cubic-lift and first-differential identities with a constant multiplier. -/
theorem lift_criterion (j : C →+* F) (r : C) {d g : F} (hd : d ≠ 0) :
    d ^ 6 = (j r) ^ 6 * g ^ 4 ↔
      ∃ (α : C) (a : F), α ^ 6 = r ^ 6 ∧ a ^ 3 = g ∧ d = j α * a ^ 2 := by
  constructor
  · intro tensor
    have square : (d ^ 3) ^ 2 = ((j r) ^ 3 * g ^ 2) ^ 2 := by
      calc
        (d ^ 3) ^ 2 = d ^ 6 := by ring
        _ = (j r) ^ 6 * g ^ 4 := tensor
        _ = _ := by ring
    obtain ⟨α, hα, cube⟩ : ∃ α : C, α ^ 6 = r ^ 6 ∧ d ^ 3 = (j α) ^ 3 * g ^ 2 := by
      rcases sq_eq_sq_iff_eq_or_eq_neg.mp square with plus | minus
      · exact ⟨r, rfl, plus⟩
      · refine ⟨-r, by ring, ?_⟩
        rw [map_neg, minus]
        ring
    refine ⟨α, j α * g / d, hα, ?_, ?_⟩
    · field_simp [hd]
      rw [cube]
      ring
    · field_simp [hd]
      calc
        d ^ 3 = (j α) ^ 3 * g ^ 2 := cube
        _ = _ := by ring
  · rintro ⟨α, a, hα, ha, hd'⟩
    have equalScalars : (j α) ^ 6 = (j r) ^ 6 := by simpa using congrArg j hα
    rw [hd', ← ha, ← equalScalars]
    ring

/-- Under the lift equation, multiplication by a carries the source cubic to the
target cubic on function-field coordinates. -/
theorem sends_cubic {x R g a w : F} (hw : w ^ 3 = x * (1 - x))
    (hg : g * (x * (1 - x)) = R * (1 - R)) (ha : a ^ 3 = g) :
    (a * w) ^ 3 = R * (1 - R) := by
  rw [mul_pow, ha, hw, hg]

/-- Two lifts of the same generic map differ by a deck factor. Their first-differential
multipliers change by that same factor, leaving the sixth power unchanged. -/
theorem deck_ambiguity {a b α β : F} (ha : a ≠ 0) (cubes : b ^ 3 = a ^ 3)
    (mult : α * a ^ 2 = β * b ^ 2) :
    ∃ ζ : F, ζ ^ 3 = 1 ∧ b = ζ * a ∧ β = ζ * α := by
  refine ⟨b / a, ?_, ?_, ?_⟩
  · rw [div_pow, cubes, div_self (pow_ne_zero _ ha)]
  · field_simp
  · have cross : β * a ^ 3 = b * α * a ^ 2 := by
      calc
        β * a ^ 3 = b * (β * b ^ 2) := by rw [← cubes]; ring
        _ = b * (α * a ^ 2) := by rw [mult]
        _ = _ := by ring
    field_simp [ha]
    apply mul_right_cancel₀ (pow_ne_zero 2 ha)
    calc
      β * a * a ^ 2 = β * a ^ 3 := by ring
      _ = b * α * a ^ 2 := cross

/-- If a linear endomorphism commutes with the deck action, its translate
commutes precisely when the translation point is fixed. Apply this to the
additive group of the covering elliptic curve after the affine classification. -/
theorem affine_commutes {G : Type*} [AddCommGroup G] (φ ρ : G →+ G) (t : G)
    (linear : Function.Commute φ ρ) :
    Function.Commute (fun p => φ p + t) ρ ↔ ρ t = t := by
  constructor
  · intro affine
    simpa using (affine 0).symm
  · intro fixed p
    change φ (ρ p) + t = ρ (φ p + t)
    rw [map_add, linear p, fixed]

/-- For the twisted cubic m w³=x(1−x), reduction of the explicit degree-seven
formula on the second coordinate gives the twist scalar m² times w⁷. -/
theorem twist_seven {m w x : F} (curve : m * w ^ 3 = x * (1 - x)) :
    w * (x * (1 - x)) ^ 2 = m ^ 2 * w ^ 7 := by
  rw [← curve]
  ring

/-- The Eisenstein norm form rules out every integer degree congruent to 2 modulo 3. -/
theorem norm_mod_three (a b : Int) : (a ^ 2 - a*b + b ^ 2) % 3 ≠ 2 := by
  have expand : a ^ 2 - a*b + b ^ 2 = (a+b)*(a+b) + (-a*b)*3 := by ring
  rw [expand, Int.add_mul_emod_self_right, Int.mul_emod]
  have rem : (a+b)%3 = 0 ∨ (a+b)%3 = 1 ∨ (a+b)%3 = 2 := by omega
  rcases rem with h | h | h <;> rw [h] <;> decide

end AbsoluteShtuka.CubicLift
