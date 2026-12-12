import Mathlib.Data.Nat.Factorial.Basic
import Mathlib.Tactic.Abel
import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Stabilization of small representatives in compatible congruence classes.
The one-third argument assumes separation by L*m at level m, where L is
the lattice minimum. The sharp half-threshold argument also uses lattice
operations, the norm laws and a uniform finite packing bound. -/

namespace AbsoluteShtuka.MarkThreshold

variable {A K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

/-- The triangle inequality applied to two distinct compatible representatives. -/
def Gap (u : ℕ → A) (size : A → K) (L : K) : Prop :=
  ∀ m n : ℕ, 0 < m → 0 < n → m ∣ n → u m ≠ u n →
    L * m ≤ size (u m) + size (u n)

def Small (u : ℕ → A) (size : A → K) (L : K) (m : ℕ) : Prop :=
  size (u m) < L * m / 3

def Stable (u : ℕ → A) (m : ℕ) : Prop :=
  ∀ j : ℕ, u (2^j * m) = u m

variable {u : ℕ → A} {size : A → K} {L : K} {m n a N : ℕ}

omit [IsStrictOrderedRing K] in
/-- R m x means x represents the prescribed class at level m. -/
theorem gap_of_separation (R : ℕ → A → Prop) (dist : A → A → K)
    (compatible : ∀ m n : ℕ, 0 < m → 0 < n → m ∣ n → R m (u n))
    (separated : ∀ m : ℕ, 0 < m → ∀ x y, R m x → R m y → x ≠ y → L*m ≤ dist x y)
    (triangle : ∀ x y, dist x y ≤ size x + size y) :
    Gap u size L := by
  intro m n hm hn hd hne
  exact le_trans (separated m hm _ _ (compatible m m hm hm dvd_rfl)
    (compatible m n hm hn hd) hne) (triangle _ _)

theorem double_eq (gap : Gap u size L) (hm : 0 < m)
    (h₁ : Small u size L m) (h₂ : Small u size L (2*m)) : u (2*m) = u m := by
  by_contra h
  have hg := gap m (2*m) hm (Nat.mul_pos (by decide) hm) (dvd_mul_left _ _) (Ne.symm h)
  unfold Small at h₁ h₂
  rw [Nat.cast_mul, Nat.cast_ofNat] at h₂
  linarith

theorem dyadic_stability (gap : Gap u size L) (hN : 0 < N)
    (small : ∀ k ≥ N, Small u size L k) (hm : N ≤ m) : Stable u m := by
  intro j
  induction j with
  | zero => simp
  | succ j ih =>
    have ht : N ≤ 2^j*m := hm.trans (Nat.le_mul_of_pos_left _ (pow_pos (by decide) _))
    have hd : N ≤ 2*(2^j*m) := ht.trans (Nat.le_mul_of_pos_left _ (by decide))
    rw [pow_succ', mul_assoc]
    exact (double_eq gap (hN.trans_le ht) (small _ ht) (small _ hd)).trans ih

/-- The two stable chains can be compared already at j=a since 2^a ≥ 1+a. -/
theorem stable_multiple (gap : Gap u size L) (hL : 0 ≤ L) (hm : 0 < m) (ha : 0 < a)
    (h₁ : Small u size L m) (h₂ : Small u size L (a*m))
    (s₁ : Stable u m) (s₂ : Stable u (a*m)) : u m = u (a*m) := by
  by_contra h
  have hd : 2^a*m ∣ 2^a*(a*m) := ⟨a, by ring⟩
  have hp : 0 < (2 : ℕ)^a := pow_pos (by decide) _
  have hne : u (2^a*m) ≠ u (2^a*(a*m)) := by rwa [s₁ a, s₂ a]
  have hg := gap _ _ (Nat.mul_pos hp hm) (Nat.mul_pos hp (Nat.mul_pos ha hm)) hd hne
  rw [s₁ a, s₂ a] at hg
  have hnat : m + a*m ≤ 2^a*m := by
    rw [add_comm, ← Nat.succ_mul]
    exact Nat.mul_le_mul_right m Nat.lt_two_pow_self
  have hb : L * m + L * (↑(a*m) : K) ≤ L * (↑(2^a*m) : K) := by
    rw [← mul_add, ← Nat.cast_add]
    exact mul_le_mul_of_nonneg_left (Nat.cast_le.mpr hnat) hL
  have h0 : 0 ≤ L * (↑(2^a*m) : K) := mul_nonneg hL (Nat.cast_nonneg _)
  unfold Small at h₁ h₂
  linarith

theorem multiple_eq (gap : Gap u size L) (hL : 0 ≤ L) (hN : 0 < N)
    (small : ∀ k ≥ N, Small u size L k) (hm : N ≤ m) (ha : 0 < a) :
    u m = u (a*m) := by
  have ham := hm.trans (Nat.le_mul_of_pos_left _ ha)
  exact stable_multiple gap hL (hN.trans_le hm) ha (small _ hm) (small _ ham)
    (dyadic_stability gap hN small hm) (dyadic_stability gap hN small ham)

/-- Compare both moduli with their common multiple. -/
theorem large_eq (gap : Gap u size L) (hL : 0 ≤ L) (hN : 0 < N)
    (small : ∀ k ≥ N, Small u size L k) (hm : N ≤ m) (hn : N ≤ n) : u m = u n := by
  calc
    u m = u (n*m) := multiple_eq gap hL hN small hm (hN.trans_le hn)
    _ = u (m*n) := by rw [Nat.mul_comm]
    _ = u n := (multiple_eq gap hL hN small hn (hN.trans_le hm)).symm

/-- The representative at N lifts the data even at moduli below N. -/
theorem common_lift (gap : Gap u size L) (hL : 0 ≤ L) (hN : 0 < N)
    (small : ∀ k ≥ N, Small u size L k) (R : ℕ → A → Prop)
    (compatible : ∀ m n : ℕ, 0 < m → 0 < n → m ∣ n → R m (u n)) :
    ∀ m : ℕ, 0 < m → R m (u N) := by
  intro m hm
  rw [multiple_eq gap hL hN small le_rfl hm]
  exact compatible m (m*N) hm (Nat.mul_pos hm hN) (dvd_mul_right _ _)

/-- A failure of global lifting forces arbitrarily large violations
of the strict one-third bound. -/
theorem obstruction (gap : Gap u size L) (hL : 0 ≤ L) (R : ℕ → A → Prop)
    (compatible : ∀ m n : ℕ, 0 < m → 0 < n → m ∣ n → R m (u n))
    (noLift : ¬ ∃ x, ∀ m : ℕ, 0 < m → R m x) (N : ℕ) :
    ∃ m ≥ N, L*m/3 ≤ size (u m) := by
  by_contra h
  have small : ∀ m ≥ N+1, Small u size L m := by
    intro m hm
    exact lt_of_not_ge (fun hge => h ⟨m, Nat.le_of_succ_le hm, hge⟩)
  exact noLift ⟨u (N+1), common_lift gap hL (Nat.succ_pos N) small R compatible⟩

/-- The strict one-third bound on the multiples of a fixed positive B suffices. -/
theorem cofinal_lift {B : ℕ} (gap : Gap u size L) (hL : 0 ≤ L) (hN : 0 < N)
    (hB : 0 < B) (small : ∀ k ≥ N, B ∣ k → Small u size L k) (R : ℕ → A → Prop)
    (compatible : ∀ m n : ℕ, 0 < m → 0 < n → m ∣ n → R m (u n)) :
    ∀ m : ℕ, 0 < m → R m (u (B*N)) := by
  let v := fun k => u (B*k)
  have hg : Gap v size (L * B) := by
    intro m n hm hn hd hne
    rw [mul_assoc, ← Nat.cast_mul]
    exact gap _ _ (Nat.mul_pos hB hm) (Nat.mul_pos hB hn) (Nat.mul_dvd_mul_left B hd) hne
  have hs : ∀ k ≥ N, Small v size (L*B) k := by
    intro k hk
    unfold Small
    rw [mul_assoc, ← Nat.cast_mul]
    exact small _ (hk.trans (Nat.le_mul_of_pos_left _ hB)) (dvd_mul_right _ _)
  refine common_lift hg (mul_nonneg hL (Nat.cast_nonneg _)) hN hs R ?_
  intro m n hm hn hd
  exact compatible _ _ hm (Nat.mul_pos hB hn) (hd.trans (dvd_mul_left _ _))

section Lattice

variable [AddCommGroup A] {J D : ℕ} {r : K}

/-- Downward compatibility of a family of representatives in the lattice A. -/
def Compatible (u : ℕ → A) : Prop :=
  ∀ m n : ℕ, 0 < m → 0 < n → m ∣ n → ∃ z, u m - u n = m • z

/-- A nonzero difference divisible by m has length at least L*m. -/
theorem multiple_gap (hom : ∀ (k : ℕ) x, size (k • x) = k * size x)
    (minimum : ∀ x ≠ 0, L ≤ size x) (triangle : ∀ x y, size (x-y) ≤ size x + size y)
    {x y : A} (h : ∃ z, x - y = m • z) (hne : x ≠ y) :
    L*m ≤ size x + size y := by
  obtain ⟨z, hz⟩ := h
  have hn : z ≠ 0 := by
    intro heq
    rw [heq, nsmul_zero] at hz
    exact hne (sub_eq_zero.mp hz)
  apply le_trans _ (triangle x y)
  rw [hz, hom, mul_comm L]
  exact mul_le_mul_of_nonneg_left (minimum z hn) (Nat.cast_nonneg _)

omit [Field K] [LinearOrder K] [IsStrictOrderedRing K] in
/-- A progression taking the same step everywhere has twice the displacement
after twice as many steps. -/
theorem progression_double (x : ℕ → A) (h0 : x 0 = 0) {d : ℕ} (hd : d ∣ D)
    {v : A} (step : ∀ t, t+d ≤ 2*D → x (t+d) - x t = v) : x (2*D) = x D + x D := by
  have h : ∀ q : ℕ, q*d ≤ D → x (D+q*d) = x D + x (q*d) := by
    intro q
    induction q with
    | zero => simp [h0]
    | succ q ih =>
      rw [Nat.succ_mul]
      intro hq
      have h₁ := sub_eq_iff_eq_add.mp (step (D + q*d) (by omega))
      have h₂ := sub_eq_iff_eq_add.mp (step (q*d) (by omega))
      rw [← add_assoc D, h₁, h₂, ih (by omega)]
      abel
  obtain ⟨q, hq⟩ := hd
  rw [Nat.mul_comm] at hq
  have he := h q (by omega)
  rw [← hq, ← two_mul] at he
  exact he

/-- Uniform finite packing input. In a Euclidean lattice, divide the list by m
and cover the radius-r ball by J sets of diameter strictly less than L-2r. -/
def Packing (size : A → K) (r L : K) (J : ℕ) : Prop :=
  ∀ m : ℕ, 0 < m → ∀ x : ℕ → A, (∀ i ≤ J, size (x i) ≤ r*m) →
    ∃ i j : ℕ, i < j ∧ j ≤ J ∧ size (x j - x i) < (L - 2*r)*m

/-- The short difference forces the whole progression in that direction
to take the same step, giving a factor two at the middle index. -/
theorem half_radius (hom : ∀ (k : ℕ) x, size (k • x) = k * size x)
    (minimum : ∀ x ≠ 0, L ≤ size x) (triangle : ∀ x y, size (x-y) ≤ size x + size y)
    (pack : Packing size r L J) (hm : 0 < m) (hD : 0 < D)
    (divisors : ∀ d : ℕ, 0 < d → d ≤ J → d ∣ D) (x : ℕ → A) (y : A)
    (h0 : x 0 = 0) (hb : ∀ t ≤ 2*D, size (x t) ≤ r*m)
    (hc : ∀ t ≤ 2*D, ∃ z, x t - t • y = m • z) :
    2 * size (x D) ≤ r*m := by
  have hJ : J ≤ 2*D := by
    by_cases h : 0 < J
    · have := Nat.le_of_dvd hD (divisors J h le_rfl)
      omega
    · omega
  obtain ⟨i, j, hij, hj, hclose⟩ := pack m hm x (fun t ht => hb t (ht.trans hJ))
  let d := j-i
  have hd : d ∣ D := divisors _ (Nat.sub_pos_of_lt hij) (by unfold d; omega)
  have he : i+d = j := Nat.add_sub_of_le hij.le
  have step : ∀ t, t+d ≤ 2*D → x (t+d) - x t = x j - x i := by
    intro t ht
    by_contra hne
    have hdiv : ∃ z, (x (t+d) - x t) - (x j - x i) = m • z := by
      obtain ⟨a, ha⟩ := hc (t+d) ht
      obtain ⟨b, hb'⟩ := hc t (by omega)
      obtain ⟨c, hc'⟩ := hc j (by omega)
      obtain ⟨e, he'⟩ := hc i (by omega)
      refine ⟨(a-b)-(c-e), ?_⟩
      rw [nsmul_sub, nsmul_sub, nsmul_sub, ← ha, ← hb', ← hc', ← he', ← he,
        add_nsmul, add_nsmul]
      abel
    have hg := multiple_gap hom minimum triangle hdiv hne
    linarith [triangle (x (t+d)) (x t), hb (t+d) ht, hb t (by omega)]
  have h := hb (2*D) le_rfl
  rw [progression_double x h0 hd step, ← two_nsmul, hom, Nat.cast_ofNat] at h
  exact h

/-- Apply the finite progression test with m=D*t and xᵢ=i•u_{m/i}.
Divisibility of t ensures all the levels are integral, and t≥2N keeps
all of them in the range of the assumed estimate. -/
theorem cofinal_small (hom : ∀ (k : ℕ) x, size (k • x) = k * size x)
    (minimum : ∀ x ≠ 0, L ≤ size x) (triangle : ∀ x y, size (x-y) ≤ size x + size y)
    (pack : Packing size r L J) (hr : 0 ≤ r) (hlt : 2*r < L)
    (compat : Compatible u) (hN : 0 < N) (bound : ∀ k ≥ N, size (u k) ≤ r*k)
    (hD : 0 < D) (divisors : ∀ d : ℕ, 0 < d → d ≤ J → d ∣ D)
    (t : ℕ) (ht : 2*N ≤ t) (hd : ∀ i : ℕ, 0 < i → i ≤ 2*D → i ∣ t) :
    Small u size L t := by
  let m := D*t
  let x := fun i : ℕ => i • u (m/i)
  have ht' : 0 < t := by omega
  have hm : 0 < m := Nat.mul_pos hD ht'
  have h0 : x 0 = 0 := by simp [x]
  have prof : ∀ i ≤ 2*D, size (x i) ≤ r*m ∧ ∃ z, x i - i • u m = m • z := by
    intro i hi
    by_cases hip : 0 < i
    · have him : i ∣ m := (hd i hip hi).trans (dvd_mul_left _ _)
      have he : i*(m/i) = m := Nat.mul_div_cancel' him
      have hq : N ≤ m/i := by
        apply Nat.le_of_mul_le_mul_left _ hip
        calc
          i*N ≤ 2*D*N := Nat.mul_le_mul_right N hi
          _ = D*(2*N) := by ring
          _ ≤ D*t := Nat.mul_le_mul_left D ht
          _ = i*(m/i) := he.symm
      constructor
      · change size (i • u (m/i)) ≤ _
        rw [hom]
        calc
          _ ≤ (i : K) * (r * (↑(m/i) : K)) :=
            mul_le_mul_of_nonneg_left (bound _ hq) (Nat.cast_nonneg i)
          _ = r * m := by rw [mul_left_comm, ← Nat.cast_mul, he]
      · have hdiv : m/i ∣ m := ⟨i, by rw [Nat.mul_comm, he]⟩
        obtain ⟨z, hz⟩ := compat _ _ (hN.trans_le hq) hm hdiv
        refine ⟨z, ?_⟩
        change i • u (m/i) - i • u m = m • z
        rw [← nsmul_sub, hz, ← mul_nsmul', he]
    · have : i = 0 := by omega
      subst i
      have hz : size 0 = 0 := by simpa using hom 0 (0 : A)
      rw [h0, hz]
      exact ⟨mul_nonneg hr (Nat.cast_nonneg _), 0, by simp⟩
  have h := half_radius hom minimum triangle pack hm hD divisors x (u m) h0
    (fun i hi => (prof i hi).1) (fun i hi => (prof i hi).2)
  have hx : x D = D • u t := by
    change D • u ((D*t)/D) = _
    rw [Nat.mul_div_cancel_left _ hD]
  rw [hx, hom, show m = D*t from rfl, Nat.cast_mul] at h
  have hb : 2 * size (u t) ≤ r*t := by
    apply le_of_mul_le_mul_left _ (Nat.cast_pos.mpr hD : 0 < (D : K))
    linarith
  have hp : 0 < (t : K) := Nat.cast_pos.mpr ht'
  unfold Small
  linarith [mul_lt_mul_of_pos_right hlt hp, mul_nonneg hr hp.le]

/-- Recognition at every fixed radius strictly below half the minimum.
Geometry enters through the lattice inequalities and the finite packing
bound. No assumption about the choice between tied representatives is needed. -/
theorem half_threshold (hom : ∀ (k : ℕ) x, size (k • x) = k * size x)
    (minimum : ∀ x ≠ 0, L ≤ size x) (triangle : ∀ x y, size (x-y) ≤ size x + size y)
    (pack : Packing size r L J) (hr : 0 ≤ r) (hlt : 2*r < L)
    (compat : Compatible u) (hN : 0 < N) (bound : ∀ k ≥ N, size (u k) ≤ r*k) :
    ∃ v, ∀ k : ℕ, 0 < k → ∃ z, u k - v = k • z := by
  let D := J.factorial
  let B := (2*D).factorial
  have hD : 0 < D := Nat.factorial_pos _
  have hB : 0 < B := Nat.factorial_pos _
  have hL : 0 ≤ L := by linarith
  have hg : Gap u size L := by
    intro m n hm hn hd
    exact multiple_gap hom minimum triangle (compat m n hm hn hd)
  have hs : ∀ t ≥ 2*N, B ∣ t → Small u size L t := by
    intro t ht hdiv
    exact cofinal_small hom minimum triangle pack hr hlt compat hN bound hD
      (fun _ hp hl => Nat.dvd_factorial hp hl) t ht
      (fun _ hp hl => (Nat.dvd_factorial hp hl).trans hdiv)
  exact ⟨u (B*(2*N)), cofinal_lift hg hL (by omega) hB hs
    (fun k v => ∃ z, u k - v = k • z) compat⟩

end Lattice

end AbsoluteShtuka.MarkThreshold
