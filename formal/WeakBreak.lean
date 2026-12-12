import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Algebra.Order.Group.Abs
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Numerical deductions for the Kummer extension in DISCRIMINANT-TOWER.md.
The character counts, their conductors and the local different formulas
are arithmetic inputs. The sums are finite and the weights arbitrary. -/

namespace AbsoluteShtuka.WeakBreak

open Finset

variable {K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

/-- The relative different at level one from the two towers. -/
theorem first_level (b : K) (hb : 1 < b) :
    (1 + (b - 2) / (b * (b - 1))) - (b - 2) / (b - 1) = 2 / b := by
  have hn := ne_of_gt (sub_pos.mpr hb)
  have bp := zero_lt_one.trans hb
  field_simp
  ring

/-- Recover the upper jump of the new summand from the permutation
conductor equation at levels j and j+1. -/
theorem upper_break (b β : K) (j : ℕ) (hb : 1 < b)
    (h : (j+1 : ℕ) * b^(j+1) - j * b^j = (b^(j+1) - b^j) * (1 + β)) :
    β = (j : K) + 1 / (b - 1) := by
  have bp := zero_lt_one.trans hb
  have hn := ne_of_gt (sub_pos.mpr hb)
  have he : b^(j+1) - b^j ≠ 0 := by
    rw [pow_succ, ← mul_sub_one]
    exact mul_ne_zero (pow_ne_zero _ bp.ne') hn
  apply add_left_cancel (a := (1 : K))
  apply mul_left_cancel₀ he
  rw [← h, Nat.cast_succ, pow_succ]
  field_simp
  ring

/-- Integrate the torsion indices up to that upper jump and add one.
The input intervals have unit length up to j and length β-j at the end. -/
theorem relative_conductor (b β : K) (j : ℕ) (hb : 1 < b)
    (h : β = (j : K) + 1 / (b - 1)) :
    1 + (∑ i ∈ range j, (b^(i+1) - b^i)) + (b^(j+1) - b^j) * (β-j) = 2 * b^j := by
  have hn := ne_of_gt (sub_pos.mpr hb)
  have he : 1 + (∑ i ∈ range j, (b^(i+1) - b^i)) = b^j := by
    clear h
    induction j with
    | zero => simp
    | succ j ih => rw [sum_range_succ, ← add_assoc, ih]; ring
  rw [he, h, pow_succ]
  field_simp
  ring

/-- Assume b^(i+1)-b^i characters with conductor exponent 2 b^i. -/
def conductorSum (b : K) (d : ℕ) :=
  ∑ i ∈ range d, (b^(i+1) - b^i) * (2 * b^i)

theorem conductor_formula (b : K) (d : ℕ) (hb : 1 < b) :
    conductorSum b d = 2 * (b^(2*d) - 1) / (b+1) := by
  have hp : 0 < b+1 := by linarith
  induction d with
  | zero => simp [conductorSum]
  | succ d ih =>
    unfold conductorSum at *
    rw [sum_range_succ, ih, Nat.mul_succ, pow_add, pow_mul, pow_succ]
    field_simp
    ring

/-- Normalize by the relative degree b^d and the torsion ramification
index (b-1)b^m, where m=a-1 for torsion level a≥1. -/
def relative (b : K) (d m : ℕ) :=
  conductorSum b d / (b^d * ((b-1) * b^m))

theorem relative_formula (b : K) (d m : ℕ) (hb : 1 < b) :
    relative b d m = 2 * (b^(2*d) - 1) / ((b^2-1) * b^(m+d)) := by
  have bp := zero_lt_one.trans hb
  have hn := ne_of_gt (sub_pos.mpr hb)
  have hp : 0 < b+1 := by linarith
  unfold relative
  rw [conductor_formula b d hb, pow_add, show b^2-1 = (b-1)*(b+1) by ring]
  field_simp

omit [LinearOrder K] [IsStrictOrderedRing K] in
theorem weak_different (b : K) : conductorSum b 1 = 2 * (b-1) := by
  simp [conductorSum, mul_comm]

theorem weak_relative (b : K) (k : ℕ) (hb : 1 < b) :
    relative b 1 k = 2 / b^(k+1) := by
  have bp := zero_lt_one.trans hb
  have hn := ne_of_gt (sub_pos.mpr hb)
  unfold relative
  rw [weak_different, pow_succ b k]
  field_simp

/-- Point and normal costs at level a = j+1+s, where d=j+1≥1. -/
def point (b : K) (j s : ℕ) : K :=
  (j+1+s : ℕ) - 2 * (1 - 1 / b^s) / (b-1)

def normal (b : K) (j s : ℕ) : K :=
  (j+1+s : ℕ) - 1 / (b-1) + relative b (j+1) (j+s)

theorem weak_gap (b : K) (k : ℕ) (hb : 1 < b) :
    normal b 0 k - point b 0 k = (1 - 2 / b^(k+1)) / (b-1) := by
  have bp := zero_lt_one.trans hb
  have hn := ne_of_gt (sub_pos.mpr hb)
  unfold normal point
  rw [Nat.zero_add k, weak_relative b k hb, pow_succ]
  field_simp
  ring

def correction (b : K) (j : ℕ) := 2 * (1 + 1 / b^(2*j+1)) / (b+1)

theorem normal_gap (b : K) (j s : ℕ) (hb : 1 < b) :
    normal b j s - point b j s = (1 - correction b j / b^s) / (b-1) := by
  have bp := zero_lt_one.trans hb
  have hn := ne_of_gt (sub_pos.mpr hb)
  have hp : 0 < b+1 := by linarith
  unfold normal point correction
  rw [relative_formula _ _ _ hb, show b^2-1 = (b-1)*(b+1) by ring,
    show j+s+(j+1) = 2*j+1+s by omega, Nat.mul_succ, pow_add b (2*j+1),
    pow_add b (2*j), pow_add b (2*j)]
  field_simp
  ring


theorem correction_bounds (b : K) (j : ℕ) (hb : 7 ≤ b) :
    0 ≤ correction b j ∧ correction b j ≤ 2/7 := by
  have hb' : 1 < b := by linarith
  have bp := zero_lt_one.trans hb'
  have hp : 0 < b+1 := by linarith
  have h : b ≤ b^(2*j+1) := le_self_pow₀ hb'.le (Nat.succ_ne_zero _)
  have h1 : 1 / b^(2*j+1) ≤ 1 / b := (div_le_div_iff₀ (bp.trans_le h) bp).mpr (by linarith)
  unfold correction
  constructor
  · have h0 := one_div_pos.mpr (bp.trans_le h)
    exact div_nonneg (by linarith) hp.le
  · apply le_trans (b := 2 / b)
    · rw [div_le_iff₀ hp]
      calc
        _ ≤ 2 * (1 + 1 / b) := by linarith
        _ = 2 / b * (b+1) := by field_simp
    · exact (div_le_iff₀ bp).mpr (by linarith)

/-- Uniform in the number of levels of each kind. -/
theorem gap_bounds (b : K) (j s : ℕ) (hb : 7 ≤ b) :
    5/7 * (1 / (b-1)) ≤ normal b j s - point b j s ∧
    normal b j s - point b j s ≤ 1 / (b-1) := by
  have hb' : 1 < b := by linarith
  have hn := sub_pos.mpr hb'
  have hs : 1 ≤ b^s := one_le_pow₀ hb'.le
  have sp := zero_lt_one.trans_le hs
  obtain ⟨h0, h1⟩ := correction_bounds b j hb
  have hc := div_nonneg h0 sp.le
  have hu : correction b j / b^s ≤ 2/7 :=
    (div_le_iff₀ sp).mpr (by linarith)
  rw [normal_gap b j s hb', ← mul_div_assoc, mul_one]
  constructor <;> exact (div_le_div_iff_of_pos_right hn).mpr (by linarith)

/-- Even the absolute deviation of the normal cost from a is
controlled by the increase in cost from taking the normal closure. -/
theorem cost_deviation (b : K) (j s : ℕ) (hb : 7 ≤ b) :
    |normal b j s - (j+1+s : ℕ)| ≤ normal b j s - point b j s := by
  have hb' : 1 < b := by linarith
  have hn := sub_pos.mpr hb'
  have hs : 1 ≤ b^s := one_le_pow₀ hb'.le
  have sp := zero_lt_one.trans_le hs
  have h1 : correction b j ≤ 1 := by linarith [(correction_bounds b j hb).2]
  have hc := (div_le_div_iff_of_pos_right sp).mpr h1
  have hi : 1 / b^s ≤ 1 := (div_le_iff₀ sp).mpr (by linarith)
  have hi' : 0 ≤ (1 - 1 / b^s) / (b-1) :=
    div_nonneg (sub_nonneg.mpr hi) hn.le
  have hu : (1 - 1 / b^s) / (b-1) ≤ normal b j s - point b j s := by
    rw [normal_gap b j s hb']
    exact (div_le_div_iff_of_pos_right hn).mpr (by linarith)
  unfold point at *
  rw [mul_div_assoc] at hu ⊢
  rw [abs_le]
  constructor <;> linarith


/-- Finite-sum version with arbitrary nonnegative weights. For example
one may take w = log p at each prime of a fixed rank. -/
theorem weighted_comparison {ι : Type*} (S : Finset ι) (b w : ι → K) (j s : ι → ℕ)
    (hb : ∀ i ∈ S, 7 ≤ b i) (hw : ∀ i ∈ S, 0 ≤ w i) :
    let N := ∑ i ∈ S, normal (b i) (j i) (s i) * w i
    let P := ∑ i ∈ S, point (b i) (j i) (s i) * w i
    let W := ∑ i ∈ S, (j i + 1 + s i : ℕ) * w i
    let C := ∑ i ∈ S, w i / (b i - 1)
    5/7 * C ≤ N - P ∧ N - P ≤ C ∧ |N - W| ≤ N - P := by
  dsimp only
  rw [← sum_sub_distrib, ← sum_sub_distrib, mul_sum]
  refine ⟨?_, ?_, ?_⟩
  · apply sum_le_sum
    intro i hi
    rw [← sub_mul, ← mul_one_div (w i), mul_comm (w i), ← mul_assoc]
    exact mul_le_mul_of_nonneg_right (gap_bounds _ _ _ (hb i hi)).1 (hw i hi)
  · apply sum_le_sum
    intro i hi
    rw [← sub_mul, ← mul_one_div (w i), mul_comm (w i)]
    exact mul_le_mul_of_nonneg_right (gap_bounds _ _ _ (hb i hi)).2 (hw i hi)
  · apply le_trans (abs_sum_le_sum_abs _ _)
    apply sum_le_sum
    intro i hi
    rw [← sub_mul, ← sub_mul, abs_le, ← neg_mul]
    obtain ⟨hl, hr⟩ := abs_le.mp (cost_deviation (b i) (j i) (s i) (hb i hi))
    exact ⟨mul_le_mul_of_nonneg_right hl (hw i hi), mul_le_mul_of_nonneg_right hr (hw i hi)⟩

end AbsoluteShtuka.WeakBreak
