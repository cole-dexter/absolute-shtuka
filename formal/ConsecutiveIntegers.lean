import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith

/-! Uniqueness and the consecutive-input obstruction in the finite interval.
No ultraproduct or height assertion is used in these lemmas. -/

namespace AbsoluteShtuka.ConsecutiveIntegers

theorem combine (m x : ℤ) (h : m ∣ x) (h' : m-1 ∣ x) : m*(m-1) ∣ x := by
  obtain ⟨a, ha⟩ := h
  obtain ⟨b, hb⟩ := h'
  refine ⟨b-a, ?_⟩
  calc
    x = m*x - (m-1)*x := by ring
    _ = m*((m-1)*b) - (m-1)*(m*a) := by rw [← ha, ← hb]
    _ = _ := by ring

theorem shortMultiple (d x : ℤ) (hd : 0 < d)
    (hl : -d < x) (hu : x < d) (hx : d ∣ x) : x = 0 := by
  obtain ⟨a, rfl⟩ := hx
  rcases lt_trichotomy a 0 with h | h | h
  · have ha : a ≤ -1 := by omega
    nlinarith
  · rw [h, mul_zero]
  · have ha : 1 ≤ a := by omega
    nlinarith

theorem unique (m x y : ℤ) (hm : 1 < m) (h : m ∣ x-y) (h' : m-1 ∣ x-y)
    (hxl : -(m*(m-1)) ≤ 2*x) (hxu : 2*x < m*(m-1))
    (hyl : -(m*(m-1)) ≤ 2*y) (hyu : 2*y < m*(m-1)) : x = y := by
  have hp : 0 < m*(m-1) := mul_pos (lt_trans zero_lt_one hm) (sub_pos.mpr hm)
  exact sub_eq_zero.mp (shortMultiple (m*(m-1)) (x-y) hp
    (by omega) (by omega) (combine m (x-y) h h'))

theorem forcedZero (f : ℕ → ℤ) (a b : ℕ) (h : 2*a ≤ b)
    (hadj : ∀ n, a ≤ n → n < b → f (n+1) = f n)
    (hd : f (2*a) = 2*f a) (m : ℕ) (hl : a ≤ m) (hu : m ≤ b) :
    f m = 0 := by
  have hc : ∀ k, a ≤ k → k ≤ b → f k = f a := by
    intro k hk
    induction k, hk using Nat.le_induction with
    | base => exact fun _ => rfl
    | succ n hn ih =>
      intro h'
      exact (hadj n hn h').trans (ih (by omega))
  have he := hc (2*a) (by omega) h
  rw [hc m hl hu]
  omega

theorem shift (f : ℤ → ℤ) (h : ∀ a b, f (a+b) = f a + f b)
    (x s : ℤ) (h₁ : f s = 0) (h₂ : f (x+s) = 0) : f x = 0 := by
  simpa only [h, h₁, add_zero] using h₂

end AbsoluteShtuka.ConsecutiveIntegers
