import Mathlib.Data.Real.Sqrt
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Positivity

/-! Arithmetic of the input determinant. The estimates on the ranks and
the individual determinants enter as hypotheses. -/

namespace AbsoluteShtuka.InputMasks

open Finset

/-- Cost of one ordinary difference basis, with the first input varying. -/
theorem target_rank {κ s r t d : ℝ} (hk : 0 ≤ κ) (hlt : κ < 1)
    (hspace : s+t ≤ r) (himage : d*(1-κ) ≤ t + κ*s) :
    d - r*κ/(1-κ) ≤ t := by
  rw [sub_le_comm, le_div_iff₀ (sub_pos.mpr hlt)]
  nlinarith [mul_le_mul_of_nonneg_left hspace hk]

/-- Bad incidences use at least κ b units of deficit each. -/
theorem count_bad {ι : Type*} {S bad : Finset ι} (u : ι → ℝ)
    {κ b E P : ℝ} (hb : 0 < b) (hk : 0 < κ)
    (hn : ∀ i ∈ S, 0 ≤ u i) (sub : bad ⊆ S)
    (hbad : ∀ i ∈ bad, κ*b ≤ u i) (total : ∑ i ∈ S, u i ≤ E*P*b) :
    (bad.card : ℝ) ≤ E/κ*P := by
  have h := (sum_le_sum hbad).trans
    ((sum_le_sum_of_subset_of_nonneg sub (fun i hi _ => hn i hi)).trans total)
  rw [sum_const, nsmul_eq_mul, ← mul_assoc] at h
  rw [div_mul_eq_mul_div, le_div_iff₀ hk]
  exact le_of_mul_le_mul_right h hb

/-- Change variables to x = κ / (1 - κ). -/
theorem change {x : ℝ} (hx : 0 < x) (E d r : ℝ) :
    (1-E/(x/(1+x)))*(d-r*(x/(1+x))/(1-x/(1+x))) =
      d*(1-E)+r*E - (r*(1-E)*x+d*E/x) := by
  have h : 1-x/(1+x) = 1/(1+x) := by field_simp; ring
  rw [h]
  field_simp
  ring

/-- Equality at the balanced ratio. -/
theorem optimum {d r E : ℝ} (hd : 0 < d) (hr : 0 < r)
    (hE : 0 < E) (he : E < 1) :
    let a := Real.sqrt (d*(1-E))
    let b := Real.sqrt (r*E)
    let x := d*b/(r*a)
    (1-E/(x/(1+x)))*(d-r*(x/(1+x))/(1-x/(1+x))) = (a-b)^2 := by
  intro a b x
  have ha : a^2 = d*(1-E) := Real.sq_sqrt (mul_nonneg hd.le (sub_nonneg.mpr he.le))
  have hb : b^2 = r*E := Real.sq_sqrt (by positivity)
  have ha' : 0 < a := Real.sqrt_pos.mpr (mul_pos hd (sub_pos.mpr he))
  have hb' : 0 < b := Real.sqrt_pos.mpr (mul_pos hr hE)
  have hx : 0 < x := div_pos (mul_pos hd hb') (mul_pos hr ha')
  have h₁ : r*(1-E)*x = a*b := by
    unfold x
    field_simp
    linear_combination -ha
  have h₂ : d*E/x = a*b := by
    unfold x
    field_simp
    linear_combination -hb
  rw [change hx, h₁, h₂, ← ha, ← hb]
  ring

/-- If the common space is supported only at matching rows after
transport, then the sum over the pinned tuples has this upper bound. -/
theorem split_capacity {n l : ℕ} {E m M q total : ℝ}
    (hp : 0 < total)
    (hc : (1-E)*total ≤ m^n * q * (total / M^(n-l+1))) :
    1-E ≤ m^n*q/M^(n-l+1) := by
  apply le_of_mul_le_mul_right _ hp
  simpa only [div_mul_eq_mul_div, ← mul_div_assoc] using hc

end AbsoluteShtuka.InputMasks
