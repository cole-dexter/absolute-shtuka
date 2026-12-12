import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Data.Finset.Max
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! Balancing the two estimates on a single ideal in LAYER-BOUNDS.md.
The counting estimates and their applicability to the orbit are inputs. -/

namespace AbsoluteShtuka.LayerBounds

open Finset

variable {K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

/-- Combine a cost bound growing with the norm D and one decaying as 1/D. -/
theorem square_bound {T C D B X : K} (hT : 0 ≤ T) (hC : 0 ≤ C) (hD : 0 < D)
    (h₁ : T ≤ C * D) (h₂ : T ≤ C * B * X / D) : T^2 ≤ C^2 * B * X := by
  calc
    _ = T * T := sq T
    _ ≤ C * D * (C * B * X / D) := mul_le_mul h₁ h₂ hT (mul_nonneg hC hD.le)
    _ = C^2 * B * X := by field_simp

/-- Eliminate D after a power estimate. The scale n is arbitrary. -/
theorem power_bound {T C D n X : K} (m : ℕ) (hT : 0 ≤ T) (hC : 0 ≤ C) (hn : 0 ≤ n)
    (h₁ : T ≤ C * D) (h₂ : (n * T)^m * D ≤ C^m * X) :
    n^m * T^(m+1) ≤ C^(m+1) * X := by
  calc
    _ = (n * T)^m * T := by rw [mul_pow, pow_succ, mul_assoc]
    _ ≤ (n * T)^m * (C * D) :=
      mul_le_mul_of_nonneg_left h₁ (pow_nonneg (mul_nonneg hn hT) _)
    _ = C * ((n * T)^m * D) := by ring
    _ ≤ C * (C^m * X) := mul_le_mul_of_nonneg_left h₂ hC
    _ = C^(m+1) * X := by rw [pow_succ]; ring

/-- A witness controlling n*T to order 2j gives the exponent 2j+1. -/
theorem correction_bound {T C D n X : K} (j : ℕ) (hT : 0 ≤ T) (hC : 0 ≤ C) (hn : 0 ≤ n)
    (h₁ : T ≤ C * D) (h₂ : (n * T)^(2*j) * D ≤ C^(2*j) * X) :
    n^(2*j) * T^(2*j+1) ≤ C^(2*j+1) * X :=
  power_bound (2*j) hT hC hn h₁ h₂

/-- A witness controlling a quadratic bound on T gives the exponent 4j+1. -/
theorem split_bound {T C D Y X : K} (j : ℕ) (hT : 0 ≤ T) (hC : 0 ≤ C) (hD : 0 ≤ D)
    (h₁ : T ≤ C * D) (h₂ : T^2 ≤ C^2 * Y) (h₃ : Y^(2*j) * D ≤ X) :
    T^(4*j+1) ≤ C^(4*j+1) * X := by
  have h : (1 * T)^(4*j) * D ≤ C^(4*j) * X := by
    rw [one_mul, show 4*j = 2*(2*j) by omega, pow_mul T 2 (2*j), pow_mul C 2 (2*j)]
    calc
      _ ≤ (C^2 * Y)^(2*j) * D :=
        mul_le_mul_of_nonneg_right (pow_le_pow_left₀ (sq_nonneg T) h₂ _) hD
      _ = (C^2)^(2*j) * (Y^(2*j) * D) := by rw [mul_pow, mul_assoc]
      _ ≤ (C^2)^(2*j) * X := mul_le_mul_of_nonneg_left h₃ (pow_nonneg (sq_nonneg C) _)
  simpa using power_bound (4*j) hT hC zero_le_one h₁ h

/-- For positive budgets R, charge the whole sum of costs T to a witness
maximizing T/R. The witness does not depend on the exponent m. -/
theorem maximizing_witness {ι : Type*} (S : Finset ι) (T R : ι → K)
    (hS : S.Nonempty) (hT : ∀ i ∈ S, 0 ≤ T i) (hR : ∀ i ∈ S, 0 < R i) :
    ∃ i ∈ S, ∀ m : ℕ, (∑ k ∈ S, T k)^m ≤ (∑ k ∈ S, R k)^m * (T i / R i)^m := by
  obtain ⟨i, hi, hmax⟩ := exists_max_image S (fun k => T k / R k) hS
  refine ⟨i, hi, fun m => ?_⟩
  rw [← mul_pow, sum_mul]
  apply pow_le_pow_left₀ (sum_nonneg hT)
  apply sum_le_sum
  intro k hk
  rw [mul_comm]
  exact (div_le_iff₀ (hR k hk)).mp (hmax k hk)

/-- Sum a common power estimate, with a separate scale R for each ideal.
This includes an empty family if the exponent m is positive. -/
theorem sum_power_bound {ι : Type*} (S : Finset ι) (T R : ι → K) {m : ℕ} {X : K}
    (hm : 0 < m) (hT : ∀ i ∈ S, 0 ≤ T i) (hR : ∀ i ∈ S, 0 < R i)
    (h : ∀ i ∈ S, T i ^ m ≤ R i ^ m * X) :
    (∑ i ∈ S, T i)^m ≤ (∑ i ∈ S, R i)^m * X := by
  rcases S.eq_empty_or_nonempty with hs | hs
  · simp [hs, zero_pow hm.ne']
  obtain ⟨i, hi, hw⟩ := maximizing_witness S T R hs hT hR
  have hr : 0 ≤ ∑ k ∈ S, R k := sum_nonneg fun k hk => (hR k hk).le
  apply le_trans (hw m)
  apply mul_le_mul_of_nonneg_left _ (pow_nonneg hr m)
  rw [div_pow, div_le_iff₀ (pow_pos (hR i hi) m), mul_comm]
  exact h i hi

/-- In particular the sum over ideals with a uniform power bound only
costs the size of the index set before raising to the power. -/
theorem uniform_sum_bound {ι : Type*} (S : Finset ι) (T : ι → K) {m : ℕ} {X : K}
    (hm : 0 < m) (hT : ∀ i ∈ S, 0 ≤ T i) (h : ∀ i ∈ S, T i ^ m ≤ X) :
    (∑ i ∈ S, T i)^m ≤ (S.card : K)^m * X := by
  have h' := sum_power_bound S T (fun _ => 1) (X := X) hm hT (fun _ _ => zero_lt_one)
    (fun i hi => by simpa using h i hi)
  simpa using h'

end AbsoluteShtuka.LayerBounds
