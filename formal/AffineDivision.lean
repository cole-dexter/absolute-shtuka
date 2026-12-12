import Mathlib.Algebra.Group.End
import Mathlib.GroupTheory.QuotientGroup.Defs
import Mathlib.Tactic.Abel

/-!
Affine division fibers. A cocycle c for ρ describes the action
x ↦ ρ(g)x + c(g) after choosing an origin on the fiber. N can be the kernel
of a larger representation, such as the action on the full torsion tower.
-/

namespace AbsoluteShtuka.AffineDivision

variable {G V : Type*} [Group G] [AddCommGroup V]
variable {ρ : G →* AddAut V} {c : G → V}

/-- Translation part of the composition of two affine transformations. -/
def Cocycle (ρ : G →* AddAut V) (c : G → V) : Prop :=
  ∀ g h, c (g * h) = ρ g (c h) + c g

variable (hc : Cocycle ρ c)

include hc

theorem at_one : c 1 = 0 := by
  have h := hc 1 1
  rw [one_mul, map_one, AddAut.one_apply] at h
  exact add_left_cancel (h.symm.trans (add_zero (c 1)).symm)

variable {z : G} (hz : ∀ x, ρ z x = -x)
variable (two : Function.Bijective (fun x : V => x + x))

include hz two in
/-- The fixed point is half the translation part of the lift of minus identity. -/
theorem sah (hcomm : ∀ g, c (z * g) = c (g * z)) :
    ∃ x, ∀ g, ρ g x + c g = x := by
  obtain ⟨x, hx⟩ := two.surjective (c z)
  change x + x = c z at hx
  refine ⟨x, fun g => two.injective ?_⟩
  have he := hcomm g
  rw [hc, hc, hz, ← hx, map_add] at he
  change (ρ g x + c g) + (ρ g x + c g) = x + x
  rw [neg_add_eq_iff_eq_add] at he
  rw [he]
  abel

include hz two in
theorem central_fixed (central : ∀ g, z * g = g * z) :
    ∃ x, ∀ g, ρ g x + c g = x :=
  sah hc hz two (fun g => congrArg c (central g))

variable {N : Subgroup G} (kerN : ∀ n ∈ N, ρ n = 1)

/-- A conjugate of a translation by v translates by ρ(g)v. -/
theorem conjugate (g n : G) (hn : ρ n = 1) :
    c (g * n * g⁻¹) = ρ g (c n) := by
  have hi : ρ (g * n * g⁻¹) = 1 := by
    rw [map_mul, map_mul, hn, map_inv, mul_one, mul_inv_cancel]
  have h := hc (g * n * g⁻¹) g
  rw [inv_mul_cancel_right, hi, AddAut.one_apply, hc] at h
  exact add_left_cancel (h.symm.trans (add_comm _ _))

/-- The commutator n g n⁻¹ g⁻¹ has translation part (1 − ρ(g))v. -/
theorem commutator (g n : G) (hn : ρ n = 1) :
    c (n * (g * n⁻¹ * g⁻¹)) = c n - ρ g (c n) := by
  have hi := hc n n⁻¹
  rw [mul_inv_cancel, at_one hc, hn, AddAut.one_apply] at hi
  have hi' : c n⁻¹ = -c n := eq_neg_of_add_eq_zero_left hi.symm
  rw [hc, hn, AddAut.one_apply, conjugate hc g n⁻¹ (by rw [map_inv, hn, inv_one]),
    hi', map_neg, neg_add_eq_sub]

variable (centralN : ∀ g, z * g * (g * z)⁻¹ ∈ N)
variable (noFixed : ¬ ∃ x, ∀ g, ρ g x + c g = x)
variable (transitive : ∀ v w : V, v ≠ 0 → w ≠ 0 → ∃ g, ρ g v = w)

include hz two kerN centralN noFixed in
/-- Centrality is needed only after quotienting by N. -/
theorem nonzero_translation : ∃ n ∈ N, c n ≠ 0 := by
  by_contra h
  apply noFixed
  apply sah hc hz two
  intro g
  have h0 : c (z * g * (g * z)⁻¹) = 0 :=
    by_contra fun hne => h ⟨_, centralN g, hne⟩
  have he := hc (z * g * (g * z)⁻¹) (g * z)
  rwa [inv_mul_cancel_right, kerN _ (centralN g), AddAut.one_apply, h0, add_zero] at he

variable [nN : N.Normal]

include kerN transitive in
/-- Normality propagates one nonzero translation to every vector. -/
theorem translations_of_one (one : ∃ n ∈ N, c n ≠ 0) (v : V) : ∃ n ∈ N, c n = v := by
  by_cases hv : v = 0
  · exact ⟨1, N.one_mem, (at_one hc).trans hv.symm⟩
  obtain ⟨n, hn, hne⟩ := one
  obtain ⟨g, hg⟩ := transitive _ _ hne hv
  exact ⟨_, nN.conj_mem n hn g, (conjugate hc g n (kerN n hn)).trans hg⟩

include hz two kerN centralN noFixed transitive in
/-- The image of N is the entire translation group. -/
theorem translations (v : V) : ∃ n ∈ N, c n = v :=
  translations_of_one hc kerN transitive
    (nonzero_translation hc hz two kerN centralN noFixed) v

include hz two kerN centralN noFixed transitive in
/-- Passing to a second normal subgroup H still gives the entire translation
group on the intersection if H contains a lift of minus identity. -/
theorem translations_inter {H : Subgroup G} [nH : H.Normal]
    {t : G} (ht : t ∈ H) (hminus : ∀ x, ρ t x = -x) (v : V) :
    ∃ n ∈ N ⊓ H, ∀ x, ρ n x + c n = x + v := by
  obtain ⟨w, hw⟩ := two.surjective v
  obtain ⟨n, hn, he⟩ := translations hc hz two kerN centralN noFixed transitive w
  have hn' : n * (t * n⁻¹ * t⁻¹) ∈ N := N.mul_mem hn (nN.conj_mem _ (N.inv_mem hn) t)
  have hh' : n * (t * n⁻¹ * t⁻¹) ∈ H := by
    rw [← mul_assoc, ← mul_assoc]
    exact H.mul_mem (nH.conj_mem _ ht n) (H.inv_mem ht)
  refine ⟨_, ⟨hn', hh'⟩, fun x => ?_⟩
  rw [kerN _ hn', AddAut.one_apply, commutator hc t n (kerN n hn), hminus, he, sub_neg_eq_add]
  exact congrArg (x + ·) hw

include kerN transitive in
/-- Valid also in characteristic two. Only this pair must commute modulo N. -/
theorem moved_translation_inter {H : Subgroup G} [nH : H.Normal]
    {b h : G} (hb : b ∈ H) (hbρ : ρ b = 1)
    (comm : b * h * (h * b)⁻¹ ∈ N) (moved : ρ h (c b) ≠ c b) (v : V) :
    ∃ n ∈ N ⊓ H, ∀ x, ρ n x + c n = x + v := by
  have ker : ∀ n ∈ N ⊓ H, ρ n = 1 := fun n hn => kerN n hn.1
  have witness : ∃ n ∈ N ⊓ H, c n ≠ 0 := by
    rw [mul_inv_rev, mul_assoc, ← mul_assoc h] at comm
    have hh : b * (h * b⁻¹ * h⁻¹) ∈ H := H.mul_mem hb (nH.conj_mem _ (H.inv_mem hb) h)
    refine ⟨_, ⟨comm, hh⟩, ?_⟩
    rw [commutator hc h b hbρ]
    exact sub_ne_zero.mpr (Ne.symm moved)
  letI : (N ⊓ H).Normal :=
    ⟨fun n hn g => ⟨nN.conj_mem n hn.1 g, nH.conj_mem n hn.2 g⟩⟩
  obtain ⟨n, hn, he⟩ := translations_of_one hc ker transitive witness v
  refine ⟨n, hn, fun x => ?_⟩
  rw [ker n hn, AddAut.one_apply, he]

end AbsoluteShtuka.AffineDivision
