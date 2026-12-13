import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.Ring

/-! Projective chart invariants for an ordered five-point orbit. This checks
the algebra after the chord and shift-flag arguments, not their geometry. -/

namespace AbsoluteShtuka.OrderedTensor

variable {K : Type*} [Field K]

/-- The residual projectivity rescales the first pencil of lines. -/
theorem first_pencil {x t : K} (hx : x ≠ 0) (ht : t ≠ 0) :
    1 - 1 / (t*x / (1+(t-1)*x)) = (1 - 1/x)/t := by
  field_simp
  ring

theorem second_pencil {x t : K} (y b : K) (hx : x ≠ 0) (ht : t ≠ 0)
    (h : 1+(t-1)*x ≠ 0) :
    (b*y / (1+(t-1)*x)) / (t*x / (1+(t-1)*x)) = b/t*(y/x) := by
  field_simp

/-- Remove the line through P and 2P. -/
theorem chord_residues {u v w r s : K}
    (h₃ : v = -1-(u-1)*r) (h₄ : w = -1-(v-1)*s) :
    v-1-(u-1)*r = 2*v ∧ w-1-(u-1)*(r*s) = 2*(s-1) := by
  constructor
  · linear_combination -h₃
  · linear_combination h₄ - s * h₃

theorem third_ordinate {A B r s u v : K} (hB : B ≠ 0)
    (h : A+B = r) (hb : B*(r-1) = -(r^3)*s)
    (h₂ : u = -1-A/B) (h₃ : v = -1-(u-1)*r) :
    v*r*s = (r-1)*(r*s-1) := by
  rw [h₃, h₂, show A = r-B by linear_combination h]
  field_simp
  linear_combination hb

/-- The inversion avoids choosing an origin for the pencil of lines. -/
theorem invert {C D r s : K} (hC : C ≠ 0) (he : D-C+1 ≠ 0)
    (hc : C*s*(r-1) = r*s-1)
    (hd : D*(r*s-1) = r*s*(C-1)) :
    let m := D/(D-C+1)
    m = r*s ∧ m-(m-1)/C = s := by
  have hm : D/(D-C+1) = r*s := by
    rw [div_eq_iff he]
    linear_combination -hd
  dsimp
  rw [hm]
  refine ⟨rfl, ?_⟩
  field_simp
  linear_combination hc

end AbsoluteShtuka.OrderedTensor
