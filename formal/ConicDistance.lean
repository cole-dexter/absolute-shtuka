import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith
import Mathlib.Data.Real.Basic

/-! The two normals of the conic and the correction to the primitive tangent
at 2. The global height and lattice-completion statements are separate. -/

namespace AbsoluteShtuka.ConicDistance

theorem sumRelation (u v : ℤ) : u^2 + v^2 + -(2*u*v) = (u-v)^2 := by ring

theorem binomialRelation (u v : ℤ) : 4*u^2*v^2 - (-2*u*v)^2 = 0 := by ring

theorem carryQuadratic (x y z : ℤ) :
    (4*x*y-z^2) - (x+y+z-1)*(x+y-z) =
      -x^2+2*x*y-y^2+x+y-z := by ring

theorem normalPair (u v : ℤ) :
    2*v*u^2 + 2*u*v^2 + (u+v)*(-2*u*v) = 0 ∧
    2*v + 2*u + (u+v)*(-2) = 0 := by
  constructor <;> ring

theorem crossProduct (u v : ℤ) :
    v^2*(-2) - (-2*u*v) = (u-v)*(2*v) ∧
    (-2*u*v) - u^2*(-2) = (u-v)*(2*u) ∧
    u^2 - v^2 = (u-v)*(u+v) := by
  exact ⟨by ring, by ring, by ring⟩

theorem primitiveOddCase (u v t a b c : ℤ) (h : 2*t = u+v) (hc : 2 ∣ c) :
    2 ∣ (2*v)*a + (2*u)*b + (u+v)*c ∧
      (2*v)*a + (2*u)*b + (u+v)*c = 2*(v*a+u*b+t*c) ∧
      2 ∣ t*c := by
  have e : (2*v)*a + (2*u)*b + (u+v)*c = 2*(v*a+u*b+t*c) := by
    rw [← h]
    ring
  exact ⟨⟨_, e⟩, e, dvd_mul_of_dvd_right hc t⟩

theorem oppositeParity (u v a b c t : ℤ) (h : u+v = 2*t+1) :
    2 ∣ (2*v)*a + (2*u)*b + (u+v)*c ↔ 2 ∣ c := by
  rw [h]
  have e : (2*v)*a + (2*u)*b + (2*t+1)*c = 2*(v*a+u*b+t*c) + c := by ring
  rw [e]
  omega

theorem adjacentSquare (m : ℤ) :
    (2*(m+1))^2 + (2*m)^2 + (m+(m+1))^2 = 12*m*(m+1)+5 := by ring

theorem adjacentGram (m : ℤ) :
    6*(m^4+(m+1)^4+4*m^2*(m+1)^2) -
      (m^2+(m+1)^2+4*m*(m+1))^2 = 12*m*(m+1)+5 := by ring

theorem residualInterval {a w h r b : ℝ}
    (hGram : b*w = a*r^2+h^2) (hNear : 4*h^2 ≤ w^2) :
    a*r^2 ≤ b*w ∧ 4*(b*w-a*r^2) ≤ w^2 := by
  constructor <;> nlinarith [sq_nonneg h]

end AbsoluteShtuka.ConicDistance
