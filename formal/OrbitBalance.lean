import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Ring

/-! A finite balance for the elliptic orbit, and a conditional height estimate.
The arithmetic inputs are the triple and the factorization of its cube parameter.
In the application R is the radical, U collects return and bad-prime factors,
and log Z is the total excess over the ranks dividing the index.
The abc inequality is an explicit hypothesis throughout. -/

namespace AbsoluteShtuka.OrbitBalance

open Real

/-- Real-valued hypotheses suffice after the arithmetic factorization. -/
structure Triple where
  a : ℝ
  b : ℝ
  H : ℝ
  u : ℝ
  R : ℝ
  U : ℝ
  Z : ℝ
  ha : 0 < a
  hb : 0 < b
  hR : 0 < R
  hU : 1 ≤ U
  hZ : 1 ≤ Z
  sum : a + b = H
  cube : a * b * H = 6 * u ^ 3
  factors : u = R / 6 * U * Z

namespace Triple

variable (t : Triple)

theorem height_pos : 0 < t.H := t.sum ▸ add_pos t.ha t.hb

theorem product_cube : (t.R * t.U * t.Z) ^ 3 = 36 * (t.a * t.b * t.H) := by
  rw [t.cube, t.factors]
  ring

/-- The archimedean imbalance and both finite factors appear separately. -/
theorem balance :
    9 * (t.H / t.R) ^ 3 = t.H ^ 2 / (4 * t.a * t.b) * t.U ^ 3 * t.Z ^ 3 := by
  have ha := t.ha
  have hb := t.hb
  have hR := t.hR
  field_simp
  linear_combination -t.H ^ 2 * t.product_cube

theorem log_balance :
    log t.Z + log t.U + log (t.H ^ 2 / (4 * t.a * t.b)) / 3 =
      log t.H - log t.R + 2/3 * log 3 := by
  have ha := t.ha
  have hb := t.hb
  have hR := t.hR
  have hH := t.height_pos
  have hU := lt_of_lt_of_le zero_lt_one t.hU
  have hZ := lt_of_lt_of_le zero_lt_one t.hZ
  have h := congrArg log t.balance
  rw [log_mul (by norm_num) (by positivity), log_pow, log_div hH.ne' hR.ne',
      show (9 : ℝ) = 3 ^ 2 by norm_num, log_pow, log_mul (by positivity) (by positivity),
      log_mul (by positivity) (by positivity), log_pow, log_pow] at h
  push_cast at h
  linarith

theorem cube_bound : (t.R * t.Z) ^ 3 ≤ 9 * t.H ^ 3 := by
  have hZ : 0 < t.Z := lt_of_lt_of_le zero_lt_one t.hZ
  have hR := t.hR
  calc
    _ ≤ (t.R * t.U * t.Z) ^ 3 := by
      apply pow_le_pow_left₀ (by positivity)
      exact mul_le_mul_of_nonneg_right (le_mul_of_one_le_right hR.le t.hU) hZ.le
    _ = 9 * t.H ^ 3 - 9 * t.H * (t.a - t.b) ^ 2 := by
      rw [t.product_cube, ← t.sum]
      ring
    _ ≤ _ := by
      have hH := t.height_pos
      exact sub_le_self _ (by positivity)

theorem log_bound : log t.Z ≤ log t.H - log t.R + 2/3 * log 3 := by
  have hZ : 0 < t.Z := lt_of_lt_of_le zero_lt_one t.hZ
  have hR := t.hR
  have h := log_le_log (by positivity) t.cube_bound
  rw [log_pow, log_mul hR.ne' hZ.ne', log_mul (by norm_num) (pow_ne_zero _ t.height_pos.ne'),
      show (9 : ℝ) = 3 ^ 2 by norm_num, log_pow, log_pow] at h
  push_cast at h
  linarith

/-- With C = 0 this is the large-height branch of an effective bound. -/
theorem of_log_abc {ε C : ℝ} (hε : 0 ≤ ε)
    (abc : log t.H ≤ (1 + ε) * log t.R + C) :
    log t.Z ≤ (ε * log t.H + C) / (1 + ε) + 2/3 * log 3 := by
  rw [← sub_le_iff_le_add, le_div_iff₀ (by positivity)]
  linarith [mul_le_mul_of_nonneg_right t.log_bound (show 0 ≤ 1 + ε by positivity)]

end Triple

/-- The total excess is o(n²) in epsilon form. Only an upper bound on the
logarithmic height and an abc estimate on this one sequence are needed. -/
theorem subquadratic_of_log_abc (t : ℕ → Triple) {K : ℝ} (hK : 0 < K)
    (height : ∀ n : ℕ, 1 ≤ n → log (t n).H ≤ K * (n : ℝ) ^ 2)
    (abc : ∀ ε : ℝ, 0 < ε → ∃ C : ℝ, ∀ n : ℕ, 1 ≤ n →
      log (t n).H ≤ (1 + ε) * log (t n).R + C) :
    ∀ δ : ℝ, 0 < δ → ∃ N : ℕ, ∀ n ≥ N,
      0 ≤ log (t n).Z ∧ log (t n).Z ≤ δ * (n : ℝ) ^ 2 := by
  intro δ hδ
  let ε := δ / (2 * K)
  have hε : 0 < ε := by unfold ε; positivity
  obtain ⟨C, habc⟩ := abc ε hε
  let c := C / (1 + ε) + 2/3 * log 3
  obtain ⟨M, hM⟩ := exists_nat_gt (2 * c / δ)
  refine ⟨max M 1, ?_⟩
  intro n hn
  obtain ⟨hm, h1⟩ := max_le_iff.mp hn
  have h1' : 1 ≤ (n : ℝ) := by exact_mod_cast h1
  have hc : c ≤ δ / 2 * (n : ℝ) ^ 2 := by
    have h := hM.trans_le (show (M : ℝ) ≤ n by exact_mod_cast hm)
    have hsq : (n : ℝ) ≤ (n : ℝ) ^ 2 := by nlinarith
    linarith [(div_lt_iff₀ hδ).mp (h.trans_le hsq)]
  have main : ε * log (t n).H / (1 + ε) ≤ δ / 2 * (n : ℝ) ^ 2 := by
    apply (div_le_iff₀ (by positivity)).mpr
    calc
      _ ≤ ε * (K * (n : ℝ) ^ 2) := mul_le_mul_of_nonneg_left (height n h1) hε.le
      _ = δ / 2 * (n : ℝ) ^ 2 := by unfold ε; field_simp
      _ ≤ _ := le_mul_of_one_le_right (by positivity) (by linarith)
  have bound := (t n).of_log_abc hε.le (habc n h1)
  rw [add_div] at bound
  unfold c at hc
  exact ⟨log_nonneg (t n).hZ, by linarith⟩

end AbsoluteShtuka.OrbitBalance
