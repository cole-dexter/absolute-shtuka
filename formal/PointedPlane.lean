import Mathlib.Tactic.Ring
import Mathlib.Tactic.FieldSimp

/-! Coordinate algebra for the proposed normal form in NORMAL-FORM.md. -/

namespace AbsoluteShtuka.PointedPlane

section Integral
variable {R : Type*} [CommRing R] (p t b : R)

def K : R := 1 + t + p*b
def C : R := 1 + t + p*t^2
def B : R := b - t^2
def plane (v : R × R × R) : R := v.1 + p*t*v.2.1 + p*b*v.2.2
def inverseF (v : R × R × R) : R × R × R :=
  (p*v.2.1, -v.1 + v.2.1 + v.2.2, v.2.2)

theorem gap : K p t b - C p t = p * B t b := by
  unfold K C B
  ring

theorem curve_difference (u : R) : C p t - C p u = (t-u)*(1+p*(t+u)) := by
  unfold C
  ring

theorem second_entry : b+t+p*t*b = (1+p*t)*B t b + t*C p t := by
  unfold B C
  ring

/-- Pull the linear form back along the integral inverse matrix. -/
theorem pullback (v : R × R × R) :
    plane p t b (inverseF p v) =
    -p*t*plane p t b v + p*C p t*v.2.1 + p*(b+t+p*t*b)*v.2.2 := by
  unfold plane inverseF C
  ring

/-- No cancellation of p is required, even over a ring with zero divisors. -/
theorem preserves_iff (hu : IsUnit (1+p*t)) :
    (∀ v, plane p t b v = 0 → plane p t b (inverseF p v) = 0) ↔
      p*C p t = 0 ∧ p*B t b = 0 := by
  have hD : p*(b+t+p*t*b) = (1+p*t)*(p*B t b) + t*(p*C p t) := by
    rw [second_entry]
    ring
  constructor
  · intro h
    have hC := h (-(p*t),1,0) (by simp [plane])
    have hB := h (-(p*b),0,1) (by simp [plane])
    rw [pullback] at hC hB
    simp [plane] at hC hB
    refine ⟨hC, hu.mul_right_inj.mp ?_⟩
    simpa [hD, hC] using hB
  · rintro ⟨hc, hb⟩ v hv
    rw [pullback, hv, hD, hc, hb]
    ring

theorem perturb_mark (hc : C p t = 0) (n : ℕ) :
    K p t (t^2+p^n) = p^(n+1) ∧ B t (t^2+p^n) = p^n := by
  have h := gap p t (t^2+p^n)
  simp [hc, B, pow_succ'] at h ⊢
  exact h

end Integral

section Rational
variable {k : Type*} [Field k] (p : k)

def F (v : k × k × k) : k × k × k :=
  (v.1/p-v.2.1+v.2.2, v.1/p, v.2.2)

theorem inverse (hp : p ≠ 0) (v : k × k × k) :
    inverseF p (F p v) = v ∧ F p (inverseF p v) = v := by
  rcases v with ⟨x,y,z⟩
  simp only [inverseF, F, Prod.mk.injEq]
  refine ⟨⟨?_, ?_, trivial⟩, ?_, ?_, trivial⟩ <;> field_simp <;> ring

theorem fixed (hp : p ≠ 0) (t b : k) :
    F p (1,1/p,1) = (1,1/p,1) ∧ plane p t b (1,1/p,1) = K p t b := by
  simp [F, plane, K]
  field_simp

end Rational
end AbsoluteShtuka.PointedPlane
