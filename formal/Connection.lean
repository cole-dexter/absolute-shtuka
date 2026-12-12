import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! Scalar identities for the trial connection on the cubic w³=t(1−t).
The product and chain rules have already been applied to the displayed derivative data. -/

namespace AbsoluteShtuka.Connection

variable {F : Type*} [Field F]

/-- Writing U=w²ℓ cancels its w' term against the logarithmic derivative of u=w³. -/
theorem change_of_variable [CharZero F] {w dw u du : F} (ℓ dℓ : F)
    (hw : w ≠ 0) (cubic : u = w ^ 3) (chain : du = 3 * w ^ 2 * dw) :
    (2 * w * dw * ℓ + w ^ 2 * dℓ) - (2 / 3 : F) * (du / u) * (w ^ 2 * ℓ) =
      w ^ 2 * dℓ := by
  rw [cubic, chain]
  field_simp [hw]
  ring

/-- On the punctured parameter line, the primitive equation w²ℓ'=1 and the
displayed first-order equation for U=w²ℓ are equivalent. -/
theorem splitting_equation [CharZero F] {w dw t ℓ dℓ : F} (hw : w ≠ 0)
    (cubic : w ^ 3 = t * (1 - t)) (chain : 3 * w ^ 2 * dw = 1 - 2*t) :
    (2 * w * dw * ℓ + w ^ 2 * dℓ) -
      (2 / 3 : F) * ((1 - 2*t) / (t * (1 - t))) * (w ^ 2 * ℓ) = 1 ↔
      w ^ 2 * dℓ = 1 := by
  rw [change_of_variable ℓ dℓ hw cubic.symm chain.symm]

/-- Assuming the linear choices w ↦ aw and ℓ ↦ αℓ, the corresponding transformed
U equals dU, where d denotes the given multiplier αa². -/
theorem scalar_transport (a w α ℓ : F) {d : F} (multiplier : d = α * a ^ 2) :
    (a * w) ^ 2 * (α * ℓ) = d * (w ^ 2 * ℓ) := by
  rw [multiplier]
  ring

/-- On the graph y=−xℓ, the second coordinate dy+xω agrees with −ℓ dx when dℓ=ω. -/
theorem horizontal_graph (x dx ℓ dℓ ω : F) (primitive : dℓ = ω) :
    -(dx * ℓ + x * dℓ) + x * ω = -ℓ * dx := by
  rw [primitive]
  ring

end AbsoluteShtuka.Connection
