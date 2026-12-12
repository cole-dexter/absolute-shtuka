import Mathlib.Algebra.Group.End
import Mathlib.Tactic.Abel

/-! WILD-MARK.md, criterion (4). Work on the formal factor.
Normality is used via stability of the common fixed set under the
ambient affine action. The inertia image is an arithmetic hypothesis. -/

namespace AbsoluteShtuka.WildMark

variable {V : Type*} [AddCommGroup V]

theorem fixed_pair (U : AddAut V) (c x : V)
    (two : Function.Injective (fun v : V => v+v))
    (h : U x + c = x) (h' : U (-x) + c = -x) : c = 0 := by
  apply two
  change c+c = 0+0
  rw [map_neg] at h'
  calc
    _ = (U x + c) + (-U x + c) := by abel
    _ = 0+0 := by rw [h, h']; abel

/-- A nonempty common fixed locus stable under the negative scalar
and the translation group contains the entire orbit of the origin. -/
theorem normal_orbit {G : Type*} (U : G → AddAut V) (c : G → V)
    (T : V → Prop) (two : Function.Injective (fun v : V => v+v))
    (neg : ∀ x, (∀ g, U g x + c g = x) → ∀ g, U g (-x) + c g = -x)
    (move : ∀ x t, T t → (∀ g, U g x + c g = x) →
      ∀ g, U g (x+t) + c g = x+t)
    (h : ∃ x, ∀ g, U g x + c g = x) :
    (∀ g, c g = 0) ∧ (∀ t, T t → ∀ g, U g t = t) := by
  obtain ⟨x,hx⟩ := h
  have hc (g : G) := fixed_pair (U g) (c g) x two (hx g) (neg x hx g)
  refine ⟨hc, ?_⟩
  have ho (g : G) : U g 0 + c g = 0 := by rw [map_zero, hc, add_zero]
  intro t ht g
  simpa [hc] using move 0 t ht ho g

end AbsoluteShtuka.WildMark
