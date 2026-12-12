import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Arithmetic in ARITHMETIC-DIGITS.md, ARITHMETIC-MODIFICATION.md and FROBENIUS-SHIFT.md.
The finite-group counts, geometry, and spectral results are external. -/

namespace AbsoluteShtuka.ArithmeticDigits
open Finset

/-- The numerator of the success density over a group of order 2H. -/
theorem density_test {H involutions : ℕ} (h : involutions ≤ H)
    (bound : 3 * (2 * H) < 4 * (1 + involutions)) : H ≤ 1 := by omega

/-- Once separated, a pair may agree again. Use the best iterate. -/
theorem best_digit (m : ℕ) (d : ℕ → ℕ)
    (start : d 0 = m) (step : ∀ i, 0 < d i → d (i+1) + 1 = d i)
    (h : ℕ) : (∀ j ≤ h, m-h ≤ d j) ∧ ∃ j ≤ h, d j = m-h := by
  have before : ∀ i ≤ m, d i = m-i := by
    intro i
    induction i with
    | zero => intro; simpa using start
    | succ i ih =>
      intro hi
      have prev := ih (by omega)
      have := step i (by omega)
      omega
  constructor
  · intro j hj
    by_cases hsmall : j ≤ m
    · rw [before j hsmall]
      omega
    omega
  · exact ⟨min m h, min_le_right _ _, by rw [before _ (min_le_left _ _)]; omega⟩

theorem aligned_steps (e m h : ℕ) : e*m - e*h = e*(m-h) := by
  rw [Nat.mul_sub]

theorem one_step (e m : ℕ) :
    e*m-1 = e*(m-1) + (if m = 0 then 0 else e-1) := by
  rw [Nat.mul_sub, Nat.mul_one]
  split
  · subst m; simp
  · by_cases hz : e = 0
    · simp [hz]
    have : e ≤ e*m := by simpa using Nat.mul_le_mul_left e (show 1 ≤ m by omega)
    omega

theorem second_layer (m : ℕ) : 2 * (if 2 ≤ m then 1 else 0) ≤ min m 2 := by
  split <;> omega

/-- A cutoff at the last cheap step attains the sum of the minima. -/
theorem cutoff_minimum (cost : ℕ → ℕ) (h e j : ℕ) (hj : j ≤ h)
    (early : ∀ i < j, cost i ≤ e)
    (late : ∀ i, j ≤ i → i < h → e ≤ cost i) :
    (∑ i ∈ range h, min e (cost i)) =
       (∑ i ∈ range j, cost i) + (h-j)*e := by
  have prefix_sum : (∑ i ∈ range j, min e (cost i)) = ∑ i ∈ range j, cost i := by
    exact sum_congr rfl (fun i hi => min_eq_right (early i (mem_range.mp hi)))
  induction h, hj using Nat.le_induction with
  | base => simpa using prefix_sum
  | succ k hk ih =>
    have prev := ih (fun i lo hi => late i lo (by omega))
    rw [sum_range_succ, prev, min_eq_left (late k hk (by omega)),
        show k+1-j = k-j+1 by omega, Nat.succ_mul, add_assoc]

/-- The power weights telescope to the u-exponent of a maximal minor. -/
theorem minor_power (b a j : ℕ) (hb : 1 ≤ b) :
    (∑ i ∈ range j, b^i*(b-1)*a) = (b^j-1)*a := by
  induction j with
  | zero => simp
  | succ j ih =>
    have hi : 1 ≤ b^j := Nat.one_le_pow j b hb
    rw [sum_range_succ, ih, ← add_mul, Nat.mul_sub, Nat.mul_one, pow_succ]
    congr 1
    have : b^j ≤ b^j*b := by simpa using Nat.mul_le_mul_left (b^j) hb
    omega

/-- The last target level for an iterate in FROBENIUS-SHIFT.md,
assuming the one-step geometric calculation. -/
def target (b e h : ℕ) : ℕ → ℕ
  | 0 => h
  | j+1 => min (target b e h j + e) (b * target b e h j)

theorem target_scaling (b e h r j : ℕ) :
    target b (r*e) (r*h) j = r * target b e h j := by
  induction j with
  | zero => rfl
  | succ j ih =>
    rw [target, ih, target, ← Nat.mul_add, mul_left_comm b r, Nat.mul_min_mul_left]

theorem target_increments (b e h j : ℕ) (hb : 1 ≤ b) :
    target b e h j = h + ∑ i ∈ range j, min e (b^i*(b-1)*h) := by
  have times (t : ℕ) : b*t = t + (b-1)*t := by
    have eq := congrArg (fun k : ℕ => k*t) (Nat.sub_add_cancel hb)
    dsimp at eq
    rw [add_mul, one_mul, add_comm] at eq
    exact eq.symm
  have step (t : ℕ) : min (t+e) (b*t) = t + min e ((b-1)*t) := by
    rw [times, Nat.add_min_add_left]
  have inv (i : ℕ) : target b e h i = b^i*h ∨
      (e ≤ (b-1)*target b e h i ∧ e ≤ b^i*(b-1)*h) := by
    induction i with
    | zero => left; simp [target]
    | succ i ih =>
      rw [target, pow_succ']
      have advance : target b e h i ≤ min (target b e h i + e) (b * target b e h i) :=
        le_min (Nat.le_add_right _ _) (by simpa using Nat.mul_le_mul_right (target b e h i) hb)
      have grow : b^i*(b-1)*h ≤ b*b^i*(b-1)*h := by
        rw [mul_assoc b (b^i), mul_assoc b]
        simpa using Nat.mul_le_mul_right (b^i*(b-1)*h) hb
      rcases ih with eq | ⟨first, second⟩
      · by_cases low : b^i*(b-1)*h ≤ e
        · left
          rw [eq, mul_assoc b (b^i)]
          apply min_eq_right
          rw [times, ← mul_assoc (b-1), mul_comm (b-1)]
          exact Nat.add_le_add_left low _
        · right
          have big := le_of_not_ge low
          refine ⟨?_, big.trans grow⟩
          apply le_trans _ (Nat.mul_le_mul_left (b-1) advance)
          rwa [eq, ← mul_assoc, mul_comm (b-1)]
      · exact Or.inr ⟨first.trans (Nat.mul_le_mul_left (b-1) advance), second.trans grow⟩
  induction j with
  | zero => simp [target]
  | succ j ih =>
    rw [target, step]
    rw [sum_range_succ, ← add_assoc, ← ih]
    congr 1
    rcases inv j with eq | ⟨first, second⟩
    · rw [eq, ← mul_assoc, mul_comm (b-1)]
    · rw [min_eq_left first, min_eq_left second]

end AbsoluteShtuka.ArithmeticDigits
