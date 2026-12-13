import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.FieldSimp
import Mathlib.Data.Rat.Defs

/-! Scalar identities for the Kodaira--Spencer comparison and the signed
conductor weight. The geometric and asymptotic inputs are separate. -/

namespace AbsoluteShtuka.MovingKS

theorem scaling (A B dA dB u du : ℚ) :
    2*(u^4*A)*(6*u^5*du*B+u^6*dB)-3*(u^6*B)*(4*u^3*du*A+u^4*dA)
      = u^10*(2*A*dB-3*B*dA) := by ring

theorem legendre (t : ℚ) :
    let A := -(t^2-t+1)/3
    let B := -(t+1)*(2*t-1)*(t-2)/27
    let dA := (1-2*t)/3
    let dB := (-6*t^2+6*t+3)/27
    2*A*dB-3*B*dA = t*(t-1)/3 ∧ 4*A^3+27*B^2 = -t^2*(t-1)^2 := by
  dsimp
  constructor <;> ring

theorem normalized {A B C H : ℚ} (ha : A ≠ 0) (hb : B ≠ 0) (hh : H ≠ 0) :
    let k := -3*C/(2*H)
    let a := -27*B*C/(A*H)
    let b := 4*A^2*C/(B*H)
    (-48*A)*k^2 = a*b ∧ (-864*B)*k^3 = a^2*b := by
  dsimp
  constructor <;> field_simp <;> ring

theorem discriminantIdentity (a b : ℚ) :
    (a*b)^3-(a^2*b)^2 = a^3*b^2*(b-a) := by ring

theorem inverseData {a b : ℚ} (ha : a ≠ 0) (hb : b ≠ 0) :
    (a^2*b)/(a*b) = a ∧ (a*b)^2/(a^2*b) = b := by
  constructor <;> field_simp

theorem inverseMark (X Y A B k : ℚ) (h : Y^2 = X^3+A*X+B) :
    let d := (k*X)^3+(k^2*A)*(k*X)+k^3*B
    d = k^3*Y^2 ∧ d*(k*X) = (k^2*Y)^2*X ∧ d^2 = (k^2*Y)^3*Y := by
  dsimp
  have e : (k*X)^3+(k^2*A)*(k*X)+k^3*B = k^3*Y^2 := by rw [h]; ring
  exact ⟨e, by rw [e]; ring, by rw [e]; ring⟩

theorem reflectionToAddition {x y a b c : ℚ}
    (he : y*(b-c) = -x*(a-c)) :
    (x+y)*c = x*a+y*b := by linarith

theorem costIdentity {u v d l a b n : ℤ}
    (hu : 3*u = d+l+a-n) (hv : 2*v = d+l+b-n)
    (ha : 0 ≤ a) (hb : 0 ≤ b) (h : a = 0 ∨ b = 0) :
    d-6*min (v-u) (2*u-v) = n+2*a+3*b-l := by omega

theorem frameCost (u v d l r : ℤ) :
    d+12*r-6*(l+min ((v+6*r)-(u+4*r)) (2*(u+4*r)-(v+6*r))) =
    d-6*(l+min (v-u) (2*u-v)) := by omega

theorem conductorBound {u v d l δ f : ℤ}
    (hu : 0 ≤ u) (hv : 0 ≤ v)
    (hmin : u < 4 ∨ v < 6)
    (hdisc : (3*u = 2*v ∧ 3*u ≤ d) ∨
      (3*u < 2*v ∧ 3*u = d) ∨ (2*v < 3*u ∧ 2*v = d))
    (he : l ≤ δ+1) (hint : d = 0 → u = 0 → v = 0 → l ≤ δ)
    (hf : (d = 0 ∧ f = 0) ∨
      (0 < d ∧ u = 0 ∧ f = 1) ∨ (0 < d ∧ 0 < u ∧ f = 2)) :
    l+min (v-u) (2*u-v) ≤ δ+f := by omega

end AbsoluteShtuka.MovingKS
