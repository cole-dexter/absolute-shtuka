import Mathlib.LinearAlgebra.FiniteDimensional.Lemmas
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.FieldSimp

/-! The two rank estimates and numerical implication in DECODED-COMPARISON.
This file takes the geometric tensor estimates as hypotheses. -/

namespace AbsoluteShtuka.DecodedComparison

open Module Finset

section Ranks

variable {K V B D : Type*} [Field K] [AddCommGroup V] [Module K V]
    [AddCommGroup B] [Module K B] [AddCommGroup D] [Module K D]

/-- A projection with kernel L leaves every decoder vanishing on L unchanged. -/
theorem projected_decoder (Q : V →ₗ[K] V) (D₀ : V →ₗ[K] D)
    (hproj : ∀ v, Q (Q v) = Q v) (hk : LinearMap.ker Q ≤ LinearMap.ker D₀) (v : V) :
    D₀ (Q v) = D₀ v := by
  have hp : Q v - v ∈ LinearMap.ker Q := by
    rw [LinearMap.mem_ker, map_sub, hproj, sub_self]
  have h := hk hp
  rwa [LinearMap.mem_ker, map_sub, sub_eq_zero] at h

/-- A common subspace controls the rank of the entire stack. -/
theorem horizontal [FiniteDimensional K B] (E : B →ₗ[K] V) (U : Submodule K B)
    (hu : ∀ u ∈ U, E u = 0) :
    finrank K (LinearMap.range E) + finrank K U ≤ finrank K B := by
  have h : U ≤ LinearMap.ker E := fun x hx => (LinearMap.mem_ker.mpr (hu x hx))
  rw [← LinearMap.finrank_range_add_finrank_ker E]
  exact Nat.add_le_add_left (Submodule.finrank_mono h) _

/-- The dimension across the other cut is bounded by the number of possible blocks. -/
theorem vertical [FiniteDimensional K V] {I : Type*} [Fintype I] (blocks : I → V) (E : B →ₗ[K] V)
    (h : LinearMap.range E ≤ Submodule.span K (Set.range blocks)) :
    finrank K (LinearMap.range E) ≤ Fintype.card I :=
  (Submodule.finrank_mono h).trans (finrank_range_le_card blocks)

end Ranks

noncomputable def soft (w x y : ℝ) := w * Real.log (Real.exp (x/w) + Real.exp (y/w))

theorem soft_translate {w : ℝ} (hw : 0 < w) (a x y : ℝ) :
    soft w (a+x) (a+y) = a + soft w x y := by
  unfold soft
  rw [add_div, add_div, Real.exp_add, Real.exp_add, ← mul_add,
      Real.log_mul (Real.exp_pos _).ne' (add_pos (Real.exp_pos _) (Real.exp_pos _)).ne',
      Real.log_exp, mul_add, mul_div_cancel₀ _ hw.ne']

/-- The actual and error terms have the same translation cost. -/
theorem margin {w m δ loss a b ideal : ℝ} (hw : 0 < w)
    (h : ideal ≤ soft w (m*δ+loss+a) (m*δ+loss+b)) :
    ideal - loss - soft w a b ≤ m*δ := by
  rw [soft_translate hw] at h
  linarith

/-- The increase telescopes. N here counts targets after the first label. -/
theorem budget {N : ℕ} (H : ℕ → ℝ) {m Γ D₀ D₁ B₀ : ℝ} (hm : 0 ≤ m)
    (initial : B₀ - D₀ ≤ H 0) (top : H N ≤ B₀ + D₁)
    (step : ∀ i < N, Γ ≤ m * (H (i+1) - H i)) :
    (N : ℝ) * Γ ≤ m * (D₀ + D₁) := by
  have h := sum_le_sum (s := range N) (f := fun _ => Γ)
    (g := fun i => m * (H (i+1) - H i)) (fun i hi => step i (mem_range.mp hi))
  rw [sum_const, card_range, nsmul_eq_mul, ← mul_sum, sum_range_sub H] at h
  exact h.trans (mul_le_mul_of_nonneg_left (by linarith) hm)

end AbsoluteShtuka.DecodedComparison
