import Mathlib.Algebra.Module.Basic
import Mathlib.Tactic.Abel

/-! Algebra in the affine-block reconstruction. The arithmetic support theorem
and the geometric interpretation of blocks are separate inputs. -/

namespace AbsoluteShtuka.ProfileKummer

section Plane

variable {R X Y : Type*} [CommRing R] [AddCommGroup X] [Module R X]
    [AddCommGroup Y] [Module R Y]

def plane (s t : R) (a b c : X) := a + s • (b - a) + t • (c - a)

/-- Freeness on the auxiliary coordinate gives a unique first coordinate. -/
theorem single_fibre (a b c : X) (u v w : Y)
    (h : ∀ s t s' t' : R, s • (v-u) + t • (w-u) = s' • (v-u) + t' • (w-u) →
      s = s' ∧ t = t') {s t s' t' : R}
    (e : plane s t u v w = plane s' t' u v w) :
    plane s t a b c = plane s' t' a b c := by
  unfold plane at e
  rw [add_assoc, add_assoc] at e
  obtain ⟨rfl, rfl⟩ := h s t s' t' (add_left_cancel e)
  rfl

/-- The two unit identities determine the operation on any module.
No faithfulness and no inversion of 2 are required at this step. -/
theorem recover (s t : R)
    (hs : ∀ a b : X, plane s t a b a = b)
    (ht : ∀ a c : X, plane s t a a c = c)
    (a b c : X) : plane s t a b c = b+c-a := by
  have hb := hs 0 (b-a)
  have hc := ht 0 (c-a)
  simp [plane] at hb hc
  rw [plane, hb, hc]
  abel

theorem exists_operation (a b c : X) :
    plane (1 : R) 1 a b c = b+c-a := by
  simp only [plane, one_smul]
  abel

end Plane

section Translation

variable {X Y : Type*} [AddCommGroup X] [AddCommGroup Y]

/-- Translations extracted from the selected operation compose by adding
their displacements. -/
theorem compose (a b c d e : X) :
    (a+c-b)+e-d = a+((c-b)+(e-d)) := by abel

/-- A map of torsors induces a map on translations independent of the origin. -/
theorem same_difference (f : X → Y)
    (h : ∀ x y z, f (y+z-x) = f y+f z-f x)
    (a b c d : X) (e : b-a = d-c) :
    f b-f a = f d-f c := by
  have hd : d = b+c-a := by
    calc d = d-c+c := by abel
         _ = b-a+c := by rw [e]
         _ = b+c-a := by abel
  rw [hd, h]
  abel

/-- The affine action recovers a cocycle with the stated sign. -/
theorem cocycle (f g : X → X) (L : X →+ X)
    (h : ∀ x t, f (x+t) = f x + L t) (d : X) :
    f (g d) - d = (f d - d) + L (g d - d) := by
  have e := h d (g d - d)
  rw [show d+(g d-d) = g d by abel] at e
  rw [e]
  abel

theorem change_origin (f : X → X) (L : X →+ X)
    (h : ∀ x t, f (x+t) = f x + L t) (d t : X) :
    f (d+t) - (d+t) = (f d - d) + L t - t := by
  rw [h]
  abel

end Translation
end AbsoluteShtuka.ProfileKummer
