# The height gap as a difference of discriminants

**Sharper estimate.** [Counting Frobenius elements in CM ideals](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank) improves the additive error at rank $n$ to $O_\varepsilon(n^{-1+\varepsilon})$. In the [normal closure](DISCRIMINANT-TOWER.md), the missing weight measures an unramified degree.

**Project derivation on the orbit of $3/128$.** The [missing global estimate](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem) compares two kinds of counting. We can now express it as a comparison between two kinds of division.

* Choose a field over which the prescribed divided logarithm has a formal point lift at every completion above the specified primes. Each lift may be chosen separately.
* Take one algebraic point dividing the original rational mark and use its single field of definition. Its completions include all conjugate choices with their actual frequencies.

At a first contact of normalized depth one the two normalized discriminant costs coincide. At greater depth there is a forced difference. We compute it exactly. In particular a bound on the **global division field alone** very accurately measures total depth, even when there is excess.

## The theorem

Use $E:Y^2=X^3+576$, $P=(-15/4,183/8)$, the invariant differential $dX/(2Y)$, and for $p\ge5$ put
$$
 k_p=v_p(\ell_p(P))-1,\qquad
 b_p=\begin{cases}p&p\equiv1\bmod3,\\p^2&p\equiv2\bmod3.\end{cases}
$$
Here $\ell_p$ is the elliptic logarithm in this frame. The [good reduction argument](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) shows $k_p\ge0$. The formal height is one or two respectively, by the [Hasse invariant calculation](../deformation/ARITHMETIC-KS.md#supersingular-curves-and-the-cubic), unchanged by twist over the algebraic closure.

Let $M$ be any positive integer prime to 6. Write $a_p=v_p(M)$ and set
$$
 d_p=(a_p-k_p)_+,\qquad s_p=\min(a_p,k_p).
$$
For a number field $L$ use only the part of its logarithmic root discriminant supported above $M$,
$$
 D_M(L)=\sum_{p\mid M}\frac{v_p(|\operatorname{disc} L|)}{[L:\mathbf Q]}\log p.
$$
This removes any cost at other primes. Define $D_{\rm loc}(M)$ as the minimum of $D_M(L)$ subject to
$$
 \ell_p(P)/M\ \in\ \log_E E_1(L_w)
 \qquad(p\mid M,\ w\mid p).
$$
Here $E_1$ is the reduction kernel. For these CM curves the full logarithm lattice agrees with the formal one, as explained below. Define $L_M=\mathbf Q(Y)$ for any $[M]Y=P$ and $D_{\rm pt}(M)=D_M(L_M)$. Then
$$
 \boxed{\begin{aligned}
 D_{\rm loc}(M)&=\sum_{p\mid M} d_p\log p,
 &\min [L:\mathbf Q]&=\prod_{p\mid M} b_p^{d_p},\\
 D_{\rm pt}(M)&=\log M-\sum_{p\mid M}\frac{2(1-b_p^{-s_p})}{b_p-1}\log p,
 &[L_M:\mathbf Q]&=M^2 .
 \end{aligned}} \tag{1}
$$
The first two minima are attained together. All the fields in the second row are conjugate. The good primes outside $M$ are unramified in them by finite étaleness.

**Application.** Let
$$
 M_n=\prod_{r_p=n}p^{1+k_p},
$$
where $r_p$ is the order of the reduction of $P$ modulo the order-three boundary group. This integer is obtained by [stripping all older factors](../../scripts/check_benchmarks.py) from the cube root of the good part of the triple at $n$. We have $\log M_n=W_n$. Define $E_n=\sum_{r_p=n}k_p\log p$. The two formulas give
$$
 D_{\rm loc}(M_n)=W_n-E_n,\qquad
 \boxed{\quad\tfrac57 E_n\ \le\ D_{\rm pt}(M_n)-D_{\rm loc}(M_n)\ \le E_n.\quad} \tag{2}
$$
The [Lean proof](../../formal/DivisionDifferent.lean) checks the sum over torsion orders and the two weighted bounds given the local multiplicities and costs. Indeed $2(1-b^{-k})/(b-1)=2\sum_{j=1}^k b^{-j}\le 2k/7$ since every $b_p\ge7$. Thus **qualitative abc on this orbit is equivalent to the difference in (2) being $o(n^2)$**. Moreover $D_{\rm pt}(M_n)=W_n+O(n)$, because $p\gg n$ by Hasse and $W_n=O(n^2)$ by [the ideal calculation](../ranks/IDEAL-MASS.md). This last error does not bound $E_n$.

At $p=181$ rank is 21 and $k_p=1$. The normalized local minimum contributes $\log181$. The single global point field contributes $(2-2/181)\log181$. At each of the other primes of that rank with $k_p=0$, both give just $\log p$. No assertion that 181 is the only possible exceptional prime of rank 21 is needed.

## A local minimum with a torsion correction

Work over an unramified finite extension $K/\mathbf Q_p$, always using $v_p(p)=1$. For any finite $L/K$ let $\delta(L/K)=v_p(\mathfrak D_{L/K})$ be the valuation of the relative different in this normalization. It adds in towers. For $x\in K$ write $d=\max(0,1-v_p(x))$. We claim that the minimum $\delta$ for realizing $x$ as a formal logarithm is exactly $d$.

If $d>0$ put $P_0=\exp_E(p^d x)$, of depth one. Every formal $Z$ of logarithm $x$ satisfies
$$
 [p^d]Z=P_0+T,\quad T\text{ formal torsion}.
$$
If $d=0$ take $P_0=\exp_E(x)$ and $Z=P_0+T$. With $b=p^h$ for formal height $h$,
$$
 \delta(K(Z)/K)=d+
 \begin{cases}
 0&T=0,\\
 j-1/(b-1)&\operatorname{ord}T=p^j,\ j\ge1 .
 \end{cases} \tag{3}
$$
Indeed at $T=0$ this is the [formal division tower](../descent/RAMIFIED-DESCENT.md#an-integral-dual-cannot-descend-through-all-divisions), of degree $b^d$. At $T\ne0$ the torsion parameter has valuation $1/((b-1)b^{j-1})$. Its minimal polynomial is the distinguished polynomial associated by Weierstrass preparation to
$$
 [p^j]\,(z)/[p^{j-1}]\,(z).
$$
The denominator divides the numerator as power series, the quotient has constant term $p$ and first unit at degree $(b-1)b^{j-1}$. Thus the polynomial is Eisenstein. Its derivative at the root has valuation $j-1/(b-1)$ by the invariant differential and the valuation of the nonzero point $[p^{j-1}]T$. This gives the different since the parameter is a uniformizer. Over $K(T)$ the sum $P_0+T$ still has uniformizer parameter. Dividing it by $p^d$ gives another Eisenstein equation of degree $b^d$ with derivative of valuation $d$. Also $T\in K(Z)$ by the displayed relation. This proves (3). In particular a hidden torsion translate cannot lower the minimum.

For every $p\mid M$ use $x=\ell_p(P)/M$. Then $d=d_p$. The ramification index of any realizing extension is divisible by $b_p^{d_p}$ by [the ramification test](../descent/RAMIFIED-DESCENT.md#an-exact-ramification-test). For a global field the coefficient in $D_M$ is the average of $\delta(L_w/\mathbf Q_p)$ with weights $[L_w:\mathbf Q_p]/[L:\mathbf Q]$ by the local norm formula. Summing local degrees gives the same divisibility for $[L:\mathbf Q]$. The factors for distinct $p$ are coprime.

To attain both minima put $N=\prod_{p\mid M} b_p^{d_p}$. At each $p$ take the minimal totally ramified field above and then an unramified extension of degree $N/b_p^{d_p}$. This leaves the normalized different unchanged. Approximate monic minimal polynomials of local primitive elements simultaneously by a monic rational polynomial of degree $N$. By Krasner's lemma and continuity of simple roots, sufficiently close coefficients give the specified fields over every $\mathbf Q_p$, in particular local irreducibility. This gives a number field with one place above each such $p$. For $M=1$ take $\mathbf Q$. The construction allows additional ramification away from $M$ and makes no claim about minimizing the entire discriminant.

## Averaging the conjugate choices

First compute on the entire finite étale generic division algebra, whether or not it is a field. Its normalized discriminant uses total degree $M^2$. The local different formula averages over its geometric points with equal weights. We may make an unramified extension at $p$, since the different commutes with unramified base change, and any splitting of the algebra preserves this weighted average.

The residue points needed below have unique torsion lifts over a sufficiently large unramified extension. In the supersingular case their orders are prime to $p$. For split $p$ a Frobenius lift exists on this CM curve. Indeed one can transfer the Frobenius on the reference cubic through an unramified twist, correcting by the resulting sixth root of unity as in [the twist calculation](../foundations/FROBENIUS.md). Alternatively the special Frobenius commutes with the order-three action and lies in its quadratic field, whose full integer ring already acts on the lift. For a residue point over $\mathbf F_{p^f}$ subtract the identity from the $f$-th iterate of this lift. The derivative is a unit, hence the kernel has exactly one lift in that disk by Hensel. Its points are torsion since the difference is an isogeny. Uniqueness gives compatibility with addition and with further residue extension. This also proves that every local logarithm can be represented in the formal group.

Subtract these torsion lifts from $P$ and from each inverse point. On the formal group the prime-to-$p$ part of $M$ acts invertibly. After applying that part, the problem in each residue disk is
$$
 [p^{a_p}]Z=P_{\rm f},\qquad P_{\rm f}=\exp_E(\ell_p(P)).
$$
The change is invertible over the unramified base, preserving the different. Every disk has $b_p^{a_p}$ solutions by Weierstrass preparation and every solution has logarithm $\ell_p(P)/p^{a_p}$. In (3) this gives $d=d_p$ and $[p^{s_p}]P_0=P_{\rm f}$. Consequently $T$ ranges uniformly over the $b_p^{s_p}$ points of formal $p^{s_p}$-torsion. Each choice occurs $b_p^{d_p}$ times.

Write $J=0$ for $T=0$ and $J=j$ for exact order $p^j$. Then $\Pr(J\le i)=b^{i-s}$ for $0\le i\le s=s_p$, where $b=b_p$. Thus
$$
 \mathbf E J=s-\frac{1-b^{-s}}{b-1},\qquad
 \Pr(J>0)=1-b^{-s}.
$$
Formula (3) has mean $d+s-2(1-b^{-s})/(b-1)$, the asserted second discriminant in (1). To apply this average to a *single* global inverse point we still need transitivity.

## Why every inverse point has degree $M^2$

**Rational primitivity away from 6.** Use the isomorphic model $y^2=x^3+9$ with $P=(-15/16,183/64)$. We show that $P\notin pE(\mathbf Q)$ for every $p\ge5$. For $x=a/c$ in lowest terms set $H=\max(|a|,c)$ and $H(O)=1$. Duplication before cancellation gives
$$
 F=a^4-72ac^3,\qquad G=4a^3c+36c^4.
$$
Their gcd divides $C=36\cdot324^3$ by the affine resultant since primes dividing $c$ cannot be common. We have
$$
 H^4/2\le\max(|F|,|G|)\le73 H^4.
$$
For $H=c$ use $G$. For $H=|a|$ and $a<0$ use $F$. Otherwise use $G$ if $c\ge H/8$ and $F$ if $c<H/8$. Iteration gives
$$
 \log H-\tfrac13\log(2C)\le2\hat h\le\log H+\tfrac13\log73 .
$$
If $[p]V=P$, each $W=[2^j]V$ necessarily satisfies
$$
 H(W)^{75}\le(2C)^{25}(16^3\cdot73)^{4^j}.
$$
At $j=0$ this forces $H<2048$. The denominator of $x$ must be a square by the equation, and checking the integer square $a^3+9c^3$ leaves
$$
 x\in\{-2,0,3,6,40,-15/16,24/25,-629/441\}.
$$
The [integer check](../../scripts/check_average.py) tests the inequalities through $j=4$. Only $x=0$ survives, giving points of order three. The original point has infinite order by Nagell–Lutz. The exclusion holds also over $K=\mathbf Q(\zeta_3)$, since tracing a putative division gives a rational $p$-division of $2P$ and $(2,p)=1$.

**Translation image.** Put $L=K(E[\mathrm{tors}])$. By the [CM scalar action](../benchmarks/CM-TORSION.md#two-frobenius-maps-bound-all-torsion), $\operatorname{Gal}(L/K)$ is abelian. For each $p\ge5$ its action modulo $p$ contains a scalar $g$ over $\mathcal O/p$ for $\mathcal O=\mathbf Z[\zeta_3]$ with $1-g$ invertible, and spans this ring as an $\mathbf F_p$-algebra.

For clarity, at inert $p$ the formal torsion is all of $E[p]$ and [inertia acts through all of $\mathbf F_{p^2}^\times$](../descent/RAMIFIED-DESCENT.md#every-intermediate-field). At split $p$ inertia at one prime acts by all $\mathbf F_p^\times$ on the formal line and trivially on the quotient by reduction. The action is already diagonal in the two CM eigenspaces because $\mathcal O/p=\mathbf F_p\times\mathbf F_p$. Conjugating exchanges these lines. Thus both factors occur independently modulo $p$.

If the division cocycle at $p$ vanished on $G_L$, it would factor through the abelian group above. Comparing the cocycle at $gh$ and $hg$ gives $(1-g)t(h)=(1-h)t(g)$, so the affine action would fix $(1-g)^{-1}t(g)$. This contradicts primitivity over $K$. Thus the translations from $G_L$ are nonzero. They are stable under the CM scalars and under conjugation, by rationality of $P$ and normality of $L/\mathbf Q$. At inert primes any nonzero stable subspace is full. At split primes the two nonzero proper CM submodules are exchanged by conjugation. Thus the translations give all of $E[p]$ in either case. Lifting to all powers by Nakayama and combining the coprime factors as in [the affine argument](../marks/AFFINE-DIVISION.md#why-adjoining-all-cm-fields-does-not-spoil-the-result) proves simultaneous transitivity, even over $L$. This proves (1).

## One place at each prime versus all conjugates

There is a subtlety about which global requirement costs extra. Fix embeddings of $\overline{\mathbf Q}$ into $\overline{\mathbf Q}_p$ for the primes dividing $M$. Among the $M^2$ algebraic solutions $Y$, the exact fraction attaining the minimum (3) at **all these chosen embeddings simultaneously** is
$$
 f(M)=\prod_{p\mid M} b_p^{-s_p}.
$$
Indeed translating one chosen solution by $E[M]$ runs over the whole fiber. At $p$ we may first multiply by $M/p^{a_p}$, so only the $p$-primary component of that translation matters. The other components disappear, and multiplication by this factor permutes the $p$-primary group. For that component the fraction with $T=0$ is $b_p^{-s_p}$. The product follows from the actual direct product of torsion groups. No independence of primes in a statistical sample is used.

Thus it is always possible to choose one point with minimal cost at one chosen place per prime. The field discriminant averages over **all** the places with their local degrees. The cheap conjugates cannot be kept alone by a rational field of definition, since transitivity forces the full set. On the first-rank indices this gives a second equivalent form of the problem,
$$
 E_n\le -\log f(M_n)\le 2E_n.
$$
For example, at the 181 component of rank 21 just one in 181 choices has the minimal local cost. The open question is whether the fraction simultaneously passing all the local minimum tests is $\exp(-o(n^2))$.

## Checks and a way to recover depth from fields

The [PARI/GP check](../../scripts/verify_division_disc.gp) constructs the inverse polynomial from the $x$-map, checks irreducibility and computes the **field** discriminant with `nfdisc`. A root has a unique lift to a point dividing $P$, since the opposite point maps to $-P\ne P$. The last two examples deliberately change the curve and mark to make $k_p=1$. They use the same local argument, with transitivity at the chosen level checked by irreducibility.

| $E:y^2=x^3+B$ | $P$ | $p=M$ | $k_p$ | Predicted and actual field exponent | Polynomial exponent |
| ---: | --- | ---: | ---: | ---: | ---: |
| 576 | $(-15/4,183/8)$ | 5 | 0 | 25 | 25 |
| 576 | $(-15/4,183/8)$ | 7 | 0 | 49 | 49 |
| 624 | $(1,25)$ | 5 | 1 | 23 | 73 |
| 2400 | $(1,49)$ | 7 | 1 | 35 | 145 |

In particular the polynomial discriminant would give a wrong answer on the two deliberately exceptional marks. At $p=5$ for the original mark, the full absolute field discriminant is $2^{16}3^{46}5^{25}$. Only its 5-part enters (1).

Conversely, on the original curve let $c_a=v_p(|\operatorname{disc} L_{p^a}|)/p^{2a}$, $c_0=0$. Then
$$
 c_a-c_{a-1}=
 \begin{cases}
 1-2/b_p^a & 1\le a\le k_p,\\
 1 & a>k_p.
 \end{cases}
$$
This reads the entire excess from the fields alone, without choosing a differential. It is an independent diagnostic for the [marked comparison](../foundations/RECONSTRUCTION.md). The derivation also works with classical Kummer and formal group theory, so it cannot single out a choice of arithmetic base.

**Remaining estimate.** The two minima in (1) and the actual global field answer different questions. Weak approximation of local fields never asserted a division point in the resulting field. Controlling the cost of including all conjugates of a global division point, after restricting to the specified support, is exactly the difficult term in (2).
