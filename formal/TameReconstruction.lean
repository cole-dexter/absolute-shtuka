import Mathlib.Algebra.Ring.Hom.Defs
import Mathlib.Algebra.Group.Units.Basic
import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith

/-! Extracting ratios by a tame root basis. The existence of the basis
and its Galois action are separate local algebra hypotheses. -/

namespace AbsoluteShtuka.TameReconstruction

section

variable {A B C : Type*} [CommRing A] [CommRing B] [CommRing C]

theorem eigenCoefficient (a b x : A) (u : Aˣ) (hu : a-b=u.val)
    (h : a*x=b*x) : x=0 := by
  have t : u.val*x = 0 := by rw [← hu, sub_mul, h, sub_self]
  calc
    x = u.inv * (u.val*x) := by rw [← mul_assoc, u.inv_val, one_mul]
    _ = 0 := by rw [t, mul_zero]

theorem onPowers (z x y : B) (h : z*x=z*y) (m : ℕ) :
    z*x^m = z*y^m := by
  induction m with
  | zero => simp
  | succ m ih =>
    calc
      z*x^(m+1) = z*x^m*x := by rw [pow_succ, mul_assoc]
      _ = z*y^m*x := by rw [ih]
      _ = z*x*y^m := by ring
      _ = z*y*y^m := by rw [h]
      _ = z*y^(m+1) := by ring

theorem rootRatioUnique (f : A →+* B) (z : B)
    (coefficient : Function.Injective (fun a => z * f a))
    (x : B) (b r : A) (N : ℕ) (ht : z*x = z*f b) (hr : f r=x^N) :
    r=b^N := by
  apply coefficient
  change z*f r = z*f (b^N)
  rw [hr, map_pow]
  exact onPowers _ _ _ ht N

theorem largerRoot (f : A →+* B) (z : B)
    (coefficient : Function.Injective (fun a => z * f a))
    (b c : A) (N k : ℕ) (ht : z*f b = z*(f c)^k) :
    b^N = c^(k*N) := by
  have h : b=c^k := by
    apply coefficient
    change z*f b=z*f (c^k)
    rw [map_pow]
    exact ht
  rw [h, pow_mul]

theorem throughWild (g : B →+* C) (v : C) (e N : ℕ)
    (coefficient : Function.Injective (fun x => v^e * g x))
    (h u c a b : B) (hu : u=h^N) (hc : c^N = a)
    (t r : B) (ht : t^N=r)
    (root : g h * v^e * g c = g t * v^e * (g b)^e) :
    u*a=r*(b^N)^e := by
  have m : h*c=t*b^e := by
    apply coefficient
    change v^e * g (h*c) = v^e * g (t*b^e)
    rw [map_mul, map_mul, map_pow]
    calc
      v^e * (g h * g c) = g h * v^e * g c := by ring
      _ = g t * v^e * (g b)^e := root
      _ = v^e * (g t * (g b)^e) := by ring
  calc
    u*a = (h*c)^N := by rw [mul_pow, hu, hc]
    _ = (t*b^e)^N := by rw [m]
    _ = r*(b^N)^e := by rw [mul_pow, ht, ← pow_mul, ← pow_mul, Nat.mul_comm e N]

theorem samePowerOnUnits (f : A →+* B) (g : A →+* B) (z : B)
    (x : A) (h : f x*z=g x) (b : B) (hb : b*f x=1) :
    z=b*g x := by
  rw [← h, ← mul_assoc, hb, one_mul]

theorem torsionTensorVanish (u v : A) (p : A) (n : ℕ)
    (hu : p^n*u=0) (w : A) (hv : p^n*w=v) : u*v=0 := by
  calc
    u*v = (p^n*u)*w := by rw [← hv]; ring
    _ = 0 := by rw [hu, zero_mul]

end

theorem primeStep (e : ℕ) (he : 3 ≤ e) (d : ℤ) :
    (if 0 ≤ d ∧ d < (e:ℤ) then d+1 else (e:ℤ)) = 2 ↔ d = 1 := by
  split <;> omega

theorem weightSeparation (a b c d p : ℤ) (hp : 0 < p)
    (h : p*a+p^2*b=p*c+p^2*d) : a-c=p*(d-b) := by
  apply mul_left_cancel₀ (ne_of_gt hp)
  linarith

end AbsoluteShtuka.TameReconstruction
