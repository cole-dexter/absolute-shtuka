import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! Scalar evaluations of a sixth tensor power on the three-punctured parameter line. -/

namespace AbsoluteShtuka.SymmetricForm

variable {K : Type*} [Field K]

/-- Value on six copies of the tangent v, in the affine coordinate x. -/
def evaluate (x v : K) : K := v ^ 6 / (x ^ 4 * (1 - x) ^ 4)

theorem logarithmic_expression {x : K} (v : K) (hx : x ≠ 0) (hx1 : x ≠ 1) :
    x ^ 2 * (1 - x) ^ 2 * (v / (x * (1 - x))) ^ 6 = evaluate x v := by
  have h1x : 1 - x ≠ 0 := sub_ne_zero.mpr (Ne.symm hx1)
  unfold evaluate
  field_simp [hx, h1x]

/-- The derivative of x ↦ 1−x takes v to −v. -/
theorem reflection (x v : K) : evaluate (1 - x) (-v) = evaluate x v := by
  unfold evaluate
  rw [sub_sub_cancel, mul_comm ((1 - x) ^ 4)]
  congr 1
  ring

/-- The derivative of x ↦ 1/x takes v to −v/x² on the punctured line. -/
theorem inversion {x : K} (v : K) (hx : x ≠ 0) (hx1 : x ≠ 1) :
    evaluate (1 / x) (-v / x ^ 2) = evaluate x v := by
  have h1x : 1 - x ≠ 0 := sub_ne_zero.mpr (Ne.symm hx1)
  have hxsub : x - 1 ≠ 0 := sub_ne_zero.mpr hx1
  have hrewrite : 1 - 1 / x = (x - 1) / x := by field_simp
  unfold evaluate
  rw [hrewrite]
  field_simp [hx, h1x, hxsub]
  ring

/-- Substitution of x=a/c and the one-count tangent ab/(cR), with a+b=c. -/
theorem triple_evaluation {a b c R : K} (sum : a + b = c)
    (ha : a ≠ 0) (hb : b ≠ 0) (hc : c ≠ 0) (hR : R ≠ 0) :
    evaluate (a / c) (a * b / (c * R)) = (a * b * c) ^ 2 / R ^ 6 := by
  have remaining : 1 - a / c = b / c := by
    field_simp [hc]
    rw [← sum]
    ring
  unfold evaluate
  rw [remaining]
  field_simp [ha, hb, hc, hR]

end AbsoluteShtuka.SymmetricForm
