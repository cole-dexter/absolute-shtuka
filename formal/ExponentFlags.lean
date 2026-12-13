import Mathlib.Data.Real.Sqrt
import Mathlib.Algebra.Order.BigOperators.Ring.Finset
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Finite versions of both Cauchy estimates, and the margin calculation.
No assumption about the tensor comparison enters these statements. -/

namespace AbsoluteShtuka.ExponentFlags

open Finset

variable {ι : Type*} [Fintype ι]

theorem weightedCS (w f g : ι → ℝ) (hw : ∀ i, 0 ≤ w i) :
    (∑ i, w i * f i * g i)^2 ≤ (∑ i, w i * f i^2) * ∑ i, w i * g i^2 := by
  exact sum_sq_le_sum_mul_sum_of_sq_eq_mul univ
    (fun i _ => mul_nonneg (hw i) (sq_nonneg (f i)))
    (fun i _ => mul_nonneg (hw i) (sq_nonneg (g i))) (fun i _ => by ring)

/-- Mass captured by a tail, for a random variable of mean one. -/
theorem tail (w z f : ι → ℝ) (r : ℝ) (hw : ∀ i, 0 ≤ w i)
    (h1 : ∑ i, w i = 1) (hz : ∑ i, w i * z i = 1)
    (hf : ∀ i, f i ^ 2 = f i) (hr : ∑ i, w i * f i = r) :
    ((∑ i, w i * z i * f i) - r)^2 ≤ (∑ i, w i * (z i - 1)^2) * (r*(1-r)) := by
  have cov : ∑ i, w i * (z i-1) * (f i-r) = (∑ i, w i * z i * f i) - r := by
    calc
      _ = ∑ i, (w i * z i * f i - w i * z i * r - w i * f i + w i * r) :=
        sum_congr rfl (fun i _ => by ring)
      _ = _ := by
        rw [sum_add_distrib, sum_sub_distrib, sum_sub_distrib, ← sum_mul, ← sum_mul,
            hz, h1, hr]
        ring
  have var : ∑ i, w i * (f i-r)^2 = r*(1-r) := by
    calc
      _ = ∑ i, (w i * f i - w i * f i * (2*r) + w i * r^2) := by
        apply sum_congr rfl
        intro i _
        calc
          _ = w i * (f i^2) - w i * f i * (2*r) + w i * r^2 := by ring
          _ = _ := by rw [hf i]
      _ = _ := by
        rw [sum_add_distrib, sum_sub_distrib, ← sum_mul, ← sum_mul, hr, h1]
        ring
  have h := weightedCS w (fun i => z i-1) (fun i => f i-r) hw
  rwa [cov, var] at h

/-- The bound is uniform in the number of exponents, as long as their
reciprocals have bounded sum of squares. -/
theorem aggregate (c r x : ι → ℝ) {V B : ℝ}
    (hV : 0 ≤ V) (hr : ∑ i, r i ≤ 1)
    (hc : ∀ i, (c i-r i)^2 ≤ V * (r i*(1-r i)))
    (hx : ∑ i, x i ^ 2 ≤ B) :
    (∑ i, c i * x i) - (∑ i, r i * x i) ≤ Real.sqrt (V*B) := by
  have h : ∑ i, (c i-r i)^2 ≤ V := by
    calc
      _ ≤ ∑ i, V*r i := by
        apply sum_le_sum
        intro i _
        exact (hc i).trans (mul_le_mul_of_nonneg_left (by nlinarith [sq_nonneg (r i)]) hV)
      _ ≤ V := by rw [← mul_sum]; exact mul_le_of_le_one_right hV hr
  have hcs := sum_mul_sq_le_sq_mul_sq univ (fun i => c i-r i) x
  simp_rw [sub_mul, sum_sub_distrib] at hcs
  apply Real.le_sqrt_of_sq_le
  exact hcs.trans (mul_le_mul h hx (sum_nonneg fun _ _ => sq_nonneg _) hV)

/-- Positive degree slack and power savings follow from the same deficit. -/
theorem budget (b a I T Δ : ℝ) (gap : Δ = (b-2)*a - (I+T)) :
    let d := b-(b-2)*a+I+Δ/3
    d-2*a-b*(1-a)-I = Δ/3 ∧ b-T-d = 2*Δ/3 := by
  dsimp
  constructor <;> linarith

/-- Taking a sequence of fixed-length estimates suffices. -/
theorem limiting (target lower : ℝ) (h : ∀ ε : ℝ, 0 < ε → target-ε ≤ lower) :
    target ≤ lower := by
  by_contra! hlt
  have hhalf := h ((target-lower)/2) (by linarith)
  linarith

end AbsoluteShtuka.ExponentFlags
