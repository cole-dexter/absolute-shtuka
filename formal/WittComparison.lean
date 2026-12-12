import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Tactic.Ring

/-! Finite ghost arithmetic for the Witt comparison.

Here π is the element p and q is the residue cardinality b in the application.
The divisibility arguments work in a commutative ring, even when it has zero
divisors. Cancellation of π is required only where stated. The analytic
logarithm and the geometry of the jet schemes are external inputs. -/

namespace AbsoluteShtuka.WittComparison
open Finset

variable {R : Type*} [CommRing R] {π x y : R} {k q m : ℕ}

/-- The first two Taylor terms of a power over an arbitrary base. -/
theorem power_remainder (x y : R) (n : ℕ) :
    (x-y)^2 ∣ x^(n+1) - y^(n+1) - ((n : R)+1)*y^n*(x-y) := by
  induction n with
  | zero => simp
  | succ n ih =>
    obtain ⟨r, hr⟩ := ih
    refine ⟨x*r + ((n : R)+1)*y^n, ?_⟩
    rw [Nat.cast_succ]
    calc
      _ = x*(x^(n+1) - y^(n+1) - ((n : R)+1)*y^n*(x-y)) +
          ((n : R)+1)*y^n*(x-y)^2 := by ring
      _ = _ := by rw [hr]; ring

/-- Raising close inputs to the residue cardinality gains one level. -/
theorem power_gain (hq : π ∣ (q : R)) (hk : 0 < k) (close : π^k ∣ x-y) :
    π^(k+1) ∣ x^q - y^q := by
  cases q with
  | zero => simp
  | succ n =>
    rw [Nat.cast_succ] at hq
    have high : π^(k+1) ∣ (x-y)^2 := by
      refine dvd_trans ?_ (pow_dvd_pow_of_dvd close 2)
      rw [← pow_mul]
      exact pow_dvd_pow π (by omega)
    have low : π^(k+1) ∣ ((n : R)+1)*y^n*(x-y) := by
      rw [pow_succ']
      exact mul_dvd_mul (dvd_mul_of_dvd_left hq _) close
    have total := dvd_add (dvd_trans high (power_remainder x y n)) low
    rwa [sub_add_cancel] at total

theorem iterated_gain (hq : π ∣ (q : R)) (hk : 0 < k) (close : π^k ∣ x-y)
    (t : ℕ) : π^(k+t) ∣ x^(q^t) - y^(q^t) := by
  induction t with
  | zero => simpa using close
  | succ t ih =>
    rw [pow_succ q t, pow_mul, pow_mul, ← Nat.add_assoc]
    exact power_gain hq (by omega) ih

/-- Part of the nth ghost strictly below the nth coordinate. -/
def lower (π : R) (q : ℕ) (a : ℕ → R) (n : ℕ) :=
  ∑ j ∈ range n, π^j * (a j)^(q^(n-j))

def ghost (π : R) (q : ℕ) (a : ℕ → R) (n : ℕ) :=
  ∑ j ∈ range (n+1), π^j * (a j)^(q^(n-j))

def Dwork (π : R) (σ : R →+* R) (z : ℕ → R) (m : ℕ) : Prop :=
  ∀ i < m, π^(i+1) ∣ z (i+1) - σ (z i)

variable {σ : R →+* R} {a c z : ℕ → R}

theorem triangular (π : R) (q : ℕ) (a : ℕ → R) (n : ℕ) :
    ghost π q a n = lower π q a n + π^n * a n := by
  simp only [ghost, lower, sum_range_succ, Nat.sub_self, pow_zero, pow_one]

theorem lower_congr (π : R) (q : ℕ) (n : ℕ) (same : ∀ i < n, a i = c i) :
    lower π q a n = lower π q c n := by
  apply sum_congr rfl
  intro i hi
  rw [same i (mem_range.mp hi)]

/-- The potentially nonintegral part of the inverse ghost recursion is
controlled by the previous ghost, independently of the next coordinate. -/
theorem lower_dwork (hq : π ∣ (q : R)) (fix : σ π = π)
    (lift : ∀ t, π ∣ t^q - σ t) (a : ℕ → R) (n : ℕ) :
    π^(n+1) ∣ lower π q a (n+1) - σ (ghost π q a n) := by
  rw [lower, ghost, map_sum, ← sum_sub_distrib]
  apply dvd_sum
  intro j hj
  have le := Nat.le_of_lt_succ (mem_range.mp hj)
  rw [map_mul, map_pow, fix, map_pow, ← mul_sub, Nat.succ_sub le,
    pow_succ' q (n-j), pow_mul]
  have base : π^1 ∣ (a j)^q - σ (a j) := by simpa using lift (a j)
  have grow := iterated_gain hq (by decide : 0 < 1) base (n-j)
  have term := mul_dvd_mul (dvd_refl (π^j)) grow
  rw [← pow_add, show j+(1+(n-j)) = n+1 by omega] at term
  exact term

/-- Finite Dwork criterion. No regularity assumption is needed for existence. -/
theorem dwork_iff (hq : π ∣ (q : R)) (fix : σ π = π)
    (lift : ∀ t, π ∣ t^q - σ t) (z : ℕ → R) (m : ℕ) :
    Dwork π σ z m ↔ ∃ a, ∀ i ≤ m, ghost π q a i = z i := by
  constructor
  · intro valid
    induction m with
    | zero =>
      refine ⟨z, ?_⟩
      intro i hi
      rw [Nat.eq_zero_of_le_zero hi]
      simp [ghost]
    | succ m ih =>
      obtain ⟨a, ha⟩ := ih (fun i hi => valid i (by omega))
      have congruence := lower_dwork hq fix lift a m
      rw [ha m le_rfl] at congruence
      have next := dvd_sub (valid m (by omega)) congruence
      rw [sub_sub_sub_cancel_right] at next
      obtain ⟨u, hu⟩ := next
      let c (i : ℕ) := if i ≤ m then a i else u
      refine ⟨c, ?_⟩
      intro i hi
      rcases Nat.lt_or_eq_of_le hi with small | rfl
      · rw [← ha i (by omega)]
        apply sum_congr rfl
        intro j hj
        have h := mem_range.mp hj
        rw [show c j = a j from if_pos (by omega)]
      · rw [triangular, lower_congr (a := c) (c := a) π q (m+1)
            (fun j hj => if_pos (by omega)), show c (m+1) = u from if_neg (by omega),
            ← hu, add_sub_cancel]
  · rintro ⟨a, ha⟩ i hi
    rw [← ha (i+1) hi, ← ha i hi.le, triangular π q a (i+1), add_sub_right_comm]
    exact dvd_add (lower_dwork hq fix lift a i) (dvd_mul_right _ _)

/-- The flat constant-ghost test in a ring equipped with a Frobenius lift. -/
theorem constant_ghosts (hq : π ∣ (q : R)) (fix : σ π = π)
    (lift : ∀ t, π ∣ t^q - σ t) (x : R) (m : ℕ) :
    (∃ a, ∀ i ≤ m, ghost π q a i = x) ↔ π^m ∣ x - σ x := by
  rw [← dwork_iff hq fix lift (fun _ => x) m]
  constructor
  · intro good
    cases m with
    | zero => simp
    | succ m => exact good m (by omega)
  · exact fun h i hi => dvd_trans (pow_dvd_pow π hi) h

theorem regular_power (reg : IsLeftRegular π) (i : ℕ) : IsLeftRegular (π^i) := by
  induction i with
  | zero =>
    intro x y h
    simpa using h
  | succ i ih =>
    intro x y h
    apply ih
    apply reg
    change π * (π^i * x) = π * (π^i * y)
    rwa [← mul_assoc, ← mul_assoc, ← pow_succ']

/-- On a π-torsion-free base, equality of ghosts determines the coordinates. -/
theorem ghost_injective (reg : IsLeftRegular π)
    (same : ∀ i ≤ m, ghost π q a i = ghost π q c i) :
    ∀ i ≤ m, a i = c i := by
  intro i
  induction i using Nat.strong_induction_on with
  | h i ih =>
    intro hi
    have low := lower_congr (a := a) (c := c) π q i (fun j hj => ih j hj (by omega))
    have eq := same i hi
    rw [triangular, triangular, low] at eq
    exact regular_power reg i (add_left_cancel eq)

/-- Each earlier coordinate difference contributes the required congruence
at ghost i. This accounts for both its weight π^j and its q-power. -/
theorem lower_precision (hq : π ∣ (q : R)) (hk : 0 < k) (i : ℕ)
    (close : ∀ j < i, π^k ∣ a j - c j) :
    π^(i+k) ∣ lower π q a i - lower π q c i := by
  rw [lower, lower, ← sum_sub_distrib]
  apply dvd_sum
  intro j hj
  have lt := mem_range.mp hj
  rw [← mul_sub]
  have term := mul_dvd_mul (dvd_refl (π^j)) (iterated_gain hq hk (close j lt) (i-j))
  rw [← pow_add, show j+(k+(i-j)) = i+k by omega] at term
  exact term

/-- A common precision k on the coordinates is equivalent to precision
i+k on each ghost. Cancellation is needed in the reverse direction. -/
theorem ghost_precision (reg : IsLeftRegular π) (hq : π ∣ (q : R)) (hk : 0 < k) :
    (∀ i ≤ m, π^k ∣ a i - c i) ↔
    ∀ i ≤ m, π^(i+k) ∣ ghost π q a i - ghost π q c i := by
  have difference (i : ℕ) :
      ghost π q a i - ghost π q c i =
        (lower π q a i - lower π q c i) + π^i * (a i - c i) := by
    rw [triangular, triangular]
    ring
  constructor
  · intro close i hi
    rw [difference]
    refine dvd_add (lower_precision hq hk i (fun j hj => close j (by omega))) ?_
    rw [pow_add]
    exact mul_dvd_mul (dvd_refl _) (close i hi)
  · intro close i
    induction i using Nat.strong_induction_on with
    | h i ih =>
      intro hi
      have low := lower_precision (a := a) (c := c) hq hk i (fun j hj => ih j hj (by omega))
      have term := dvd_sub (close i hi) low
      rw [difference, add_sub_cancel_left, pow_add] at term
      exact (regular_power reg i).dvd_cancel_left.mp term

/-- F shifts the ghosts of a by one and shortens the list by one. -/
def Shifts (π : R) (q m : ℕ) (a F : ℕ → R) : Prop :=
  ∀ i ≤ m, ghost π q F i = ghost π q a (i+1)

variable {F G : ℕ → R}

theorem shift_exists (hq : π ∣ (q : R)) (fix : σ π = π)
    (lift : ∀ t, π ∣ t^q - σ t) (a : ℕ → R) (m : ℕ) :
    ∃ F, Shifts π q m a F := by
  apply (dwork_iff hq fix lift (fun i => ghost π q a (i+1)) m).mp
  have full := (dwork_iff hq fix lift (ghost π q a) (m+1)).mpr ⟨a, fun _ _ => rfl⟩
  intro i hi
  exact dvd_trans (pow_dvd_pow π (show i+1 ≤ i+1+1 by omega)) (full (i+1) (by omega))

theorem shifted_lower (π : R) (q : ℕ) (a : ℕ → R) (i : ℕ) :
    lower π q a (i+1) = ghost π q (fun j => (a j)^q) i := by
  apply sum_congr rfl
  intro j hj
  rw [Nat.succ_sub (Nat.le_of_lt_succ (mem_range.mp hj)), pow_succ' q (i-j), pow_mul]

/-- The Witt shift reduces to the residue power on every coordinate. -/
theorem shift_reduction (reg : IsLeftRegular π) (hq : π ∣ (q : R))
    (shift : Shifts π q m a F) : ∀ i ≤ m, π ∣ F i - (a i)^q := by
  have step : ∀ i ≤ m, π^(i+1) ∣
      ghost π q F i - ghost π q (fun j => (a j)^q) i := by
    intro i hi
    rw [shift i hi, triangular π q a (i+1), shifted_lower, add_sub_cancel_left]
    exact dvd_mul_right _ _
  simpa using (ghost_precision reg hq (by decide : 0 < 1)).mpr step

/-- Holding all preceding coordinates fixed, the next coordinate appears
in the shift with exact multiplier π. -/
theorem shift_linear (reg : IsLeftRegular π) (first : Shifts π q m a F)
    (second : Shifts π q m c G) (same : ∀ i ≤ m, a i = c i) :
    F m - G m = π * (a (m+1) - c (m+1)) := by
  have before (i : ℕ) (hi : i < m) : F i = G i := by
    apply ghost_injective reg (q := q) (m := i) _ i le_rfl
    intro j hj
    rw [first j (by omega), second j (by omega), triangular, triangular,
      lower_congr (a := a) (c := c) π q (j+1) (fun k hk => same k (by omega)),
      same (j+1) (by omega)]
  have eq := congrArg₂ (fun x y : R => x - y) (first m le_rfl) (second m le_rfl)
  change ghost π q F m - ghost π q G m =
      ghost π q a (m+1) - ghost π q c (m+1) at eq
  simp only [triangular, lower_congr π q m before,
    lower_congr (a := a) (c := c) π q (m+1) (fun i hi => same i (by omega)),
    add_sub_add_left_eq_sub, ← mul_sub, pow_succ π m, mul_assoc] at eq
  exact regular_power reg m eq

/-- The equivalence with constant ghosts uses regularity. Equality of the
Witt coordinates themselves is the flat-base equalizer condition. -/
theorem shift_fixed_iff (reg : IsLeftRegular π) (shift : Shifts π q m a F) :
    (∀ i ≤ m, F i = a i) ↔ ∀ i ≤ m+1, ghost π q a i = a 0 := by
  constructor
  · intro equal i
    induction i with
    | zero => intro; simp [ghost]
    | succ i ih =>
      intro hi
      rw [← shift i (by omega), ← ih (by omega)]
      apply sum_congr rfl
      intro j hj
      have := mem_range.mp hj
      rw [equal j (by omega)]
  · intro flat
    apply ghost_injective reg (q := q)
    intro i hi
    rw [shift i hi, flat (i+1) (by omega), flat i (by omega)]

variable {α : R}

/-- In logarithmic coordinates, α contracts the previous discrepancy by
one level. Cancelling π leaves exactly the congruence on the new input. -/
theorem character_step (reg : IsLeftRegular π) (contract : π ∣ α)
    {u v w : R} (i : ℕ) (old : π^(i+1) ∣ u) (recurrence : v = α*u + π*w) :
    π^(i+2) ∣ v ↔ π^(i+1) ∣ w := by
  have previous : π^(i+2) ∣ α*u := by
    rw [pow_succ']
    exact mul_dvd_mul contract old
  have cancel : π^(i+2) ∣ π*w ↔ π^(i+1) ∣ w := by
    rw [pow_succ']
    exact reg.dvd_cancel_left
  rw [recurrence, ← cancel]
  constructor
  · intro h
    simpa using dvd_sub h previous
  · exact dvd_add previous

/-- Δ_i models log(P_{i+1} − σ P_i). The recurrence follows from the
proposed relation p y_i = log(P_{i+1} − ψ P_i) and the multiplier α of ψ.
Its validity for the actual points is input to the arithmetic statement. -/
theorem character_dwork (reg : IsLeftRegular π) (contract : π ∣ α)
    (Δ y : ℕ → R) (start : π ∣ Δ 0)
    (recurrence : ∀ i < m, Δ (i+1) = α * Δ i + π * (y (i+1) - σ (y i))) :
    (∀ i ≤ m, π^(i+1) ∣ Δ i) ↔ Dwork π σ y m := by
  constructor
  · intro valid i hi
    exact (character_step reg contract i (valid i hi.le) (recurrence i hi)).mp (valid (i+1) hi)
  · intro valid i
    induction i with
    | zero => intro; simpa using start
    | succ i ih =>
      intro hi
      exact (character_step reg contract i (ih (by omega)) (recurrence i hi)).mpr (valid i hi)

/-- The two lists of congruences are equivalent, including the direction
needed to reconstruct points from prescribed character ghosts. -/
theorem character_ghosts (reg : IsLeftRegular π) (contract : π ∣ α)
    (hq : π ∣ (q : R)) (fix : σ π = π) (lift : ∀ t, π ∣ t^q - σ t)
    (Δ y : ℕ → R) (start : π ∣ Δ 0)
    (recurrence : ∀ i < m, Δ (i+1) = α * Δ i + π * (y (i+1) - σ (y i))) :
    (∀ i ≤ m, π^(i+1) ∣ Δ i) ↔ ∃ a, ∀ i ≤ m, ghost π q a i = y i :=
  (character_dwork reg contract Δ y start recurrence).trans (dwork_iff hq fix lift y m)


/-- Along any block of length f the first available precision still holds
after iterating the chosen Frobenius lift. -/
theorem dwork_block (fix : σ π = π) (hz : Dwork π σ z m) (i f : ℕ)
    (bound : i + f ≤ m) :
    π^(i+1) ∣ z (i+f) - σ^[f] (z i) := by
  induction f with
  | zero => simp
  | succ f ih =>
    have old := ih (by omega)
    obtain ⟨u, hu⟩ := old
    have step := hz (i+f) (by omega)
    have weaker : π^(i+1) ∣ z (i+f+1) - σ (z (i+f)) :=
      dvd_trans (pow_dvd_pow π (by omega : i+1 ≤ i+f+1)) step
    have transported : π^(i+1) ∣ σ (z (i+f)) - σ (σ^[f] (z i)) := by
      refine ⟨σ u, ?_⟩
      simpa only [map_sub, map_mul, map_pow, fix] using congrArg σ hu
    rw [← Nat.add_assoc, Function.iterate_succ_apply']
    simpa only [sub_add_sub_cancel] using dvd_add weaker transported

/-- Fold every f-th ghost, including a possible shift j from other
places over the same prime. In the target π' divides the old π. -/
theorem dwork_fold {π' : R} (ram : π' ∣ π) (fix : σ π = π)
    (hz : Dwork π σ z m) (j f r : ℕ) (pos : 0 < f)
    (bound : j + f*r ≤ m) (i : ℕ) (hi : i < r) :
    π'^(i+1) ∣ z (j+f*(i+1)) - σ^[f] (z (j+f*i)) := by
  have b := Nat.mul_le_mul_left f hi
  rw [Nat.mul_succ] at b ⊢
  rw [← Nat.add_assoc]
  have big : i ≤ f*i := by simpa only [one_mul] using Nat.mul_le_mul_right i (show 1 ≤ f from pos)
  exact dvd_trans (pow_dvd_pow_of_dvd ram _)
    (dvd_trans (pow_dvd_pow π (by omega : i+1 ≤ j+f*i+1))
      (dwork_block fix hz (j+f*i) f (by omega)))

/-- Weighted block of divided differences, starting at i. -/
def block (α : R) (y : ℕ → R) (i : ℕ) : ℕ → R
  | 0 => 0
  | f+1 => α * block α y i f + y (i+f)

theorem block_append (α : R) (y : ℕ → R) (i f g : ℕ) :
    block α y i (f+g) = α^g * block α y i f + block α y (i+f) g := by
  induction g with
  | zero => simp [block]
  | succ g ih =>
    rw [← Nat.add_assoc, block, ih, block, pow_succ, Nat.add_assoc i]
    ring

/-- Passing through an intermediate residue degree gives the same
comparison as one block with the product degree. -/
theorem block_tower (α : R) (y : ℕ → R) (i f g : ℕ) :
    block (α^f) (fun a => block α y (i+f*a) f) 0 g = block α y i (f*g) := by
  induction g with
  | zero => simp [block]
  | succ g ih =>
    rw [block, ih, Nat.zero_add, Nat.mul_succ, block_append]

theorem block_telescopes (α π : R) (y z : ℕ → R) (i f : ℕ)
    (step : ∀ j, z (j+1) = α * z j + π * y j) :
    z (i+f) - α^f * z i = π * block α y i f := by
  induction f with
  | zero => simp [block]
  | succ f ih =>
    rw [← Nat.add_assoc, step, pow_succ, block]
    rw [mul_add, ← mul_assoc π, mul_comm π α, mul_assoc α π, ← ih]
    ring


end AbsoluteShtuka.WittComparison
