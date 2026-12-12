import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! FILTERED-MARK.md. The affine conductor breaks and the high
Herbrand comparison are hypotheses, not local field constructions. -/

namespace AbsoluteShtuka.FilteredMark

open Finset

/-- A certified finite truncation agrees through any intermediate field. -/
theorem compatible (k q first second : ℕ)
    (left : (k < q → first = k) ∧ (q ≤ k → q ≤ first))
    (right : (k < q → second = k) ∧ (q ≤ k → q ≤ second)) :
    min q first = min q second ∧ min q first = min q k := by
  rcases lt_or_ge k q with h | h
  · rw [left.1 h, right.1 h]; exact ⟨rfl, rfl⟩
  · rw [min_eq_left (left.2 h), min_eq_left (right.2 h), min_eq_left h]
    exact ⟨rfl, rfl⟩

variable {K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

omit [LinearOrder K] [IsStrictOrderedRing K] in
theorem change_of_parameter (e a b b' u : K) :
    a * (e * (u-b) - e * (b'-b)) = (a*e) * (u-b') := by ring

/-- The short initial interval is shortened by 1/(B-1).
The numerator is in upper index units of the larger field. -/
def area (B e : K) (k : ℕ) : K :=
  ((∑ i ∈ range k, e * (1 - 1/B^(i+1))) -
    e / (B-1) * (1 - 1/B^k)) / e

theorem geometric (B : K) (k : ℕ) (hB : 1 < B) :
    ∑ i ∈ range k, (1/B^(i+1)) = (1 - 1/B^k)/(B-1) := by
  have hn : B-1 ≠ 0 := ne_of_gt (sub_pos.mpr hB)
  have bp : 0 < B := zero_lt_one.trans hB
  induction k with
  | zero => simp
  | succ k ih =>
    rw [sum_range_succ, ih, pow_succ]
    field_simp
    ring

theorem area_equals_gap (B e : K) (k : ℕ) (hB : 1 < B) (he : 0 < e) :
    area B e k = (k : K) - 2*(1-1/B^k)/(B-1) := by
  unfold area
  rw [← mul_sum, sum_sub_distrib, geometric B k hB]
  simp only [sum_const, card_range, nsmul_eq_mul, mul_one]
  have hn : B-1 ≠ 0 := ne_of_gt (sub_pos.mpr hB)
  have bp : 0 < B := zero_lt_one.trans hB
  field_simp
  ring

theorem area_absolute (B e f : K) (k : ℕ) (hB : 1 < B)
    (he : 0 < e) (hf : 0 < f) : area B e k = area B f k := by
  rw [area_equals_gap B e k hB he, area_equals_gap B f k hB hf]

end AbsoluteShtuka.FilteredMark
