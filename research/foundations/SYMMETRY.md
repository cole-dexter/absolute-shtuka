# A symmetric differential, a fixed elliptic curve and a missing estimate

**Project reconstruction, 11 December 2026.** Can the Legendre Kodaira–Spencer map supply an arithmetic direction without ordering the three punctures? At tensor degree six we obtain a distinguished form up to scale. It has finite archimedean mass and becomes a power of a regular differential on an elliptic curve. Its simplest integral normalization fails the desired bound. A different use of the same curve reduces rational abc to a precise estimate on a fixed elliptic curve over fields of degree at most three.

These are independent calculations with classical objects. The proposal to use this form as a test comes from the project. The public statements give no identification of it with Alpöge's candidate. [Public evidence](../RESEARCH.md#what-is-public) · [Arithmetic base test](../deformation/KS-HEIGHT.md)

## What the symmetry determines

Over $\mathbf Q$ let $D=\{0,1,\infty\}$ and $U=\mathbf P^1-D$. Put
$$
s=\frac{dx}{x(1-x)},\qquad
\tau=x^2(1-x)^2s^{\otimes6}=\frac{(dx)^{\otimes6}}{x^4(1-x)^4}.
$$
The substitutions $x\mapsto1-x$ and $x\mapsto1/x$ preserve $\tau$ and generate all permutations of the punctures. As a section of $\Omega^1(\log D)^{\otimes6}$ its zero divisor is $2D$. As an ordinary differential of order six it has poles of order four at $D$.

**Minimality.** A nowhere-zero invariant algebraic $m$-differential on $U$ must have $m$ even, since the reflection fixing $1/2$ acts by $-1$ on its cotangent. The order-three transformation $x\mapsto1/(1-x)$ fixes two geometric points in $U$ with primitive cube-root derivatives. Thus $3\mid m$ as well. At the first possible positive degree, six, the quotient of any two such forms is an invariant unit. Its divisor on the projective line is supported on $D$, has equal coefficients there and has degree zero. Hence it is constant. [Lean verification of both substitutions](../../formal/SymmetricForm.lean)

**Legendre origin.** On $y^2=z(z-1)(z-x)$ let $\nu=dz/(2y)$. Pair the Gauss–Manin derivative of $\nu$ with $\nu$, using the convention $\langle\nu,z\nu\rangle=1$. The [relative Kodaira–Spencer calculation](../RESEARCH.md#a-global-comparison-we-can-recover-on-the-legendre-family) gives $\mathrm{KS}(\nu^{\otimes2})=-s/2$. The Weierstrass discriminant in this frame is $16x^2(1-x)^2$. Therefore
$$
\mathrm{KS}^{\otimes6}\!\left(16x^2(1-x)^2\nu^{\otimes12}\right)=\tau/4 .
$$
A change of sign of the pairing disappears in the sixth power. This yields a coordinate-independent tensor on the parameter space. Taking its inverse at a section is an extra modeling choice. The derivative along the arithmetic base remains to be constructed.

## Archimedean mass and the cubic cover

For an $m$-differential $f(x)(dx)^{\otimes m}$ the density $|f(x)|^{2/m}dA(x)$ is invariant under changes of complex coordinate, where $dA$ is ordinary plane area. This is the exponent used by `HasUnitMass` in `SharpMordellConjecture.lean`. Here the density is
$$
|x|^{-4/3}|1-x|^{-4/3}dA(x).
$$
Near any puncture, including infinity in its own chart, its radial integral is bounded by a constant times $\int_0^\epsilon r^{-1/3}dr$. It therefore has finite mass. A single constant rescales the mass to one. This compares the analytic expression only. The archive imposes additional hypotheses on the curve, regularity, finite integrality and evaluations. [Released statements](https://alpo.ge/statements_only.tar.gz)

There is a geometric explanation. For $m\in\mathbf Q^\times$ take the smooth projective completion of $x(1-x)=m u^3$ (here $m$ labels a twist). It has the Weierstrass presentation
$$
C_m:\quad Y^2=X^3+16m^2,\qquad X=-4mu,\quad Y=4m(1-2x).
$$
The map $f_m:C_m\to\mathbf P^1$ given by $x$ has degree three, totally ramified over $D$ and unramified elsewhere. Indeed the orders of $x(1-x)$ there are $1,1,-2$, all coprime to three. Differentiation gives $dX/(2Y)=-dx/(6mu^2)$ and
$$
f_m^*\tau=6^6 m^2\left(\frac{dX}{2Y}\right)^{\otimes6}.
$$
This is a sixth power up to a constant on a compact elliptic curve. The pole at a puncture cancels because the ramification contributes $6(3-1)=12$ and the pulled-back pole has order $3\cdot4=12$. With logarithmic differentials the map $f_m^*\Omega^1(\log D)\to\Omega^1_{C_m}(\log(f_m^{-1}D)_{\rm red})$ is an isomorphism in characteristic zero, exactly the zero-gap case of [logarithmic Riemann–Hurwitz](../deformation/KS-HEIGHT.md#the-function-field-calculation).

**Attempting first-order descent.** On $C_1$ write $w^3=x(1-x)$ and take the tangent dual to $dX/(2Y)$. Its image on the parameter line has coefficient $dx(v)=-6w^2$. If $x$ is rational and $w$ has degree three, its conjugates are $w,\zeta_3w,\zeta_3^2w$. Thus both ordinary and normalized traces of the coefficient vanish. Multiplying by any rational function of $x$ regular at this point still gives trace zero. Cubing the coefficient removes this three-sheet ambiguity. Taking the sixth tensor power also respects permutation of the punctures. In fact $\tau((df_1v)^{\otimes6})=6^6$. The loss of the first-order direction is a specific obstruction to obtaining it by averaging the uniform cover.

## Testing the finite normalization

For a positive primitive triple $a+b=c$ let $x=a/c$, $R=\operatorname{rad}(abc)$ and $L$ be the reduced cotangent lattice with generator $\ell=(R/c)s$ and norm $R/c$. On the dual tangent $v=ab/(cR)$ the evaluation is
$$
\tau(v^{\otimes6})=(abc)^2/R^6.
$$
Thus the inverse tensor on $L^{\otimes6}$ takes $\ell^{\otimes6}$ to $R^6/(abc)^2$. At depth $h=v_p(abc)>0$ its exponent is $6-2h$. Write $R_3=\prod_{p\mid abc}p^{\min(3,h)}$. The least positive **integer** multiplier clearing all denominators is $(abc/R_3)^2$. The resulting map has sixth root of its operator norm equal to
$$
\frac c{R_3^{1/3}}=\frac cR\,
\prod_{h=1}p^{2/3}\prod_{h=2}p^{1/3}.
$$
For $3+125=128$, $R=30$, $R_3=3000$ and the inverse sends the generator to $81/256$. Clearing the denominator leaves $81$ instead of a primitive value of absolute value one. Arbitrary rational rescaling to a primitive map brings us back to the [exact abc restatement](../deformation/KS-HEIGHT.md#testing-the-arithmetic-substitute).

**Counterexample to a proposed norm bound.** For $1+2^j=c$, $j\ge3$, we have $R\le2c$ and $R_3\le8c$. The displayed norm root is at least $c^{2/3}/2$. A uniform upper bound $C_\varepsilon R^\varepsilon$ for this normalization fails for every $\varepsilon<2/3$. The failed estimate concerns the extra factors from shallow contacts. On a fixed twist, writing $abc=m t^3$ with $m$ positive cube-free, those factors together are at most $(\operatorname{rad}(m)^3/m)^{1/3}$ by inspecting exponents modulo three.

## Returning the height problem to a single curve

Write $abc=m t^3$ as above. Then $u=t/c$ gives a rational point on $C_m$. Over $L=\mathbf Q(\sqrt[3]{m})$ it maps to $P\in C_1$ by $(X,Y)\mapsto(X/m^{2/3},Y/m)$. Write $X_1,Y_1$ for the resulting coordinates. The relations
$$
X_1^3=-64ab/c^2,\qquad x=(4-Y_1)/8
$$
give an explicit height comparison. Use absolute logarithmic projective heights. Since $\gcd(ab,c)=1$, cancellation in $64ab/c^2$ costs at most 64, and $\max(64ab,c^2)\le16c^2$. Hence
$$
-3\log2\le \tfrac32 h(X_1)-\log c\le 2\log2 .
$$

On the fixed curve mark $\mathcal D=\{O,(0,4),(0,-4)\}$. Let $N_L(P)$ count once each prime of $L$ away from 2 and 3 where $P$ reduces to $\mathcal D$, weighted by $\log\mathrm N w/[L:\mathbf Q]$. There the curve has good reduction. The function $(4-Y_1)/8$ has its only pole at $O$, and the fibers over 0 and 1 have exactly the two indicated affine points. Thus $N_L$ is the normalized reduced count for $x$ with 2 and 3 omitted.

**Discriminant cost.** With all contacts included, [the tower formula](../descent/ISOGENIES.md#a-sharper-test-from-the-discriminant) gives
$$
0\le B_L(x)-\log R\le\log3.
$$
For $m=1$ this is immediate. Otherwise the field degree is three. Outside 3, only primes dividing $m$ ramify. Each is totally tamely ramified because $v_p(m)$ is prime to three, and each is a contact. If $3\mid m$, either $\sqrt[3]{m}$ or $(\sqrt[3]{m})^2/3$ has cube of valuation one. Its Eisenstein equation gives $e=3,\delta=5$ there, and the contact subtracts $e-1=2$. This attains the upper bound, for example for $m=6$.

If $3\nmid m$, the polynomial discriminant $-27m^2$ bounds the field discriminant exponent by three. More precisely, for $m\not\equiv\pm1\bmod9$, translating $T^3-m$ by the appropriate sign of 1 gives an Eisenstein polynomial with different exponent three. The excess is $\log3$ at a noncontact and $(\log3)/3$ at a contact. For $m\equiv\pm1\bmod9$ there is a 3-adic cube root. Indeed after a sign change solve $(1+3s)^3=m$ by dividing the equation by nine and applying Hensel's lemma. The local algebra is then $\mathbf Q_3\times\mathbf Q_3(\zeta_3)$. This case forces a contact, since otherwise $x\equiv2\bmod3$ gives $4x(1-x)=1-(2x-1)^2\equiv1\bmod9$, incompatible with a unit cube for $x(1-x)$. The ramified quadratic factor is tame and the excess is zero. The [GP check](../../scripts/verify_symmetry.gp) finds all three excesses among the 395 primitive triples through $c=36$.

Omitting the two small primes in $N_L$ costs at most $\log6$. Consequently rational abc for positive primitive triples is **equivalent**, allowing a change of the additive constant, to the estimate below on precisely these points of the one curve $Y_1^2=X_1^3+16$.
$$
\tfrac32 h(X_1(P))\ \le\
(1+\varepsilon)\left(N_L(P)+\frac{\log|D_L|}{[L:\mathbf Q]}\right)+O_\varepsilon(1).
$$
Both directions use only the two bounded errors above. The constant must be uniform as $m$ varies. This is a reduction of the target, with the same missing global inequality.

## A fixed twist can miss arbitrarily many contacts

Both $1+2=3$ and $3+125=128$ land on $C_6$, at $Q=(-8,8)$ and $(-15/4,183/8)$ respectively. The group law gives $2Q=(160,-2024)$ and $X(3Q)=-2516/441$. By Nagell–Lutz every rational torsion point on this integral short Weierstrass equation has integral coordinates. Thus $Q$ has infinite order.

Take any finite set of primes $p\ge5$. Let $N$ be a common multiple of the orders of the finite groups $C_6(\mathbf F_p)$ at those primes. Every multiple of $NQ$ reduces to $O$ at all of them, so every such prime divides the denominator of $x$ for a nonzero multiple. The real cubic has one real root, so $C_6(\mathbf R)$ is a connected circle group. The multiples of the infinite-order point $NQ$ are dense. Infinitely many therefore give $1/4<x<1/2$. Their heights are unbounded because only finitely many rational numbers have bounded height and the map to $x$ has finite fibers.

For these triples $abc=6t^3$ with $t$ integral, by $x(1-x)=6u^3$ and cube-freeness of 6. At every prescribed prime the contact depth is a positive multiple of three. The twist, the cubic field and the archimedean mass stay fixed, while arbitrarily many prescribed primes can enter the reduced count. This identifies arithmetic information a construction based solely on the cover would lose. [Try the multiples](https://cole-dexter.github.io/absolute-shtuka/#research/height?view=twist&multiple=3) · [Exact PARI/GP check](../../scripts/verify_symmetry.gp)
