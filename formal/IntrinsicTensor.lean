import Mathlib.Algebra.Group.Hom.Instances
import Mathlib.Algebra.Module.LinearMap.Basic
import Mathlib.Tactic.Abel

namespace AbsoluteShtuka.IntrinsicTensor

section Outputs
variable {G H : Type*} [AddCommGroup G] [AddCommGroup H]

theorem recover_three (x : G) : (9 : ℕ) • x - (6 : ℕ) • x = (3 : ℕ) • x := by
  abel

theorem same_outputs (x y : G) :
    ((6 : ℕ) • x = 6 • y ∧ (9 : ℕ) • x = 9 • y) ↔
    (3 : ℕ) • (x - y) = 0 := by
  rw [smul_sub, sub_eq_zero]
  constructor
  · rintro ⟨h, k⟩
    rw [← recover_three x, ← recover_three y, h, k]
  · intro h
    constructor
    · calc
        (6 : ℕ) • x = 3 • x + 3 • x := by abel
        _ = 6 • y := by rw [h]; abel
    · calc
        (9 : ℕ) • x = 3 • x + 3 • x + 3 • x := by abel
        _ = 9 • y := by rw [h]; abel

theorem quotient_orbit (f : G →+ H)
    (ker : ∀ z, (3 : ℕ) • z = 0 ↔ f z = 0)
    (x y : G) (a : (6 : ℕ) • x = 6 • y) (b : (9 : ℕ) • x = 9 • y) (n : ℕ) :
    f (n • x) = f (n • y) := by
  have h := (ker (x - y)).mp ((same_outputs x y).mp ⟨a,b⟩)
  rw [map_sub, sub_eq_zero] at h
  rw [map_nsmul, map_nsmul, h]

end Outputs

section Tensor
variable {A R : Type*} [Monoid A]
variable (tr : A → R)
variable (sep : ∀ a b : A, (∀ c : A, tr (a*c) = tr (b*c)) → a = b)
include sep in
theorem centroid (f : A → A)
    (balance : ∀ x y z, tr (f x * y * z) = tr (x * f y * z)) (x : A) :
    f x = x * f 1 := by
  apply sep
  intro z
  simpa only [mul_one] using balance x 1 z

include sep in
theorem mark_unique (x y : A)
    (same : ∀ a b c, tr (x*a*b*c) = tr (y*a*b*c)) : x = y := by
  apply sep
  intro z
  simpa only [mul_one] using same 1 1 z

end Tensor
end AbsoluteShtuka.IntrinsicTensor
