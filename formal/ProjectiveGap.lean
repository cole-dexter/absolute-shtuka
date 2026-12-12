import Mathlib.Algebra.Order.Field.Defs
import Mathlib.Tactic.Linarith

/-! Projective recognition from a separation bound. The arithmetic lower
bounds for two distinct points and for a noncollinear triple are inputs.
The constants L in the two applications are log 2 and log 6 respectively. -/

namespace AbsoluteShtuka.ProjectiveGap

variable {P K : Type*} [Field K] [LinearOrder K] [IsStrictOrderedRing K]

/-- Divergence to positive infinity, written without a topology on K. -/
def Diverges (D : ℕ → K) : Prop :=
  ∀ T : K, ∃ N : ℕ, ∀ i ≥ N, T < D i

/-- Only the upper half of convergence of consecutive ratios to one is used. -/
def SlowGrowth (D : ℕ → K) : Prop :=
  ∀ ε : K, 0 < ε → ∃ N : ℕ, ∀ i ≥ N, D (i+1) / D i ≤ 1 + ε

variable {D : ℕ → K} {C : ℕ → P → K} {c L : K} {i N : ℕ}

/-- Separation of distinct points at every level. -/
def Separated (C : ℕ → P → K) (D : ℕ → K) (L : K) : Prop :=
  ∀ i X Y, X ≠ Y → D i ≤ C i X + C i Y + L

/-- A finite comparison with successive levels. -/
theorem adjacent_eq (sep : Separated C D L) (mono : ∀ i X, C i X ≤ C (i+1) X)
    {X Y : P} (hx : C i X ≤ c * D i) (hy : C (i+1) Y ≤ c * D (i+1))
    (margin : c * D i + c * D (i+1) + L < D i) : X = Y := by
  by_contra h
  linarith [sep i X Y h, mono i Y]

/-- Take ε=1/2-c. The bounds Dᵢ>max(0,2L/ε) and Dᵢ₊₁/Dᵢ≤1+ε
eventually give both the same-level and the adjacent-level strict gaps. -/
theorem eventual_gaps (div : Diverges D) (slow : SlowGrowth D) (hc : c < 1/2) (L : K) :
    ∃ N : ℕ, ∀ i ≥ N,
      c * D i + c * D i + L < D i ∧ c * D i + c * D (i+1) + L < D i := by
  let ε : K := 1/2 - c
  have he : 0 < ε := sub_pos.mpr hc
  obtain ⟨n, hn⟩ := div (max 0 (2*L/ε))
  obtain ⟨m, hm⟩ := slow ε he
  refine ⟨max n m, ?_⟩
  intro i hi
  have hn' : n ≤ i := (le_max_left n m).trans hi
  have hm' : m ≤ i := (le_max_right n m).trans hi
  have h0 := lt_of_le_of_lt (le_max_left _ _) (hn i hn')
  have h1 := lt_of_le_of_lt (le_max_left _ _) (hn (i+1) (by omega))
  have hL := (div_lt_iff₀ he).mp (lt_of_le_of_lt (le_max_right _ _) (hn i hn'))
  have hratio := (div_le_iff₀ h0).mp (hm i hm')
  have hnow := mul_lt_mul_of_pos_right hc h0
  have hnext := mul_lt_mul_of_pos_right hc h1
  unfold ε at hL hratio
  constructor <;> linarith

/-- Consecutive equalities propagate along the entire tail. -/
theorem tail_eq {A : Type*} {X : ℕ → A} (h : ∀ j ≥ N, X (j+1) = X j)
    (hi : N ≤ i) : X i = X N := by
  induction i, hi using Nat.le_induction with
  | base => rfl
  | succ i hi ih => exact (h i hi).trans ih

/-- Any sequence of cheap points stabilizes. In fact every cheap point
at every level in the same tail equals that single point. -/
theorem stabilization (sep : Separated C D L) (mono : ∀ i X, C i X ≤ C (i+1) X)
    (div : Diverges D) (slow : SlowGrowth D) (hc : c < 1/2)
    (Y : ℕ → P) (cheap : ∀ i ≥ N, C i (Y i) ≤ c * D i) :
    ∃ M : ℕ, ∀ i ≥ M, Y i = Y M ∧ ∀ Z, C i Z ≤ c * D i → Z = Y M := by
  obtain ⟨k, hk⟩ := eventual_gaps div slow hc L
  let M := max k N
  have hstep : ∀ j ≥ M, Y (j+1) = Y j := by
    intro j hj
    have hn := (le_max_right k N).trans hj
    exact (adjacent_eq sep mono (cheap j hn) (cheap (j+1) (by omega))
      (hk j ((le_max_left k N).trans hj)).2).symm
  refine ⟨M, ?_⟩
  intro i hi
  have he := tail_eq hstep hi
  refine ⟨he, ?_⟩
  intro Z hz
  apply Eq.trans _ he
  by_contra h
  linarith [sep i Z (Y i) h, cheap i ((le_max_right k N).trans hi),
    (hk i ((le_max_left k N).trans hi)).1]

section Lines

variable {h : P → K} {collinear : P → P → P → Prop} {X Y Z : P}
variable {B₀ B₁ B₂ : K}

/-- The factor 3/2 follows from the ordering of the scales. Nonnegative
height at X and B₀>0 already force the sign of c. -/
theorem triple_height (hx0 : 0 ≤ h X) (hb : 0 < B₀) (hb₁ : B₀ ≤ B₁) (hb₂ : B₁ ≤ B₂)
    (hx : h X ≤ c * B₀) (hy : h Y ≤ c * B₁) (hz : h Z ≤ c * B₂) :
    h X + h Y + h Z ≤ 3*c/2 * (B₁ + B₂) := by
  have hc : 0 ≤ c := by
    by_contra! hc
    linarith [mul_neg_of_neg_of_pos hc hb]
  linarith [mul_le_mul_of_nonneg_left hb₁ hc, mul_le_mul_of_nonneg_left hb₂ hc]

/-- If the determinant lower bound would hold for a noncollinear
triple, the numerical margin forces collinearity. -/
theorem forced_collinearity (hx0 : 0 ≤ h X) (hb : 0 < B₀) (hb₁ : B₀ ≤ B₁) (hb₂ : B₁ ≤ B₂)
    (hx : h X ≤ c * B₀) (hy : h Y ≤ c * B₁) (hz : h Z ≤ c * B₂)
    (margin : L < (1 - 3*c/2) * (B₁+B₂))
    (det : ¬ collinear X Y Z → B₁+B₂ ≤ h X + h Y + h Z + L) :
    collinear X Y Z := by
  by_contra hne
  linarith [triple_height hx0 hb hb₁ hb₂ hx hy hz, det hne]

variable {B : ℕ → K} {p : ℕ → P}

/-- Divergence of the increasing scales supplies the margin when c<2/3. -/
theorem eventual_collinearity (hc : c < 2/3) (div : Diverges B) (inc : ∀ i, B i ≤ B (i+1))
    (h0 : ∀ i, 0 ≤ h (p i)) (cheap : ∀ i ≥ N, h (p i) ≤ c * B i)
    (det : ∀ i ≥ N, ¬ collinear (p i) (p (i+1)) (p (i+2)) →
      B (i+1) + B (i+2) ≤ h (p i) + h (p (i+1)) + h (p (i+2)) + L) :
    ∃ M : ℕ, ∀ i ≥ M, collinear (p i) (p (i+1)) (p (i+2)) := by
  have hp : 0 < 1 - 3*c/2 := by linarith
  obtain ⟨k, hk⟩ := div (max 0 (L / (1 - 3*c/2)))
  refine ⟨max k N, ?_⟩
  intro i hi
  have hn := (le_max_right k N).trans hi
  have hki := hk i ((le_max_left k N).trans hi)
  have hb := lt_of_le_of_lt (le_max_left _ _) hki
  have hu : L / (1 - 3*c/2) < B (i+1) + B (i+2) := by
    linarith [lt_of_le_of_lt (le_max_right _ _) hki, inc i, inc (i+1)]
  have hmargin := (div_lt_iff₀ hp).mp hu
  rw [mul_comm] at hmargin
  exact forced_collinearity (h0 i) hb (inc i) (inc (i+1)) (cheap i hn)
    (cheap (i+1) (by omega)) (cheap (i+2) (by omega)) hmargin (det i hn)

/-- Successive pairs of distinct points determine a line. Shared
collinear triples force every successive line to be the same. -/
theorem common_line {Line : Type*} (join : P → P → Line) (onLine : Line → P → Prop)
    (left : ∀ x y, x ≠ y → onLine (join x y) x)
    (unique : ∀ x y z, x ≠ y → y ≠ z → collinear x y z → join x y = join y z)
    (distinct : ∀ i ≥ N, p i ≠ p (i+1))
    (triples : ∀ i ≥ N, collinear (p i) (p (i+1)) (p (i+2))) :
    ∃ ℓ, ∀ i ≥ N, onLine ℓ (p i) := by
  let lines := fun i => join (p i) (p (i+1))
  have hstep : ∀ i ≥ N, lines (i+1) = lines i := by
    intro i hi
    exact (unique _ _ _ (distinct i hi) (distinct (i+1) (by omega)) (triples i hi)).symm
  refine ⟨lines N, ?_⟩
  intro i hi
  rw [← tail_eq hstep hi]
  exact left _ _ (distinct i hi)

end Lines

end AbsoluteShtuka.ProjectiveGap
