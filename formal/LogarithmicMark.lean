import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! Algebra for LOGARITHMIC-MARK.md, SPECTRAL-CONTACTS.md and
CUBIC-SPECTRUM.md. The geometric, conductor and analytic inputs
are separate from these identities. -/

namespace AbsoluteShtuka.LogarithmicMark

variable {K : Type*} [Field K]

/-- The ratio of the two logarithmic forms recovers the line coordinate. -/
theorem differential_ratio (x : K) (hx : x ≠ 0) (hy : x - 1 ≠ 0) :
    (1/(x-1) - 1/x = 1/(x*(x-1))) ∧
    x * (1/(x-1) - 1/x) = 1/(x-1) := by
  constructor <;> field_simp <;> ring

/-- Mixed tame different when the two ramification indices are coprime. -/
theorem tame_mixed (a b : K) (ha : a ≠ 0) (hb : b ≠ 0) :
    (1 - 1/a) + (1 - 1/b) - (1 - 1/(a*b)) =
    (1 - 1/a)*(1 - 1/b) := by
  field_simp
  ring

/-- Pointwise identity before averaging over a ramification group. -/
theorem moved_product (x y z : K) :
    (1-x)+(1-y)+(1-z)-(1-x*y)-(1-x*z)-(1-y*z)+(1-x*y*z) =
    (1-x)*(1-y)*(1-z) := by ring

/-- Relative different composition for a boundary of conductor zero or one. -/
theorem tower_defect (d f e a c : K) :
    (f+e*d) - (e*a-1)*c = (f-(e-1)*c) + e*(d-(a-1)*c) := by ring

/-- Input m is the positive normalized depth. The pure cubic order
has local elementary divisor exponents m/3 and 2m/3, rounded down. -/
theorem cubic_bounds (m : ℕ) (hm : 1 ≤ m) :
    let i := m/3 + 2*m/3
    let s := 2*m/3
    i = m - 1 + (if 3 ∣ m then 1 else 0) ∧
    2*(m-1) ≤ 3*s ∧ s ≤ m-1 ∧ m-1 ≤ i ∧ 2*i ≤ 3*(m-1) := by
  dsimp only
  split
  · rename_i hd
    have hthree : 3 ≤ m := Nat.le_of_dvd hm hd
    omega
  · have hi : m/3 + 2*m/3 = m-1 := by omega
    omega

/-- Eliminating the two label congruences in INERTIA-DIRECTION.md (3).
The given Bezout identity makes the combined multiple explicit. -/
theorem combine_labels (a b c D k u v m n x y : ℤ)
    (hc : c = b+a) (hm : a*D*k + u = b*m) (hn : a*D*k - v = c*n)
    (h : b*x+c*y = 1) :
    ∃ t : ℤ, a^2*D*k = -a*u-(u+v)*b+t*b*c := by
  let z := a^2*D*k+a*u+(u+v)*b
  have hb : z = b*(a*m+u+v) := by
    calc
      z = a*(a*D*k+u) + (u+v)*b := by unfold z; ring
      _ = _ := by rw [hm]; ring
  have hcz : z = c*(a*n+u+v) := by
    calc
      z = a*(a*D*k-v)+(u+v)*c := by rw [hc]; unfold z; ring
      _ = _ := by rw [hn]; ring
  refine ⟨x*(a*n+u+v)+y*(a*m+u+v), ?_⟩
  have hz : z = (x*(a*n+u+v)+y*(a*m+u+v))*b*c := by
    calc
      z = b*x*z+c*y*z := by rw [← add_mul,h,one_mul]
      _ = b*x*(c*(a*n+u+v))+c*y*(b*(a*m+u+v)) := by
        rw [← hcz, ← hb]
      _ = _ := by ring
  rw [← hz]
  unfold z
  ring

end AbsoluteShtuka.LogarithmicMark
