import Mathlib.Algebra.Field.Defs
import Mathlib.Logic.Function.Iterate
import Mathlib.Tactic.Ring

/-! Characteristic-zero coordinate calculation for the two averaging operators in TOWERS.md. -/

namespace AbsoluteShtuka.ConjugateAverages

abbrev Triple (K : Type*) := K × K × K

variable {K : Type*} [Field K]

/-- Average with the transposition exchanging the first and third entries. -/
def swap13Average (v : Triple K) : Triple K :=
  ((v.1 + v.2.2) / 2, v.2.1, (v.1 + v.2.2) / 2)

/-- Average with the transposition exchanging the second and third entries. -/
def swap23Average (v : Triple K) : Triple K :=
  (v.1, (v.2.1 + v.2.2) / 2, (v.2.1 + v.2.2) / 2)

def roundTrip (v : Triple K) : Triple K := swap23Average (swap13Average v)

/-- All triples fixed by (23) with trace zero have this form, with b their second entry. -/
def traceZeroLine (b : K) : Triple K := (-2 * b, b, b)

theorem on_traceZeroLine (a b c : K) (fixed : c = b) (traceZero : a + b + c = 0) :
    (a, b, c) = traceZeroLine b := by
  subst c
  have ha : a = -2 * b := by
    calc
      a = (a + b + b) - 2 * b := by ring
      _ = -2 * b := by rw [traceZero]; ring
  rw [ha]
  rfl

variable [CharZero K]

theorem roundTrip_traceZero (b : K) :
    roundTrip (traceZeroLine b) = traceZeroLine (b / 4) := by
  unfold roundTrip swap23Average swap13Average traceZeroLine
  dsimp
  congr 1 <;> try congr 1 <;> ring

/-- Repeated passage between the two fixed planes introduces unbounded powers of four. -/
theorem iterate_roundTrip (n : ℕ) (b : K) :
    roundTrip^[n] (traceZeroLine b) = traceZeroLine (b / 4 ^ n) := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [Function.iterate_succ_apply', ih, roundTrip_traceZero, pow_succ, div_div]

end AbsoluteShtuka.ConjugateAverages
