import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith
import Mathlib.Data.Nat.Prime.Basic

/-! Shared prime columns, overlap of ideals and the sharp share threshold.
These identities do not assert the global existence of small tangents. -/

namespace AbsoluteShtuka.JointContacts

theorem sharedRow (p a b u v r s t h : ℤ) :
    p ∣ (a*u+p*r)*(b*v+p*h)-(a*v+p*s)*(b*u+p*t) := by
  refine ⟨a*u*h+r*b*v+p*r*h-a*v*t-s*b*u-p*s*t, ?_⟩
  ring

theorem twoRowCost (p a b u v r s t h : ℤ) (m n : ℕ) :
    p^(m+n+1) ∣
      (p^m*(a*u+p*r))*(p^n*(b*v+p*h)) -
      (p^m*(a*v+p*s))*(p^n*(b*u+p*t)) := by
  obtain ⟨c, hc⟩ := sharedRow p a b u v r s t h
  have e :
      (p^m*(a*u+p*r))*(p^n*(b*v+p*h)) -
      (p^m*(a*v+p*s))*(p^n*(b*u+p*t)) =
      p^m*p^n*((a*u+p*r)*(b*v+p*h)-(a*v+p*s)*(b*u+p*t)) := by ring
  rw [e, hc, pow_succ, pow_add]
  exact ⟨c, by ring⟩

theorem overlap (m n : ℕ) : min m n ≤ (m+n)-1 := by omega

theorem repeatedNorm (m : ℕ) (h : 2 ≤ m) : m ≤ 2*(m-1) := by omega

theorem signedWeights (x y z : ℤ) :
    max (max x y) z =
    x+y+z-min x y-min x z-min y z+min (min x y) z := by omega

theorem halfThreshold (d : ℕ) (h : 0 < d) (h' : d < 2) : d = 1 := by omega

theorem coprimeSchedule {D q s : ℕ} (hq : q ∣ D) (hs : s ∣ D)
    (hc : Nat.Coprime q s) : q*s ∣ D := hc.mul_dvd_of_dvd_of_dvd hq hs

theorem ellipticQuotient (x y : ℤ) (he : y^2=x^3-2*x) :
    (y*(x^2+2))^2 = x*((x^2-2)^3+8*(x^2-2)*x^2) := by
  rw [mul_pow, he]
  ring

end AbsoluteShtuka.JointContacts
