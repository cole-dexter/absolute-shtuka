import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Tactic.Ring

/-!
Arithmetic of the comparison from first jets. Geometry supplies the rows
and their divisibility conditions. The arguments in this file are algebraic.
-/
namespace AbsoluteShtuka.JetTransfer

variable {R : Type*} [CommRing R] {p u v : R}

/-- Divisibility in the Frobenius order. The proof still works in tensor
orders with zero divisors as long as u remains regular. -/
theorem row_ideal (regular : IsLeftRegular u) (relation : u*v = p)
    (x : R) (r : ℕ) : p^r ∣ u^r*x ↔ v^r ∣ x := by
  rw [← relation, mul_pow]
  constructor
  · rintro ⟨t, ht⟩
    refine ⟨t, ?_⟩
    rw [mul_assoc] at ht
    have cancel (j : ℕ) : IsLeftRegular (u^j) := by
      induction j with
      | zero =>
        intro a b h
        simpa using h
      | succ j ih =>
        intro a b h
        change u^(j+1)*a = u^(j+1)*b at h
        rw [pow_succ', mul_assoc, mul_assoc] at h
        exact ih (regular h)
    exact cancel r ht
  · rintro ⟨t, rfl⟩
    exact ⟨t, (mul_assoc _ _ _).symm⟩

theorem shifted_scalar (relation : u*v = p) (x : R) (r : ℕ) :
    u^r * (v^r*x) = p^r*x := by
  rw [← mul_assoc, ← mul_pow, relation]

/-- Coordinates in the integer basis 1, u of the quadratic order. -/
abbrev Row := ℤ × ℤ

def nextRow (p a : ℤ) (x : Row) : Row :=
  (-p*x.2, x.1+a*x.2)

def dualRow (p a : ℤ) (x : Row) : Row :=
  (a*x.1+p*x.2, -x.1)

def scale (n : ℤ) (x : Row) : Row := (n*x.1, n*x.2)

theorem next_dual (p a : ℤ) (x : Row) :
    nextRow p a (dualRow p a x) = scale p x := by
  ext <;> simp [nextRow, dualRow, scale]

theorem dual_next (p a : ℤ) (x : Row) :
    dualRow p a (nextRow p a x) = scale p x := by
  ext <;> simp [nextRow, dualRow, scale]
  ring

theorem next_scale (p a n : ℤ) (x : Row) :
    nextRow p a (scale n x) = scale n (nextRow p a x) := by
  ext <;> simp [nextRow, scale] <;> ring

theorem iterate_scale (p a n : ℤ) (x : Row) (r : ℕ) :
    (nextRow p a)^[r] (scale n x) = scale n ((nextRow p a)^[r] x) := by
  induction r with
  | zero => rfl
  | succ r ih =>
    rw [Function.iterate_succ_apply', ih, next_scale, Function.iterate_succ_apply']

/-- Moving the final pair of the minimal comparison back r times. -/
theorem transfer (p a : ℤ) (x : Row) (r : ℕ) :
    (nextRow p a)^[r] ((dualRow p a)^[r] x) = scale (p^r) x := by
  induction r with
  | zero => simp [scale]
  | succ r ih =>
    rw [Function.iterate_succ_apply' (dualRow p a),
        Function.iterate_succ_apply (nextRow p a), next_dual, iterate_scale, ih]
    ext <;> simp [scale, pow_succ] <;> ring

theorem last_pair (p a : ℤ) (r : ℕ) :
    let x := (nextRow p a)^[r] ((dualRow p a)^[r] (1,0))
    (x, nextRow p a x) = ((p^r,0), (0,p^r)) := by
  simp [transfer, scale, nextRow]

/-- The test using consecutive second coordinates is equivalent to
divisibility of a whole row. -/
theorem coefficient_test (p a n : ℤ) (x : Row) :
    (n ∣ x.2 ∧ n ∣ (nextRow p a x).2) ↔ (n ∣ x.1 ∧ n ∣ x.2) := by
  change (n ∣ x.2 ∧ n ∣ x.1+a*x.2) ↔ _
  constructor
  · rintro ⟨h, h'⟩
    exact ⟨by simpa using dvd_sub h' (dvd_mul_of_dvd_right h a), h⟩
  · rintro ⟨h, h'⟩
    exact ⟨h', dvd_add h (dvd_mul_of_dvd_right h' a)⟩

end AbsoluteShtuka.JetTransfer
