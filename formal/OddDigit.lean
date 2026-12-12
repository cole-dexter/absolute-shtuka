import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.Divisibility.Units
import Mathlib.Algebra.Ring.Divisibility.Basic
import Mathlib.Algebra.Ring.Parity
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Ring

/-! Odd-index formula for the first excess digit in HYPERGEOMETRIC.md.
The CM symmetries and the first-digit expansions are arithmetic inputs.
Exact division is performed before reduction into the residue field. -/

namespace AbsoluteShtuka.OddDigit

open Finset

section Exact

variable {K : Type*} [Field K] {F : K → K}

/-- At the indicated arguments complement and inversion force F(2)=2. -/
theorem fixed_two (h2 : (2 : K) ≠ 0)
    (comp : F (1 - (2 : K)⁻¹) = 1 - F (2 : K)⁻¹)
    (inv : F (2 : K)⁻¹ = (F 2)⁻¹) : F 2 = 2 := by
  have half : 1 - (2 : K)⁻¹ = (2 : K)⁻¹ := by field_simp; ring
  rw [half, inv] at comp
  apply inv_injective
  apply mul_left_cancel₀ h2
  rw [mul_inv_cancel₀ h2, two_mul]
  exact eq_sub_iff_add_eq.mp comp

def digit (F : K → K) (p z : K) := (F z - z) / (p*z)

theorem digit_two (p : K) (fix : F 2 = 2) : digit F p 2 = 0 := by
  simp [digit, fix]

theorem digit_complement {p z : K} (hp : p ≠ 0) (hz : z ≠ 0) (hw : 1-z ≠ 0)
    (comp : F (1-z) = 1 - F z) :
    z * digit F p z + (1-z) * digit F p (1-z) = 0 := by
  unfold digit
  rw [comp]
  field_simp
  ring

theorem digit_scale {p : K} (hp : p ≠ 0) (h2 : (2 : K) ≠ 0) (h3 : (3 : K) ≠ 0)
    (comp : F (-2) = 1 - F 3) : 2 * digit F p (-2) = 3 * digit F p 3 := by
  unfold digit
  rw [comp]
  field_simp
  ring

end Exact

section Cancellation

variable {k : Type*} [Field k]

def term (w : ℕ → k) (z : k) (j : ℕ) : k :=
  w j * (z^j - (z^j)⁻¹) / j

def fullSum (s : Finset ℕ) (w : ℕ → k) (z : k) := ∑ j ∈ s, term w z j

def oddSum (s : Finset ℕ) (w : ℕ → k) (z : k) := ∑ j ∈ s.filter Odd, term w z j

theorem term_difference (w : ℕ → k) (z : k) (j : ℕ) :
    term w (-z) j - term w z j = if Odd j then -2 * term w z j else 0 := by
  unfold term
  rcases Nat.even_or_odd j with he | ho
  · rw [he.neg_pow, if_neg (Nat.not_odd_iff_even.mpr he), sub_self]
  · rw [ho.neg_pow, inv_neg, if_pos ho]
    ring

theorem sum_difference (s : Finset ℕ) (w : ℕ → k) (z : k) :
    fullSum s w (-z) - fullSum s w z = -2 * oddSum s w z := by
  unfold fullSum oddSum
  rw [← sum_sub_distrib, Finset.mul_sum, sum_filter]
  exact sum_congr rfl (fun j _ => term_difference w z j)

/-- The same Fermat quotient occurs at both signs. The first-digit
expansion is needed only at these two arguments. -/
theorem odd_formula (s : Finset ℕ) (w : ℕ → k) {d₂ dm d₃ q : k}
    (pos : d₂ = q + fullSum s w 2)
    (neg : dm = q + fullSum s w (-2))
    (fixed : d₂ = 0) (scale : 2*dm = 3*d₃) :
    3*d₃ = -4 * oddSum s w 2 := by
  calc
    3*d₃ = 2 * (dm - d₂) := by rw [fixed, sub_zero, scale]
    _ = 2 * (fullSum s w (-2) - fullSum s w 2) := by rw [neg, pos]; ring
    _ = -4 * oddSum s w 2 := by rw [sum_difference]; ring

theorem odd_vanishing (u v : k) (h2 : (2 : k) ≠ 0) (h3 : (3 : k) ≠ 0)
    (scale : 3*u = -4*v) : u = 0 ↔ v = 0 := by
  have h4 : (-4 : k) ≠ 0 := by
    rw [show (-4 : k) = -(2*2) by ring]
    exact neg_ne_zero.mpr (mul_ne_zero h2 h2)
  rw [← mul_eq_zero_iff_left h3, scale, mul_eq_zero_iff_left h4]

/-- If u is the reduction of the elliptic logarithm divided by p,
the first-digit formula at 3 reads d₃=6u. -/
theorem logarithm_scale {u v d₃ : k} (h2 : (2 : k) ≠ 0)
    (scale : 3*d₃ = -4*v) (log : d₃ = 6*u) : 9*u = -2*v := by
  apply mul_left_cancel₀ h2
  calc
    2*(9*u) = 3*d₃ := by rw [log]; ring
    _ = -4*v := scale
    _ = 2*(-2*v) := by ring

end Cancellation

section Integral

variable {R : Type*} [CommRing R] [IsDomain R] {p : R} {F : R → R}

/-- This orientation of the quotient is meaningful in the valuation ring
even though p is not invertible there. -/
def QuotientAt (F : R → R) (p z d : R) : Prop := F z - z = p * z * d

theorem integral_two {d₂ : R} (hp : p ≠ 0) (h2 : (2 : R) ≠ 0)
    (fix : F 2 = 2) (hd : QuotientAt F p 2 d₂) : d₂ = 0 := by
  unfold QuotientAt at hd
  rw [fix, sub_self] at hd
  exact (mul_eq_zero_iff_left (mul_ne_zero hp h2)).mp hd.symm

theorem integral_scale {dm d₃ : R} (hp : p ≠ 0) (comp : F (-2) = 1 - F 3)
    (hm : QuotientAt F p (-2) dm) (h3 : QuotientAt F p 3 d₃) :
    2*dm = 3*d₃ := by
  unfold QuotientAt at hm h3
  apply mul_left_cancel₀ hp
  calc
    p*(2*dm) = -(p*(-2)*dm) := by ring
    _ = F 3 - 3 := by rw [← hm, comp]; ring
    _ = p*(3*d₃) := by rw [h3]; ring

/-- For n=p-1 at odd residue characteristic, the Fermat quotients
at 2 and -2 agree already before taking residues. -/
theorem same_fermat {n : ℕ} {qm q₂ : R} (hp : p ≠ 0) (he : Even n)
    (hm : p * qm = (-2)^n - 1) (h2 : p * q₂ = 2^n - 1) : qm = q₂ := by
  apply mul_left_cancel₀ hp
  rw [hm, h2, he.neg_pow]

theorem remove_p (hp : p ≠ 0) (x : R) (m : ℕ) :
    p^(m+1) ∣ p*x ↔ p^m ∣ x := by
  rw [pow_succ']
  constructor
  · rintro ⟨q, hq⟩
    rw [mul_assoc] at hq
    exact ⟨q, mul_left_cancel₀ hp hq⟩
  · rintro ⟨q, hq⟩
    exact ⟨q, by rw [hq, mul_assoc]⟩

theorem next_power {z d : R} (hp : p ≠ 0) (hd : QuotientAt F p z d) (m : ℕ) :
    p^(m+1) ∣ F z - z ↔ p^m ∣ z*d := by
  unfold QuotientAt at hd
  rw [hd, mul_assoc, remove_p hp]

/-- The complementary contacts test the same power at every level.
Stripping the first factor p then gives the test on either digit. -/
theorem depth_equivalence {dm d₃ : R} (hp : p ≠ 0) (h2 : IsUnit (2 : R)) (h3 : IsUnit (3 : R))
    (comp : F (-2) = 1 - F 3)
    (hm : QuotientAt F p (-2) dm) (hd : QuotientAt F p 3 d₃) (m : ℕ) :
    (p^(m+1) ∣ F 3 - 3 ↔ p^m ∣ d₃) ∧ (p^m ∣ d₃ ↔ p^m ∣ dm) := by
  constructor
  · rw [next_power hp hd, h3.dvd_mul_left]
  · rw [← h3.dvd_mul_left, ← integral_scale hp comp hm hd, h2.dvd_mul_left]

variable {k : Type*} [Field k]

/-- Transfer the identities through the residue map. Only the expansions
at 2 and -2 are needed, with fixed weights in the two evaluations. -/
theorem reduced_formula (red : R →+* k) (s : Finset ℕ) (w : ℕ → k)
    {dm d₂ d₃ qm q₂ : R} {n : ℕ} (hp : p ≠ 0) (h2 : (2 : R) ≠ 0)
    (fix : F 2 = 2) (comp : F (-2) = 1 - F 3)
    (dz : QuotientAt F p 2 d₂) (dn : QuotientAt F p (-2) dm) (dt : QuotientAt F p 3 d₃)
    (he : Even n) (fm : p * qm = (-2)^n - 1) (fp : p * q₂ = 2^n - 1)
    (pos : red d₂ = red q₂ + fullSum s w 2)
    (neg : red dm = red qm + fullSum s w (-2)) :
    3 * red d₃ = -4 * oddSum s w 2 := by
  rw [same_fermat hp he fm fp] at neg
  have hz : red d₂ = 0 := by rw [integral_two hp h2 fix dz, map_zero]
  have hs := congrArg red (integral_scale hp comp dn dt)
  simp only [map_mul, map_ofNat] at hs
  exact odd_formula s w pos neg hz hs

/-- The residue kernel is pR. The first excess layer is detected by
the odd sum alone. -/
theorem first_layer (red : R →+* k) (ker : ∀ a, red a = 0 ↔ p ∣ a)
    (s : Finset ℕ) (w : ℕ → k) {d₃ : R} (hp : p ≠ 0) (h2 : (2 : k) ≠ 0)
    (hd : QuotientAt F p 3 d₃) (scale : 3 * red d₃ = -4 * oddSum s w 2) :
    p^2 ∣ F 3 - 3 ↔ oddSum s w 2 = 0 := by
  have h4 : (-4 : k) ≠ 0 := by
    rw [show (-4 : k) = -(2*2) by ring]
    exact neg_ne_zero.mpr (mul_ne_zero h2 h2)
  rw [next_power hp hd 1, pow_one, ← ker, map_mul, map_ofNat, scale, mul_eq_zero_iff_left h4]

omit [IsDomain R] in
/-- A Taylor congruence to one order beyond the logarithm determines
divisibility by every power. Only the upper bound on its order is needed. -/
theorem taylor_contact {a : ℕ} {ℓ : R} (h18 : IsUnit (18 : R))
    (upper : ¬p^(a+1) ∣ ℓ) (taylor : p^(a+1) ∣ (F 3 - 3) - 18*ℓ) (m : ℕ) :
    p^m ∣ F 3 - 3 ↔ p^m ∣ ℓ := by
  by_cases hm : m ≤ a+1
  · rw [dvd_iff_dvd_of_dvd_sub ((pow_dvd_pow p hm).trans taylor), h18.dvd_mul_left]
  · have hd := pow_dvd_pow p (show a+1 ≤ m by omega)
    have hf : ¬p^(a+1) ∣ F 3 - 3 := by
      rw [dvd_iff_dvd_of_dvd_sub taylor, h18.dvd_mul_left]
      exact upper
    exact iff_of_false (fun h => hf (hd.trans h)) (fun h => upper (hd.trans h))

/-- With ℓ=p*u, the Taylor congruence modulo p² gives the precise
logarithm scaling of the odd sum after cancellation of one p. -/
theorem odd_logarithm (red : R →+* k) (ker : ∀ x, red x = 0 ↔ p ∣ x)
    (s : Finset ℕ) (w : ℕ → k) {d₃ u : R} (hp : p ≠ 0) (h2 : (2 : k) ≠ 0)
    (hd : QuotientAt F p 3 d₃) (taylor : p^2 ∣ (F 3 - 3) - 18*(p*u))
    (scale : 3 * red d₃ = -4 * oddSum s w 2) :
    9 * red u = -2 * oddSum s w 2 := by
  unfold QuotientAt at hd
  rw [hd, show p*3*d₃ - 18*(p*u) = p * (3*d₃ - 18*u) by ring,
    remove_p hp _ 1, pow_one, ← ker, map_sub, sub_eq_zero,
    map_mul, map_mul, map_ofNat, map_ofNat] at taylor
  apply mul_left_cancel₀ h2
  calc
    2 * (9 * red u) = 18 * red u := by ring
    _ = 3 * red d₃ := taylor.symm
    _ = -4 * oddSum s w 2 := scale
    _ = 2 * (-2 * oddSum s w 2) := by ring

end Integral

end AbsoluteShtuka.OddDigit
