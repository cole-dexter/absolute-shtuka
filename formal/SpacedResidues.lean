import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith

/-! Degree accounting for SPACED-RESIDUES.md. The characteristic-q
identity, interpolation, heights and analytic estimates are external. -/

namespace AbsoluteShtuka.SpacedResidues

/-- The residual factors after grouping into blocks of q cannot prevent
a total degree drop of D. -/
theorem difference_budget {q r c D : ℕ} (hq : 0 < q) (h : D+q ≤ r+c) :
    D < q*(r/q) + c := by
  have h₁ := Nat.mod_add_div r q
  have h₂ := Nat.mod_lt r hq
  omega

/-- Every term produced by a representative times a product of fewer
than K generators stays in the interpolation region. -/
theorem span_budget {s a r K U T : ℕ}
    (h : a < s) (hr : r < K) (hu : U ≤ a+s*r) (ht : T ≤ 1+r) :
    U < s*K ∧ T ≤ K := by
  have h₁ : s*(r+1) ≤ s*K := Nat.mul_le_mul_left s hr
  rw [Nat.mul_add, Nat.mul_one] at h₁
  omega

/-- Two choices with the same residue representative modulo sk
must be identical. Translate every residue by s*(k-1) for nonnegative representatives. -/
theorem unique_rep {s k a b i j : ℕ}
    (ha : a < s) (hb : b < s) (hi : i < k) (hj : j < k)
    (eq : (a+s*(k-1-i)) % (s*k) = (b+s*(k-1-j)) % (s*k)) :
    a = b ∧ i = j := by
  have bound (x y : ℕ) (hx : x < s) (hy : y < k) :
      x + s*(k-1-y) < s*k := by
    exact (span_budget hx (show k-1-y < k by omega) le_rfl
      (show 0 ≤ 1 + (k-1-y) by omega)).1
  rw [Nat.mod_eq_of_lt (bound a i ha hi), Nat.mod_eq_of_lt (bound b j hb hj)] at eq
  have hc : k-1-i = k-1-j := by
    rcases lt_trichotomy (k-1-i) (k-1-j) with h | h | h
    · have h' := Nat.mul_le_mul_left s (show k-1-i+1 ≤ k-1-j from h)
      rw [Nat.mul_add, Nat.mul_one] at h'
      omega
    · exact h
    · have h' := Nat.mul_le_mul_left s (show k-1-j+1 ≤ k-1-i from h)
      rw [Nat.mul_add, Nat.mul_one] at h'
      omega
  rw [hc] at eq
  omega

end AbsoluteShtuka.SpacedResidues
