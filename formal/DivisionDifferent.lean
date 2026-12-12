import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Arithmetic of the local different formula in DIVISION-DISCRIMINANT.md.
The torsion multiplicities and different at each order are geometric inputs. -/

namespace AbsoluteShtuka.DivisionDifferent

open Finset

variable {K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

/-- The zero offset costs d. There are b^(j+1) - b^j offsets of order p^(j+1). -/
def total (b d : K) (k : ℕ) : K :=
  d + ∑ j ∈ range k, (b^(j+1) - b^j) * (d + (j+1 : ℕ) - 1/(b-1))

theorem total_formula (b d : K) (k : ℕ) (hb : 1 < b) :
    total b d k = b^k * (d + k) - 2 * (b^k - 1)/(b-1) := by
  have hn : b-1 ≠ 0 := ne_of_gt (sub_pos.mpr hb)
  induction k with
  | zero => simp [total]
  | succ k ih =>
    unfold total at *
    rw [sum_range_succ, ← add_assoc, ih, pow_succ, Nat.cast_succ]
    field_simp
    ring

/-- Mean over the b^k offsets minus the cheapest choice. -/
def gap (b : K) (k : ℕ) := (k : K) - 2 * (1 - 1/b^k)/(b-1)

theorem mean_formula (b d : K) (k : ℕ) (hb : 1 < b) :
    total b d k / b^k = d + gap b k := by
  have hn : b-1 ≠ 0 := ne_of_gt (sub_pos.mpr hb)
  have bp : 0 < b := zero_lt_one.trans hb
  rw [total_formula b d k hb]
  unfold gap
  field_simp
  ring

theorem gap_step (b : K) (k : ℕ) (hb : 1 < b) :
    gap b (k+1) = gap b k + (1 - 2 / b^(k+1)) := by
  have hn : b-1 ≠ 0 := ne_of_gt (sub_pos.mpr hb)
  have bp : 0 < b := zero_lt_one.trans hb
  unfold gap
  rw [Nat.cast_succ, pow_succ]
  field_simp
  ring

theorem gap_bounds (b : K) (k : ℕ) (hb : 7 ≤ b) :
    (5/7 : K) * k ≤ gap b k ∧ gap b k ≤ k := by
  have hb' : 1 < b := by linarith
  induction k with
  | zero => simp [gap]
  | succ k ih =>
    have h : (7 : K) ≤ b^(k+1) := hb.trans (le_self_pow₀ hb'.le (Nat.succ_ne_zero k))
    have hp : (0 : K) < b^(k+1) := by linarith
    have upper : 2 / b^(k+1) ≤ (2/7 : K) := (div_le_iff₀ hp).mpr (by linarith)
    have lower : (0 : K) ≤ 2 / b^(k+1) := div_nonneg (by norm_num) hp.le
    rw [gap_step b k hb', Nat.cast_succ]
    constructor <;> linarith [ih.1, ih.2]

theorem weighted_bounds {ι : Type*} (s : Finset ι) (b w : ι → K) (k : ι → ℕ)
    (hb : ∀ i ∈ s, 7 ≤ b i) (hw : ∀ i ∈ s, 0 ≤ w i) :
    (5/7 : K) * (∑ i ∈ s, k i * w i) ≤ ∑ i ∈ s, gap (b i) (k i) * w i ∧
    (∑ i ∈ s, gap (b i) (k i) * w i) ≤ ∑ i ∈ s, k i * w i := by
  rw [Finset.mul_sum]
  constructor
  · apply sum_le_sum
    intro i hi
    rw [← mul_assoc]
    exact mul_le_mul_of_nonneg_right (gap_bounds _ _ (hb i hi)).1 (hw i hi)
  · exact sum_le_sum fun i hi =>
      mul_le_mul_of_nonneg_right (gap_bounds _ _ (hb i hi)).2 (hw i hi)

end AbsoluteShtuka.DivisionDifferent
