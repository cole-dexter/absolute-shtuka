import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Data.Rat.Defs

/-! The local identities of the finite-set criterion. No uniform bound on
the number of auxiliary variables or any height conjecture is assumed. -/

namespace AbsoluteShtuka.ArithmeticCircuits

theorem constantGates {u v w : ℚ}
    (h₁ : 2*u-v=w) (h₂ : -v+w=u) (h₃ : -u-w=v) :
    u = 0 ∧ v = 0 ∧ w = 0 := by
  exact ⟨by linarith, by linarith, by linarith⟩

theorem productGate (x y u v : ℤ) :
    (1-(1-y))*u-x*(-v) = y*u+x*v := by ring

theorem successorGate (x u : ℤ) : (1-(-x))*0-1*(-u)=u := by ring

theorem addition (x y z : ℤ) :
    (1+x*z)*(1+y*z)-(1+z^2*(1+x*y)) = z*(x+y-z) := by ring

theorem additionLinearization (x y z u v w : ℚ) :
    (u*z+x*w)*(1+y*z)+(1+x*z)*(v*z+y*w)-
       (2*z*w*(1+x*y)+z^2*(u*y+x*v)) =
    w*(x+y-z)+z*(u+v-w) := by ring

theorem additionForced {x y z u v w : ℚ} (he : x+y=z) (hn : z ≠ 0)
    (h : (u*z+x*w)*(1+y*z)+(1+x*z)*(v*z+y*w) =
       2*z*w*(1+x*y)+z^2*(u*y+x*v)) :
    u+v=w := by
  have e := additionLinearization x y z u v w
  rw [h, sub_self, he, sub_self, mul_zero, zero_add] at e
  exact sub_eq_zero.mp ((mul_eq_zero.mp e.symm).resolve_left hn)

theorem carryStep (p q r dp dq dr b db x dx : ℤ)
    (h : p+q=b*r) (hd : dp+dq=b*dr+db*r) :
    dp*x+p*dx =
      (dr*(b*x)+r*(db*x+b*dx))-(dq*x+q*dx) := by
  have h₁ : p=b*r-q := by linarith
  have h₂ : dp=b*dr+db*r-dq := by linarith
  rw [h₁, h₂]
  ring

theorem telescope (D : ℕ) (p w : ℕ → ℤ)
    (h : ∀ j, p j = w (j+1) - w j) (h₀ : w 0 = 0) (hD : w D = 0) :
    ∑ j ∈ Finset.range D, p j = 0 := by
  have t (d : ℕ) : ∑ j ∈ Finset.range d, p j = w d - w 0 := by
    induction d with
    | zero => simp
    | succ n ih =>
      rw [Finset.sum_range_succ, ih, h]
      ring
  rw [t, h₀, hD, sub_self]

theorem clearHighPowers {d a p : ℤ} (hp : p ∣ d) (ha : a ∣ d) :
    p*a ∣ d^2 := by
  rw [pow_two]
  exact mul_dvd_mul hp ha

end AbsoluteShtuka.ArithmeticCircuits
