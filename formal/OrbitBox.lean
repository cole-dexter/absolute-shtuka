import Mathlib.Tactic.Abel
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.Ring
import Mathlib.Tactic.NormNum

/-! Algebraic identities for the ordered orbit ratio. The division polynomial
formula, the chord law and the geometric classification of the tensors are
external to this calculation. The finite orientation test is checked in GP. -/

namespace AbsoluteShtuka.OrbitBox

variable {K : Type*} [Field K]

/-- The odd/even weight ratio of four successive division polynomial values. -/
theorem box_of_abscissas {a b c d : K} (ha : a ≠ 0) (hb : b ≠ 0) (hc : c ≠ 0) :
    (-b * d / c ^ 2) / (-a * c / b ^ 2) = b ^ 3 * d / (a * c ^ 3) := by
  field_simp

/-- The additive version of multiplying the three sites by arbitrary pair weights. -/
theorem cancel_pair_weights {G : Type*} [AddCommGroup G] (a b c : Bool → Bool → G) :
    let w := fun i j k => a i j + b j k + c k i
    w true false false + w false true false + w false false true + w true true true =
    w false false false + w true true false + w true false true + w false true true := by
  dsimp
  abel

/-- Adding the two rational chord expressions cancels their mixed term. -/
theorem chords {x y u v a b : K} (p : y^2 = x^3+a*x+b) (q : v^2 = u^3+a*u+b)
    (h : u - x ≠ 0) :
    ((v-y)/(u-x))^2 - u - x + (((v+y)/(u-x))^2 - u - x) - 2*x =
      2*(3*x^2+a)/(u-x) + 4*y^2/(u-x)^2 := by
  field_simp
  linear_combination 2 * q - 2 * p

/-- The first two ordered ratios solve the parameter equations uniquely. -/
theorem recover {A B r s : K} (hr : r - 1 ≠ 0)
    (h₂ : A + B = r) (h₃ : A * r + B = (r*s+1)*r^2) :
    A = ((r*s+1)*r^2-r)/(r-1) ∧ B = r - ((r*s+1)*r^2-r)/(r-1) := by
  have ha : A = ((r*s+1)*r^2-r)/(r-1) := by
    rw [eq_div_iff hr]
    linear_combination h₃ - h₂
  exact ⟨ha, by rw [← ha]; linear_combination h₂⟩

/-- The parameter relation from the tangent formula for doubling. -/
theorem doubling {x y a L A B : K} (hL : L ≠ 0)
    (ha : A * L^2 = 2*(3*x^2+a)) (hb : B * L^3 = 4*y^2)
    (hd : 4*y^2*(L+3*x) = (3*x^2+a)^2) :
    (A^2 - 4*B)*L = 12*B*x := by
  apply mul_left_cancel₀ (pow_ne_zero 3 hL)
  linear_combination (A*L^2+2*(3*x^2+a)) * ha - (4*L+12*x) * hb - 4 * hd

/-- Predicting the next ratio from the first two. -/
theorem predict_fourth {r s : K} (hr : r ≠ 0) (hs : s ≠ 0) (h : r-1 ≠ 0) :
    let A := ((r*s+1)*r^2-r)/(r-1)
    (A/(r*s) + (r-A)/(r*s)^2 - r)/(r*s) = (r*s-1)/(r*s^2*(r-1)) := by
  dsimp
  field_simp
  ring

/-- When only the second ratio is inverted, the equality branch has this factorization. -/
theorem equal_fourth (r s : K) :
    (r*s-1) - s^3*(r-s) = -(s-1)*(s+1)*(r*s-s^2-1) := by
  ring

/-- The model in coordinates X=(x-x₁)/L and W=y/y₁, after clearing denominators. -/
theorem normal_form [CharZero K] {x y a b L X W A B : K}
    (hy : y ≠ 0) (p : y^2 = x^3 + a*x + b)
    (q : (y*W)^2 = (x+L*X)^3 + a*(x+L*X) + b)
    (ha : A * L^2 = 2*(3*x^2+a))
    (hb : B * L^3 = 4*y^2)
    (hd : (A^2 - 4*B)*L = 12*B*x) :
    B^2 * W^2 = B^2 + 2*A*B*X + (A^2 - 4*B)*X^2 + 4*B*X^3 := by
  apply mul_left_cancel₀ (pow_ne_zero 2 hy)
  apply mul_left_cancel₀ (show (4 : K) ≠ 0 by norm_num)
  linear_combination 4*B^2 * q - 4*B^2 * p - 2*B^2*L*X * ha -
    B*L^2*X^2 * hd + (2*A*B*X + (A^2-4*B)*X^2 + 4*B*X^3) * hb

end AbsoluteShtuka.OrbitBox
