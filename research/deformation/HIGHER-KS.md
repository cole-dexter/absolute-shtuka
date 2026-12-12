# Separating deformation of a curve from motion of a point

A large contact depth can mean that a particular point is close to torsion. Can a sequence of such measurements determine the **curve itself**?

For an ordinary elliptic special fiber the answer is yes, with a prescribed sequence of auxiliary marks and a specified choice of coordinates. Take a generator of order $p^n$ in the reduction, lift it **any way at all**, and measure the first $n$ digits of the normalized return. That reading determines the lift of the curve modulo $p^{n+1}$, with special fiber identified. Then the displacement of the original mark determines the lift of that mark. Just counting zero digits determines how far Frobenius lifts.

**Status.** This is an application of established Serre–Tate theory. The link to our [rank-three comparison](../foundations/RECONSTRUCTION.md), the tests of the two kinds of depth, and the example at 53 are project work. The result concerns a formal neighborhood of one ordinary curve. It supplies no global arithmetic base or height inequality.

**A description without choosing probes.** For elliptic curves over the rationals the number $p^{d_n}$ from (2) is the [geometric component count](../jets/JET-TRANSFER.md#reading-the-deformation-intrinsically) of a smooth group cut out by arithmetic jet equations. Testing membership of a constant mark in that same group gives a separate reading. The new kernel calculation uses the Serre–Tate input below.

## The two readings

Let $p\ge5$, fix an ordinary elliptic curve $E_0/\mathbf F_p$ with a specified point $P_0\in E_0(\mathbf F_p)$, and consider a lift $(E,P)$ over $\mathbf Z_p$. Work after base change to $W=W(\overline{\mathbf F}_p)$, retaining the identification of special fibers. Choose generators $G=(G_n)$ and $G^\vee$ of the geometric étale Tate modules of $E_0$ and its dual. In particular $G_n$ has order $p^n$ and $[p]G_{n+1}=G_n$. At any finite level only a finite unramified extension is needed.

Serre–Tate theory identifies the formal group of $E$ over $W$ with $\operatorname{Hom}(T_p E_0^\vee(\overline{\mathbf F}_p),\widehat{\mathbf G}_m)$. Evaluation at $G^\vee$ identifies it with $\widehat{\mathbf G}_m$. Use the invariant differential $\eta_*$ corresponding to $d\log$ in this coordinate. This choice matters for comparing **digits** on different lifts. A different integral generator gives the same valuations.

Pick any lift $X_n$ of $G_n$. Define
$$
 C_n=\frac{\ell_{\eta_*}([p^n]X_n)}p
      =p^{n-1}\ell_{\eta_*}(X_n)\pmod{p^nW}.
$$
Two choices of $X_n$ differ by a formal point, so their logarithms differ by an element of $pW$. This proves independence. Taking $[p]X_{n+1}$ as $X_n$ proves compatibility. In [the matrix formula](../foundations/RECONSTRUCTION.md#the-fixed-lift), $pC_n$ is the projection of $p^n s_v$ modulo $p^{n+1}$. The exponent $n$ is exactly the denominator of the fixed lift in the sense of (3) there. We use the comparison for the auxiliary marked object at each level. These extra probes are not asserted to be components of the original mark. The local construction needs only a good unramified model. One can also take algebraic lifts by a smooth local étale chart and Hensel lifting.

**The curve.** Put $q_E=q(E;G,G^\vee)$ in Katz's convention. Then
$$
 \boxed{\qquad C_n=\frac{\log q_E}{p}\pmod{p^n W}.\qquad} \tag{1}
$$
Indeed over $W/p^{n+1}$, the formal kernel is killed by $p^n$. Katz constructs the Serre–Tate parameter by taking $G_n$ to $[p^n]X_n$ in that kernel and evaluating at $G^\vee$. The multiplicative logarithm is precisely $\ell_{\eta_*}$ there. See [Katz, *Serre–Tate local moduli*, construction on pp. 151–152](https://web.math.princeton.edu/~nmk/old/serretatelocmod.pdf#page=14). By [Theorem 2.1](https://web.math.princeton.edu/~nmk/old/serretatelocmod.pdf#page=11) this parameter classifies deformations with special fiber identified. In particular $\exp(pC_n)$ gives it modulo $p^{n+1}$. The two Tate modules have rank one. In higher dimension the analogous parameter is a pairing, so one entry would no longer suffice. Katz's [Main Theorem 3.7](https://web.math.princeton.edu/~nmk/old/serretatelocmod.pdf#page=29) gives $d\log q$ as the corresponding Kodaira–Spencer entry on the deformation space.

**The point.** On that lift choose one reference lift $P_*$ of $P_0$. The second reading is
$$
 B_n=\frac{\ell_{\eta_*}(P-P_*)}{p}\pmod{p^nW}.
$$
It recovers $P$ by adding the formal point with coordinate $\exp(pB_n)$ to $P_*$. A different reference just translates the coordinate. For a lift known to come from $\mathbf Z_p$, equality after this unramified base change is enough to identify the framed lift over $\mathbf Z_p$ by uniqueness of the isomorphism reducing to the identity and faithfully flat descent. Thus $(C_n,B_n)$ distinguishes *all* such lifts. Using the log of the difference avoids precision losses when either individual logarithm has a denominator.

The first reading is independent of the chosen auxiliary lifts. The second varies freely with the mark in its residue disk. This is why a single, unusually deep return can give a misleading impression of the curve.

## A test without a choice of differential

Let $u$ be the unit root of $X^2-a_p X+p$, where $a_p=p+1-\#E_0(\mathbf F_p)$. Define
$$
 d_n=\min\{n,\ v_p(\ell_\eta([p^n]X_n))-1\}
$$
for any unit differential, with $v_p(0)=+\infty$. Then
$$
 \boxed{\quad d_n=\max\{0\le d\le n:
   \text{the Frobenius of } E_0\text{ lifts modulo }p^{d+1}\}.\quad} \tag{2}
$$
The lift here is an endomorphism over $\mathbf Z/p^{d+1}$. On the étale Tate module Frobenius acts by $u$ and its dual acts by $p/u$, since their composite is multiplication by $p$. The lifting criterion of Katz, Theorem 2.1(4), is $q_E^u=q_E^{p/u}$ at that precision. Their exponent difference is a unit, so this means $q_E=1$ there. A lift over the unramified base descends by uniqueness. Formula (1) proves (2). At $n=1$ this recovers the vanishing test in [the obstruction calculation](ARITHMETIC-KS.md), which also specifies a Čech coordinate and treats supersingular fibers.

Equivalently, $d_n$ is the largest $d\le n$ for which $E$ has a point of order $p^d$ over some finite **unramified** extension. For $d>0$ take $X_d=[p^{n-d}]X_n$. The condition is $[p^d]X_d=O\bmod p^{d+1}$, or $\ell_\eta(X_d)\in p\mathcal O$. Exactly then one can subtract a point of the formal kernel with that logarithm to obtain a lift killed by $p^d$. Conversely a point of order $p^d$ reduces to a generator since the unramified formal kernel has no torsion. One can change generator by a unit without affecting the test.

Only the canonical deformation has $d_n=n$ for every $n$. For a non-CM lift in characteristic zero this cannot happen. The unique compatible lifts would give a formal endomorphism, algebraic by formal GAGA for the proper elliptic scheme, of degree $p$. In characteristic zero with endomorphism ring $\mathbf Z$ all such degrees are squares.

### Direct check of the lifting criterion

One can prove (2) without using classification of deformations. Work modulo $p^{n+1}$ and write $F$ for the special Frobenius. For a point $x$ define $D(x)=[p^n]y$ using any local lift $y$ of $F(\bar x)$. The successive reduction kernels are killed one step at a time by $p$. Thus $D$ is well-defined and additive by smoothness, and lifts $[p^n]F$. It factors through $[p^n]$ exactly when it kills the finite flat group $E[p^n]$ by faithfully flat descent. Such a factor reduces to $F$. Conversely a group lift of $F$ gives this factorization directly.

Over the unramified base splitting the reduced support, work on the component of $E[p^n]$ above $jG_n$. Its universal point has the form $a=[j]X_n+z$ with $z$ in the formal group over the nilpotent maximal ideal. On the special formal group $F=[p/u]$. Indeed $(F-[u])(F-[p/u])=0$ and $F-[u]$ has invertible derivative. The $p$-adic scalars on nilpotent formal points can be evaluated by sufficiently accurate integer truncations. Hence we can use $y=[uj]X_n+[p/u]z$ as the lift, taking an integer representative of $uj\bmod p^n$ for the first term. Since $[p^n]z=-[jp^n]X_n$, this gives
$$
 D(a)=[j(u-p/u)]([p^n]X_n).
$$
The expression on the right is evaluated on a formal point killed by $p^n$ in this ring. The $j=1$ component is faithfully flat over the unramified base. Thus $D$ kills the whole group scheme precisely when $[p^n]X_n=O$ at this precision. Applying this criterion at each lower level to the corresponding multiple of $X_n$ proves (2).

## A fork at the third digit

[One matrix explains the missing digit](NORMAL-FORM.md#where-the-mark-and-the-curve-diverge) and gives a third test for whether the group lift fixes the mark.

For $E_A:y^2+y=x^3+Ax$ with mark $U=(0,0)$, the unique first-order lift with vanishing obstruction is $A\equiv1271\bmod53^2$. At the next digit two distinct answers appear.

| $A$ | $v_{53}(z([53]U))$ | $d_2$ | $v_{53}(H_{-211}(j(E_A)))$ |
| ---: | ---: | ---: | ---: |
| $-1$ | 1 | 0 | 1 |
| 1271 | 2 | 1 | 2 |
| 105204 | 3 | 1 | 2 |
| 7549054 | 4 | 1 | 2 |
| 133294 | 2 | 2 | 3 |

Here $z=-x/y$ and $H_{-211}$ is the Hilbert class polynomial for Frobenius discriminant $1-4\cdot53$. The last column is an independent numerical check. The proof of the lifting test does not require identifying a root of that polynomial.

* To keep the **given mark** of order 53 modulo $53^3$, take $A=1271+37\cdot53^2=105204$.
* To lift **Frobenius on the curve** modulo $53^3$, take $A=1271+47\cdot53^2=133294$.

The [PARI/GP test](../../scripts/verify_higher_ks.gp) computes the second column on the original mark and uses a point of exact order $53^2$ in the reduction over $\mathbf F_{53^{53}}$ for the third. The unramified degree is forced since $v_{53}(1-u)=1$ and $u$ has order 53 modulo $53^2$. The test checks the 53 possible next coefficients and varies the lift of the auxiliary point. It separates two rules that agree to first order and give opposite recommendations at the next step.
