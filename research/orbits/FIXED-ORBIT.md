# What the discriminant controls on the fixed orbit

**December 12 update.** The [contact atlas](../jets/CONTACT-ATLAS.md#the-relation-to-the-global-height) derives the required subquadratic estimate conditionally from the abc inequality in OpenAI’s release and gives an equivalent test on a finite quotient of two lattices. The intrinsic argument remains open.

**A test on natural maps.** The [least complex norm of an algebraic jet comparison](../jets/JET-OPERATORS.md#at-exact-rank) at depth one gives $W_n-E_n$ in logarithms up to a vanishing error. Requiring full contact depth instead multiplies the minimum by exactly $\exp(E_n)$. The [minimum nonzero first-stage evaluation](../heights/TRANSLATED-EVALUATIONS.md#the-exact-minimum-at-the-first-modification) gives a second equivalent condition including returns.

**A global evaluation test.** Four rows of [integral-valued sections](../foundations/GRADED-MODEL.md#the-fixed-orbit-as-a-sequence-of-four-evaluations) give degree steps $T_d(n)$ with $E_n=\sum_d\log\gcd(d,T_d(n))$. Each gcd greater than one is the largest prime divisor of that degree. At rank 21 the step at degree 34,209 contributes $\log181$. The range beyond degree $n^{8-\delta}$ is still uncontrolled in general. [Why a small section alone falls short](../heights/GLOBAL-SECTIONS.md#what-would-turn-this-into-a-height-argument)

**A derivative test.** [Including repeated derivatives](../jets/STEPANOV-JETS.md#an-exact-test-on-the-fixed-orbit) gives two measurements on the same sections. The rank change isolates first contacts, while the determinant counts full multiplicity. After dividing by the number of pairs of orders, the intrinsic single-point term at first contacts is bounded by $C_n$ uniformly in the number of derivatives, with equality in the limit. The missing estimate compares the other terms.

**A fixed-degree test.** Form the order $\mathbf Z[\sqrt[3]{6M_n}]$. By [the pure cubic calculation](../spectral/CUBIC-SPECTRUM.md), the log index in the maximal order is in $[E_n,3E_n/2]$. The cubic field itself can be constructed using only abscissas and a correction for old primes. Its discriminant has an exact expression as a positive weighted count of zeros. Controlling that count remains open.

**New comparisons.** [Counting fixed sets in a ramification filtration](../descent/FILTERED-MARK.md) recovers the excess after arbitrary finite base change. [Chains of interactions](INTERACTION-CHAINS.md) control a subset of large primes. [Cubic descent](../ranks/CUBIC-SECTORS.md) and [a calculation at exact ranks](../ranks/EXACT-SECTORS.md) give lower bounds for the distinct primes. These leave the full weighted upper bound open.

**Project derivation.** For the point above $3/128$ the differences between the logarithmic root discriminants of the point field, the torsion field and the normal closure tend to **zero in absolute value** on the specified support. This works for all ranks. The cost of imposing global conjugacy in place of separate local lifts is different. Up to an error tending to zero, it equals **half the logarithm of the size of a group of class group maps**. Those groups can be defined using only the curve and the primes of the rank, with a level chosen in advance.

The resulting class group estimate is open. By the [generator calculation](../marks/RANK-CERTIFICATES.md), resolving it would decide qualitative abc for all primitive positive triples $a+b=c$ with $abc=6u^3$.

**The integral trace test.** By [the division order calculation](../division/DIVISION-ORDER.md), $D_{\rm loc}$ is the log index of the trace of the ring of integers of the division point field away from 2 and 3. The excess is the log exponent of the quotient of that ring by the original division order. The exponent survives every intermediate division level. [Cyclic extensions](../division/CYCLIC-JUMP.md) disprove a uniform bound on the change of the wild inertia reading using the relative discriminant alone. At split primes [a Katz value](../coefficients/KATZ-VALUE.md) also gives the excess.

## A vanishing error at every rank

Write $E:y^2=x^3+576$, $P=(-15/4,183/8)$, $K=\mathbf Q(\zeta_3)$ and $\mathcal O=\mathbf Z[\zeta_3]$. At a prime $p\ge5$ the [first rank](DIVISION-DEPTH.md#an-exact-local-formula) $r_p$ is the order of the reduction of $P$ modulo the subgroup of order three. Write $k_p=v_p(\log_E P)-1$ in the frame $dx/(2y)$, $b_p=p$ if $p$ splits in $K$, and $b_p=p^2$ otherwise. Put
$$
 M=M_n=\prod_{r_p=n}p^{1+k_p},\quad W_n=\log M,\quad
 E_n=\sum_{r_p=n}k_p\log p,\quad
 C_n=\sum_{r_p=n}\frac{\log p}{b_p-1}.
$$
For $[M]Y=P$ use $L_M=\mathbf Q(Y)$, $F_M=K(E[M])$, $N_M=F_M(Y)$. Write $D$ for logarithmic root discriminant **restricted to primes dividing $M$**, and $D_{\rm loc}$ for the [minimum for separate logarithm lifts](../division/DIVISION-DISCRIMINANT.md). Then for each $\varepsilon>0$,
$$
 \boxed{\quad C_n\ll_\varepsilon n^{-1+\varepsilon},\qquad
 D(L_M)-D_{\rm loc}=E_n+O_\varepsilon(n^{-1+\varepsilon}).\quad} \tag{1}
$$
In fact, with $a=1+k_p$ in the sums, the [point calculation](../division/DIVISION-DISCRIMINANT.md) and [ramification theorem](../division/DISCRIMINANT-TOWER.md) give
$$
 \begin{aligned}
 D_{\rm loc}&=W_n-E_n,\\
 0\le W_n-D(L_M)&=\sum_{r_p=n}2(1-b_p^{-k_p})\frac{\log p}{b_p-1}\le2C_n,\\
 W_n-D(F_M)&=C_n,\\
 0\le D(N_M)-D(F_M)&=\sum_{r_p=n}2b_p^{-a}\log p\le2C_n,\\
 D(N_M)-D(L_M)&=\sum_{r_p=n}(1-2b_p^{-a})\frac{\log p}{b_p-1}
 \in[5C_n/7,C_n].
 \end{aligned} \tag{2}
$$
[Lean](../../formal/WeakBreak.lean) checks conductor arithmetic and weighted inequalities given the ramification inputs. The relative discriminant cost of $N_M/F_M$ here includes all primes since this extension is unramified outside $M$. Even a precise estimate of that relative cost could miss a large $E_n$.

**Proof of the bound on $C_n$.** For $p>n^4$ use $\sum\log p\le W_n=O(n^2)$ from the [ideal mass estimate](../ranks/IDEAL-MASS.md). This tail is $O(n^{-2})$. At inert primes $3n\mid p+1$, so even summing over all integers $p=3nj-1$ up to infinity costs $O(\log(2n)/n^2)$.

At a split prime let $I$ be the [annihilator ideal of the reduced quotient point](../ranks/CM-CUTOFF.md#the-division-ideal). Frobenius on the quotient over $\mathbf F_p$ is some $\pi\in\mathcal O$ of norm $p$ since it commutes with the split CM action. It fixes the quotient point. Hence $\pi-1\in I$, with $n\le NI\le n^2$. For each $I$, the number of possible $\pi$ with $p\le X$ is $O(X/NI)$ for $X\ge1$. Indeed write $\pi-1=\alpha z$ for $I=(\alpha)$. Then $0<|z|\le2\sqrt{X/NI}$ in the Eisenstein lattice. Excluding zero keeps the bound valid even for a tiny disk. Count on dyadic intervals up to $n^4$ and weight by $\log p/(p-1)$ to obtain
$$
 C_n^{\rm split}\ll n^{-2}+\log^2(2n)\sum_{I\in\mathcal I_n}\frac1{NI}
 \ll n^{-2}+\frac{\tau(n^2)\log^2(2n)}{n}.
$$
Here $\mathcal I_n$ denotes ideals of additive exponent $n$. Their count is at most $\tau(n^2)$ by [prime factorization](../ranks/IDEAL-MASS.md#how-many-new-primes-are-forced). This proves (1). If $n$ has no split prime factors then $NI\ge n^2/3$ and there are at most two such ideals, giving $C_n\ll n^{-2}\log^2(2n)$.

## How sharp is the exponent in the error?

The $n^{-1+\varepsilon}$ bound for the additional cost of taking the normal closure has the right power in a uniform estimate. In fact, put $\Delta_n=D(N_{M_n})-D(L_{M_n})$ using the support for that rank. Then
$$
 \tfrac12\log X-O(1)\le \sum_{n\le X}\Delta_n
 \le \log X+O(\log\log X).
$$
Thus $\Delta_n$ cannot be $o(1/n)$ at all ranks. This assertion concerns the step from the **point field to its normal closure**. The desired inequality concerns the step from independent local logarithms to the point field.

Indeed (2) implies $\sum_n|C_n-\Delta_n|<\infty$ by comparison with $\sum_p\log p/p^2$, since each prime has only one first rank. The inert contribution to $\sum_n C_n$ is likewise finite. For the lower bound use $r_p<p$ and Mertens' theorem for split primes,
$\sum_{p\le X,\ p\equiv1\bmod3}(\log p)/p=\tfrac12\log X+O(1)$, by partial summation from the prime number theorem in progressions.

For the upper bound it suffices to count split primes up to $X^2(\log X)^5$ by the same formula, provided the tail costs $O(1)$. Above $X^4$ the total weight $\sum_{n\le X}W_n\ll X^3$ suffices. In the remaining range write $I=hJ$ with $J$ primitive. By [Smith normal form](../ranks/CM-CUTOFF.md#the-division-ideal), $r_p=h\,NJ$ and $NI=h^2NJ$. Put $H=(\log X)^4$.

* For $h\le H$, the total available full weight is at most a constant times
  $\sum_{h\le H} h^2\sum_{NJ\le X/h} NJ\ll HX^2$, using the [height bound](../ranks/CM-CUTOFF.md#the-bound-includes-every-layer) and the $O(t)$ count of all ideals of norm at most $t$. Divide by the prime cutoff to get $O(1/\log X)$.
* For $h>H$, the lattice estimate in the proof of (1) gives total cost at most a constant times
  $\log^2 X\sum_{h>H}h^{-2}\sum_{NJ\le X/h}(NJ)^{-1}\ll\log^3 X/H$.

These are estimates on a single infinite orbit. The weights $1/(b_p-1)$ in $C_n$ are essential to them.

## A class group test independent of the division point

For a **single** prime $p\ge5$ and an integer $a\ge1$, define
$$
 F=K(E[p^a]),\qquad G=\operatorname{Gal}(F/K),\qquad
 \mathcal H(p,a)=\operatorname{Hom}_{G}(\operatorname{Cl}(F),E[p^a]).
$$
These are additive homomorphisms intertwining the actions on the ideal class group and the torsion points. There is **no rank restriction on the classes** used here. The test uses neither the field of a division point nor a quotient selected using reduction orders at other primes.

**Exact result for this curve.** For every $p\ge5$ and $a\ge1$,
$$
 \boxed{\quad \mathcal H(p,a)\ \simeq\ \mathcal O/p^{\min(k_p,a)}\mathcal O,\qquad
 \#\mathcal H(p,a)=p^{2\min(k_p,a)} .\quad} \tag{3}
$$
The $\mathcal O$-action on maps is on their target. In particular the repeated layers can be read from the torsion fields of the unmarked curve once we know that the mark generates at $p$. The level-one test detects whether there is any excess at $p$. Its size does not distinguish depth two from depth three.

Since $W_n=O(n^2)$ and $p\gg n$ by Hasse, $\max_{r_p=n} k_p\ll n^2/\log n$ for large $n$. Thus (1) becomes
$$
 D(L_{M_n})-D_{\rm loc}(M_n)
 =\frac12\sum_{r_p=n}\log\#\mathcal H(p,n^2)+O_\varepsilon(n^{-1+\varepsilon}). \tag{4}
$$
The sum alone is exactly $2E_n$ for sufficiently large $n$. The level $n^2$ is a convenient uniform cap. The degrees of the fields make the test computationally impractical for large primes.

For comparison, [the unramified subfield of the actual Kummer extension](../division/DISCRIMINANT-TOWER.md#the-global-inertia-quotient) has degree $\exp(2E_n)$ over $F_{M_n}$. That construction uses a single composite level with specified multiplicities and a chosen mark. Equation (3) rules out additional unrelated maps into this torsion representation at each individual prime power. At [composite levels](CROSS-RANK.md), extra maps occur already at rank 2. A [localization map](../division/COMPOSITE-SELMER.md) determines exactly how many survive. Over the rationals the [prime-power formula](../division/RATIONAL-LOCALIZATION.md) also explains why subtracting one unconditionally from the Selmer dimension would give a false bound at 181.

## Why the class group formula is exact

This specializes established Kummer theory and the proved low-conductor cases of BSD. For related results compare [Dainobu, §4](https://arxiv.org/pdf/2304.05035#page=3) on unramified points at prime powers, [De–Majumdar–Mondal, §3](https://arxiv.org/pdf/2412.13022#page=9) on the CM character at $j=0$, and [Prasad–Shekhar, §3](https://arxiv.org/pdf/1912.12928#page=6) on Selmer groups and class groups. We spell out the argument to specify the curve, all levels and the local condition at $p$. We make no priority claim.

**1. Descent to a strict local condition.** Put $A=E[p^a]$. The group $G$ is abelian by complex multiplication. It contains $-1$ by [formal inertia at $p$](../division/DISCRIMINANT-TOWER.md#the-local-affine-tower), using both places when $p$ splits. Thus restriction identifies
$$
 H^1(K,A)=\operatorname{Hom}_{\rm cont}(G_F,A)^G,
$$
where $G_F$ is the absolute Galois group of $F$. Indeed a central scalar $-1$ kills $H^1(G,A)$ and $H^2(G,A)$ because a central element acts trivially on cohomology and multiplication by two is invertible. Apply inflation-restriction. By the Hilbert class field theorem the subgroup $\mathcal H(p,a)$ corresponds exactly to maps unramified at all finite places of $F$.

At $v\mid p$ in $K$ such a map vanishes on the whole local group $G_{F_w}$, $w\mid v$. Its restriction factors through the residue Galois group on which conjugation by $G_{K_v}$ acts trivially. The image therefore lies in $E(K_v)[p^a]=0$. In fact the formal kernel over the unramified field is torsion free. At a split place the reduction order is prime to $p$ by the [local calculation](DIVISION-DEPTH.md#an-exact-local-formula). At an inert place the order over $\mathbf F_{p^2}$ is $(p+1)^2$ by trace zero.

The restriction on local $H^1$ is injective here. For the abelian decomposition group $D_v$, its prime-to-$p$ factor already has zero invariants on $A$. Otherwise the $p$-part acts on a nonzero invariant subgroup and fixes a nonzero element there, by orbit counting. Averaging over the prime-to-$p$ factor and applying inflation-restriction gives $H^1(D_v,A)=0$. Thus the descended class is **zero at every $v\mid p$**.

At a good $v\nmid p$ the torsion field is unramified. The condition is exactly unramifiedness downstairs. It equals the local Kummer condition, since division is étale and the reduction group modulo $p^a$ has the same size as the unramified cohomology $A/(\mathrm{Frob}_v-1)A$ by counting kernels. At $v\mid6$ the inertia image has order prime to $p$ by potential good reduction and the geometric automorphism bound (order dividing 24). Thus restriction on inertia $H^1$ is injective. Unramified cohomology downstairs is zero here. Inertia acts through a nonidentity CM unit at these bad places, and the difference of a nonidentity sixth root of unity from 1 has norm supported on 2 and 3. Indeed the finite inertia action after acquiring good reduction acts by automorphisms of the good special fiber commuting with CM, hence lies in $K$ by the centralizer of the quadratic field in the endomorphism algebra. The action is nontrivial by the criterion for good reduction. Indeed the discriminant of $y^2=x^3+9$ has valuations 4 and 14 over $K$ at the primes above 2 and 3, neither divisible by twelve. Consequently $E(K_v)[p^\infty]=0$ and multiplication by $p$ is bijective on this compact group with open pro-$2$ or pro-$3$ subgroup. Thus the local Kummer image is also zero.

These implications reverse. A class in the usual $p^a$-Selmer group whose localizations above $p$ vanish restricts to an everywhere unramified map. There are no real places. This proves the claimed identification with the kernel of localization at $p$ on the Selmer group.

**2. No hidden Tate–Shafarevich contribution.** The [calculation below](#checking-the-bsd-input) gives $\mathrm{Sh}(E/\mathbf Q)[p^\infty]=0$ for every $p\ge5$, writing $\mathrm{Sh}$ for the Tate–Shafarevich group. Over $K$ the conjugation-invariant part of the $p$-primary group still vanishes since restriction after corestriction acts by two on that part and preserves local triviality. Multiplication by $\sqrt{-3}=1+2\zeta_3$ exchanges the two eigenspaces and has square $-3$. Hence the whole $p$-primary group over $K$ vanishes. The same eigenspace argument on points, using [the generator $H$ with $P=2H$](../marks/RANK-CERTIFICATES.md#checking-the-generator), gives
$$
 E(K)\otimes\mathbf Z_p=(\mathcal O\otimes\mathbf Z_p)P .
$$
Here the plus part is generated over $\mathbf Z_p$ by $P$ and the minus part by $[\sqrt{-3}]P$. These elements are independent, and $1,\sqrt{-3}$ are a basis over $\mathbf Z_p$ at odd $p$.

**3. Localization.** By the Kummer sequence the full Selmer group is now $E(K)/p^aE(K)$. At each $v\mid p$, the local quotient is identified by the logarithm with $p\mathcal O_v/p^{a+1}\mathcal O_v$ since the reduction order is prime to $p$. The localization of $[\alpha]P$ has logarithm $\alpha\log_E(P)$, where the second factor has valuation $1+k_p$ at every such place. Thus the kernel of localization is precisely
$$
 p^{(a-k_p)_+}\mathcal O/p^a\mathcal O.
$$
This proves (3). In particular the image of the maps in (3) together generates exactly $E[p^{\min(a,k_p)}]$ inside the target by [Kummer surjectivity](../division/DIVISION-DISCRIMINANT.md#why-every-inverse-point-has-degree-m2).

**One line at split primes.** If $p=\pi\bar\pi$ splits, the same formula with $F=K(E[\pi^a])$ and target $E[\pi^a]$ gives $\mathcal O/\pi^{\min(k_p,a)}\mathcal O$, of size $p^{\min(k_p,a)}$. To see this directly, take the $\pi$-component in the Selmer argument. For $A=E[\pi^a]$ all invariant-vanishing arguments persist by restriction to the summand. The unramified condition for the smaller field therefore gives exactly the same zero localizations at both places above $p$ and the same Kummer condition elsewhere. No additional classes arise upon passage to the full field.

## Checking the BSD input

Scale to the minimal curve $y^2=x^3+9$. The [GP check](../../scripts/verify_unramified.gp) gives conductor 972, root number $-1$ and Tamagawa product 9. The torsion order is 3. Here are explicit bounds avoiding any rounding of a numerical analytic order of $\mathrm{Sh}$.

Write $c=2\pi/\sqrt{972}\in(0.2,0.21)$ and $E_1(t)=\int_t^\infty e^{-u}\,du/u$. The completed $L$-function has odd sign. Splitting the Mellin integral at the symmetry point gives
$$
 L'(E,1)=2\sum_{j\ge1}\frac{a_j}{j}E_1(cj).
$$
Indeed after rescaling the integral its two terms on $[1,\infty)$ have powers $t^{s-1}$ and $-t^{1-s}$. Differentiate at 1 and integrate the $\log t$ factor by parts. Through $j=12$ only $a_1=1$ and $a_7=-1$ are nonzero. By the Hasse bound and Euler factors $|a_j|\le\tau(j)\sqrt j\le 2j$. The absolute tail inside the sum is bounded by
$$
 \frac{10}{13}\frac{e^{-13/5}}{1-e^{-1/5}}<0.33 .
$$
The seventh term has absolute value below $0.026$, while
$\log(2)e^{-0.42}\le E_1(c)\le\log5+e^{-1}$. The lower bound uses the integral up to $2c$. Thus $0<L'(E,1)<4.7$, giving analytic rank one.

By [Creutz–Miller, Theorem 1.1](https://arxiv.org/pdf/1105.4018#page=2), full BSD holds here. In its height-pairing convention the regulator of the generator $h=(3,6)$ is $\lim_{j\to\infty}4^{-j}h_x([2^j]h)$. From $x([4]h)=497145/238144$ and the [duplication bound](../marks/RANK-CERTIFICATES.md#checking-the-generator) it is at least $(\log497145-\log(72)/3)/16>0.72$. The real period is
$$
 \Omega=\int_{-\sqrt[3]9}^\infty\frac{dx}{\sqrt{x^3+9}}\ \ge\ 1/2+1 .
$$
Use $[0,3]$ for the first term and $x^3+9\le4x^3/3$ on $[3,\infty)$ for the second. Since the Tamagawa product cancels the squared torsion order, BSD gives $\#\mathrm{Sh}(E/\mathbf Q)<4.7/(1.5\cdot0.72)<5$, as needed. Compare the [table for 972.b2](https://arxiv.org/pdf/2611.29641#page=33).

## Two checks at seven and a prediction at 181

[Run the PARI/GP calculation](../../scripts/verify_unramified.gp) with `gp -fq scripts/verify_unramified.gp`. Use $y^2=x^3+B$ and $\pi=2-\zeta_3$ of norm 7. A generator $T$ of the $\pi$-kernel satisfies $[2]T=[\zeta_3]T$. With $C=X(T)^3$, $z=Y(T)/X(T)$ the duplication law gives
$$
 C=B\frac{8+4\zeta_3}{1-4\zeta_3},\qquad
 z^6=\frac{(C+B)^3}{C^2}=\frac{81B(4-\zeta_3)}{112}.
$$
Conversely $z$ recovers $\zeta_3$, $X(T)=z^2 C/(C+B)$ and $Y(T)=zX(T)$. The script checks the point and its eigenvalue. The resulting field $F=K(E[\pi])$ has absolute degree 12 in both examples.

For $R$ with $X(R)=x$ and $u=X([2]R)$, the line through $[2]R$ and $-[\zeta_3]R$ gives
$$
 X([\pi]R)=\frac{9x^4(x-u)^2}{4(x^3+B)(u-\zeta_3 x)^2}-u-\zeta_3 x.
$$
Set this equal to the marked abscissa and clear denominators. Each root has a unique choice of ordinate mapping to the mark, since the other choice maps to its negative. We check irreducibility over $F$, rescale to monic integral equations and use `rnfdisc` for the relative **field** discriminant. The degree-seven extension is cyclic since the full kernel is rational over $F$.

| Curve coefficient $B$ | Mark | $k_7$ | Norm of relative discriminant |
| ---: | --- | ---: | ---: |
| 576 | $(-15/4,183/8)$ | 0 | $7^{12}$ |
| 2400 | $(1,49)$ | 1 | $1$ |

On the original curve `bnfcertify` verifies $\#\operatorname{Cl}(F)=3$, so there is no map to the group of order seven. The first norm agrees with the relative different exponent $2(7-1)$ at the single totally ramified place. On the auxiliary curve the unit discriminant proves directly that an unramified quotient of order seven exists by class field theory. We make no assertion about the entire class group or BSD on that auxiliary curve.

At $p=181$ on the **original** curve the [depth computation](DIVISION-DEPTH.md#an-exact-local-formula) gives $k_p=1$. Consequently at either split line $\pi$ above 181 the group of maps for $K(E[\pi^a])$ has order **181 for every $a\ge1$**. In particular the degree-360 field at the first level admits the indicated unramified cyclic extension. This is a theoretical prediction. We have no independent class number calculation at 181.

## What remains to bound

A [differential comparison](../foundations/DIAGONAL-FROBENIUS.md#how-much-does-one-inverse-branch-cost) recovers the same excess to within $O_\varepsilon(n^{-1+\varepsilon})$ as a sum of maximum costs over inverse Frobenius fibers. On a fiber at an exceptional prime, exactly one branch carries $k_p$ while every other branch costs $1/(b_p-1)$. Averaging these costs instead gives a sum bounded by $O(n)$ at every rank.

By (4) it is sufficient and necessary that
$$
 \sum_{r_p=n}\log\#\mathcal H(p,n^2)=o(n^2).
$$
A [two-stage test](../division/COMPOSITE-SELMER.md#removing-interactions-from-an-asymptotic-test) first finds the exceptional primes in one field of level at most the squared rank radical. On that support the half-logarithm of the full map count in a second field lies between $E_n$ and $2E_n$, including arbitrarily large primes and depths. This still requires a bound on the second group. The level-one part alone is twice the sum of $\log p$ over the exceptional primes in the rank. It could be large even if the higher levels added nothing. Conversely, bounding the number of nonzero groups at level one without controlling the primes and their subsequent levels could miss a large contribution. The [concentration bounds](../ranks/CM-RANK.md) restrict this second possibility at ranks with many split factors. The [odd-depth argument](../ranks/SPLIT-COUNT.md) excludes some patterns on prime multiples. The [layer estimates](LAYER-BOUNDS.md) bound all layers together when $p(1+k_p)$ has a power saving over $n^4$ at split primes or $n^3$ at inert primes. For sufficiently small radical the [residue class interpolation](../heights/CRT-DEPTH.md) also bounds every layer through a superpolynomial cutoff. The contribution outside these ranges is open.

A [fixed connection](../coefficients/ODD-DIGIT.md) now detects the first extra layer. [Its Taylor coefficients](../coefficients/RAW-COEFFICIENTS.md) recover all higher digits. At prime ranks each label has [distinct weight](../ranks/SECTOR-DEPTH.md) $\gg\log n\log\log n$. For $L=2\log n$ and $J=\log L$ the [full radical including returns](../ranks/ALL-SECTORS.md) satisfies $\log R_n\gg\min\{L^2/J,D_K(n)LJ\}$ where $D_K(n)$ counts ideal divisors of $(n)$ in the Eisenstein integers. [Spaced residues](../heights/SPACED-RESIDUES.md) give a leading coefficient of at least $6-o(1)$ on the $LJ$ scale, increasing to $9-o(1)$ for composites and [split prime indices](../ranks/SHARP-SECTORS.md). At density one of ranks [the small-prime estimate](ALL-LAYERS.md) includes arbitrarily high layers, and [a sign calculation](../ranks/INERT-SECTORS.md) detects odd depths at inert primes. [Products at general CM ideals](GENERAL-RECIPROCITY.md) give restrictions on their multiplicities. [The strongest count at exact rank](../ranks/NEAR-RANKS.md#proof-at-exact-rank) gives $\gg_\varepsilon Y(\log Y)^{2-\varepsilon}$ distinct logarithmic weight at each label outside $k_p=1$ over the ranks in $(Y/2,Y]$. [Testing any fixed finite list of moduli](../ranks/ALL-MODULI.md) also works, with possibly different primes for each test. The total weight has order $Y^3$. [Returning contacts](ODD-ORBIT.md) do not enter $E_n$.

There is a further [constraint between ranks](RANK-RECIPROCITY.md). For $p\ge7$, the depth $k_p$ at its original rank is recovered by weighted products at every rank $p^s$. At 181 all three labels independently recover the extra layer. The products have signed exponents. They still allow large individual depths. The separate [recognition theorem for one global mark](../marks/REDUCTION-HEIGHT.md) gives a [comparison across disjoint sets of primes](../marks/REDUCTION-HEIGHT.md#the-height-problem-on-two-disjoint-sets-of-primes). It recovers the height from primes at which the entire initial orbit misses the boundary. The lower bound on distinct contact primes remains open.
