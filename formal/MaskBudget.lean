import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Linarith

/-! A finite budget for masks on labels of geometrically increasing height.
The individual label inequalities and the total mask bound are inputs. -/

namespace AbsoluteShtuka.MaskBudget

open Finset

variable {N : ℕ} {H s t : ℕ → ℝ}

/-- Cost through the first k labels, normalized by the last height. -/
noncomputable def cost (H s : ℕ → ℝ) : ℕ → ℝ
  | 0 => 0
  | i + 1 => (∑ j ∈ range (i + 1), s j * H j) / H i

/-- Doubling the height cuts the old contribution at least in half. -/
theorem cost_step (pos : ∀ i < N, 0 < H i)
    (doubling : ∀ i, i + 1 < N → 2 * H i ≤ H (i + 1))
    (nonneg : ∀ i < N, 0 ≤ s i) {i : ℕ} (hi : i < N) :
    2 * cost H s (i + 1) ≤ cost H s i + 2 * s i := by
  cases i with
  | zero =>
    simp [cost, mul_div_cancel_right₀ _ (pos 0 hi).ne']
  | succ i =>
    have hsum : 0 ≤ ∑ j ∈ range (i + 1), s j * H j := by
      apply sum_nonneg
      intro j hj
      have hj' := (mem_range.mp hj).trans hi
      exact mul_nonneg (nonneg j hj') (pos j hj').le
    have half : 2 * ((∑ j ∈ range (i + 1), s j * H j) / H (i + 1)) ≤
        (∑ j ∈ range (i + 1), s j * H j) / H i := by
      rw [← mul_div_assoc, div_le_div_iff₀ (pos _ hi) (pos i (by omega))]
      linarith [mul_le_mul_of_nonneg_left (doubling i hi) hsum]
    rw [cost, cost, sum_range_succ (n := i + 1), add_div,
        mul_div_cancel_right₀ _ (pos _ hi).ne']
    linarith

/-- The final cost is the remainder in the finite geometric estimate. -/
theorem amortize (pos : ∀ i < N, 0 < H i)
    (doubling : ∀ i, i + 1 < N → 2 * H i ≤ H (i + 1))
    (nonneg : ∀ i < N, 0 ≤ s i) :
    (∑ i ∈ range N, cost H s (i + 1)) + cost H s N ≤ 2 * ∑ i ∈ range N, s i := by
  induction N with
  | zero => simp [cost]
  | succ n ih =>
    have old := ih (fun i hi => pos i (by omega)) (fun i hi => doubling i (by omega))
      (fun i hi => nonneg i (by omega))
    have step := cost_step pos doubling nonneg (Nat.lt_succ_self n)
    rw [sum_range_succ, sum_range_succ]
    linarith

theorem geometric_sum (pos : ∀ i < N, 0 < H i)
    (doubling : ∀ i, i + 1 < N → 2 * H i ≤ H (i + 1))
    (nonneg : ∀ i < N, 0 ≤ s i) :
    (∑ i ∈ range N, (∑ j ∈ range (i + 1), s j * H j) / H i) ≤ 2 * ∑ i ∈ range N, s i := by
  have last : 0 ≤ cost H s N := by
    cases N with
    | zero => simp [cost]
    | succ n =>
      rw [cost]
      apply div_nonneg _ (pos n (Nat.lt_succ_self n)).le
      exact sum_nonneg fun i hi => mul_nonneg (nonneg i (mem_range.mp hi))
        (pos i (mem_range.mp hi)).le
  exact (le_add_of_nonneg_right last).trans (amortize pos doubling nonneg)

/-- Summing the normalized inequalities bounds the number of labels.
No assumption on the sign of t is necessary. -/
theorem mask_budget {L P r d ε ζ : ℝ} (hz : 0 < ζ)
    (pos : ∀ i < N, 0 < H i)
    (doubling : ∀ i, i + 1 < N → 2 * H i ≤ H (i + 1))
    (nonneg : ∀ i < N, 0 ≤ s i)
    (budget : ∑ i ∈ range N, s i ≤ L * P * r)
    (targets : ∀ i < N, (1 - ε) * P * d ≤ t i)
    (labels : ∀ i < N,
      ζ / 2 * t i * H i ≤ 7 / 2 * ∑ j ∈ range (i + 1), s j * H j) :
    ζ * N * (1 - ε) * P * d ≤ 14 * L * P * r := by
  have total : (∑ _i ∈ range N, ζ * ((1 - ε) * P * d)) ≤
      ∑ i ∈ range N, 7 * ((∑ j ∈ range (i + 1), s j * H j) / H i) := by
    apply sum_le_sum
    intro i hi
    have hi' := mem_range.mp hi
    rw [← mul_div_assoc, le_div_iff₀ (pos i hi')]
    have lower := mul_le_mul_of_nonneg_right
      (mul_le_mul_of_nonneg_left (targets i hi') hz.le) (pos i hi').le
    linarith [labels i hi']
  rw [sum_const, card_range, nsmul_eq_mul, ← mul_sum] at total
  linarith [geometric_sum pos doubling nonneg]

end AbsoluteShtuka.MaskBudget
