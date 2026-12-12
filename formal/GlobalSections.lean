import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Arithmetic of GLOBAL-SECTIONS.md. The elliptic evaluation formula, the
valuation estimates for Newton coefficients, geometry and global size bounds
are external. The sums over levels use level t + 1 at index t. -/

namespace AbsoluteShtuka.GlobalSections
open Finset

def pairs (n : ℕ) := ∑ i ∈ range n, i

def cost (M j : ℕ) := ∑ i ∈ range j, i / M

/-- A supporting line for the number of pairs in one residue class.
Exactly two consecutive class sizes attain equality. -/
theorem pair_band (n q : ℕ) :
    n*q ≤ pairs n + pairs (q+1) ∧
      (n*q = pairs n + pairs (q+1) ↔ n = q ∨ n = q+1) := by
  have twice (k : ℕ) : 2*pairs k + k = k*k := by
    induction k with
    | zero => simp [pairs]
    | succ k ih =>
      unfold pairs at *
      rw [sum_range_succ]
      nlinarith
  have hn := twice n
  have hq := twice (q+1)
  by_cases small : n < q
  · obtain ⟨a, rfl⟩ := Nat.exists_eq_add_of_le (show n+1 ≤ q from small)
    have h : n*(n+1+a) < pairs n + pairs (n+1+a+1) := by nlinarith
    omega
  by_cases large : q+1 < n
  · obtain ⟨a, rfl⟩ := Nat.exists_eq_add_of_le (show q+2 ≤ n from large)
    have h : (q+2+a)*q < pairs (q+2+a) + pairs (q+1) := by nlinarith
    omega
  have h : n = q ∨ n = q+1 := by omega
  have eq : n*q = pairs n + pairs (q+1) := by
    rcases h with rfl | rfl <;> nlinarith
  exact ⟨eq.le, iff_of_true eq h⟩

/-- Floor sum at a single reduction level, without natural subtraction. -/
theorem cost_identity (M j : ℕ) :
    cost M j + M*pairs (j/M+1) = j*(j/M) := by
  induction j with
  | zero => simp [cost, pairs]
  | succ j ih =>
    rw [show cost M (j+1) = cost M j + j/M by simp [cost, sum_range_succ],
      Nat.succ_div]
    split
    next hd =>
      have h := Nat.div_mul_cancel hd
      rw [Nat.succ_div, if_pos hd] at h
      rw [show pairs (j/M+1+1) = pairs (j/M+1) + (j/M+1) by
        unfold pairs; rw [sum_range_succ _ (j/M+1)]]
      nlinarith
    next => rw [Nat.add_zero]; nlinarith

/-- The alternative positive-part sum for C_d(M) used in the second-order
comparison. The natural subtraction already clips the summands at zero. -/
theorem cost_as_tails {M d T : ℕ} (hM : 0 < M) (hT : d/M ≤ T) :
    cost M d = ∑ k ∈ range T, (d - M*(k+1)) := by
  have count : pairs (d/M+1) = ∑ k ∈ range (d/M), (k+1) := by
    rw [pairs, sum_range_succ', Nat.add_zero]
  calc
    _ = ∑ k ∈ range (d/M), (d - M*(k+1)) := by
      apply Nat.add_right_cancel (m := M*pairs (d/M+1))
      rw [cost_identity, count, mul_sum, ← sum_add_distrib]
      calc
        _ = ∑ _ ∈ range (d/M), d := by
          rw [sum_const, card_range, Nat.nsmul_eq_mul, mul_comm]
        _ = _ := by
          apply sum_congr rfl
          intro k hk
          have fit := Nat.mul_le_mul_left M (show k+1 ≤ d/M from mem_range.mp hk)
          exact (Nat.sub_add_cancel (fit.trans (Nat.mul_div_le d M))).symm
    _ = _ := by
      apply sum_subset (range_mono hT)
      intro k _ hk
      have reached := Nat.mul_le_mul_left M (Nat.succ_le_succ (le_of_not_gt (mt mem_range.mpr hk)))
      exact Nat.sub_eq_zero_of_le ((Nat.lt_mul_div_succ d hM).le.trans reached)

/-- A uniform one-sided slope bound with constant one. -/
theorem cost_slope {M R d : ℕ} (hM : 0 < M) (hr : M ≤ R) :
    cost M d ≤ cost R d + (d/M)*(d/M)*(R-M) := by
  rw [cost_as_tails hM (le_refl (d/M)),
    cost_as_tails (hM.trans_le hr) (Nat.div_le_div_left hr hM)]
  have total : (d/M)*(d/M)*(R-M) = ∑ _ ∈ range (d/M), (d/M)*(R-M) := by
    rw [sum_const, card_range, Nat.nsmul_eq_mul, mul_assoc]
  rw [total, ← sum_add_distrib]
  apply sum_le_sum
  intro k hk
  have fit := Nat.mul_le_mul_right (R-M) (show k+1 ≤ d/M from mem_range.mp hk)
  have gap : R*(k+1) = M*(k+1) + (k+1)*(R-M) := by
    rw [mul_comm (k+1), ← add_mul, Nat.add_sub_of_le hr]
  omega

/-- The pair cost is minimal precisely for balanced populations. -/
theorem balanced_minimum {M j : ℕ} (c : ℕ → ℕ) (total : ∑ i ∈ range M, c i = j) :
    cost M j ≤ ∑ i ∈ range M, pairs (c i) ∧
      (cost M j = ∑ i ∈ range M, pairs (c i) ↔
        ∀ i ∈ range M, c i = j/M ∨ c i = j/M+1) := by
  have pointwise : ∀ i ∈ range M, c i * (j/M) ≤ pairs (c i) + pairs (j/M+1) :=
    fun i _ => (pair_band (c i) (j/M)).1
  have bound := sum_le_sum pointwise
  have sharp := sum_eq_sum_iff_of_le pointwise
  rw [← sum_mul, total, ← cost_identity, sum_add_distrib, sum_const, card_range,
      Nat.nsmul_eq_mul] at bound sharp
  refine ⟨Nat.le_of_add_le_add_right bound, ?_⟩
  rw [add_left_inj] at sharp
  simp only [sharp, (pair_band _ _).2]

/-- When M divides d, a minimizer is uniform. Any extra charge that is
positive on uniform populations therefore adds at least one to the minimum. -/
theorem forced_level {M d extra : ℕ} (c : ℕ → ℕ) (total : ∑ i ∈ range M, c i = d)
    (forced : (∀ i ∈ range M, c i = d/M) → 0 < extra) :
    cost M d + (if M ∣ d then 1 else 0) ≤ (∑ i ∈ range M, pairs (c i)) + extra := by
  obtain ⟨bound, sharp⟩ := balanced_minimum c total
  split
  next hd =>
    rcases bound.eq_or_lt with eq | lt
    · have lower : ∀ i ∈ range M, d/M ≤ c i := by
        intro i hi
        have := sharp.mp eq i hi
        omega
      have uniform := (sum_eq_sum_iff_of_le lower).mp (by
        rw [sum_const, card_range, Nat.nsmul_eq_mul, mul_comm, Nat.div_mul_cancel hd, total])
      have := forced (fun i hi => (uniform i hi).symm)
      omega
    · omega
  next => omega

/-- The sums in (2) and (3) through an arbitrary common level T. -/
def K (N b T d : ℕ) := ∑ t ∈ range T, d / (N*b^t)

def A (N b T d : ℕ) := ∑ i ∈ range d, K N b T i

def L (N b T d : ℕ) := ∑ t ∈ range T, if N*b^t ∣ d then 1 else 0

/-- At the last minor the correction L advances every floor from d−1 to d. -/
theorem last_exponent (N b T n : ℕ) :
    A N b T (n+1) + L N b T (n+1) = A N b T n + K N b T (n+1) := by
  unfold A
  rw [sum_range_succ, add_assoc]
  congr 1
  unfold K L
  rw [← sum_add_distrib]
  exact sum_congr rfl (fun _ _ => Nat.succ_div.symm)

/-- Newton denominator cost through T levels, with the initial term j. -/
def U (b T j : ℕ) := ∑ t ∈ range T, j / b^t

theorem denominator_as_newton (N b T d : ℕ) : K N b T d = U b T (d/N) := by
  simp only [K, U, Nat.div_div_eq_div_mul]

/-- No further terms contribute once j is smaller than b^H. -/
theorem stable_sum {b H T j : ℕ} (hb : 0 < b) (h : H ≤ T) (hj : j < b^H) :
    U b H j = U b T j := by
  apply sum_subset (range_mono h)
  intro i _ hi
  have hi' := le_of_not_gt (mt mem_range.mpr hi)
  exact Nat.div_eq_of_lt (hj.trans_le (Nat.pow_le_pow_right hb hi'))

/-- A cleared-denominator bound valid at every finite cutoff. -/
theorem denominator_bound (N b T d : ℕ) : N * ((b-1) * K N b T d) ≤ b*d := by
  have geom (j : ℕ) : (b-1) * U b T j ≤ b*j := by
    induction T generalizing j with
    | zero => simp [U]
    | succ T ih =>
      have tail := (ih (j/b)).trans (Nat.mul_div_le j b)
      have head : U b (T+1) j = U b T (j/b) + j := by
        unfold U
        rw [sum_range_succ', pow_zero, Nat.div_one]
        simp only [pow_succ', Nat.div_div_eq_div_mul]
      rw [head, mul_add]
      by_cases hb : b = 0
      · simp [hb]
      rw [Nat.sub_mul b 1 j, Nat.one_mul]
      have h : j ≤ b*j := by simpa using Nat.mul_le_mul_right j (show 1 ≤ b by omega)
      omega
  rw [denominator_as_newton]
  refine (Nat.mul_le_mul_left N (geom (d/N))).trans ?_
  rw [mul_left_comm]
  exact Nat.mul_le_mul_left b (Nat.mul_div_le d N)

/-- The truncated Newton sum still covers the smaller of the two denominator
budgets. The cutoff condition says precisely that level H+1 is unaffordable. -/
theorem newton_cutoff {N b d H T : ℕ} (hN : 0 < N) (hb : 0 < b)
    (h : H ≤ T) (stop : d < N*b^H) (j : ℕ) :
    min (K N b T d) (U b T j) ≤ U b H j := by
  have small : d/N < b^H := (Nat.div_lt_iff_lt_mul hN).mpr (by rwa [mul_comm])
  rw [denominator_as_newton]
  by_cases hj : j < d/N
  · rw [stable_sum hb h (hj.trans small)]
    exact min_le_right _ _
  rw [← stable_sum hb h small]
  exact (min_le_left _ _).trans (sum_le_sum fun _ _ => Nat.div_le_div_right (le_of_not_gt hj))

theorem positive_multiples (M j : ℕ) :
    (∑ l ∈ range j, if M ∣ l+1 then 1 else 0) = j/M := by
  induction j with
  | zero => simp
  | succ j ih => rw [sum_range_succ, ih, Nat.succ_div]

/-- Count factors of Q_j(p^H T) divisible by p^(t+1) for t < H.
The enumeration starts with the zero node, so this can exceed U. -/
def factorCount (b H j : ℕ) :=
  ∑ t ∈ range H, ∑ l ∈ range j, if b^t ∣ l then 1 else 0

theorem scaled_factors (b H j : ℕ) : U b H j ≤ factorCount b H j := by
  apply sum_le_sum
  intro t _
  cases j with
  | zero => simp
  | succ j =>
    rw [sum_range_succ', positive_multiples, Nat.succ_div, if_pos (dvd_zero _)]
    split <;> omega

/-- When every period divides j, the count has no slack at any level. -/
theorem exact_factors {b H j : ℕ} (full : ∀ t < H, b^t ∣ j) :
    factorCount b H j = U b H j := by
  apply sum_congr rfl
  intro t ht
  cases j with
  | zero => simp
  | succ j =>
    rw [sum_range_succ', positive_multiples, Nat.succ_div, if_pos (dvd_zero _),
      if_pos (full t (mem_range.mp ht))]

/-- The bound on scaled factors holds at every Newton order exactly when
stage H+1 is unaffordable. Order b^H witnesses failure in the other case. -/
theorem sharp_cutoff {N b d H T : ℕ} (hN : 0 < N) (hb : 0 < b) (ht : H < T) :
    (∀ j, min (K N b T d) (U b T j) ≤ factorCount b H j) ↔ d < N*b^H := by
  constructor
  · intro test
    by_contra! fit
    have covered : b^H ≤ d/N := (Nat.le_div_iff_mul_le hN).mpr (by rwa [mul_comm])
    have big : U b T (b^H) ≤ K N b T d := by
      rw [denominator_as_newton]
      exact sum_le_sum fun _ _ => Nat.div_le_div_right covered
    have saturated := test (b^H)
    rw [min_eq_right big, exact_factors (fun t h => pow_dvd_pow b h.le)] at saturated
    have step : U b (H+1) (b^H) ≤ U b T (b^H) :=
      sum_le_sum_of_subset_of_nonneg (range_mono ht) (fun _ _ _ => Nat.zero_le _)
    have jump : U b (H+1) (b^H) = U b H (b^H) + 1 := by
      unfold U
      rw [sum_range_succ, Nat.div_self (Nat.pow_pos hb)]
    omega
  · exact fun stop j => (newton_cutoff hN hb ht.le stop j).trans (scaled_factors b H j)

/-- The two lower bounds on the valuation of a Newton coefficient suffice
for its product with the scaled basis term to be integral. -/
theorem newton_integrality {N b d H T j : ℕ} {v : ℤ} (hN : 0 < N) (hb : 0 < b)
    (h : H ≤ T) (stop : d < N*b^H)
    (global : -(K N b T d : ℤ) ≤ v) (localBound : -(U b T j : ℤ) ≤ v) :
    0 ≤ v + (factorCount b H j : ℤ) := by
  have := (newton_cutoff hN hb h stop j).trans (scaled_factors b H j)
  omega

/-- Number of affordable levels. For b > 1 and positive N, no index t ≥ d
can contribute, as proved in the forward implication of affordable_iff. -/
def stages (N b d : ℕ) := ((range d).filter (fun t => N*b^t ≤ d)).card

theorem affordable_iff {N b d : ℕ} (hN : 0 < N) (hb : 1 < b) (i : ℕ) :
    N*b^i ≤ d ↔ i < stages N b d := by
  have increasing : Monotone (fun t : ℕ => N*b^t) :=
    fun _ _ h => Nat.mul_le_mul_left N (Nat.pow_le_pow_right (by omega) h)
  constructor
  · intro hi
    have small : i < d := by
      have h : b^i ≤ N*b^i := by simpa using Nat.mul_le_mul_right (b^i) hN
      exact (Nat.lt_pow_self hb).trans_le (h.trans hi)
    change i+1 ≤ stages N b d
    calc
      _ = (range (i+1)).card := (card_range _).symm
      _ ≤ _ := by
        apply card_le_card
        intro t ht
        have h := mem_range.mp ht
        exact mem_filter.mpr ⟨mem_range.mpr (by omega), (increasing (by omega : t ≤ i)).trans hi⟩
  · intro hi
    by_contra bad
    have bound : stages N b d ≤ i := by
      calc
        _ ≤ (range i).card := by
          apply card_le_card
          intro t ht
          apply mem_range.mpr
          by_contra high
          exact bad ((increasing (le_of_not_gt high)).trans (mem_filter.mp ht).2)
        _ = _ := card_range _
    omega

/-- The cutoff used in the coefficient estimate is the first unaffordable level. -/
theorem first_missing {N b d : ℕ} (hN : 0 < N) (hb : 1 < b) :
    d < N*b^(stages N b d) := by
  exact lt_of_not_ge (fun h => (lt_irrefl _)
    ((affordable_iff (d := d) hN hb (stages N b d)).mp h))

/-- For a pair of depth m, the loss improves strictly beyond h steps
precisely when the degree pays for all labels at level h+1. -/
theorem sharp_degree {N b d m h : ℕ} (hN : 0 < N) (hb : 1 < b) (hm : h < m) :
    m - stages N b d < m - h ↔ N*b^h ≤ d := by
  rw [affordable_iff hN hb]
  omega

/-- At degree N b^h, the normalizing exponent is the sum of the numbers
of matching lifts at each level. -/
theorem matching_lifts {N b : ℕ} (hN : 0 < N) (hb : 0 < b) (h : ℕ) :
    K N b (h+1) (N*b^h) = ∑ t ∈ range (h+1), b^(h-t) := by
  apply sum_congr rfl
  intro t ht
  have hi : t ≤ h := Nat.le_of_lt_succ (mem_range.mp ht)
  have factor : N*b^h = N*b^t*b^(h-t) := by
    rw [mul_assoc, ← pow_add, Nat.add_sub_of_le hi]
  rw [factor, Nat.mul_div_cancel_left _ (Nat.mul_pos hN (Nat.pow_pos hb))]

end AbsoluteShtuka.GlobalSections
