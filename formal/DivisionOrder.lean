import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! DIVISION-ORDER.md. Abstract consequences of trace duality and the
Smith elimination on a single residue disk. The local arithmetic and
the equivalence between the CRT matrix and its blocks are inputs. -/

namespace AbsoluteShtuka.DivisionOrder

/-- Take integral to mean that the trace divided by M lies in the base.
Self-duality identifies A with its orthogonal lattice under this test.
Checking the test against 1 suffices on every multiple of C. -/
theorem conductor_test {L : Type*} [CommRing L] (A C integral : L → Prop)
    (one : A 1) (stable : ∀ x y, C x → A y → C (x*y))
    (dual : ∀ z, A z ↔ ∀ y, A y → integral (z*y)) (c : L) :
    (∀ x, C x → A (c*x)) ↔ (∀ x, C x → integral (c*x)) := by
  constructor
  · intro h x hx
    simpa using (dual _).mp (h x hx) 1 one
  · intro h x hx
    apply (dual _).mpr
    intro y hy
    rw [mul_assoc]
    exact h _ (stable _ _ hx hy)

/-- Image of the intervening trace. If the two maps of quotient
groups are onto and the composite preserves the annihilator, so does
the first map. -/
theorem intermediate {L K F : Type*}
    [AddCommGroup L] [AddCommGroup K] [AddCommGroup F]
    (f : L →+ K) (g : K →+ F) (surj : Function.Surjective f) (a : ℕ)
    (total : (∀ x : L, a • x = 0) ↔ (∀ z : F, a • z = 0))
    (surj₂ : Function.Surjective g) :
    (∀ x : L, a • x = 0) ↔ (∀ y : K, a • y = 0) := by
  constructor
  · intro h y
    obtain ⟨x, rfl⟩ := surj y
    rw [← map_nsmul, h, map_zero]
  · intro h
    apply total.mpr
    intro z
    obtain ⟨y, rfl⟩ := surj₂ z
    rw [← map_nsmul, h, map_zero]

/-- Number of Smith valuations at least a given threshold in a disk
of level i, with t shells split off and u extra powers at its center.
Threshold zero counts the full rank. -/
def layers (B i t u a : ℕ) : ℕ :=
  match t, a with
  | _, 0 => B^i
  | 0, a+1 => if a+1 ≤ u then B^i else 0
  | t+1, a+1 => layers B (i-1) t u a

theorem layer_count (B i t u a : ℕ) (ht : t ≤ i) :
    layers B i t u a = if a ≤ t+u then B^(i-min a t) else 0 := by
  induction t generalizing i a with
  | zero =>
    cases a <;> simp [layers]
  | succ t ih =>
    cases a with
    | zero => simp [layers]
    | succ a =>
      rw [layers, ih _ _ (by omega)]
      have e : i - min (a+1) (t+1) = i-1 - min a t := by omega
      have h : a+1 ≤ t+1+u ↔ a ≤ t+u := by omega
      simp only [e, h]

theorem relative_layers (B i j k a : ℕ) (h : i ≤ j) :
    layers B i (min i k) (min j k - min i k) a =
      if a ≤ min j k then B^(i-min a i) else 0 := by
  rw [layer_count _ _ _ _ _ (min_le_left _ _)]
  have e : min i k + (min j k - min i k) = min j k := by omega
  rw [e]
  split
  · have v : min a (min i k) = min a i := by omega
    rw [v]
  · rfl

theorem transitive (i j l k : ℕ) (h : i ≤ j) (h' : j ≤ l) :
    min l k - min i k = (min l k - min j k) + (min j k - min i k) := by
  omega

end AbsoluteShtuka.DivisionOrder
