import Mathlib.Data.Int.ModEq
import Mathlib.Data.Nat.Prime.Basic
import Mathlib.RingTheory.Coprime.Lemmas

/-! Integer arithmetic of a supersingular precision test.
The scaled coefficients, initial congruence and two-step recurrence are inputs.
The formal logarithm and its relation to geometric jet data are not assumed
to follow from the integer calculation. -/

namespace AbsoluteShtuka.JetPrecision

variable {p q u : ℤ} {c : ℕ → ℤ} {s n m : ℕ}

/-- Telescope a sequence along one parity of the coefficient indices. -/
theorem alternating (step : ∀ j < n, q ∣ c (j + 1) + c j) :
    c n ≡ (-1) ^ n * c 0 [ZMOD q] := by
  induction n with
  | zero => simp
  | succ n ih =>
    have prev := ih (fun j hj => step j (by omega))
    have next : c (n + 1) ≡ -c n [ZMOD q] := by
      rw [Int.modEq_comm, Int.modEq_iff_dvd, sub_neg_eq_add]
      exact step n (by omega)
    simpa [pow_succ] using next.trans prev.neg

/-- A vanishing initial difference stays zero at the same precision. -/
theorem zero_output (seed : q ∣ c 0) (step : ∀ j < n, q ∣ c (j + 1) + c j) :
    q ∣ c n := by
  apply Int.modEq_zero_iff_dvd.mp
  exact (alternating step).trans (dvd_mul_of_dvd_right seed _).modEq_zero_int

/-- For odd indices 2j+1, the leading digit alternates sign. -/
theorem leading_digit (seed : c 0 ≡ p ^ (s - 1) * u [ZMOD p ^ s])
    (step : ∀ j < n, p ^ s ∣ c (j + 1) + c j) :
    c n ≡ p ^ (s - 1) * ((-1) ^ n * u) [ZMOD p ^ s] := by
  rw [mul_left_comm (p ^ (s - 1))]
  exact (alternating step).trans (seed.mul_left _)

/-- At j = s−1 the scaled coefficient has exact order s−1. -/
theorem exact_order (hp : p ≠ 0) (hs : 1 ≤ s) (unit : ¬p ∣ u)
    (seed : c 0 ≡ p ^ (s - 1) * u [ZMOD p ^ s])
    (step : ∀ j < s - 1, p ^ s ∣ c (j + 1) + c j) :
    p ^ (s - 1) ∣ c (s - 1) ∧ ¬p ^ s ∣ c (s - 1) := by
  have digit := leading_digit seed step
  constructor
  · have lower := digit.of_dvd (pow_dvd_pow p (Nat.sub_le s 1))
    exact Int.modEq_zero_iff_dvd.mp (lower.trans (dvd_mul_right _ _).modEq_zero_int)
  · intro high
    have h := Int.modEq_zero_iff_dvd.mp (digit.symm.trans high.modEq_zero_int)
    have power : p ^ s = p ^ (s - 1) * p := by
      rw [← pow_succ, Nat.sub_add_cancel hs]
    rw [power] at h
    have signed := (mul_dvd_mul_iff_left (pow_ne_zero _ hp)).mp h
    exact unit ((isUnit_neg_one.pow (s - 1)).dvd_mul_left.mp signed)

/-- If the unscaled coefficient is integral, its residue is explicit. -/
theorem unscaled_digit (hp : p ≠ 0) (hs : 1 ≤ s)
    (seed : c 0 ≡ p ^ (s - 1) * u [ZMOD p ^ s])
    (step : ∀ j < s - 1, p ^ s ∣ c (j + 1) + c j)
    {x : ℤ} (scaled : c (s - 1) = p ^ (s - 1) * x) :
    x ≡ (-1) ^ (s - 1) * u [ZMOD p] := by
  have h := (leading_digit seed step).dvd
  have power : p ^ s = p ^ (s - 1) * p := by
    rw [← pow_succ, Nat.sub_add_cancel hs]
  rw [scaled, ← mul_sub, power] at h
  exact Int.modEq_iff_dvd.mpr ((mul_dvd_mul_iff_left (pow_ne_zero _ hp)).mp h)

/-- The coefficient is at index 2s−1. Its successor is inside order m
exactly when s is at most the integer half of m. -/
theorem precision_window (hs : 1 ≤ s) :
    2 * (s - 1) + 1 = 2 * s - 1 ∧ (2 * (s - 1) + 2 ≤ m ↔ s ≤ m / 2) ∧
      (m < 2 * s ↔ m / 2 + 1 ≤ s) := by
  omega

/-- Equality of the scaled coefficients through index m−1 forces the
lower bound on s, assuming the recurrence and its nonzero seed. -/
theorem precision_bound (hp : p ≠ 0) (hs : 1 ≤ s) (unit : ¬p ∣ u)
    (seed : c 0 ≡ p ^ (s - 1) * u [ZMOD p ^ s])
    (step : ∀ j < s - 1, p ^ s ∣ c (j + 1) + c j)
    (agree : ∀ j, 2 * j + 1 < m → p ^ (j + 1) ∣ c j) :
    m / 2 + 1 ≤ s := by
  apply (precision_window (m := m) hs).2.2.mp
  apply Nat.lt_of_not_ge
  intro visible
  have h := agree (s - 1) (by omega)
  rw [Nat.sub_add_cancel hs] at h
  exact (exact_order hp hs unit seed step).2 h

/-- Recover the scalar from one unit coefficient. The scalars themselves
need not be units. -/
theorem frame_cancel {a b v : ℤ} (hp : p.natAbs.Prime) (unit : ¬p ∣ a)
    (same : a ≡ b [ZMOD p ^ s]) (scaled : u * a ≡ v * b [ZMOD p ^ s]) :
    u ≡ v [ZMOD p ^ s] := by
  have cop : IsCoprime p a := by
    apply Int.isCoprime_iff_gcd_eq_one.mpr
    exact hp.coprime_iff_not_dvd.mpr (fun h => unit (Int.natAbs_dvd_natAbs.mp h))
  have h := (scaled.trans (same.symm.mul_left v)).dvd
  rw [← sub_mul] at h
  exact Int.modEq_iff_dvd.mpr (cop.pow_left.dvd_of_dvd_mul_right h)

/-- Two sequences of integer coefficients, indexed by the even and odd
powers of p. Assuming the displayed recurrences, these powers alone
detect both precisions. No assertion about other degrees is used here. -/
theorem framed_powers_iff (hp : p.natAbs.Prime) (hs : 1 ≤ s) (hm : 1 ≤ m)
    {x y : ℤ} (hx : ¬p ∣ x) (unit : ¬p ∣ u) (e e' o o' : ℕ → ℤ)
    (invertible : ∀ j, ¬p ∣ e j)
    (even_seed : e 0 = e' 0)
    (even_step : ∀ j, p ^ s ∣ (e (j+1) - e' (j+1)) + (e j - e' j))
    (odd_seed : o 0 - o' 0 ≡ p ^ (s - 1) * u [ZMOD p ^ s])
    (odd_step : ∀ j, p ^ s ∣ (o (j+1) - o' (j+1)) + (o j - o' j)) :
    ((∀ j, 2 * j < m → x * e j ≡ y * e' j [ZMOD p ^ (j+1)]) ∧
     (∀ j, 2 * j + 1 < m → x * o j ≡ y * o' j [ZMOD p ^ (j+1)])) ↔
    m / 2 + 1 ≤ s ∧ x ≡ y [ZMOD p ^ ((m + 1) / 2)] := by
  have hp0 : p ≠ 0 := fun h => hp.ne_zero (by simp [h])
  have even : ∀ j, e j ≡ e' j [ZMOD p ^ s] := by
    intro j
    apply Int.modEq_iff_dvd.mpr
    rw [← neg_sub, dvd_neg]
    exact zero_output (c := fun i => e i - e' i) (by simp [even_seed])
      (fun i _ => even_step i)
  constructor
  · rintro ⟨even_obs, odd_obs⟩
    have recover : ∀ j, 2 * j < m → j + 1 ≤ s → x ≡ y [ZMOD p ^ (j+1)] :=
      fun j hj hjs => frame_cancel hp (invertible j)
        ((even j).of_dvd (pow_dvd_pow p hjs)) (even_obs j hj)
    have precision : m / 2 + 1 ≤ s := by
      by_contra bad
      have xy := recover (s - 1) (by omega) (by omega)
      have obs := odd_obs (s - 1) (by omega)
      rw [Nat.sub_add_cancel hs] at xy obs
      rw [mul_comm x, mul_comm y] at obs
      have vanish := (frame_cancel hp hx xy obs).symm.dvd
      exact (exact_order (c := fun j => o j - o' j) hp0 hs unit odd_seed
        (fun j _ => odd_step j)).2 vanish
    have xy := recover ((m - 1) / 2) (by omega) (by omega)
    rw [show (m - 1) / 2 + 1 = (m + 1) / 2 by omega] at xy
    exact ⟨precision, xy⟩
  · rintro ⟨precision, xy⟩
    constructor
    · intro j hj
      exact (xy.of_dvd (pow_dvd_pow p (by omega))).mul
        ((even j).of_dvd (pow_dvd_pow p (by omega)))
    · intro j hj
      have digit := leading_digit (c := fun i => o i - o' i) (n := j)
        odd_seed (fun i _ => odd_step i)
      have low := digit.of_dvd (pow_dvd_pow p (show j + 1 ≤ s by omega))
      have div : p ^ (j + 1) ∣ p ^ (s - 1) * ((-1) ^ j * u) :=
        dvd_mul_of_dvd_left (pow_dvd_pow p (by omega)) _
      have same : o' j ≡ o j [ZMOD p ^ (j+1)] :=
        Int.modEq_iff_dvd.mpr (Int.modEq_zero_iff_dvd.mp (low.trans div.modEq_zero_int))
      exact (xy.of_dvd (pow_dvd_pow p (by omega))).mul same.symm

end AbsoluteShtuka.JetPrecision
