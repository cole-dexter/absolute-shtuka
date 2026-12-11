import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! Algebra of the cubic cover u(t) w³ = u(z) pointed by (t,1), u(z)=z(1−z). -/

namespace AbsoluteShtuka.Pointed

variable {F : Type*} [Field F]

def u (z : F) : F := z * (1 - z)

/-- The evaluations of the same cubic lift factor at the moving and marked points. -/
def normalized (atZ atT : F) : F := atZ / atT

theorem fixes_marked_coordinate {atT : F} (ht : atT ≠ 0) :
    normalized atT atT = 1 := div_self ht

/-- Express the cube of the normalized multiplier in the base coordinates. -/
theorem normalized_cube {z t Rz Rt atZ atT : F}
    (hz : atZ ^ 3 = u Rz / u z) (ht : atT ^ 3 = u Rt / u t) :
    (normalized atZ atT) ^ 3 = u Rz * u t / (u z * u Rt) := by
  unfold normalized
  rw [div_pow, hz, ht]
  simp only [div_eq_mul_inv, mul_inv_rev, inv_inv]
  ring

theorem maps_pointed_cubic {z t Rz Rt atZ atT w : F}
    (hz : atZ ^ 3 = u Rz / u z) (ht : atT ^ 3 = u Rt / u t)
    (source : u t * w ^ 3 = u z) (huz : u z ≠ 0) (huRt : u Rt ≠ 0) :
    u Rt * (normalized atZ atT * w) ^ 3 = u Rz := by
  rw [mul_pow, normalized_cube hz ht]
  field_simp [huz, huRt]
  rw [← source]
  ring

/-- The function g and derivative d determine the normalized factor without choosing α. -/
theorem intrinsic_factor {atZ atT α gz gt dz dt : F}
    (hα : α ≠ 0) (hz : atZ ≠ 0) (ht : atT ≠ 0)
    (cubeZ : gz = atZ ^ 3) (cubeT : gt = atT ^ 3)
    (derivZ : dz = α * atZ ^ 2) (derivT : dt = α * atT ^ 2) :
    normalized atZ atT = gz * dt / (gt * dz) := by
  rw [normalized, cubeZ, cubeT, derivZ, derivT]
  field_simp [hα, hz, ht]

/-- The normalized multiplier pulls the invariant differential back by the scalar d(t). -/
theorem pointed_differential {atZ atT α dz dt : F} (hz : atZ ≠ 0)
    (derivZ : dz = α * atZ ^ 2) (derivT : dt = α * atT ^ 2) :
    dz / (normalized atZ atT) ^ 2 = dt := by
  rw [normalized, derivZ, derivT]
  simp only [div_pow, div_div_eq_mul_div]
  field_simp [hz]

/-- For composable maps, use the second factor at the images of z and t. -/
theorem composition (atZ atT atRz atRt : F) :
    normalized (atRz * atZ) (atRt * atT) =
      normalized atRz atRt * normalized atZ atT := by
  unfold normalized
  simp only [div_eq_mul_inv, mul_inv_rev]
  ring

/-- A common nonzero rescaling, including a deck factor, cancels. -/
theorem deck_invariance {ζ : F} (hζ : ζ ≠ 0) (atZ atT : F) :
    normalized (ζ * atZ) (ζ * atT) = normalized atZ atT := by
  rw [composition, fixes_marked_coordinate hζ, one_mul]

/-- With the reduced degree-seven factor, the pointed map has second coordinate w⁷. -/
theorem seventh_power {z t w : F} (ht : u t ≠ 0) (source : u t * w ^ 3 = u z) :
    (u z / u t) ^ 2 * w = w ^ 7 := by
  rw [← source, mul_div_cancel_left₀ _ ht]
  ring

end AbsoluteShtuka.Pointed
