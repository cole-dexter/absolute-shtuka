import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! DIAGONAL-FROBENIUS.md (1) and (5). Inputs are the three local
valuation rules, cardinality of the geometric fiber, and the sum of the
root valuations from the constant term. Depths are divided by three. -/

namespace AbsoluteShtuka.InverseBranch
open Finset

variable {K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

structure Step (B x y : K) : Prop where
  pos : 0 < x
  small : (B-1)*x < 1 → y = B*x
  large : 1 < (B-1)*x → y = x+1
  collision : (B-1)*x = 1 → x+1 ≤ y

theorem rational_charge {B x y : K} (hB : 7 ≤ B) (hx : 1/3 ≤ x)
    (step : Step B x y) : y-x = 1 := by
  have h : 1 < (B-1)*x := by nlinarith [step.pos]
  linarith [step.large h]

theorem depth_one {B x : K} (hB : 7 ≤ B) (step : Step B x 1) : x = 1/B := by
  have h : 0 < B := by linarith
  rcases lt_trichotomy ((B-1)*x) 1 with h₁ | h₁ | h₁
  · exact (eq_div_iff h.ne').mpr (by linarith [step.small h₁])
  · linarith [step.pos, step.collision h₁]
  · linarith [step.pos, step.large h₁]

theorem depth_many {B x m : K} (hB : 7 ≤ B) (hm : 2 ≤ m)
    (step : Step B x m) : x = 1/(B-1) ∨ x = m-1 := by
  have h : 0 < B-1 := by linarith
  rcases lt_trichotomy ((B-1)*x) 1 with h₁ | h₁ | h₁
  · have hx : x < 1 := by nlinarith [step.pos]
    linarith [step.small h₁]
  · left
    exact (eq_div_iff h.ne').mpr (by linarith)
  · right
    linarith [step.large h₁]

theorem separated {B m : K} (hB : 7 ≤ B) (hm : 2 ≤ m) :
    1/(B-1) < m-1 := by
  have h : 0 < B-1 := by linarith
  exact (div_lt_iff₀ h).mpr (by nlinarith)

/-- There is exactly one large branch, without choosing a root ordering. -/
theorem unique_branch {ι : Type*} (s : Finset ι) (x : ι → K)
    {B m : K} (hB : 7 ≤ B) (hm : 2 ≤ m) (hc : (s.card : K) = B)
    (total : ∑ i ∈ s, x i = m) (steps : ∀ i ∈ s, Step B (x i) m) :
    (s.filter fun i => x i = m-1).card = 1 := by
  let a := 1/(B-1)
  let b := m-1
  have hne : b-a ≠ 0 := ne_of_gt (sub_pos.mpr (separated hB hm))
  have excess : ∑ i ∈ s, (x i-a) = b-a := by
    rw [sum_sub_distrib, total, sum_const, nsmul_eq_mul, hc]
    have h : B-1 ≠ 0 := by linarith
    dsimp [a, b]
    field_simp
    ring
  let u := s.filter fun i => x i = b
  have hu : (u.card : K) * (b-a) = 1 * (b-a) := by
    rw [one_mul, ← excess, ← nsmul_eq_mul, ← sum_const]
    unfold u
    rw [sum_filter]
    apply sum_congr rfl
    intro i hi
    split
    · next h => rw [h, excess]
    · next h =>
        have ha : x i = a := (depth_many hB hm (steps i hi)).resolve_right h
        rw [ha, sub_self]
  have heq : (u.card : K) = 1 := mul_right_cancel₀ hne hu
  exact_mod_cast heq

theorem weighted_mean {ι : Type*} (s : Finset ι) (B m w : ι → K) {n : K}
    (hn : 0 < n) (hB : ∀ i ∈ s, n ≤ B i)
    (hm : ∀ i ∈ s, 0 ≤ m i) (hw : ∀ i ∈ s, 0 ≤ w i) :
    (∑ i ∈ s, m i / B i * w i) ≤ (∑ i ∈ s, m i * w i) / n := by
  rw [div_eq_mul_inv, sum_mul]
  apply sum_le_sum
  intro i hi
  rw [div_mul_eq_mul_div, ← div_eq_mul_inv]
  exact div_le_div_of_nonneg_left (mul_nonneg (hm i hi) (hw i hi)) hn (hB i hi)

end AbsoluteShtuka.InverseBranch
