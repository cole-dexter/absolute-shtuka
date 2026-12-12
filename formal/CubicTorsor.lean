import Mathlib.Data.Int.Basic
import Mathlib.Data.Nat.Basic

/-! Exponents in two Laurent charts of a plane cubic.
Reducing the middle variable modulo the cubic gives j in {0,1,2}.
The statements check monomial degrees and denominator budgets only. -/

namespace AbsoluteShtuka.CubicTorsor

/-- Positive degree permits a denominator in at most one chart. -/
theorem positive_degree {i j k d : ℤ} (hj : j ≤ 2)
    (homogeneous : i + j + k = d) (hd : 0 < d) : 0 ≤ i ∨ 0 ≤ k := by
  omega

/-- The sole term with poles in both charts at degree zero is u₂²/(u₁u₃). -/
theorem zero_degree {i j k : ℤ} (hj : j ≤ 2) (homogeneous : i + j + k = 0) :
    (i < 0 ∧ k < 0) ↔ (i = -1 ∧ j = 2 ∧ k = -1) := by
  omega

/-- For p = 3b+2 the first cubic power at or above 2p overshoots by two.
The preceding power falls short by exactly one. -/
theorem inert_exponents {p b : ℕ} (hp : p = 3 * b + 2) :
    3 * (2 * b + 1) = 2 * p - 1 ∧ 3 * (2 * b + 2) = 2 * p + 2 := by
  omega

/-- For p = 3b+1 the overshoot is one. -/
theorem split_exponent {p b : ℕ} (hp : p = 3 * b + 1) :
    3 * (2 * b + 1) = 2 * p + 1 := by
  omega

variable {p M d s t : ℕ}

/-- The two remainders are at most 2p−1 each. A positive degree rules
out losing two complete groups of size 2p. -/
theorem floor_budget (hp : 3 < p) (hd : 1 ≤ d)
    (available : 2 * p * M + d - 2 ≤ s + t) :
    M - 1 ≤ s / (2 * p) + t / (2 * p) := by
  have h : 0 < 2 * p := by omega
  have hs := Nat.mod_add_div s (2 * p)
  have ht := Nat.mod_add_div t (2 * p)
  have rs := Nat.mod_lt s h
  have rt := Nat.mod_lt t h
  apply Nat.sub_le_iff_le_add.mpr
  apply Nat.le_of_not_lt
  intro bad
  have enough : s / (2 * p) + t / (2 * p) + 2 ≤ M := bad
  have lower := Nat.mul_le_mul_left (2 * p) enough
  rw [Nat.mul_add, Nat.mul_add] at lower
  omega

/-- Allocate denominator powers greedily to the first chart and charge
only what remains to the second. This also works at M = 0 and M = 1. -/
theorem split_budget (hp : 3 < p) (hd : 1 ≤ d)
    (available : 2 * p * M + d - 2 ≤ s + t) {m : ℕ} (hm : m ≤ M - 1) :
    ∃ a b : ℕ, m = a + b ∧ 2 * p * a ≤ s ∧ 2 * p * b ≤ t := by
  have budget := Nat.le_trans hm (floor_budget hp hd available)
  let a := min m (s / (2 * p))
  have ha : a ≤ s / (2 * p) := Nat.min_le_right _ _
  have hb : m - a ≤ t / (2 * p) := by
    apply Nat.sub_le_iff_le_add.mpr
    unfold a
    rw [Nat.min_def]
    split
    · exact Nat.le_add_left _ _
    · rw [Nat.add_comm]
      exact budget
  refine ⟨a, m - a, (Nat.add_sub_of_le (Nat.min_le_left _ _)).symm, ?_, ?_⟩
  · exact Nat.le_trans (Nat.mul_le_mul_left _ ha) (Nat.mul_div_le _ _)
  · exact Nat.le_trans (Nat.mul_le_mul_left _ hb) (Nat.mul_div_le _ _)

end AbsoluteShtuka.CubicTorsor
