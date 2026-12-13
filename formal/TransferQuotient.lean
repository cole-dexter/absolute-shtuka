import Mathlib.Algebra.Group.Equiv.Basic
import Mathlib.Algebra.Group.Hom.Instances
import Mathlib.Algebra.Group.Subgroup.Ker
import Mathlib.Algebra.Group.Subgroup.Basic
import Mathlib.Algebra.Module.NatInt
import Mathlib.Tactic.Abel

/-!
# The order-two tangent quotient in any number of directions

This checks the additive part of equation (3) in research/jets/MIXED-QUOTIENT.md.
The input is the normalized row and transfer matrix in each direction. We do
not prove that the jet functors have these differentials, or the corresponding
claims about group schemes.

* Box.build constructs the split quotient with kernel the sum of transfer
  images. Box.universal characterizes it by additive factorization.
* Diagram.common_output proves that two distinct directions suffice to force
  descent, assuming additive source maps commute with removal on nonempty
  boxes, respect transposition on pairs and each direction's multiplier is
  injective on the output. Diagram.common_equiv treats automorphisms.
* Coordinatewise lifts realize every additive output endomorphism.
  The one-direction shear shows why a second direction matters.
-/

namespace AbsoluteShtuka.TransferQuotient

universe u

variable {X G H : Type*} [AddCommGroup X] [AddCommGroup G] [AddCommGroup H]

/-- The normalized derivative of the recurrence in one direction. -/
def row (a p : ℤ) : X × X × X →+ X where
  toFun x := x.1 - a • x.2.1 + p • x.2.2
  map_zero' := by simp
  map_add' := by
    intro x y
    simp only [Prod.fst_add, Prod.snd_add, smul_add]
    abel

/-- The two transfer columns, allowing arbitrary inputs on the other axes. -/
def transfer (a p : ℤ) : X × X →+ X × X × X where
  toFun y := (a • y.1 - p • y.2, y)
  map_zero' := by simp
  map_add' := by
    intro y z
    apply Prod.ext
    · simp only [Prod.fst_add, Prod.snd_add, smul_add]
      abel
    · rfl

/-- The complementary column has leading coefficient one. -/
def first : X →+ X × X × X where
  toFun x := (x, 0, 0)
  map_zero' := rfl
  map_add' := by
    intro x y
    simp

theorem row_first (a p : ℤ) (x : X) : row a p (first x) = x := by
  change x - a • (0 : X) + p • (0 : X) = x
  simp

theorem row_transfer (a p : ℤ) (y : X × X) : row a p (transfer a p y) = 0 := by
  change a • y.1 - p • y.2 - a • y.1 + p • y.2 = 0
  abel

theorem decompose (a p : ℤ) (x : X × X × X) :
    first (row a p x) + transfer a p x.2 = x := by
  apply Prod.ext
  · change (x.1 - a • x.2.1 + p • x.2.2) + (a • x.2.1 - p • x.2.2) = x.1
    abel
  · exact zero_add x.2

theorem row_natural (f : X →+ G) (a p : ℤ) (x y z : X) :
    f (row a p (x, y, z)) = row a p (f x, f y, f z) := by
  change f (x - a • y + p • z) = f x - a • f y + p • f z
  rw [map_add, map_sub, map_zsmul, map_zsmul]

/-- Contract the columns of a 3 by 3 array then its rows, or vice versa. -/
theorem rows_commute (a p b q : ℤ) (x y z : X × X × X) :
    row b q (row a p (x, y, z)) =
      row a p (row b q x, row b q y, row b q z) :=
  row_natural (row b q) a p x y z

/-- Each previous directional image now occurs in all three slices. -/
def copies (K : AddSubgroup X) : AddSubgroup (X × X × X) :=
  K.prod (K.prod K)

def directions (a p : ℤ) (D : Set (AddSubgroup X)) : Set (AddSubgroup (X × X × X)) :=
  insert (transfer a p).range (copies '' D)

/-- If the old kernel is the sum of its directional images, the same is
true after adjoining an axis. No division or torsion hypothesis is needed. -/
theorem kernel_step (a p : ℤ) (f : X →+ G) (D : Set (AddSubgroup X))
    (hf : f.ker = sSup D) :
    (f.comp (row a p)).ker = sSup (directions a p D) := by
  let S := sSup (directions a p D)
  apply le_antisymm
  · have lift : f.ker ≤ S.comap first := by
      rw [hf]
      apply sSup_le
      intro K hK x hx
      have inc : copies K ≤ S :=
        le_sSup (Set.mem_insert_of_mem _ ⟨K, hK, rfl⟩)
      exact AddSubgroup.mem_comap.mpr (inc ⟨hx, K.zero_mem, K.zero_mem⟩)
    have inc : (transfer (X := X) a p).range ≤ S :=
      le_sSup (Set.mem_insert _ _)
    intro x hx
    have h₁ : first (row a p x) ∈ S := lift hx
    have h₂ : transfer a p x.2 ∈ S := inc (AddMonoidHom.mem_range.mpr ⟨x.2, rfl⟩)
    exact decompose a p x ▸ S.add_mem h₁ h₂
  · apply sSup_le
    intro K hK
    rcases Set.mem_insert_iff.mp hK with rfl | ⟨J, hJ, rfl⟩
    · intro x hx
      obtain ⟨y, rfl⟩ := AddMonoidHom.mem_range.mp hx
      rw [AddMonoidHom.mem_ker, AddMonoidHom.comp_apply, row_transfer, map_zero]
    · have inc : J ≤ f.ker := hf ▸ le_sSup hJ
      intro x hx
      change f (x.1 - a • x.2.1 + p • x.2.2) = 0
      exact inc (J.add_mem (J.sub_mem hx.1 (J.zsmul_mem hx.2.1 a)) (J.zsmul_mem hx.2.2 p))

/-- Split presentation of one additive group by its transfer images.
The supremum of subgroups is their sum. -/
structure Box (L : Type u) [AddCommGroup L] where
  source : Type u
  [group : AddCommGroup source]
  images : Set (AddSubgroup source)
  out : source →+ L
  incl : L →+ source
  split : ∀ t, out (incl t) = t
  kernel : out.ker = sSup images

attribute [instance] Box.group

namespace Box

variable {L : Type u} [AddCommGroup L]

def extend (B : Box L) (a p : ℤ) : Box L where
  source := B.source × B.source × B.source
  images := directions a p B.images
  out := B.out.comp (row a p)
  incl := first.comp B.incl
  split := by
    intro t
    rw [AddMonoidHom.comp_apply, AddMonoidHom.comp_apply, row_first, B.split]
  kernel := kernel_step a p B.out B.images B.kernel

/-- Start with one copy of L and no relations. Each (trace, prime) pair
triples the source and contributes its own directional image. -/
def build (L : Type u) [AddCommGroup L] : List (ℤ × ℤ) → Box L
  | [] =>
    { source := L
      images := ∅
      out := AddMonoidHom.id L
      incl := AddMonoidHom.id L
      split := fun _ => rfl
      kernel := by rw [AddMonoidHom.ker_id, sSup_empty] }
  | (a, p) :: rest => (build L rest).extend a p

/-- Every additive map killing the individual transfer images factors
uniquely through the output. This applies to any finite list via build. -/
theorem universal (B : Box L) (f : B.source →+ H)
    (kills : ∀ K ∈ B.images, K ≤ f.ker) :
    ∃! g : L →+ H, g.comp B.out = f := by
  have inc : B.out.ker ≤ f.ker := by
    rw [B.kernel]
    exact sSup_le kills
  refine ⟨f.comp B.incl, ?_, ?_⟩
  · apply AddMonoidHom.ext
    intro x
    have h : B.incl (B.out x) - x ∈ B.out.ker := by
      rw [AddMonoidHom.mem_ker, map_sub, B.split, sub_self]
    have hz := AddMonoidHom.mem_ker.mp (inc h)
    rw [map_sub, sub_eq_zero] at hz
    exact hz
  · intro g hg
    apply AddMonoidHom.ext
    intro t
    rw [AddMonoidHom.comp_apply, ← hg, AddMonoidHom.comp_apply, B.split]

/-- On the normalized components, forgetting the new direction by its
recurrence before dividing by p applies p times the row. -/
def remove (B : Box L) (a p : ℤ) : (B.extend a p).source →+ B.source :=
  p • (row a p : B.source × B.source × B.source →+ B.source)

theorem out_remove (B : Box L) (a p : ℤ) (x : (B.extend a p).source) :
    B.out (B.remove a p x) = p • (B.extend a p).out x := by
  change B.out (p • (row a p x)) = p • B.out (row a p x)
  rw [map_zsmul]

/-- Commuting with removal forces a formula for the larger output.
Cancellation is only needed on L. -/
theorem compare (B : Box L) (a p : ℤ)
    (regular : Function.Injective (fun t : L => p • t))
    (F : (B.extend a p).source →+ (B.extend a p).source) (f : B.source →+ B.source)
    (comm : ∀ x, B.remove a p (F x) = f (B.remove a p x)) (x : (B.extend a p).source) :
    (B.extend a p).out (F x) = B.out (f (row a p x)) := by
  apply regular
  dsimp only
  rw [← out_remove, comm]
  change B.out (f (p • row a p x)) = _
  rw [map_zsmul, map_zsmul]

end Box

/-- The symmetry needed to compare two nonempty sets of directions. -/
def transpose (m : (X × X × X) × (X × X × X) × (X × X × X)) :
    (X × X × X) × (X × X × X) × (X × X × X) :=
  ((m.1.1, m.2.1.1, m.2.2.1),
   (m.1.2.1, m.2.1.2.1, m.2.2.2.1),
   (m.1.2.2, m.2.1.2.2, m.2.2.2.2))

theorem transpose_out (a p b q : ℤ) (m : (Box.build X [(a, p), (b, q)]).source) :
    (Box.build X [(b, q), (a, p)]).out (transpose m) =
    (Box.build X [(a, p), (b, q)]).out m := by
  change row a p (row b q (transpose m)) = row b q (row a p (m.1, m.2.1, m.2.2))
  rw [rows_commute a p b q]
  rfl

namespace Diagram

variable {ι : Type*} {L : Type u} [AddCommGroup L]

/-- Directions may have any labels and coefficients. In the elliptic
application the label is the prime and its coefficients are (trace, prime). -/
abbrev box (L : Type u) [AddCommGroup L] (c : ι → ℤ × ℤ) (s : List ι) : Box L :=
  Box.build L (s.map c)

variable (c : ι → ℤ × ℤ)
    (F : ∀ s, (box L c s).source →+ (box L c s).source)

/-- The source comparison descends along the normalized row. -/
def induces (s : List ι) (g : L →+ L) : Prop :=
  ∀ x, (box L c s).out (F s x) = g ((box L c s).out x)

/-- Test an endomorphism on just the complementary column of one axis. -/
def test (i : ι) : L →+ L :=
  (box L c [i]).out.comp ((F [i]).comp (box L c [i]).incl)

variable (regular : ∀ i, Function.Injective (fun t : L => (c i).2 • t))
    (comm : ∀ i s, s ≠ [] → (i :: s).Nodup → ∀ x,
      (box L c s).remove (c i).1 (c i).2 (F (i :: s) x) =
        F s ((box L c s).remove (c i).1 (c i).2 x))
    (swap : ∀ i j, i ≠ j → ∀ x, transpose (F [i, j] x) = F [j, i] (transpose x))

include regular comm in
theorem compare (i : ι) (s : List ι) (hs : s ≠ []) (hd : (i :: s).Nodup)
    (x : (box L c (i :: s)).source) :
    (box L c (i :: s)).out (F (i :: s) x) =
      (box L c s).out (F s (row (c i).1 (c i).2 x)) :=
  (box L c s).compare (c i).1 (c i).2 (regular i) (F (i :: s)) (F s) (comm i s hs hd) x

include regular comm swap in
/-- A second direction forces the singleton comparison to descend. Insert x
in the first slice, compute the two-axis output in the two orders and use
that the transposed insertion contracts to the insertion of the output. -/
theorem via_pair (i j : ι) (ne : i ≠ j) : induces c F [j] (test c F i) := by
  intro x
  have t : ∀ y, (box L c [j, i]).out (transpose y) = (box L c [i, j]).out y :=
    transpose_out (c i).1 (c i).2 (c j).1 (c j).2
  have h : row (c j).1 (c j).2 (transpose (first x)) = first ((box L c [j]).out x) :=
    (row_natural (first : L →+ L × L × L) (c j).1 (c j).2 x.1 x.2.1 x.2.2).symm
  have e := compare c F regular comm i [j] (by simp) (by simp [ne]) (first x)
  rw [row_first, ← t, swap i j ne, compare c F regular comm j [i]
    (by simp) (by simp [Ne.symm ne])] at e
  exact e.symm.trans (congrArg (fun y => (box L c [i]).out (F [i] y)) h)

include regular comm swap in
/-- Commutation with removal between nonempty boxes and the two-axis
symmetries suffice to obtain one output endomorphism. No preservation of
transfer images or comparison with the empty box is assumed. -/
theorem common_output (k j : ι) (ne : k ≠ j) :
    ∃! g : L →+ L, ∀ s, s ≠ [] → s.Nodup → induces c F s g := by
  have pair := via_pair c F regular comm swap
  have same : test c F j = test c F k := by
    apply AddMonoidHom.ext
    intro t
    have e := pair k j ne ((box L c [j]).incl t)
    rw [Box.split] at e
    exact e
  have base (i : ι) : induces c F [i] (test c F k) := by
    by_cases h : k = i
    · subst i
      rw [← same]
      exact pair j k (Ne.symm ne)
    · exact pair k i h
  refine ⟨test c F k, ?_, ?_⟩
  · intro s hs hd
    induction s with
    | nil => exact (hs rfl).elim
    | cons i s ih =>
      by_cases h : s = []
      · subst s
        exact base i
      · intro x
        rw [compare c F regular comm i s h hd, ih h (List.nodup_cons.mp hd).2]
        rfl
  · intro f hf
    apply AddMonoidHom.ext
    intro t
    have e := hf [k] (by simp) (by simp) ((box L c [k]).incl t)
    rw [Box.split] at e
    exact e.symm

include regular in
/-- A diagram of automorphisms gives an automorphism on the quotient.
Apply the same argument to the inverse diagram to get both inverse laws. -/
theorem common_equiv (E : ∀ s, (box L c s).source ≃+ (box L c s).source)
    (rem : ∀ i s, s ≠ [] → (i :: s).Nodup → ∀ x,
      (box L c s).remove (c i).1 (c i).2 (E (i :: s) x) =
        E s ((box L c s).remove (c i).1 (c i).2 x))
    (symmetry : ∀ i j, i ≠ j → ∀ x, transpose (E [i, j] x) = E [j, i] (transpose x))
    (k j : ι) (ne : k ≠ j) :
    ∃ g : L ≃+ L, ∀ s, s ≠ [] → s.Nodup → ∀ x,
      (box L c s).out (E s x) = g ((box L c s).out x) := by
  obtain ⟨g, hg, _⟩ := common_output c (fun s => (E s).toAddMonoidHom) regular rem symmetry k j ne
  have rev : ∀ i s, s ≠ [] → (i :: s).Nodup → ∀ x,
      (box L c s).remove (c i).1 (c i).2 ((E (i :: s)).symm x) =
        (E s).symm ((box L c s).remove (c i).1 (c i).2 x) := by
    intro i s hs hd x
    apply (E s).injective
    rw [AddEquiv.apply_symm_apply, ← rem i s hs hd, AddEquiv.apply_symm_apply]
  have flip : ∀ i j, i ≠ j → ∀ x,
      transpose ((E [i, j]).symm x) = (E [j, i]).symm (transpose x) := by
    intro i j hij x
    apply (E [j, i]).injective
    rw [AddEquiv.apply_symm_apply, ← symmetry i j hij, AddEquiv.apply_symm_apply]
  obtain ⟨h, hh, _⟩ := common_output c (fun s => (E s).symm.toAddMonoidHom) regular rev flip k j ne
  let B := box L c [k]
  have hg' : ∀ x, B.out (E [k] x) = g (B.out x) := hg [k] (by simp) (by simp)
  have hh' : ∀ x, B.out ((E [k]).symm x) = h (B.out x) := hh [k] (by simp) (by simp)
  have left : Function.LeftInverse h g := by
    intro x
    have e := hh' (E [k] (B.incl x))
    rw [AddEquiv.symm_apply_apply, hg', B.split] at e
    exact e.symm
  have right : Function.RightInverse h g := by
    intro x
    have e := hg' ((E [k]).symm (B.incl x))
    rw [AddEquiv.apply_symm_apply, hh', B.split] at e
    exact e.symm
  let u : L ≃+ L :=
    { toFun := g
      invFun := h
      left_inv := left
      right_inv := right
      map_add' := map_add g }
  exact ⟨u, hg⟩

/-- Conversely, every additive output endomorphism is realizable by
acting on each coordinate. -/
def diagonal (f : X →+ X) : X × X × X →+ X × X × X where
  toFun x := (f x.1, f x.2.1, f x.2.2)
  map_zero' := by simp
  map_add' := by
    intro x y
    simp

def lift (g : L →+ L) : ∀ s, (box L c s).source →+ (box L c s).source
  | [] => g
  | _ :: s => diagonal (lift g s)

theorem lift_comm (g : L →+ L) (i : ι) (s : List ι) (x : (box L c (i :: s)).source) :
    (box L c s).remove (c i).1 (c i).2 (lift c g (i :: s) x) =
      lift c g s ((box L c s).remove (c i).1 (c i).2 x) := by
  change (c i).2 • row (c i).1 (c i).2 (diagonal (lift c g s) x) =
    lift c g s ((c i).2 • row (c i).1 (c i).2 x)
  rw [map_zsmul]
  exact congrArg (fun y => (c i).2 • y)
    (row_natural (lift c g s) (c i).1 (c i).2 x.1 x.2.1 x.2.2).symm

theorem lift_swap (g : L →+ L) (i j : ι) (x : (box L c [i, j]).source) :
    transpose (lift c g [i, j] x) = lift c g [j, i] (transpose x) := rfl

theorem lift_induces (g : L →+ L) (s : List ι) : induces c (lift c g) s g := by
  induction s with
  | nil =>
    intro x
    rfl
  | cons i s ih =>
    intro x
    have h := row_natural (lift c g s) (c i).1 (c i).2 x.1 x.2.1 x.2.2
    exact (congrArg (box L c s).out h.symm).trans (ih _)

end Diagram

/-- A one-axis shear adds the second coordinate to the first. -/
def shear : X × X × X →+ X × X × X where
  toFun x := (x.1 + x.2.1, x.2)
  map_zero' := by simp
  map_add' := by
    intro x y
    apply Prod.ext
    · simp only [Prod.fst_add, Prod.snd_add]
      abel
    · rfl

theorem shear_bijective : Function.Bijective (shear (X := X)) := by
  let inv : X × X × X → X × X × X := fun x => (x.1 - x.2.1, x.2)
  have left : Function.LeftInverse inv shear := by
    intro x
    change (x.1 + x.2.1 - x.2.1, x.2) = x
    rw [add_sub_cancel_right]
  have right : Function.RightInverse inv shear := by
    intro x
    change (x.1 - x.2.1 + x.2.1, x.2) = x
    rw [sub_add_cancel]
  exact ⟨left.injective, right.surjective⟩

/-- With just one direction and no comparison to the empty box, the
conditions on distinct axes are vacuous. Even a source automorphism
can fail to induce any map on the quotient. -/
theorem shear_obstruction (a p : ℤ) (y : X) (hy : y ≠ 0) :
    ¬ ∃ g : X →+ X, ∀ x, row a p (shear x) = g (row a p x) := by
  rintro ⟨g, h⟩
  have e := h (transfer a p (y, 0))
  rw [row_transfer, map_zero] at e
  have move : row a p (shear (transfer a p (y, 0))) = y := by
    change a • y - p • (0 : X) + y - a • y + p • (0 : X) = y
    abel
  exact hy (move.symm.trans e)

end AbsoluteShtuka.TransferQuotient
