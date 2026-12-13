import Mathlib.Tactic.LinearCombination
import Mathlib.Algebra.Group.Hom.Defs
import Mathlib.Algebra.Group.Units.Basic
import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith

/-! Exact repetition of divided precision when the q-th input power
is a unit times the D-th output power. No domain assumption. -/

namespace AbsoluteShtuka.PeriodicPrecision

variable {C B : Type*} [CommMonoid C] [CommMonoid B]

def Reads (f : C →* B) (U : C) (T : B) (n m : ℕ) : Prop :=
  ∀ h : C, T^m ∣ f h → U^n ∣ h

def Optimal (f : C →* B) (U : C) (T : B) (n m : ℕ) : Prop :=
  Reads f U T n m ∧ ∀ j, Reads f U T n j → m ≤ j

theorem monotone {f : C →* B} {U : C} {T : B} {n m j : ℕ}
    (hm : Reads f U T n m) (hle : m ≤ j) : Reads f U T n j := by
  intro h hj
  apply hm h
  exact dvd_trans (pow_dvd_pow T hle) hj

theorem cancel_dvd {x a b : C} (reg : Function.Injective (x * ·)) :
    x * a ∣ x * b ↔ a ∣ b := by
  constructor
  · rintro ⟨c, hc⟩
    refine ⟨c, reg ?_⟩
    change x*b = x*(a*c)
    rw [hc, mul_assoc]
  · rintro ⟨c, rfl⟩
    exact ⟨c, (mul_assoc x a c).symm⟩

variable (f : C →* B) (U : C) (T : B)
variable (q D : ℕ) (w : Bˣ)

theorem periodic (matchPow : f (U^q) = T^D * w.val)
    (regU : Function.Injective (U^q * ·))
    (regT : Function.Injective (T^D * ·))
    (base : Reads f U T q D) (n m : ℕ) :
    Reads f U T (q+n) (D+m) ↔ Reads f U T n m := by
  constructor
  · intro lifted h hh
    have hdiv : T^(D+m) ∣ f (U^q * h) := by
      rw [map_mul, matchPow, pow_add]
      obtain ⟨z, hz⟩ := hh
      refine ⟨w.val * z, ?_⟩
      rw [hz]
      ac_rfl
    have hd := lifted _ hdiv
    rw [pow_add, cancel_dvd regU] at hd
    exact hd
  · intro initial h hh
    obtain ⟨x, rfl⟩ := base h (dvd_trans (pow_dvd_pow T (Nat.le_add_right D m)) hh)
    rw [pow_add, map_mul, matchPow, mul_assoc, cancel_dvd regT] at hh
    have ht : T^m ∣ f x := by
      obtain ⟨z, hz⟩ := hh
      refine ⟨w.inv * z, ?_⟩
      calc
        f x = w.inv * (w.val * f x) := by rw [← mul_assoc, w.inv_val, one_mul]
        _ = T^m * (w.inv * z) := by rw [hz]; ac_rfl
    rw [pow_add, cancel_dvd regU]
    exact initial _ ht

theorem shiftOptimal (matchPow : f (U^q) = T^D * w.val)
    (regU : Function.Injective (U^q * ·))
    (regT : Function.Injective (T^D * ·))
    (base : Reads f U T q D) (n m : ℕ)
    (pos : 0 < m) (opt : Optimal f U T n m) :
    Optimal f U T (q+n) (D+m) := by
  have shift := periodic f U T q D w matchPow regU regT base n
  refine ⟨(shift m).mpr opt.1, ?_⟩
  intro j hj
  have bound : j ≤ D+(j-D) := by omega
  have minm := opt.2 (j-D) ((shift (j-D)).mp (monotone hj bound))
  omega

theorem shiftMany (matchPow : f (U^q) = T^D * w.val)
    (regU : Function.Injective (U^q * ·))
    (regT : Function.Injective (T^D * ·))
    (base : Reads f U T q D) (n m : ℕ)
    (pos : 0 < m) (opt : Optimal f U T n m) (k : ℕ) :
    Optimal f U T (k*q+n) (k*D+m) := by
  induction k with
  | zero => simpa only [zero_mul, zero_add] using opt
  | succ k ih =>
    rw [show (k+1)*q+n = q+(k*q+n) by ring,
        show (k+1)*D+m = D+(k*D+m) by ring]
    exact shiftOptimal f U T q D w matchPow regU regT base _ _ (by omega) ih

/- The first four positive coefficients in the dyadic example. After
reducing the coefficient formulas in characteristic two, the following
implication even holds over any commutative ring with x^6 = 0. -/
theorem dyadicUpper {R : Type*} [CommRing R] (x a b c d : R)
    (nil : x^6 = 0)
    (h1 : x*a = 0)
    (h2 : (1+x^2)*a+x^2*b = 0)
    (h3 : (x+x^3)*a+x^3*c = 0)
    (h4 : (1+x^2+x^4)*a+(1+x^2)^2*b+3*x^2*(1+x^2)*c+x^4*d = 0) :
    a = 0 := by
  linear_combination (1+2*x^2+x^4)*h2 - x^2*h4 + 3*x*(1+x^2)*h3 +
    d*nil - (5*x+8*x^3+3*x^5)*h1

theorem dyadicWitness {R : Type*} [CommRing R] (x : R)
    (nil : x^6 = 0) (top : x^5 ≠ 0) :
    x*x^5=0 ∧ (1+x^2)*x^5+x^2*(-x^3)=0 ∧ (x+x^3)*x^5=0 ∧
    (1+x^2+x^4)*x^5+(1+x^2)^2*(-x^3) ≠ 0 := by
  refine ⟨by linear_combination nil, by linear_combination x*nil,
    by linear_combination (1+x^2)*nil, ?_⟩
  intro eq
  apply top
  linear_combination -x^2*eq + (x^5-x)*nil

end AbsoluteShtuka.PeriodicPrecision
