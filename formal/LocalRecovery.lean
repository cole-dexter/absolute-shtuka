import Mathlib.GroupTheory.QuotientGroup.Defs
import Mathlib.Algebra.Module.Basic

/-! An additive group can be recovered from a logarithm and one division class
when the kernel of the logarithm meets the multiples subgroup trivially. -/

namespace AbsoluteShtuka.LocalRecovery

/-- The subgroup N·G of all multiples. -/
def multiples (G : Type*) [AddCommGroup G] (N : ℕ) : AddSubgroup G :=
  (nsmulAddMonoidHom N : G →+ G).range

variable {G H : Type*} [AddCommGroup G] [AddCommGroup H] (L : G →+ H) (N : ℕ)

/-- The induced map G/NG → H/NH. -/
def reduced : (G ⧸ multiples G N) →+ (H ⧸ multiples H N) :=
  QuotientAddGroup.map _ _ L (by
    rintro _ ⟨x, rfl⟩
    exact ⟨L x, (map_nsmul L N x).symm⟩)

/-- The additive fiber product H ×_{H/NH} G/NG. -/
def compatible : AddSubgroup (H × (G ⧸ multiples G N)) where
  carrier := {z | QuotientAddGroup.mk' (multiples H N) z.1 = reduced L N z.2}
  zero_mem' := by simp
  add_mem' := by
    intro z w hz hw
    exact (map_add _ z.1 w.1).trans ((congrArg₂ (· + ·) hz hw).trans (map_add _ z.2 w.2).symm)
  neg_mem' := by
    intro z hz
    exact (map_neg _ z.1).trans ((congrArg Neg.neg hz).trans (map_neg _ z.2).symm)

/-- Combine an exact logarithm and a class modulo multiples. -/
def reading : G →+ compatible L N where
  toFun g := ⟨(L g, QuotientAddGroup.mk' (multiples G N) g), rfl⟩
  map_zero' := Subtype.ext (Prod.ext (map_zero L) (map_zero _))
  map_add' g g' := Subtype.ext (Prod.ext (map_add L g g') (map_add _ g g'))

theorem reading_eq_iff (x y : G) :
    reading L N x = reading L N y ↔ L x = L y ∧ x - y ∈ multiples G N := by
  rw [Subtype.ext_iff, Prod.ext_iff]
  exact and_congr_right fun _ => QuotientAddGroup.eq_iff_sub_mem

/-- Every pair of compatible lifts produces the prescribed reading. -/
theorem correction_reading (z : compatible L N) (g x : G)
    (representative : QuotientAddGroup.mk' (multiples G N) g = z.val.2)
    (correction : N • L x = z.val.1 - L g) :
    reading L N (N • x + g) = z := by
  apply Subtype.ext
  refine Prod.ext ?_ ?_
  · change L (N • x + g) = z.val.1
    rw [map_add, map_nsmul, correction, sub_add_cancel]
  · rw [← representative]
    apply QuotientAddGroup.eq_iff_sub_mem.mpr
    exact ⟨x, (add_sub_cancel_right (N • x) g).symm⟩

/-- Surjectivity depends only on choosing the image of L as target. -/
theorem reading_surjective (onto : Function.Surjective L) :
    Function.Surjective (reading L N) := by
  rintro ⟨⟨h, c⟩, hc⟩
  obtain ⟨g, rfl⟩ := QuotientAddGroup.mk'_surjective (multiples G N) c
  change (h : H ⧸ multiples H N) = (L g : H ⧸ multiples H N) at hc
  obtain ⟨v, hv⟩ := QuotientAddGroup.eq_iff_sub_mem.mp hc
  change N • v = h - L g at hv
  obtain ⟨x, rfl⟩ := onto v
  exact ⟨N • x + g, correction_reading L N _ g x rfl hv⟩

/-- Exact criterion for the two readings to separate points. -/
theorem reading_injective_iff :
    Function.Injective (reading L N) ↔
      ∀ x : G, L x = 0 → x ∈ multiples G N → x = 0 := by
  constructor
  · intro inj x hx hm
    apply inj
    rw [reading_eq_iff, map_zero, sub_zero]
    exact ⟨hx, hm⟩
  · intro separate x y h
    obtain ⟨he, hm⟩ := (reading_eq_iff L N x y).mp h
    exact sub_eq_zero.mp (separate (x-y) (by rw [map_sub, he, sub_self]) hm)

/-- If H has no N-torsion, the kernel is killed by N precisely when
the exact logarithm and division class determine a unique element. -/
theorem recovery_iff (onto : Function.Surjective L)
    (free : ∀ h : H, N • h = 0 → h = 0) :
    Function.Bijective (reading L N) ↔ ∀ x : G, L x = 0 → N • x = 0 := by
  constructor
  · intro bij x hx
    apply (reading_injective_iff L N).mp bij.1
    · rw [map_nsmul, hx, smul_zero]
    · exact ⟨x, rfl⟩
  · intro kills
    refine ⟨(reading_injective_iff L N).mpr ?_, reading_surjective L N onto⟩
    rintro _ h ⟨x, rfl⟩
    change L (N • x) = 0 at h
    rw [map_nsmul] at h
    exact kills x (free (L x) h)

/-- The comparison is an additive isomorphism onto the fiber product. -/
noncomputable def recovery (onto : Function.Surjective L)
    (free : ∀ h : H, N • h = 0 → h = 0)
    (kills : ∀ x : G, L x = 0 → N • x = 0) : G ≃+ compatible L N :=
  AddEquiv.ofBijective (reading L N) ((recovery_iff L N onto free).mpr kills)

/-- Compute the inverse by lifting a representative and a logarithmic correction.
This holds for every choice of the two lifts. -/
theorem reconstruct (onto : Function.Surjective L)
    (free : ∀ h : H, N • h = 0 → h = 0)
    (kills : ∀ x : G, L x = 0 → N • x = 0)
    (z : compatible L N) (g x : G)
    (representative : QuotientAddGroup.mk' (multiples G N) g = z.val.2)
    (correction : N • L x = z.val.1 - L g) :
    (recovery L N onto free kills).symm z = N • x + g := by
  apply (recovery L N onto free kills).injective
  rw [AddEquiv.apply_symm_apply]
  exact (correction_reading L N z g x representative correction).symm

end AbsoluteShtuka.LocalRecovery
