import Mathlib.Data.Int.ModEq
import Mathlib.RingTheory.Coprime.Lemmas
import Mathlib.Tactic.Ring

/-! Congruence tests for a common tangent scalar over ℤ[1/6].
We work with a numerator x and denominator y supported on 2 and 3, allowing
negative exponents in their ratio. All inputs about the elliptic comparison
are congruences after clearing denominators. Existence of auxiliary primes
in general is external. The certificates for 37 and 113 are checked here. -/

namespace AbsoluteShtuka.FrameDescent

/-- A signed integer supported on 2 and 3. -/
def Supported (x : ℤ) : Prop :=
  ∃ i a b : ℕ, x = (-1 : ℤ) ^ i * 2 ^ a * 3 ^ b

variable {x y q Q : ℤ}

theorem Supported.coprime_seven (hx : Supported x) : IsCoprime 7 x := by
  obtain ⟨i, a, b, rfl⟩ := hx
  have hs : IsCoprime (7 : ℤ) (-1) := Int.isCoprime_iff_gcd_eq_one.mpr (by decide)
  have ht : IsCoprime (7 : ℤ) 2 := Int.isCoprime_iff_gcd_eq_one.mpr (by decide)
  have hu : IsCoprime (7 : ℤ) 3 := Int.isCoprime_iff_gcd_eq_one.mpr (by decide)
  exact (hs.pow_right.mul_right ht.pow_right).mul_right hu.pow_right

private theorem evaluate {d : ℕ} {r s t : ℤ} (i a b : ℕ)
    (sign : (-1 : ℤ) ^ d ≡ r [ZMOD q]) (two : (2 : ℤ) ^ d ≡ s [ZMOD q])
    (three : (3 : ℤ) ^ d ≡ t [ZMOD q]) :
    ((-1 : ℤ) ^ i * 2 ^ a * 3 ^ b) ^ d ≡ r ^ i * s ^ a * t ^ b [ZMOD q] := by
  rw [mul_pow, mul_pow, pow_right_comm (-1 : ℤ), pow_right_comm (2 : ℤ),
    pow_right_comm (3 : ℤ)]
  exact ((sign.pow i).mul (two.pow a)).mul (three.pow b)

/-- The product of the quadratic signs at 5 and 11 is the sign at 7. -/
theorem signs (hx : Supported x) :
    ∃ r s : ℤ, (r = 1 ∨ r = -1) ∧ (s = 1 ∨ s = -1) ∧
      x ^ 2 ≡ r [ZMOD 5] ∧ x ^ 5 ≡ s [ZMOD 11] ∧ x ^ 3 ≡ r * s [ZMOD 7] := by
  obtain ⟨i, a, b, rfl⟩ := hx
  refine ⟨(-1) ^ (a+b), (-1) ^ (i+a), neg_one_pow_eq_or _ _, neg_one_pow_eq_or _ _, ?_, ?_, ?_⟩
  · simpa only [one_pow, one_mul, pow_add] using
      evaluate (q := 5) (d := 2) (r := 1) (s := -1) (t := -1) i a b
        (by decide) (by decide) (by decide)
  · simpa only [one_pow, mul_one, pow_add] using
      evaluate (q := 11) (d := 5) (r := -1) (s := -1) (t := 1) i a b
        (by decide) (by decide) (by decide)
  · have hs : (-1 : ℤ) ^ (a+b) * (-1) ^ (i+a) = (-1) ^ i * (-1) ^ b := by
      rw [← pow_add, show a+b+(i+a) = i+b+2*a by omega, pow_add, pow_mul,
        show (-1 : ℤ) ^ 2 = 1 by decide, one_pow, mul_one, pow_add]
    rw [hs]
    simpa only [one_pow, mul_one] using
      evaluate (q := 7) (d := 3) (r := -1) (s := 1) (t := -1) i a b
        (by decide) (by decide) (by decide)

theorem quadratic (hx : Supported x) (hy : Supported y)
    (at5 : x ≡ y [ZMOD 5]) (at11 : x ≡ y [ZMOD 11]) :
    x ^ 3 ≡ y ^ 3 [ZMOD 7] := by
  obtain ⟨r, s, hr, hs, a, b, c⟩ := signs hx
  obtain ⟨r', s', hr', hs', a', b', c'⟩ := signs hy
  have er : r = r' := by
    have h := a.symm.trans ((at5.pow 2).trans a')
    rcases hr with rfl | rfl <;> rcases hr' with rfl | rfl <;> revert h <;> decide
  have es : s = s' := by
    have h := b.symm.trans ((at11.pow 5).trans b')
    rcases hs with rfl | rfl <;> rcases hs' with rfl | rfl <;> revert h <;> decide
  rw [er, es] at c
  exact c.trans c'.symm

/-- To transfer equality from q to Q, raise a scalar to powers d and e
respectively. Both characters read the same exponent a + h b modulo n.
Only the first character needs full order n. -/
structure Certificate (q Q : ℤ) (d e n h : ℕ) (g G : ℤ) : Prop where
  pos : 0 < n
  sign : (-1 : ℤ) ^ d ≡ 1 [ZMOD q]
  two : (2 : ℤ) ^ d ≡ g [ZMOD q]
  three : (3 : ℤ) ^ d ≡ g ^ h [ZMOD q]
  period : g ^ n ≡ 1 [ZMOD q]
  injective : ∀ i j : Fin n, g ^ i.val ≡ g ^ j.val [ZMOD q] → i = j
  sign' : (-1 : ℤ) ^ e ≡ 1 [ZMOD Q]
  two' : (2 : ℤ) ^ e ≡ G [ZMOD Q]
  three' : (3 : ℤ) ^ e ≡ G ^ h [ZMOD Q]
  period' : G ^ n ≡ 1 [ZMOD Q]

private theorem read_power {d n h : ℕ} {g : ℤ} (i a b : ℕ)
    (sign : (-1 : ℤ) ^ d ≡ 1 [ZMOD q])
    (two : (2 : ℤ) ^ d ≡ g [ZMOD q]) (three : (3 : ℤ) ^ d ≡ g ^ h [ZMOD q])
    (period : g ^ n ≡ 1 [ZMOD q]) :
    ((-1 : ℤ) ^ i * 2 ^ a * 3 ^ b) ^ d ≡ g ^ ((a+h*b) % n) [ZMOD q] := by
  have formula := evaluate i a b sign two three
  rw [one_pow, one_mul, ← pow_mul, ← pow_add] at formula
  apply formula.trans
  have reduce := (period.pow ((a+h*b)/n)).mul_left (g ^ ((a+h*b)%n))
  rwa [one_pow, mul_one, ← pow_mul, ← pow_add, Nat.mod_add_div] at reduce

theorem Certificate.transfer {d e n h : ℕ} {g G : ℤ}
    (proof : Certificate q Q d e n h g G) (hx : Supported x) (hy : Supported y)
    (atq : x ≡ y [ZMOD q]) : x ^ e ≡ y ^ e [ZMOD Q] := by
  obtain ⟨i, a, b, rfl⟩ := hx
  obtain ⟨j, c, f, rfl⟩ := hy
  have src := read_power i a b proof.sign proof.two proof.three proof.period
  have dst := read_power j c f proof.sign proof.two proof.three proof.period
  have same := proof.injective ⟨_, Nat.mod_lt (a+h*b) proof.pos⟩
    ⟨_, Nat.mod_lt (c+h*f) proof.pos⟩ (src.symm.trans ((atq.pow d).trans dst))
  have index : (a+h*b) % n = (c+h*f) % n := congrArg Fin.val same
  have left := read_power i a b proof.sign' proof.two' proof.three' proof.period'
  have right := read_power j c f proof.sign' proof.two' proof.three' proof.period'
  rw [index] at left
  exact left.trans right.symm

theorem cubic_certificate : Certificate 37 7 12 2 3 2 26 4 := by
  constructor <;> decide

theorem auxiliary_certificate : Certificate 113 49 16 6 7 3 109 15 := by
  constructor <;> decide

/-- The three first-order tests force agreement modulo seven. -/
theorem first_order (hx : Supported x) (hy : Supported y) (at5 : x ≡ y [ZMOD 5])
    (at11 : x ≡ y [ZMOD 11]) (at37 : x ≡ y [ZMOD 37]) : x ≡ y [ZMOD 7] := by
  have square := cubic_certificate.transfer hx hy at37
  have cube := quadratic hx hy at5 at11
  have congr : x * y ^ 2 ≡ y * y ^ 2 [ZMOD 7] := by
    apply (square.symm.mul_left x).trans
    simpa only [pow_succ' _ 2] using cube
  apply Int.modEq_iff_dvd.mpr
  apply (hy.coprime_seven.pow_right (n := 2)).dvd_of_dvd_mul_right
  rw [sub_mul]
  exact congr.dvd

/-- The sixth-power map is injective on a fixed nonzero residue class at 7.
The complementary factor reduces to 6y⁵, which is a unit. -/
theorem lift_sixth {m : ℕ} (hy : IsCoprime 7 y)
    (first : x ≡ y [ZMOD 7]) (sixth : x ^ 6 ≡ y ^ 6 [ZMOD 7 ^ m]) :
    x ≡ y [ZMOD 7 ^ m] := by
  let f := (x ^ 2 + x * y + y ^ 2) * (x ^ 3 + y ^ 3)
  have reduced : f ≡ 6 * y ^ 5 [ZMOD 7] := by
    have h := (((first.pow 2).add (first.mul_right y)).add_right (y ^ 2)).mul
      ((first.pow 3).add_right (y ^ 3))
    rw [show (y ^ 2 + y * y + y ^ 2) * (y ^ 3 + y ^ 3) = 6 * y ^ 5 by ring] at h
    exact h
  have cop : IsCoprime 7 f := by
    have hs : IsCoprime (7 : ℤ) 6 := Int.isCoprime_iff_gcd_eq_one.mpr (by decide)
    have h : IsCoprime 7 (6 * y ^ 5) := hs.mul_right hy.pow_right
    obtain ⟨k, hk⟩ := Int.modEq_iff_add_fac.mp reduced
    rw [hk] at h
    exact h.of_add_mul_left_right
  apply Int.modEq_iff_dvd.mpr
  apply cop.pow_left.dvd_of_dvd_mul_right
  rw [show (y - x) * f = y ^ 6 - x ^ 6 by unfold f; ring]
  exact sixth.dvd

/-- For each supplied character certificate a first-order constraint at q
tests a higher digit at 7, even if the common scalar varies with m. -/
theorem higher_order {d m n h : ℕ} {g G : ℤ}
    (proof : Certificate q (7 ^ m) d 6 n h g G)
    (hx : Supported x) (hy : Supported y) (at5 : x ≡ y [ZMOD 5])
    (at11 : x ≡ y [ZMOD 11]) (at37 : x ≡ y [ZMOD 37]) (atq : x ≡ y [ZMOD q]) :
    x ≡ y [ZMOD 7 ^ m] :=
  lift_sixth hy.coprime_seven (first_order hx hy at5 at11 at37) (proof.transfer hx hy atq)

private theorem cancel_ratio {k : ℤ} {e : ℕ} (cop : IsCoprime Q y)
    (powers : x ^ e ≡ y ^ e [ZMOD Q]) (ratio : x ≡ k * y [ZMOD Q]) :
    k ^ e ≡ 1 [ZMOD Q] := by
  have h := ((ratio.pow e).symm.trans powers).dvd
  rw [mul_pow] at h
  apply Int.modEq_iff_dvd.mpr
  apply (cop.pow_right (n := e)).dvd_of_dvd_mul_right
  rwa [sub_mul, one_mul]

theorem exclude_31 (hx : Supported x) (hy : Supported y)
    (at5 : x ≡ y [ZMOD 5]) (at11 : x ≡ y [ZMOD 11]) :
    ¬ x ≡ 31 * y [ZMOD 7] := by
  intro ratio
  exact (by decide : ¬ (31 : ℤ) ^ 3 ≡ 1 [ZMOD 7])
    (cancel_ratio hy.coprime_seven (quadratic hx hy at5 at11) ratio)

/-- The single prime 113 suffices to exclude 22 modulo 49. -/
theorem exclude_22 (hx : Supported x) (hy : Supported y) (at113 : x ≡ y [ZMOD 113]) :
    ¬ x ≡ 22 * y [ZMOD 49] := by
  intro ratio
  have cop : IsCoprime 49 y := by
    rw [show (49 : ℤ) = 7 ^ 2 by decide]
    exact hy.coprime_seven.pow_left
  exact (by decide : ¬ (22 : ℤ) ^ 6 ≡ 1 [ZMOD 49])
    (cancel_ratio cop (auxiliary_certificate.transfer hx hy at113) ratio)

end AbsoluteShtuka.FrameDescent
