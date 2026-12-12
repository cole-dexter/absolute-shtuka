# Which split primes can carry the missing weight?

**Project result for the marked orbit.** At rank $n$, the split primes $p\equiv1\bmod3$ below $n^{2-\varepsilon}$ contribute $o(n^2)$ in total for every fixed $\varepsilon>0$. This counts their full logarithmic weight, including all the exceptional layers of [the division-depth test](../orbits/DIVISION-DEPTH.md). It requires no assumption about how many Wieferich primes exist. The key is to group all primes forcing the **same elliptic multiple** to reduce to zero. Its height pays for all of them at once.

## The division ideal

Let $E:Y^2=X^3+576$, $P=(-15/4,183/8)$ and $B=\{O,(0,24),(0,-24)\}$. On the quotient $E'=E/B$ use $Q=\phi(P)$, where for $b=576$
$$
 E':y^2=x^3-27b,\qquad
 \phi(X,Y)=\left(\frac{X^3+4b}{X^2},\frac{Y(X^3-8b)}{X^3}\right).
$$
Substitution verifies the equation and $\phi^*(dx/(2y))=dX/(2Y)$. The three poles over the origin give the kernel, and the origin-preserving morphism is an isogeny. The same description works modulo $p\ge5$. Hence $r_p$ is the order of $\bar Q$, and the logarithm of $Q$ in this frame is the original logarithm of $P$. Write $1+k_p$ for its $p$-adic valuation. At rank $n=r_p$, $p\nmid n$ by the group-order argument in the [local formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula).

Let $K=\mathbf Q(\zeta)$ for a primitive cube root of unity $\zeta$, and $\mathcal O=\mathbf Z[\zeta]$. For a prime $\mathfrak p$ over $p$ consider
$$
 I_{\mathfrak p}=\{\alpha\in\mathcal O:[\alpha]\bar Q=O\},\qquad
 \mathcal O/I_{\mathfrak p}\simeq\mathcal O\bar Q.
$$
The right side is a subgroup of the reduced curve over the residue field, using $[\zeta](x,y)=(\zeta x,y)$. The additive exponent of the quotient is exactly $n$, since $n$ kills the module and $\bar Q$ has order $n$.

Use principality to write $I=(h(a+b'\zeta))=hJ$ with $h>0$ and $\gcd(a,b')=1$. Multiplication by $a+b'\zeta$ has matrix
$$
 \begin{pmatrix}a&-b'\\b'&a-b'\end{pmatrix}
$$
with entries of gcd one and determinant $d=a^2-ab'+b'^2$. Smith normal form gives the additive structure $\mathbf Z/h\oplus\mathbf Z/(hd)$, so $n=hd$ and $\mathrm N I=nh=n^2/d$. In particular $h$ is independent of choices, also under conjugation. Call $J$ primitive, meaning that no rational integer greater than one divides it.

For each $d\mid n$ there are at most $2^{\omega(d)}$ such ideals $J$ of norm $d$, where $\omega$ counts distinct primes. Indeed no inert factor can occur, the ramified prime $1-\zeta$ occurs at most once, and at a split rational prime one can take only one of the two primes above it. This also handles $d=1$, when $I=(n)$.

## The bound includes every layer

For $I=(\alpha)$, the algebraic point $[\alpha]Q$ is defined over $K$ and is nontorsion. At every $\mathfrak p$ with $I_{\mathfrak p}=I$, it lies in the formal subgroup. Since $\mathrm N I=nh$ and $p\nmid n$, $\alpha$ is a local unit. Its logarithm is $\alpha\ell(Q)$, so its formal parameter has valuation $1+k_p$. This uses the good integral differential and the unramified extension $K_{\mathfrak p}/\mathbf Q_p$, where the formal logarithm preserves the parameter valuation. Therefore the $x$ coordinate has a pole of order $2(1+k_p)$ locally. For the absolute logarithmic height,
$$
 \sum_{I_{\mathfrak p}=I}(1+k_p)\log\mathrm N\mathfrak p
 \ \le h_x([\alpha]Q)
 =2\,\mathrm N I\,\hat h_{E'}(Q)+O_{E'}(1).
$$
The factor two in the pole order cancels $[K:\mathbf Q]=2$. The equality uses the usual bounded difference between $x$-height and twice the canonical height, and degree scaling under isogenies. The error is uniform in $I$ because the curve is fixed. Counting both primes over a split $p$ duplicates its contribution, which is harmless for the upper bounds.

Write $\tau$ for the divisor-counting function. Summing over primitive ideals yields, for any $Y\ge1$,
$$
 \sum_{r_p=n,\ d\ge Y}(1+k_p)\log p
 \ll n^2\sum_{d\mid n,\ d\ge Y}\frac{2^{\omega(d)}}d
 \le\frac{n^2}{Y}\tau(n^2).
$$
Here $d=n/h$ is attached to each prime as above, and $\sum_{d\mid n}2^{\omega(d)}=\prod_{\ell^a\parallel n}(1+2a)=\tau(n^2)$. Thus $h\le n^{1-\varepsilon}$ contributes $O_\varepsilon(n^{2-\varepsilon/2})$, using the elementary divisor bound. This estimate is independent of the size of the primes in the sum.

## Split and inert primes behave differently

For a split prime, $\mathcal O\bar Q\subset E'(\mathbf F_p)$, hence
$$
 nh\mid\#E'(\mathbf F_p),\qquad nh\le(\sqrt p+1)^2,\qquad h\mid p-1.
$$
Indeed the subgroup killed by $h$ has order $h^2$, so the full $h$-torsion is rational and the last condition follows by the Weil pairing. For all real $X\ge1$ only ideals of norm $\le4X$ occur among split primes $p\le X$. The height bound summed over at most $\tau(n^2)$ ideals gives
$$
 \boxed{\displaystyle
 \sum_{r_p=n,\ p\equiv1\bmod3,\ p\le X}(1+k_p)\log p
 \ll X\tau(n^2).}
$$
This proves the stated cutoff and even permits any $X=o(n^2/\tau(n^2))$. For prime rank $n=\ell>3$, the $h=1$ case costs only $O(\ell)$ and is possible only for a split $\ell$. All remaining split primes of that rank satisfy $p\ge(\ell-1)^2$ and $p\equiv1\bmod\ell$.

For an inert prime, Frobenius fixes $\bar Q$ and exchanges $\zeta$ with $\bar\zeta$. The ideal $I_{\mathfrak p}$ is conjugation-invariant. By primitivity, $J$ can only be $(1)$ or $(1-\zeta)$. In the latter case $[h]\bar Q$ is a nonzero rational point killed by $1-\zeta$. The only nonzero such points have $x=0$, $y=\pm24\sqrt{-27}$, impossible over $\mathbf F_p$ when $p\equiv2\bmod3$. Thus $I_{\mathfrak p}=(n)$ for every inert prime of rank $n$. The points of $\mathcal O\bar Q$ live over $\mathbf F_{p^2}$, so the split-prime argument would give only $n^2\le(p+1)^2$. The quotient by $B$ also gives $3n\mid p+1$ by the bijectivity of cubing over $\mathbf F_p$. Neither is a quadratic lower bound on $p$.

## A label that excludes all inert primes at every third rank

At $3\mid n$ there is an additional exact test. Put $\lambda=1-\zeta$ and $A=\operatorname{Ann}_{\mathcal O}(\bar P)$ on the original curve. The quotient map commutes with the order-three action, and its kernel is the fixed subgroup of that action. Therefore
$$
 I=\{\alpha:\lambda\alpha\in A\}.
$$
Write $j=v_3(n)\ge1$. Since $(3)=(\lambda)^2$ and $J$ is primitive, the $\lambda$-order of $I=hJ$ is $2j$ if $\lambda\nmid J$, and $2j-1$ otherwise. In both cases it is positive, so $A=(\lambda)I$. Thus $n\bar P=O$ exactly when $n\in A$, equivalently $\lambda\mid J$ or $h\mid n/3$. The other prime factors impose no further conditions because $n\in I$.

Every new prime at the $\infty$ label of a rank divisible by three must consequently be split. The cutoff applies to **all** its new weight below $n^{2-\varepsilon}$ on this subsequence. At the two finite labels the inert obstruction remains possible.

**Scope.** The difficult part can still sit at inert primes or at split primes with nearly full rational torsion modulo $p$. The cutoff gives no nontrivial bound on the exceptional fraction within the single ideal $(n)$. See the [ideal mass calculation](IDEAL-MASS.md) for the complementary question of how much total weight each ideal carries.
