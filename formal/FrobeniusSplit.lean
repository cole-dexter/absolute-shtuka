import Mathlib.Algebra.Module.Basic
import Mathlib.Algebra.Module.LinearMap.Basic
import Mathlib.Logic.Function.Iterate
import Mathlib.Tactic.Abel

/-!
A fixed lift in a one-dimensional quotient, computed from a linearized Frobenius.
The linearization and its polynomial relation are hypotheses.
-/

namespace AbsoluteShtuka.FrobeniusSplit

variable {K U : Type*} [Field K] [AddCommGroup U] [Module K U]

/-- An operator in coordinates adapted to the extension, with identity on the quotient. -/
def block (A : U →ₗ[K] U) (b : U) (z : U × K) : U × K :=
  (A z.1 + z.2 • b, z.2)

variable (A : U →ₗ[K] U) (a q : K) (b : U)

theorem fixed_iff (x : U) :
    block A b (x, 1) = (x, 1) ↔ x - A x = b := by
  simp only [block, one_smul, Prod.mk.injEq, and_true]
  rw [sub_eq_iff_eq_add', eq_comm]

theorem lift_unique (hinj : Function.Injective (fun x => x - A x))
    {x y : U} (hx : block A b (x, 1) = (x, 1)) (hy : block A b (y, 1) = (y, 1)) :
    x = y := by
  exact hinj (((fixed_iff A b x).mp hx).trans ((fixed_iff A b y).mp hy).symm)

/-- Inverting 1 − A when the characteristic polynomial at 1 is nonzero. -/
def correction (A : U →ₗ[K] U) (a q : K) (v : U) : U :=
  (1 - a + q)⁻¹ • ((1 - a) • v + A v)

variable (poly : ∀ x, A (A x) = a • A x - q • x) (unitAtOne : 1 - a + q ≠ 0)

include poly unitAtOne

theorem correction_left_inverse (x : U) :
    correction A a q (x - A x) = x := by
  have h : (1 - a) • (x - A x) + A (x - A x) = (1 - a + q) • x := by
    simp only [map_sub, poly, add_smul, sub_smul, one_smul, smul_sub]
    abel
  rw [correction, h, inv_smul_smul₀ unitAtOne]

theorem correction_right_inverse :
    correction A a q b - A (correction A a q b) = b := by
  have h : ((1 - a) • b + A b) - A ((1 - a) • b + A b) = (1 - a + q) • b := by
    rw [map_add, map_smul, poly]
    simp only [add_smul, sub_smul, one_smul]
    abel
  unfold correction
  rw [map_smul, ← smul_sub, h, inv_smul_smul₀ unitAtOne]

theorem fixed_lift_iff (x : U) :
    block A b (x, 1) = (x, 1) ↔ x = correction A a q b := by
  rw [fixed_iff]
  constructor
  · intro h
    rw [← h, correction_left_inverse A a q poly unitAtOne]
  · intro h
    rw [h, correction_right_inverse A a q b poly unitAtOne]

/-- Moving the reference lift by s changes the fixed coordinate by −s. -/
theorem shift_reference (s : U) :
    correction A a q (b + A s - s) = correction A a q b - s := by
  symm
  apply (fixed_lift_iff A a q _ poly unitAtOne _).mp
  rw [fixed_iff, map_sub]
  calc
    _ = (correction A a q b - A (correction A a q b)) + A s - s := by abel
    _ = _ := by rw [correction_right_inverse A a q b poly unitAtOne]

/-- On the fiber above 1 the one-step map need not be K-linear.
If an iterate is the affine map A(·)+b then the unique fixed lift already
descends to a fixed lift under the one-step map. -/
theorem fixed_before_iteration (step : U → U) (n : ℕ)
    (linearized : ∀ x, step^[n] x = A x + b) (x : U) :
    step x = x ↔ x = correction A a q b := by
  have h (y : U) : step^[n] y = y ↔ y = correction A a q b := by
    rw [← fixed_lift_iff A a q b poly unitAtOne]
    simp only [linearized, block, one_smul, Prod.mk.injEq, and_true]
  constructor
  · intro hx
    exact (h x).mp (Function.iterate_fixed hx n)
  · intro hx
    have fx := (h x).mpr hx
    have moved : step^[n] (step x) = step x := by
      rw [← Function.iterate_succ_apply, Function.iterate_succ_apply', fx]
    exact ((h (step x)).mp moved).trans hx.symm

/-- An intertwiner of two maps on the fibers above 1 carries the fixed lift to
the fixed lift. The coefficient fields and linearized operators may differ. -/
theorem transport {L V : Type*} [Field L] [AddCommGroup V] [Module L V]
    (B : V →ₗ[L] V) (a' q' : L) (b' : V)
    (poly' : ∀ y, B (B y) = a' • B y - q' • y) (unitAtOne' : 1 - a' + q' ≠ 0)
    (f : U → V) (commutes : ∀ x, f (A x + b) = B (f x) + b') :
    f (correction A a q b) = correction B a' q' b' := by
  have fixed := (sub_eq_iff_eq_add'.mp (correction_right_inverse A a q b poly unitAtOne))
  apply (fixed_lift_iff B a' q' b' poly' unitAtOne' _).mp
  simp only [block, one_smul, ← commutes, ← fixed]

end AbsoluteShtuka.FrobeniusSplit
