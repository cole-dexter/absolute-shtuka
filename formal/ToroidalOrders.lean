import Mathlib.Algebra.Order.BigOperators.Ring.Finset
import Mathlib.Data.Nat.GCD.Basic
import Mathlib.Tactic.Linarith

/-! Arithmetic of a single radial condition, two simultaneous factors,
and the cost of the unbounded tail. This file does not assume a global
height theorem or a theorem about sections of a sheaf. -/

namespace AbsoluteShtuka.ToroidalOrders

open Finset

def loss (d g w : ℕ) := (w - d + g - 1) / g

theorem survivingLayer (d g w k : ℕ) (hg : 0 < g) :
    k < loss d g w ↔ d + g*k < w := by
  unfold loss
  rw [← Nat.succ_le_iff, Nat.le_div_iff_mul_le hg, Nat.succ_mul, Nat.mul_comm k]
  omega

theorem enough (d g w k : ℕ) (hg : 0 < g) :
    loss d g w ≤ k ↔ w ≤ d + g*k := by
  simpa only [not_lt] using not_congr (survivingLayer d g w k hg)

theorem simultaneous (d g x y k : ℕ) (hg : 0 < g) :
    max (loss d g x) (y-d) ≤ k ↔ x ≤ d + g*k ∧ y ≤ d + k := by
  rw [max_le_iff, enough d g x k hg]
  omega

theorem chart (b c : ℕ) (hc : 0 < c) (hle : c ≤ b) :
    Nat.gcd (b-c) c = Nat.gcd b c ∧ b-c+c < b+c := by
  have h : b-c+c=b := by omega
  exact ⟨by simpa only [h] using (Nat.gcd_add_self_left c (b-c)).symm, by omega⟩

theorem restored (M d w u v b : ℕ)
    (hM : 0 < M) (h : loss d M w ≤ u) (e : b = M*v) :
    w*v ≤ d*v + u*b := by
  have hw := Nat.mul_le_mul_right v ((enough d M w u hM).mp h)
  rw [Nat.add_mul, Nat.mul_comm M u, Nat.mul_assoc, ← e] at hw
  exact hw

theorem split (M v : ℕ) (hp : 0 < M) :
    M * (v / M + v % M) ≤ v + M*M := by
  have h := Nat.mul_div_le v M
  have h' := Nat.mul_le_mul_left M (Nat.le_of_lt (Nat.mod_lt v hp))
  rw [Nat.mul_add]
  exact Nat.add_le_add h h'

theorem highOrders {ι : Type*} (s : Finset ι) (v : ι → ℕ) (M : ℕ) (hp : 0 < M)
    (ht : M*M ≤ ∑ i ∈ s, v i) :
    M * (∑ i ∈ s, (v i / M + v i % M)) ≤
      (s.card+1) * ∑ i ∈ s, v i := by
  calc
    _ = ∑ i ∈ s, M * (v i / M + v i % M) := Finset.mul_sum ..
    _ ≤ ∑ i ∈ s, (v i + ∑ j ∈ s, v j) :=
      Finset.sum_le_sum (fun i _ => (split M (v i) hp).trans (Nat.add_le_add_left ht _))
    _ = _ := by rw [sum_add_distrib, sum_const, nsmul_eq_mul, Nat.cast_id, Nat.add_mul, one_mul, add_comm]

end AbsoluteShtuka.ToroidalOrders
