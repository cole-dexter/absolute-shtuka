import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Data.Finset.Max
import Mathlib.Data.Fintype.BigOperators

/-! Counting the jet order at a surviving point in a residual interpolation.
The input is a schedule choosing one coordinate and one bin at each step.
The avoidance condition is on the history local to that coordinate. -/

namespace AbsoluteShtuka.JetBudget

open Finset

variable {C t K Y : ℕ}

/-- Disjoint blocks of length C starting at the hit indices fit below T. -/
theorem block_count (s : Finset ℕ)
    (sep : ∀ j ∈ s, ∀ k ∈ s, j < k → j+C ≤ k)
    (T : ℕ) (ends : ∀ j ∈ s, j+C ≤ T) : C * s.card ≤ T := by
  induction s using Finset.induction_on_max generalizing T with
  | h0 => simp
  | step k s hmax ih =>
    have hk : k ∉ s := fun h => lt_irrefl _ (hmax _ h)
    have hs : ∀ j ∈ s, ∀ i ∈ s, j < i → j+C ≤ i := fun j hj i hi =>
      sep j (mem_insert_of_mem hj) i (mem_insert_of_mem hi)
    have h : C * s.card ≤ k :=
      ih hs k (fun j hj => sep j (mem_insert_of_mem hj) k (mem_insert_self _ _) (hmax j hj))
    rw [card_insert_of_notMem hk, Nat.mul_succ]
    exact (Nat.add_le_add_right h C).trans (ends k (mem_insert_self _ _))

variable {β : Type*} [DecidableEq β]

/-- Among the first m visits to a coordinate, every bin differs from the
previous C-1 bins there. -/
def Avoids (C : ℕ) (b : ℕ → β) (m : ℕ) : Prop :=
  ∀ k < m, ∀ j < k, k < j+C → b j ≠ b k

/-- Any set of at least C available bins contains a legal next choice. -/
theorem fresh_bin (hC : 2 ≤ C) (b : ℕ → β) (m : ℕ) (available : Finset β)
    (many : C ≤ available.card) :
    ∃ y ∈ available, ∀ j < m, m < j+C → b j ≠ y := by
  let used := (range (C-1)).image (fun d => b (m-1-d))
  have hused : used.card ≤ C-1 := card_image_le.trans (card_range _).le
  obtain ⟨y, hy, hnot⟩ := exists_mem_notMem_of_card_lt_card
    (show used.card < available.card by omega)
  refine ⟨y, hy, ?_⟩
  intro j hj hclose he
  apply hnot
  exact mem_image.mpr ⟨m-1-j, mem_range.mpr (by omega), by
    rw [show m-1-(m-1-j) = j by omega, he]⟩

def hits (b : ℕ → β) (x : β) (m : ℕ) : ℕ :=
  ((range m).filter fun j => b j = x).card

theorem hit_spacing {b : ℕ → β} {m : ℕ} (x : β) (avoid : Avoids C b m) :
    C * hits b x m ≤ m + (C-1) := by
  apply block_count
  · intro j hj k hk hlt
    obtain ⟨_, hj'⟩ := mem_filter.mp hj
    obtain ⟨hk', he⟩ := mem_filter.mp hk
    exact le_of_not_gt fun h => avoid k (mem_range.mp hk') j hlt h (hj'.trans he.symm)
  · intro j hj
    have := mem_range.mp (mem_filter.mp hj).1
    omega

theorem hits_succ (b : ℕ → β) (x : β) (m : ℕ) :
    hits b x (m+1) = hits b x m + if b m = x then 1 else 0 := by
  unfold hits
  rw [range_add_one, filter_insert]
  split
  · rw [card_insert_of_notMem (by simp)]
  · simp

variable {ι : Type*} [Fintype ι] [DecidableEq ι]
variable (pick : ℕ → ι) (bin : ι → ℕ → β) (x : ι → β)

/-- The local clock at i after the first t choices. -/
def visits (pick : ℕ → ι) : ℕ → ι → ℕ
  | 0, _ => 0
  | j+1, i => visits pick j i + if pick j = i then 1 else 0

theorem total_visits (t : ℕ) : ∑ i, visits pick t i = t := by
  induction t with
  | zero => simp [visits]
  | succ j ih =>
    simp only [visits, sum_add_distrib, ih]
    simp

/-- A hit at global time j uses the bin indexed by the number of
earlier visits to the chosen coordinate. -/
def hit (pick : ℕ → ι) (bin : ι → ℕ → β) (x : ι → β) (j : ℕ) : Prop :=
  bin (pick j) (visits pick j (pick j)) = x (pick j)

instance (j : ℕ) : Decidable (hit pick bin x j) := by
  unfold hit
  infer_instance

def totalHits (t : ℕ) := ∑ i, hits (bin i) (x i) (visits pick t i)

theorem total_hits_succ (j : ℕ) :
    totalHits pick bin x (j+1) = totalHits pick bin x j + if hit pick bin x j then 1 else 0 := by
  have h : ∀ i, hits (bin i) (x i) (visits pick (j+1) i) =
      hits (bin i) (x i) (visits pick j i) +
        if pick j = i then (if hit pick bin x j then 1 else 0) else 0 := by
    intro i
    by_cases hi : pick j = i
    · subst i
      simp [visits, hits_succ, hit]
    · simp [visits, hi]
  unfold totalHits
  simp only [h, sum_add_distrib]
  simp

theorem all_hits_bound (avoid : ∀ i, Avoids C (bin i) (visits pick t i)) :
    C * totalHits pick bin x t ≤ t + Fintype.card ι * (C-1) := by
  unfold totalHits
  rw [Finset.mul_sum]
  calc
    _ ≤ ∑ i, (visits pick t i + (C-1)) := sum_le_sum fun i _ => hit_spacing _ (avoid i)
    _ = t + Fintype.card ι * (C-1) := by simp [sum_add_distrib, total_visits]

/-- A hit preserves the order, a miss decrements it with a floor of zero. -/
def residual (K : ℕ) : ℕ → ℕ
  | 0 => K
  | j+1 => if hit pick bin x j then residual K j else residual K j - 1

theorem survivor_balance (live : 0 < residual pick bin x K t) :
    t + residual pick bin x K t = K + totalHits pick bin x t := by
  induction t with
  | zero => simp [residual, totalHits, visits, hits]
  | succ j ih =>
    rw [residual] at live ⊢
    rw [total_hits_succ]
    by_cases h : hit pick bin x j
    · simp only [if_pos h] at live ⊢
      have := ih live
      omega
    · simp only [if_neg h] at live ⊢
      have := ih (by omega)
      omega

/-- Keep the final order a as an extra term, so that a surviving point
gives a strict bound. The balance avoids truncated subtraction on ℕ. -/
theorem budget_of_counts {a e r : ℕ} (hC : 2 ≤ C) (count : C*e ≤ t + r*(C-1))
    (balance : t+a = K+e) : (C-1)*(t+a) + a ≤ C*K + r*(C-1) := by
  have h : C*(t+a) = C*K + C*e := by rw [balance, Nat.mul_add]
  have h' : (C-1)*(t+a) + (t+a) = C*(t+a) := by
    rw [← Nat.succ_mul, show (C-1).succ = C by omega]
  omega

theorem survivor_budget (hC : 2 ≤ C) (avoid : ∀ i, Avoids C (bin i) (visits pick t i))
    (live : 0 < residual pick bin x K t) :
    (C-1) * (t + residual pick bin x K t) < C*K + Fintype.card ι * (C-1) := by
  have := budget_of_counts hC (all_hits_bound pick bin x avoid) (survivor_balance pick bin x live)
  omega

/-- A sufficient degree condition in integers, with no rounding convention. -/
theorem degree_bound (hC : 2 ≤ C) (avoid : ∀ i, Avoids C (bin i) (visits pick t i))
    (live : 0 < residual pick bin x K t)
    (hY : C*K + Fintype.card ι * (C-1) ≤ (C-1)*(Y+2)) :
    t + residual pick bin x K t - 1 ≤ Y := by
  have h := (survivor_budget pick bin x hC avoid live).trans_le hY
  by_contra! hn
  exact (Nat.not_le_of_gt h) (Nat.mul_le_mul_left _ (by omega))

/-- An explicit choice obtained using the remainder of K-1 modulo C-1. -/
theorem degree_choice {r : ℕ} (hC : 2 ≤ C) (hK : 0 < K) :
    C*K + r*(C-1) ≤ (C-1)*(K + (K-1)/(C-1) + r - 1 + 2) := by
  have hp : 0 < C-1 := by omega
  have hrem := Nat.mod_lt (K-1) hp
  have hdiv := Nat.mod_add_div (K-1) (C-1)
  have h : (C-1)*K + K = C*K := by
    rw [← Nat.succ_mul, show (C-1).succ = C by omega]
  have hs : K + (K-1)/(C-1) + r - 1 + 2 = K + (K-1)/(C-1) + r + 1 := by
    generalize (K-1)/(C-1) = q
    omega
  rw [hs, Nat.mul_succ, Nat.mul_add, Nat.mul_add, Nat.mul_comm r]
  omega

theorem explicit_degree (hC : 2 ≤ C) (hK : 0 < K)
    (avoid : ∀ i, Avoids C (bin i) (visits pick t i)) (live : 0 < residual pick bin x K t) :
    t + residual pick bin x K t - 1 ≤ K + (K-1)/(C-1) + Fintype.card ι - 1 :=
  degree_bound pick bin x hC avoid live (degree_choice hC hK)

/-- After Y+1 valid choices no positive order can remain. -/
theorem termination (hC : 2 ≤ C) (hK : 0 < K)
    (avoid : ∀ i, Avoids C (bin i) (visits pick t i))
    (ht : K + (K-1)/(C-1) + Fintype.card ι ≤ t) :
    residual pick bin x K t = 0 := by
  by_contra h
  have live : 0 < residual pick bin x K t := Nat.pos_of_ne_zero h
  have hd := explicit_degree pick bin x hC hK avoid live
  generalize (K-1)/(C-1) = q at ht hd
  omega

end AbsoluteShtuka.JetBudget
