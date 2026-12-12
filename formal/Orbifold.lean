import Mathlib.Tactic.FieldSimp

/-! Local exponent arithmetic for a positive root level. -/

namespace AbsoluteShtuka.Orbifold

/-- For level N>0 this is ceil(h/N); ordinary natural-number division gives the floor. -/
def upper (N h : ℕ) : ℕ := (h + (N - 1)) / N

theorem rounded_upper {N : ℕ} (h : ℕ) (hN : 0 < N) :
    upper N h = h / N + if N ∣ h then 0 else 1 := by
  have pred_lt : N - 1 < N := by omega
  rw [upper, Nat.add_div hN, Nat.div_eq_of_lt pred_lt, Nat.mod_eq_of_lt pred_lt,
    Nat.add_zero]
  by_cases divides : N ∣ h
  · have zero := Nat.dvd_iff_mod_eq_zero.mp divides
    simp [divides, zero, Nat.not_le_of_gt pred_lt]
  · have nonzero : h % N ≠ 0 := fun e => divides (Nat.dvd_iff_mod_eq_zero.mpr e)
    have bound : N ≤ h % N + (N - 1) := by omega
    simp [divides, bound]

theorem pairing_defect {N : ℕ} (h : ℕ) (hN : 0 < N) :
    upper N h - h / N = if N ∣ h then 0 else 1 := by
  rw [rounded_upper h hN, Nat.add_sub_cancel_left]

/-- The two unnormalized rounding errors sum to either zero or one full root level. -/
theorem sum_of_rounding_errors {N : ℕ} (h : ℕ) (hN : 0 < N) :
    (N * upper N h - h) + (h - N * (h / N)) = if N ∣ h then 0 else N := by
  have euclid := Nat.mod_add_div h N
  have rem_lt := Nat.mod_lt h hN
  rw [rounded_upper h hN]
  by_cases divides : N ∣ h
  · have zero := Nat.dvd_iff_mod_eq_zero.mp divides
    simp only [if_pos divides, Nat.add_zero]
    omega
  · simp only [if_neg divides, Nat.mul_add, Nat.mul_one]
    omega

/-- At depth 3k the two root-level exponents agree; subtracting the single reduced
contact contribution from the upper exponent leaves the positive part of k−1. -/
theorem triple_depth (k : ℕ) :
    upper 3 (3*k) = k ∧ (3*k)/3 = k ∧
      upper 3 (3*k) - (if 0 < 3*k then 1 else 0) = k - 1 := by
  have divides : 3 ∣ 3*k := Nat.dvd_mul_right ..
  have floor_at_three : 3*k / 3 = k := Nat.mul_div_right k (by decide)
  have ceil_at_three : upper 3 (3*k) = k := by
    rw [rounded_upper _ (by decide), if_pos divides, floor_at_three, Nat.add_zero]
  refine ⟨ceil_at_three, floor_at_three, ?_⟩
  rw [ceil_at_three]
  split <;> omega

theorem level_above_depth {N h : ℕ} (small : h < N) :
    upper N h - h / N = if 0 < h then 1 else 0 := by
  rw [pairing_defect h (by omega)]
  by_cases zero : h = 0
  · simp [zero]
  · have nodiv : ¬ N ∣ h := fun d => (Nat.not_le_of_gt small) (Nat.le_of_dvd (by omega) d)
    simp [nodiv, Nat.zero_lt_of_ne_zero zero]

/-- For contact multiplicity e, the admissible source orders are exactly the
multiples of N/gcd(N,e). Specializing e=3 gives the new triple contacts. -/
theorem admissible_orders {N : ℕ} (e M : ℕ) (hN : 0 < N) :
    N ∣ e*M ↔ N / Nat.gcd N e ∣ M := by
  let g := Nat.gcd N e
  have pos : 0 < g := Nat.gcd_pos_of_pos_left e hN
  have dividesN : g ∣ N := Nat.gcd_dvd_left ..
  have dividesE : g ∣ e := Nat.gcd_dvd_right ..
  have coprime : Nat.Coprime (N/g) (e/g) := Nat.coprime_div_gcd_div_gcd pos
  have recover : g * (e/g) = e := by rw [Nat.mul_comm, Nat.div_mul_cancel dividesE]
  constructor
  · intro lift
    apply coprime.dvd_of_dvd_mul_left
    apply (Nat.div_dvd_iff_dvd_mul dividesN pos).mpr
    rwa [← Nat.mul_assoc, recover]
  · intro m
    have expanded := (Nat.div_dvd_iff_dvd_mul dividesN pos).mp m
    refine Nat.dvd_trans expanded ⟨e/g, ?_⟩
    calc
      e*M = (g*(e/g))*M := congrArg (· * M) recover.symm
      _ = (g*M)*(e/g) := Nat.mul_right_comm ..

/-- At a triple contact the least positive admissible source order is N/gcd(N,3). -/
theorem least_order_at_triple {N : ℕ} (hN : 0 < N) :
    let m := N / Nat.gcd N 3
    0 < m ∧ N ∣ 3*m ∧ ∀ M > 0, N ∣ 3*M → m ≤ M := by
  dsimp
  refine ⟨Nat.div_pos (Nat.le_of_dvd hN (Nat.gcd_dvd_left ..))
    (Nat.gcd_pos_of_pos_left 3 hN), (admissible_orders 3 _ hN).mpr (dvd_refl _), ?_⟩
  intro M positive divides
  exact Nat.le_of_dvd positive ((admissible_orders 3 M hN).mp divides)

/-- At a new triple contact the logarithmic derivative has coefficient 3/t. -/
theorem coarse_log_at_triple {F : Type*} [Field F] (t : F) (ht : t ≠ 0) :
    (3 * t^2) / t^3 = 3 / t := by
  field_simp [ht]

/-- A unit factor in the local equation contributes its regular logarithmic derivative.
The residue 3 is nonzero in characteristic zero, giving a simple pole in the parameter. -/
theorem coarse_log_with_unit {F : Type*} [Field F] [CharZero F] (unit du t : F)
    (hu : unit ≠ 0) (ht : t ≠ 0) :
    (du*t^3 + unit*(3*t^2)) / (unit*t^3) = du/unit + 3/t ∧ (3 : F) ≠ 0 := by
  constructor
  · field_simp [ht, hu]
  · exact_mod_cast (by decide : (3 : ℕ) ≠ 0)

end AbsoluteShtuka.Orbifold
