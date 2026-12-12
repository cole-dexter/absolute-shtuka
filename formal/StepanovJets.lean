import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring

/-! Arithmetic in STEPANOV-JETS.md. The distribution identities, the
integral change of basis and the geometry of the rows are external. -/

namespace AbsoluteShtuka.StepanovJets

/-- The positive remainder convention, including multiples of the period. -/
def content (p L a : ℕ) : ℕ := (p*a-1) / L

theorem content_interval {p L a : ℕ} (hp : 0 < p) (ha : 0 < a) (hL : 0 < L) :
    L*content p L a < p*a ∧ p*a ≤ L*(content p L a + 1) := by
  have h := Nat.mod_add_div (p*a-1) L
  have ht := Nat.mod_lt (p*a-1) hL
  have hpos := Nat.mul_pos hp ha
  unfold content
  rw [Nat.mul_add, Nat.mul_one]
  omega

/-- The coefficient bound makes every lower term integral after row scaling. -/
theorem scaled_coefficient {p L i h b : ℕ} (hp : 0 < p) (hL : 0 < L)
    (hi : 0 < i) (hcost : p*i ≤ p*h + L*b) :
    content p L i ≤ content p L h + b := by
  have hu : p*h ≤ L*(content p L h + 1) := by
    by_cases hz : h = 0
    · simp [hz]
    exact (content_interval hp (Nat.pos_of_ne_zero hz) hL).2
  by_contra! bad
  have he := Nat.mul_le_mul_left L bad
  have hlo := (content_interval hp hi hL).1
  rw [Nat.mul_add, Nat.mul_one] at hu
  rw [Nat.mul_succ, Nat.mul_add] at he
  omega

/-- Legendre's bound supplies the necessary coefficient cost in the
inductive pth-power correction, with m = p^(ell+1). -/
theorem correction_cost {p L m h v w : ℕ} (hp : 1 < p)
    (hL : L+1 = p*p) (hm : h+p*(p+1) ≤ m)
    (hv : (p-1)*v+p = m) (hw : (p-1)*w ≤ h) :
    p*m + L*w ≤ p*h + L*v := by
  have hp' : p-1+1 = p := by omega
  have e : L = (p+1)*(p-1) := by nlinarith
  rw [e, mul_assoc, mul_assoc (p+1) (p-1) v]
  nlinarith [Nat.mul_le_mul_left (p+1) hw, congrArg (fun x => (p+1)*x) hv]

/-- The jump of min(m,r) at the first rank r locates the support. -/
theorem rank_jump {r m s : ℕ} (hm : 0 < m) :
    2*(min m r*s) = min (m-1) r*s + min (m+1) r*s + (if m = r then s else 0) := by
  have h : 2*min m r = min (m-1) r + min (m+1) r + (if m = r then 1 else 0) := by
    split <;> omega
  rw [← mul_assoc, h, add_mul, add_mul]
  split <;> simp

/-- The second difference of the triangular intersection cost. -/
theorem contact_jump (m d : ℕ) :
    (m+1-d) + (m-1-d) = 2*(m-d) + (if m = d then 1 else 0) := by
  split <;> omega

/-- At each order, one no-carry digit split bounds every frame-compatible
scaling. The digit decomposition and the valuation law are inputs. -/
theorem maximal_frame (A c d V : ℕ → ℕ)
    (zero : d 0 ≤ A 0)
    (frame : ∀ a i, i < a →
      d a + V i + V (a-i) ≤ d i + c (a-i) + V a)
    (digit : ∀ a, 0 < a → ∃ i < a,
      V a = V i + V (a-i) ∧ A a = A i + c (a-i)) :
    ∀ a, d a ≤ A a := by
  intro a
  induction a using Nat.strong_induction_on with
  | h a ih =>
    by_cases ha : a = 0
    · exact ha.symm ▸ zero
    obtain ⟨i, hi, hv, hA⟩ := digit a (Nat.pos_of_ne_zero ha)
    have h₁ := frame a i hi
    have h₂ := ih i hi
    omega

/-- If S(b*i)=i+S(i) and the digit sum is positive, the bth power
of the ith basis element is divisible by p inside the function lattice. -/
theorem power_step {b i si sbi : ℕ} (hb : 1 < b)
    (shift : sbi = i+si) (digit : (b-1)*si < i) :
    b*si+1 ≤ sbi := by
  have he : (b-1)*si+si = b*si := by
    rw [← Nat.succ_mul, show (b-1).succ = b by omega]
  omega

end AbsoluteShtuka.StepanovJets
