import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Linarith

/-! Comparing a contact exponent with the exponent of the square root of
its largest square divisor. The ordinary loss counts everything after the
first layer. The Euler loss also charges the first layer if p divides m.
The height statements below are implications between numerical bounds. -/

namespace AbsoluteShtuka.SquareContact

open Finset

/-- The square-free remainder and the square root's exponent are unique. -/
theorem square_split (m r w : ℕ) :
    ((r = 0 ∨ r = 1) ∧ m = r + 2 * w) ↔ r = m % 2 ∧ w = m / 2 := by
  omega

def ordinaryLoss (m : ℕ) : ℕ := m - 1

def eulerLoss (p m : ℕ) : ℕ := m - (if p ∣ m then 0 else 1)

theorem ordinary_bounds (m : ℕ) :
    m / 2 ≤ ordinaryLoss m ∧ ordinaryLoss m ≤ 2 * (m / 2) := by
  unfold ordinaryLoss
  omega

/-- Primality is unnecessary. In the divisible case m is zero or at least five. -/
theorem euler_bounds {p : ℕ} (hp : 5 ≤ p) (m : ℕ) :
    m / 2 ≤ eulerLoss p m ∧ 2 * eulerLoss p m ≤ 5 * (m / 2) := by
  unfold eulerLoss
  split
  · rename_i hd
    by_cases hz : m = 0
    · omega
    have := Nat.le_of_dvd (Nat.pos_of_ne_zero hz) hd
    omega
  · omega

/-- At p = m = 5 the Euler loss attains the factor 5/2 and exceeds twice
the square root's exponent. -/
theorem euler_sharp :
    2 * eulerLoss 5 5 = 5 * (5 / 2) ∧ 2 * (5 / 2) < eulerLoss 5 5 := by
  decide

variable {ι : Type*}

def weighted (s : Finset ι) (x : ι → ℝ) (f : ι → ℕ) : ℝ :=
  ∑ i ∈ s, (f i : ℝ) * x i

variable {s : Finset ι} {x : ι → ℝ}

private theorem sum_bounds (hx : ∀ i ∈ s, 0 ≤ x i) {C : ℝ} {w f : ι → ℕ}
    (bound : ∀ i ∈ s, w i ≤ f i ∧ (f i : ℝ) ≤ C * w i) :
    weighted s x w ≤ weighted s x f ∧ weighted s x f ≤ C * weighted s x w := by
  unfold weighted
  rw [mul_sum]
  constructor
  · exact sum_le_sum fun i hi =>
      mul_le_mul_of_nonneg_right (Nat.cast_le.mpr (bound i hi).1) (hx i hi)
  · apply sum_le_sum
    intro i hi
    rw [← mul_assoc]
    exact mul_le_mul_of_nonneg_right (bound i hi).2 (hx i hi)

theorem ordinary_weighted (m : ι → ℕ) (hx : ∀ i ∈ s, 0 ≤ x i) :
    weighted s x (fun i => m i / 2) ≤ weighted s x (fun i => ordinaryLoss (m i)) ∧
    weighted s x (fun i => ordinaryLoss (m i)) ≤ 2 * weighted s x (fun i => m i / 2) := by
  apply sum_bounds hx
  intro i _
  exact ⟨(ordinary_bounds (m i)).1, by exact_mod_cast (ordinary_bounds (m i)).2⟩

theorem euler_weighted (p m : ι → ℕ) (hp : ∀ i ∈ s, 5 ≤ p i) (hx : ∀ i ∈ s, 0 ≤ x i) :
    weighted s x (fun i => m i / 2) ≤ weighted s x (fun i => eulerLoss (p i) (m i)) ∧
    weighted s x (fun i => eulerLoss (p i) (m i)) ≤
      5/2 * weighted s x (fun i => m i / 2) := by
  apply sum_bounds hx
  intro i hi
  obtain ⟨lower, upper⟩ := euler_bounds (hp i hi) (m i)
  have h : 2 * (eulerLoss (p i) (m i) : ℝ) ≤ 5 * ((m i / 2 : ℕ) : ℝ) := by
    exact_mod_cast upper
  exact ⟨lower, by linarith⟩

variable {h logU logY mass η : ℝ}

/-- Only the upper half of the weighted comparison is needed. -/
theorem ordinary_height (hU : (1 - η/8) * h ≤ logU)
    (large : η * h ≤ mass) (upper : mass ≤ 2 * logY) :
    (1 + η/8) * h ≤ logU + logY/2 := by
  linarith

theorem euler_height (hU : (1 - η/10) * h ≤ logU)
    (large : η * h ≤ mass) (upper : mass ≤ 5/2 * logY) :
    (1 + η/10) * h ≤ logU + logY/2 := by
  linarith

/-- At most two denominator copies per power, shared between two charts. -/
theorem chart_split (j M : ℕ) (evenM : M % 2 = 0) (hj : j ≤ M) :
    (j+1)/2 + j/2 = j ∧ 2*((j+1)/2) ≤ M ∧ 2*(j/2) ≤ M := by
  omega

/-- After a common denominator is cleared, the section forced by losing
the displacement would have more zeros than its degree. The two input
bounds are the geometric degree estimate and the count on the cubic. -/
theorem excess_zeros {p M N e : ℕ} (hp : 7 ≤ p) (hm : 10 ≤ M) (hn : 0 < N)
    (degree : e*M ≤ 3*M*M*N*p + 4*N*p)
    (zeros : 9*M*N*p + 3*(p/2)*N ≤ 3*e) : False := by
  have h : 4*p < (p/2)*10 := by omega
  have lt : 4*p < (p/2)*M := lt_of_lt_of_le h (Nat.mul_le_mul_left _ hm)
  have h₁ := Nat.mul_lt_mul_of_pos_right lt hn
  have h₂ := Nat.mul_le_mul_right M zeros
  linarith only [degree, h₁, h₂]

/-- Placewise log norms divided by T, with loss = h / M².
The inputs are the separate archimedean bound and finite saving. -/
theorem probe_margin {loss arch finite bonus : ℝ} (h₀ : 0 ≤ loss)
    (gain : 20*loss ≤ bonus) (upper : arch ≤ h+4*loss)
    (saving : h - loss - 3*loss/100 + bonus ≤ finite) :
    arch - finite ≤ -loss := by
  linarith

end AbsoluteShtuka.SquareContact
