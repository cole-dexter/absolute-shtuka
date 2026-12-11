import Mathlib.Tactic.Ring

/-! Polynomial identities for the degree-seven rational function x A(x)³ / D(x)³. -/

namespace AbsoluteShtuka.FrobeniusSeven

variable {K : Type*} [CommRing K]

def A (b x : K) : K := x ^ 2 - b * x + b

def B (b x : K) : K := A b (1 - x)

def D (b x : K) : K := b * x ^ 2 - b * x + 1

/-- The two numerators add to the denominator under the quadratic parameter relation. -/
theorem complement {b : K} (x : K) (hb : b ^ 2 + b + 7 = 0) :
    x * A b x ^ 3 + (1 - x) * B b x ^ 3 = D b x ^ 3 := by
  apply sub_eq_zero.mp
  calc
    x * A b x ^ 3 + (1 - x) * B b x ^ 3 - D b x ^ 3 =
        (b ^ 2 + b + 7) * x * (1 - b) * (x - 1) * (x ^ 2 - x + 1) ^ 2 := by
          unfold B A D
          ring
    _ = 0 := by simp [hb]

/-- The polynomial factor in the quotient rule, with A' = 2x−b and D' = b(2x−1). -/
theorem derivative_factor {b : K} (x : K) (hb : b ^ 2 + b + 7 = 0) :
    (A b x + 3 * x * (2 * x - b)) * D b x - 3 * x * A b x * (b * (2 * x - 1)) =
      b * B b x ^ 2 := by
  apply sub_eq_zero.mp
  calc
    (A b x + 3 * x * (2 * x - b)) * D b x - 3 * x * A b x * (b * (2 * x - 1))
        - b * B b x ^ 2 = (b ^ 2 + b + 7) * x ^ 2 * (1 - b) := by
          unfold B A D
          ring
    _ = 0 := by simp [hb]

end AbsoluteShtuka.FrobeniusSeven
