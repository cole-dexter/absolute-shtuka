import Mathlib.Data.Fintype.BigOperators
import Mathlib.Data.Finset.SymmDiff
import Mathlib.Algebra.Group.Subgroup.Ker
import Mathlib.Algebra.Module.LinearMap.Basic
import Mathlib.Tactic.Ring

/-!
The algebra and counting in ORDER-BITS.md. The arithmetic input identifying
Frobenius classes with uniformly distributed tests is outside this file.
-/

namespace AbsoluteShtuka.OrderBits

section Proportionality

variable {R V : Type*} [CommRing R] [AddCommGroup V] [Module R V]

/-- One-sided agreement on the zero tests for two surjective linear forms
already implies that the forms differ by a unit. This also works over rings
with zero divisors, such as ℤ/p^n. -/
theorem unit_multiple_iff {f g : V →ₗ[R] R} (hf : Function.Surjective f)
    (hg : Function.Surjective g) :
    (∀ x, f x = 0 → g x = 0) ↔ ∃ a : R, IsUnit a ∧ ∀ x, g x = a * f x := by
  constructor
  · intro tests
    obtain ⟨e, he⟩ := hf 1
    have hm (x : V) : g x = g e * f x := by
      have h := tests (x - f x • e) (by simp [he])
      rw [map_sub, map_smul, smul_eq_mul, sub_eq_zero] at h
      exact h.trans (mul_comm _ _)
    obtain ⟨y, hy⟩ := hg 1
    exact ⟨g e, isUnit_of_mul_eq_one _ _ ((hm y).symm.trans hy), hm⟩
  · rintro ⟨a, _, hm⟩ x hx
    rw [hm, hx, mul_zero]

end Proportionality

/-- For primitive integer linear forms, a single base p and all its powers
suffice to determine the form up to sign. The implication need only go one way. -/
theorem integer_sign_iff {V : Type*} [AddCommGroup V] [Module ℤ V]
    {f g : V →ₗ[ℤ] ℤ} (hf : Function.Surjective f) (hg : Function.Surjective g)
    {p : ℕ} (hp : 2 ≤ p) :
    (∀ x n, (p : ℤ)^n ∣ f x → (p : ℤ)^n ∣ g x) ↔ g = f ∨ g = -f := by
  constructor
  · intro h
    have tests (x : V) (hx : f x = 0) : g x = 0 := by
      have hd := h x (g x).natAbs (by rw [hx]; exact dvd_zero _)
      apply Int.eq_zero_of_dvd_of_natAbs_lt_natAbs hd
      rw [Int.natAbs_pow, Int.natAbs_natCast]
      exact lt_of_lt_of_le Nat.lt_two_pow_self (Nat.pow_le_pow_left hp _)
    obtain ⟨a, ha, hm⟩ := (unit_multiple_iff hf hg).mp tests
    rcases Int.isUnit_iff.mp ha with rfl | rfl
    · exact Or.inl (LinearMap.ext fun x => by simp [hm])
    · exact Or.inr (LinearMap.ext fun x => by simp [hm])
  · rintro (rfl | rfl) x n hd
    · exact hd
    · simpa using hd

section Counts

open Finset

variable {G D : Type*} [AddCommGroup G] [AddCommGroup D] [DecidableEq D]

/-- Translate one fiber inside an additive subgroup onto its zero fiber. -/
theorem fiber_size {s : Finset G}
    (closed : ∀ x ∈ s, ∀ y ∈ s, x - y ∈ s) (f : G →+ D) {t : D} (ht : t ∈ s.image f) :
    (s.filter fun x => f x = t).card = (s.filter fun x => f x = 0).card := by
  obtain ⟨a, ha, rfl⟩ := mem_image.mp ht
  apply card_bij (fun x _ => x - a)
  · intro x hx
    obtain ⟨hxs, hfx⟩ := mem_filter.mp hx
    exact mem_filter.mpr ⟨closed _ hxs _ ha, by simp [hfx]⟩
  · intro x _ y _ h
    exact sub_left_inj.mp h
  · intro y hy
    obtain ⟨hys, hfy⟩ := mem_filter.mp hy
    have h0 := closed _ ha _ ha
    have hneg := closed _ h0 _ ha
    have hy' : y + a ∈ s := by simpa using closed _ hys _ hneg
    exact ⟨y + a, mem_filter.mpr ⟨hy', by simp [hfy]⟩, add_sub_cancel_right _ _⟩

theorem count_image_kernel {s : Finset G}
    (closed : ∀ x ∈ s, ∀ y ∈ s, x - y ∈ s) (f : G →+ D) :
    s.card = (s.image f).card * (s.filter fun x => f x = 0).card := by
  rw [card_eq_sum_card_fiberwise (f := f) (t := s.image f) (s := s)
    (fun _ hx => mem_image_of_mem _ hx)]
  exact (sum_congr rfl (fun _ ht => fiber_size closed f ht)).trans
    ((sum_const _).trans (smul_eq_mul _ _))

variable [Fintype G]

def zeros (f : G →+ D) : Finset G := univ.filter fun x => f x = 0

theorem marginal [Fintype D] {f : G →+ D} (hf : Function.Surjective f) :
    Fintype.card G = Fintype.card D * (zeros f).card := by
  have h := count_image_kernel (s := univ) (fun _ _ _ _ => mem_univ _) f
  rwa [image_univ_of_surjective hf, card_univ, card_univ] at h

variable [DecidableEq G]

theorem joint (f g : G →+ D) :
    (zeros f).card = ((zeros f).image g).card * (zeros f ∩ zeros g).card := by
  have hc : ∀ x ∈ zeros f, ∀ y ∈ zeros f, x - y ∈ zeros f := by
    simp only [zeros, mem_filter, mem_univ, true_and]
    intro x hx y hy
    simp [hx, hy]
  have eq : (zeros f).filter (fun x => g x = 0) = zeros f ∩ zeros g := by
    ext x
    simp [zeros]
  rw [← eq]
  exact count_image_kernel hc g

/-- Exactly one of the two zero bits is set. -/
def disagreements (f g : G →+ D) : Finset G := symmDiff (zeros f) (zeros g)

theorem count_disagreements (f g : G →+ D) :
    (disagreements f g).card + 2 * (zeros f ∩ zeros g).card =
      (zeros f).card + (zeros g).card := by
  have eq : disagreements f g = (zeros f ∪ zeros g) \ (zeros f ∩ zeros g) := by
    ext x
    rw [disagreements, mem_symmDiff, mem_sdiff, mem_union, mem_inter]
    tauto
  rw [eq, card_sdiff_of_subset inter_subset_union]
  have le := card_le_card (inter_subset_union (s := zeros f) (t := zeros g))
  have h := card_union_add_card_inter (zeros f) (zeros g)
  omega

/-- Integer version of 2 / |D| times (1 - 1 / m) with m = |g(ker f)|. -/
theorem disagreement_rate [Fintype D] {f g : G →+ D} (hf : Function.Surjective f)
    (hg : Function.Surjective g) {m : ℕ} (hm : ((zeros f).image g).card = m) :
    (disagreements f g).card * Fintype.card D * m =
      2 * Fintype.card G * (m - 1) := by
  have hf' := marginal hf
  have hg' := marginal hg
  have hi := joint f g
  rw [hm] at hi
  rw [Nat.mul_sub_left_distrib, mul_one]
  apply Eq.symm
  apply Nat.sub_eq_of_eq_add
  calc
    2 * Fintype.card G * m =
        (Fintype.card G + Fintype.card G) * m := by ring
    _ = ((zeros f).card + (zeros g).card) * Fintype.card D * m := by
      rw [add_mul (zeros f).card, mul_comm (zeros f).card, mul_comm (zeros g).card, ← hf', ← hg']
    _ = _ := by
      rw [← count_disagreements, hf', hi]
      ring

end Counts

section Cyclic

open Finset

variable {D : Type*} [AddCommGroup D]

/-- Express an exact period in terms of equality of the residue indices. -/
def Period (d : D) (m : ℕ) : Prop :=
  ∀ i j : ℕ, i • d = j • d ↔ i % m = j % m

theorem period_scaled {p n : ℕ} (hp : 0 < p) {d : D} (hd : Period d (p^n))
    (r : ℕ) : Period ((p^r) • d) (p^(n-r)) := by
  intro i j
  rw [← mul_nsmul, ← mul_nsmul, hd]
  rcases le_total r n with h | h
  · have he : p^n = p^r * p^(n-r) := by rw [← pow_add, Nat.add_sub_of_le h]
    rw [he, Nat.mul_mod_mul_left, Nat.mul_mod_mul_left]
    exact ⟨Nat.mul_left_cancel (Nat.pow_pos hp), congrArg _⟩
  · have hi (k : ℕ) : p^r * k % p^n = 0 :=
      Nat.mod_eq_zero_of_dvd (dvd_trans (Nat.pow_dvd_pow p h) (Nat.dvd_mul_right _ _))
    simp [hi, Nat.sub_eq_zero_of_le h, Nat.mod_one]

theorem cyclic_count {m : ℕ} (hm : 0 < m) {d : D} (hd : Period d m)
    {s : Finset D} (mem : ∀ y, y ∈ s ↔ ∃ i : ℕ, i • d = y) : s.card = m := by
  suffices h : (range m).card = s.card by rw [← h, card_range]
  apply card_bij (fun i _ => i • d)
  · exact fun i _ => (mem _).mpr ⟨i, rfl⟩
  · intro i hi j hj h
    simpa [Nat.mod_eq_of_lt (mem_range.mp hi), Nat.mod_eq_of_lt (mem_range.mp hj)]
      using (hd i j).mp h
  · intro y hy
    obtain ⟨i, rfl⟩ := (mem _).mp hy
    exact ⟨i % m, mem_range.mpr (Nat.mod_lt _ hm), (hd _ _).mpr (Nat.mod_mod _ _)⟩

variable {G : Type*} [AddCommGroup G] [Fintype G] [DecidableEq D]

/-- The residual image has size p^(n−r), including the case r ≥ n.
The hypotheses give one generator and an upper bound on the residual image. -/
theorem residual_count {p n r : ℕ} (hp : 0 < p) {d : D} (hd : Period d (p^n))
    {f g : G →+ D} (witness : ∃ x, f x = 0 ∧ g x = (p^r) • d)
    (bound : ∀ x, f x = 0 → ∃ i : ℕ, i • ((p^r) • d) = g x) :
    ((zeros f).image g).card = p^(n-r) := by
  apply cyclic_count (Nat.pow_pos hp) (period_scaled hp hd r)
  intro y
  simp only [zeros, mem_image, mem_filter, mem_univ, true_and]
  constructor
  · rintro ⟨x, hx, rfl⟩
    exact bound x hx
  · obtain ⟨x, hx, gx⟩ := witness
    rintro ⟨i, rfl⟩
    exact ⟨i • x, by simp [hx], by simp [gx]⟩

/-- The conditional disagreement rate of ORDER-BITS.md, cleared of denominators. -/
theorem cyclic_rate [Fintype D] [DecidableEq G] {p n r : ℕ} (hp : 0 < p)
    {d : D} (hd : Period d (p^n)) (gen : ∀ y : D, ∃ i : ℕ, i • d = y)
    {f g : G →+ D} (hf : Function.Surjective f) (hg : Function.Surjective g)
    (witness : ∃ x, f x = 0 ∧ g x = (p^r) • d)
    (bound : ∀ x, f x = 0 → ∃ i : ℕ, i • ((p^r) • d) = g x) :
    (disagreements f g).card * p^n * p^(n-r) =
      2 * Fintype.card G * (p^(n-r) - 1) := by
  have he := cyclic_count (s := univ) (Nat.pow_pos hp) hd
    (fun y => ⟨fun _ => gen y, fun _ => mem_univ _⟩)
  rw [card_univ] at he
  have h := disagreement_rate hf hg (residual_count hp hd witness bound)
  rwa [he] at h

end Cyclic

section TwoMarks

variable {D : Type*} [AddCommGroup D]

/-- The linear form for the mark U + a V, applied to the two translation classes. -/
def mark (a : ℕ) : D × D →+ D where
  toFun := fun x => x.1 + a • x.2
  map_zero' := by simp
  map_add' := by
    intro x y
    simp only [Prod.fst_add, Prod.snd_add, nsmul_add]
    ac_rfl

theorem mark_surjective (a : ℕ) : Function.Surjective (mark (D := D) a) := by
  exact fun x => ⟨(x, 0), by simp [mark]⟩

theorem mark_shift (a u m : ℕ) (x : D × D) :
    mark (a + u*m) x = mark a x + m • (u • x.2) := by
  change x.1 + (a + u*m) • x.2 = (x.1 + a • x.2) + _
  rw [add_nsmul, mul_nsmul, add_assoc]

theorem unit_surjective [Fintype D] {m u : ℕ} (hu : m.Coprime u)
    {d : D} (hd : Period d m) (gen : ∀ y : D, ∃ i : ℕ, i • d = y) :
    Function.Surjective (fun x : D => u • x) := by
  apply Finite.surjective_of_injective
  intro x y h
  change u • x = u • y at h
  obtain ⟨i, hi⟩ := gen (x - y)
  have he : (i*u) • d = (0 : ℕ) • d := by
    rw [mul_nsmul, hi, nsmul_sub, h, sub_self, zero_nsmul]
  have hmod := (hd _ _).mp he
  rw [Nat.zero_mod] at hmod
  have hdiv := hu.dvd_of_dvd_mul_right (Nat.dvd_of_mod_eq_zero hmod)
  apply sub_eq_zero.mp
  rw [← hi, ← zero_nsmul d]
  exact (hd i 0).mpr (by rw [Nat.mod_eq_zero_of_dvd hdiv, Nat.zero_mod])

/-- In the two-mark family, factoring the difference of coefficients as u*p^r
provides both the witness and the bound used by the general counting theorem. -/
theorem two_mark_rate [Fintype D] [DecidableEq D] {p n : ℕ} (hp : 0 < p)
    {d : D} (hd : Period d (p^n)) (gen : ∀ y : D, ∃ i : ℕ, i • d = y)
    (a r : ℕ) {u : ℕ} (hu : p.Coprime u) :
    (disagreements (mark (D := D) a) (mark (a + u*p^r))).card * p^n * p^(n-r) =
      2 * Fintype.card (D × D) * (p^(n-r) - 1) := by
  apply cyclic_rate hp hd gen (mark_surjective _) (mark_surjective _)
  · obtain ⟨y, hy⟩ := unit_surjective (hu.pow_left n) hd gen d
    change u • y = d at hy
    have h0 : mark a (-(a • y), y) = 0 := by simp [mark]
    exact ⟨_, h0, by rw [mark_shift, h0, zero_add, hy]⟩
  · intro x hx
    obtain ⟨i, hi⟩ := gen (u • x.2)
    exact ⟨i, by rw [mark_shift, hx, zero_add, ← hi, ← mul_nsmul, ← mul_nsmul, mul_comm]⟩

/-- All labeled zero tests at a given level determine precisely the slope
modulo the order of the target. A single test suffices to detect disagreement. -/
theorem same_tests_iff {m : ℕ} {d : D} (hd : Period d m)
    (gen : ∀ y : D, ∃ i : ℕ, i • d = y) (a b : ℕ) :
    (∀ x : D × D, mark a x = 0 → mark b x = 0) ↔ a % m = b % m := by
  constructor
  · intro tests
    have h := tests (-(a • d), d) (by simp [mark])
    change -(a • d) + b • d = 0 at h
    exact (hd a b).mp (neg_add_eq_zero.mp h)
  · intro hab x hx
    obtain ⟨i, hi⟩ := gen x.2
    have h : a • x.2 = b • x.2 := by
      rw [← hi, ← mul_nsmul, ← mul_nsmul, mul_comm i a, mul_comm i b,
        mul_nsmul, mul_nsmul, (hd a b).mpr hab]
    change x.1 + a • x.2 = 0 at hx
    change x.1 + b • x.2 = 0
    rwa [← h]

/-- Certificate used at q = 66239 after projection to the 2-primary part. -/
theorem target_bit {u d : D} (hd : Period d 64) (target : u + (2*13 : ℕ) • d = 0)
    (j : ℕ) : u + (2*j) • d = 0 ↔ j % 32 = 13 := by
  rw [← target, add_right_inj, hd]
  change 2*j % (2*32) = 2*13 % (2*32) ↔ _
  rw [Nat.mul_mod_mul_left, Nat.mul_mod_mul_left]
  exact ⟨Nat.mul_left_cancel (by decide : 0 < 2), congrArg _⟩

end TwoMarks
end AbsoluteShtuka.OrderBits
