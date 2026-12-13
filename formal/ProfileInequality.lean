import Mathlib.Data.Real.Sqrt
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Finite law consequences of the conditional two-sample inequality.
There is no arithmetic geometry assumption in the finite law calculations. -/

namespace AbsoluteShtuka.ProfileInequality

open Finset

variable {ι : Type*} [Fintype ι]

noncomputable def mean (w x : ι → ℝ) : ℝ := ∑ i, w i * x i

noncomputable def sample (w x : ι → ℝ) : ℝ :=
  ∑ i, w i * ∑ j, w j * max (x i) (x j)

theorem pointwise {x y : ℝ} (hx : 0 ≤ x) (hx' : x ≤ 1) (hy : 0 ≤ y) (hy' : y ≤ 1) :
    max x y ≤ x + y - x * y := by
  apply max_le
  · nlinarith
  · nlinarith

theorem two_draws (w x : ι → ℝ) (hw : ∀ i, 0 ≤ w i) (hw' : ∑ i, w i = 1)
    (hx : ∀ i, 0 ≤ x i) (hx' : ∀ i, x i ≤ 1) :
    sample w x ≤ 2 * mean w x - (mean w x)^2 := by
  have inner (i : ι) : ∑ j, w j * max (x i) (x j) ≤
      x i + mean w x - x i * mean w x := by
    calc
      _ ≤ ∑ j, (w j * x i + w j * x j - x i * (w j * x j)) := by
        apply sum_le_sum
        intro j _
        have h := mul_le_mul_of_nonneg_left
          (pointwise (hx i) (hx' i) (hx j) (hx' j)) (hw j)
        linarith
      _ = _ := by
        rw [sum_sub_distrib, sum_add_distrib, ← sum_mul, hw', one_mul, ← mul_sum]
        rfl
  calc
    _ ≤ ∑ i, (w i*x i + w i*mean w x - (w i*x i)*mean w x) := by
      apply sum_le_sum
      intro i _
      have h := mul_le_mul_of_nonneg_left (inner i) (hw i)
      linarith
    _ = _ := by
      rw [sum_sub_distrib, sum_add_distrib, ← sum_mul, ← sum_mul, hw']
      unfold mean
      ring

/-- If two samples together approach an upper bound, a fixed lower tail disappears. -/
theorem lower_tail (w x f : ι → ℝ) {t δ : ℝ}
    (hw : ∀ i, 0 ≤ w i) (hw' : ∑ i, w i = 1)
    (ht : ∀ i j, max (x i) (x j) ≤ t - δ * f i * f j) :
    sample w x ≤ t - δ * (mean w f)^2 := by
  have inner (i : ι) : ∑ j, w j * max (x i) (x j) ≤ t - δ * f i * mean w f := by
    calc
      _ ≤ ∑ j, (w j * t - (δ * f i) * (w j * f j)) := by
        apply sum_le_sum
        intro j _
        have h := mul_le_mul_of_nonneg_left (ht i j) (hw j)
        linarith
      _ = _ := by
        rw [sum_sub_distrib, ← sum_mul, hw', one_mul, ← mul_sum]
        rfl
  calc
    _ ≤ ∑ i, (w i * t - (w i * f i) * (δ * mean w f)) := by
      apply sum_le_sum
      intro i _
      have h := mul_le_mul_of_nonneg_left (inner i) (hw i)
      linarith
    _ = _ := by
      rw [sum_sub_distrib, ← sum_mul, ← sum_mul, hw']
      unfold mean
      ring

/-- The constant with a finite error. Apply two_draws to each of three laws. -/
theorem radical {a b c ε : ℝ}
    (h : 1-ε ≤ (2*a-a^2) + (2*b-b^2) + (2*c-c^2)) :
    3 - Real.sqrt (6+3*ε) ≤ a+b+c := by
  have hsq : (3 - (a+b+c))^2 ≤ 6+3*ε := by
    nlinarith [sq_nonneg (a-b), sq_nonneg (a-c), sq_nonneg (b-c)]
  have hr : 3 - (a+b+c) ≤ Real.sqrt (6+3*ε) := Real.le_sqrt_of_sq_le hsq
  linarith

end AbsoluteShtuka.ProfileInequality
