import Mathlib.Algebra.Group.Subgroup.Ker
import Mathlib.Tactic.Abel

/-! Pointwise group identities behind the special-fibre pushout.
A lift of the base point is an input. Existence after a faithfully flat
base change, representability, and the Witt formulas are outside this file. -/

namespace AbsoluteShtuka.JetPushout

variable {E J W : Type*} [AddCommGroup E] [AddCommGroup J] [AddCommGroup W]
    (V : E →+ E) (π : J →+ E) (ι : E →+ J) (ν : W →+ J)
    (χ : V.ker →+ W)

/-- After lifting the base, the vertical coordinate is unique. -/
theorem representation (over : ∀ x, π (ι x) = V x)
    (exactness : ∀ j, π j = 0 → ∃ t, ν t = j)
    (inj : Function.Injective ν) {j : J} {x : E} (lift : V x = π j) :
    ∃! t, ι x + ν t = j := by
  obtain ⟨t, ht⟩ := exactness (j - ι x) (by rw [map_sub, over, lift, sub_self])
  refine ⟨t, ?_, ?_⟩
  · change ι x + ν t = j
    rw [ht]
    abel
  · intro t' h
    apply inj
    rw [ht, ← h]
    abel

/-- Exactly the graph of minus the kernel character identifies pairs. -/
theorem same_class (over : ∀ x, π (ι x) = V x) (zero : ∀ t, π (ν t) = 0)
    (inj : Function.Injective ν) (glue : ∀ g : V.ker, ι g.val = ν (χ g))
    (x y : E) (t u : W) :
    ι x + ν t = ι y + ν u ↔ ∃ g : V.ker, y = x + g.val ∧ u = t - χ g := by
  constructor
  · intro h
    have a := congrArg π h
    simp only [map_add, over, zero, add_zero] at a
    let g : V.ker := ⟨y - x, by
      change V (y - x) = 0
      rw [map_sub, a, sub_self]⟩
    have eq : y = x + g.val := by
      change y = x + (y - x)
      abel
    refine ⟨g, eq, inj ?_⟩
    rw [eq, map_add, glue] at h
    rw [map_sub]
    calc
      ν u = (ι x + ν (χ g) + ν u) - ι x - ν (χ g) := by abel
      _ = ν t - ν (χ g) := by rw [← h]; abel
  · rintro ⟨g, rfl, rfl⟩
    rw [map_add, glue, map_sub]
    abel

/-- The recurrence is constant on the graph classes. -/
theorem recurrence (L : W →+ W) (killed : ∀ g, L (χ g) = 0)
    (t : W) (g : V.ker) : L (t - χ g) = L t := by
  rw [map_sub, killed, sub_zero]

/-- If two transfer lifts differ by an element in the last slot, exactly
one vertical correction makes their images agree. -/
theorem correct_last {A B C D : Type*}
    [AddCommGroup A] [AddCommGroup B] [AddCommGroup C] [AddCommGroup D]
    (s : A →+ B) (ρ : B →+ C) (v : D →+ A)
    (last : ∀ b, ρ b = 0 → ∃! t, s (v t) = b)
    {x : A} {b : B} (agree : ρ (s x) = ρ b) :
    ∃! t, s (x - v t) = b := by
  obtain ⟨t, ht, unique⟩ := last (s x - b) (by rw [map_sub, agree, sub_self])
  refine ⟨t, ?_, ?_⟩
  · change s (x - v t) = b
    rw [map_sub, ht]
    abel
  · intro u hu
    apply unique
    rw [map_sub] at hu
    rw [← hu]
    abel

end AbsoluteShtuka.JetPushout
