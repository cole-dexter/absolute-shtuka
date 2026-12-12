import Mathlib.Computability.Partrec

/-! Computability of the explicit natural-number constant in the public
SzpiroConjecture statement. The definitions below come from Levent Alpöge’s
December 7 statement archive (https://alpo.ge/statements_only.tar.gz).
The computability argument is our own. -/

namespace SzpiroConjecture

namespace AbcStatement

def tower : ℕ → ℕ → ℕ
  | 0, x => x
  | h + 1, x => 2 ^ tower h x

end AbcStatement

namespace Arithmetic.ExplicitConstantsForm

open AbcStatement

def sharpConstant (d n : ℕ) : ℕ := tower (100 * (d + 1)) (d + n)

end Arithmetic.ExplicitConstantsForm

namespace Corollaries

def szpiroIndex (m : ℕ) : ℕ := 36 * m + 40

def szpiroFieldSharpConst (C : ℕ → ℕ → ℕ) (d m : ℕ) : ℕ := 7 * C d (szpiroIndex m) + 72

end Corollaries

def ConstantComputable : Prop :=
  Computable₂ (Corollaries.szpiroFieldSharpConst Arithmetic.ExplicitConstantsForm.sharpConstant)

/-- Primitive recursion on the tower height, with the bottom argument as parameter. -/
theorem tower_primrec : Primrec₂ AbcStatement.tower := by
  have power : Primrec₂ (fun x n : ℕ => x ^ n) := Primrec₂.unpaired'.mp Nat.Primrec.pow
  have step : Primrec₂ (fun (_ : ℕ) (p : ℕ × ℕ) => 2 ^ p.2) :=
    power.comp₂ (Primrec₂.const 2) (Primrec.snd.comp₂ Primrec₂.right)
  have recursor := Primrec.nat_rec (Primrec.id (α := ℕ)) step
  apply recursor.swap.of_eq
  intro h x
  induction h with
  | zero => rfl
  | succ h ih =>
    change 2 ^ (Nat.rec x (fun _ v => 2 ^ v) h) = 2 ^ AbcStatement.tower h x
    exact congrArg (2 ^ ·) ih

/-- The two-argument benchmark constant is primitive recursive, hence computable. -/
theorem constant_computable : ConstantComputable := by
  have sharp : Primrec₂ Arithmetic.ExplicitConstantsForm.sharpConstant := by
    exact tower_primrec.comp₂
      (Primrec.nat_mul.comp₂ (Primrec₂.const 100)
        (Primrec.nat_add.comp₂ Primrec₂.left (Primrec₂.const 1)))
      (Primrec.nat_add.comp₂ Primrec₂.left Primrec₂.right)
  have index : Primrec Corollaries.szpiroIndex :=
    Primrec.nat_add.comp (Primrec.nat_mul.comp (Primrec.const 36) Primrec.id) (Primrec.const 40)
  apply Primrec₂.to_comp
  exact Primrec.nat_add.comp₂
    (Primrec.nat_mul.comp₂ (Primrec₂.const 7)
      (sharp.comp₂ Primrec₂.left (index.comp₂ Primrec₂.right)))
    (Primrec₂.const 72)

end SzpiroConjecture
