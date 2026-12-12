# Can a lift descend through every intermediate field?

For the three semistable curves in the [nearest-lift experiment](QUADRATIC.md), write $J_K$ for the product of all primes of $K$ above 2, 3 and 5, each counted once. A permitted shift lies in a coset $m_*+J_K$, with $m_*$ rational. We can test differences of shifts because every normalized trace fixes $m_*$. For $M\subset F$ put

$$P_{F/M}(x)=\frac{1}{[F:M]}\operatorname{Tr}_{F/M}(x).$$

**Established input.** Field trace is transitive. In a Galois extension the normalized trace is the average over the automorphisms fixing the lower field. Ordinary inclusion carries $J_M$ into $J_F$, since a zero in the residue field downstairs remains a zero upstairs.

**Project derivation.** The [averaging criterion](RAMIFICATION.md#one-extra-condition-restores-the-minimum) preserves the nearest shifts relative to a chosen lower field. The following two examples test whether one can drop that choice. Both use exact field arithmetic. [Reproduce the calculations](../../scripts/check_towers.py) · [General criterion and maximal groups](DESCENT.md)

## A direct average misses two intermediate tests

Take $L=\mathbf Q(\sqrt5,\sqrt{13})$ and the integral difference of shifts

$$x=30\sqrt5\,\frac{1+\sqrt{13}}2=15(\sqrt5+\sqrt{65}).$$

The factor $(1+\sqrt{13})/2$ satisfies $T^2-T-3=0$, so $x\in30\mathcal O_L\subset J_L$. The two square roots change signs independently. Averaging $x$ over the subgroup fixing each field gives the following table.

| Field $M$ | $P_{L/M}(x)$ | In $J_M$? |
| --- | --- | --- |
| $\mathbf Q$ | $0$ | Yes |
| $\mathbf Q(\sqrt5)$ | $15\sqrt5$ | No, misses 2 |
| $\mathbf Q(\sqrt{13})$ | $0$ | Yes |
| $\mathbf Q(\sqrt{65})$ | $15\sqrt{65}$ | No, misses 2 |

Both nonzero entries are integral multiples of 3 and 5, but their squares are odd rational integers. They are units at every prime above 2. Thus checking only the average to $\mathbf Q$ admits an element that two quadratic subfields reject. Transitivity holds on all three routes to $\mathbf Q$, including those whose intermediate value fails the integral test. [Try all four averages](https://cole-dexter.github.io/absolute-shtuka/#research/fields?view=tower)

## The two conjugate cubics force a denominator of four

Let $\theta=\sqrt[3]{10}$ and $\zeta$ be a primitive cube root of unity. Put $K=\mathbf Q(\theta)$, $K'=\mathbf Q(\theta')$ with $\theta'=\zeta\theta$, and $F=\mathbf Q(\theta,\zeta)$. The cubic $T^3-10$ is Eisenstein at 2. Its splitting field has degree six since $K$ is real and $\zeta$ is nonreal. Over each cubic the nonidentity automorphism of $F$ interchanges the other two roots. Use the [same contact conditions as in the original cubic experiment](QUADRATIC.md#a-tame-cubic-that-changes-all-three).

The element $3\theta\in J_K$ averages to zero over $\mathbf Q$. Its reduction vanishes at 2 and 5 by $\theta^3=10$, and at 3 by the factor 3. After inclusion into $F$, the average to $K'$ is

$$P_{F/K'}(3\theta)=3(\theta+\zeta^2\theta)/2=-3\theta'/2.$$

This element has cube $-135/4$. An algebraic integer with rational cube has integer cube, so the intermediate value already fails integrality. Imposing the conditions from every subfield separately upstairs would therefore exclude the pullback of an allowed element downstairs.

**No full-rank repair by shrinking these lattices.** Suppose we choose additive subgroups $B_K\subseteq J_K$, $B_{K'}\subseteq J_{K'}$ and $B_F\subseteq J_F$. Require both cubic groups to map into $B_F$ by inclusion and $B_F$ to map back into each by normalized trace. Then $B_K\subseteq\mathbf Q$ and likewise for $K'$.

Indeed, write $y\in B_K$ as $y=q+u$ for $q=\operatorname{Tr}_{K/\mathbf Q}(y)/3$. The three conjugates $u,u',u''$ of the trace-zero part, indexed by the three embeddings, sum to zero. The round trip through $K'$ and back takes

$$q+u\longmapsto q+(u+u'')/2=q-u'/2\longmapsto q+u/4.$$

Both arrows are an inclusion into $F$ followed by a normalized trace. Iterating gives $q+4^{-n}u\in B_K$ for all $n$. If $u\ne0$ these distinct points converge in the space of archimedean embeddings of $K$, whereas $B_K$ lies in the discrete lattice $\mathcal O_K$. This proves the claim even if the chosen groups are proper subgroups of infinite index. It requires no invariance under an identification of the two conjugate fields.

The Lean calculation proves the factor $1/4$ and its iteration on the trace-zero coordinate line of the two transposition averages over a field of characteristic zero. The number-field identifications and discreteness argument above are paper proofs. [Formal calculation](../../formal/ConjugateAverages.lean)

The obstruction concerns a specific form of descent on **additive shifts**. It also holds after translating by any common rational origin. Other comparisons could use ordinary traces, maps on different objects, or a smaller class of fields. Whether the unpublished comparison has any such structure is open. The calculation gives no height bound.

## The nearest lifts in the normal closure

**Project derivation.** Over the sextic field $F$, each curve in the experiment has exactly three closest lifts. They form a single Galois orbit. With the real cube root $\theta$ and $i=0,1,2$, the complete lists are

| Curve | Closest shifts in $m_*+J_F$ |
| --- | --- |
| $E_0$ | $-2-\zeta^i\theta$ |
| $E_1$ | $-8-\zeta^i\theta$ |
| $E_2$ | $-2+\zeta^i\theta$ |

Each cubic subfield contains exactly one member of each orbit. Thus the set of closest lifts is Galois invariant but has no Galois-fixed element. All three field extensions from $\mathbf Q$ through a cubic to $F$ keep the normalized degree $\log 30$ in this example.

### The sextic integer ring and the contact ideal

Write $H=\mathbf Q(\zeta)$ and $\lambda=1-\zeta$. The primes 2 and 5 are inert in $H$, and $X^3-10$ is Eisenstein at each. They have $(e,f)=(3,2)$ in $F$. At 3, the polynomial $3s^3+3s^2+s-1$ has a simple root modulo 3. Hensel's lemma gives $s\in\mathbf Z_3$ for which $(1+3s)^3=10$. Hence $X^3-10$ splits in $H_\lambda$, and the prime of $H$ above 3 splits into three primes in $F$, each with absolute $(e,f)=(2,1)$. No other prime ramifies, by the discriminant of the power basis over $H$. These primes are tame, so their different exponents are $e-1$. In particular

$$D_F=-2^4\,3^3\,5^4=-270000,\qquad
J_F=(\theta\lambda),\qquad \mathrm N J_F=2^2\,3^3\,5^2=2700.$$

Indeed, $\theta$ has valuation one at the primes above 2 and 5, and $\lambda$ has valuation one at the primes above 3. This gives $|D_F|\mathrm N J_F=30^6$.

Put $e_i=(1+\zeta^i\theta+\zeta^{2i}\theta^2)/3$ for $i=0,1,2$. These are the three conjugates of the integral element $u$ from the [cubic computation](QUADRATIC.md#a-tame-cubic-that-changes-all-three). They form an $\mathcal O_H$-basis of $\mathcal O_F$. Indeed, the integer discriminant of $\mathcal O_H[\theta]$ is $(-3)^3\cdot2700^2$ by the tower formula. The change from the power basis to $(e_i)$ has determinant of absolute norm $1/27$ over $\mathbf Q$ by the three-by-three Vandermonde determinant. The resulting integer discriminant is $-270000$, equal to $D_F$. [Independent SageMath check of both integer rings and the sextic ideal](../../scripts/verify_tower.py)

### Excluding closer points

For a single curve put $t=m_*+\gamma_i$ and $x=|t|$, with the notation of [the original distance calculation](QUADRATIC.md#which-distance-is-being-minimized). We need $6.3<x<13$. The previous bounds suffice except for the lower bound on $E_0$. In the period formula, $\sqrt{3/128}<0.154$, so the first arithmetic and geometric means for $D_{\rm AGM}$ are below $0.577$ and $0.393$. Their next arithmetic mean is below $0.485$. Since $M\leq1$ and $\pi>3.14$, the compact-oval bound gives $\gamma<3/4+32MD_{\rm AGM}/\pi<5.7$.

By symmetry of $J_F$ minimize the squared distance from $x$ to $y=A+B\theta+C\theta^2\in J_F$, with $A,B,C\in H$. Restore signs by taking the shift $m_*-\operatorname{sgn}(t)y$. Averaging over the three rotations of $\theta$ cancels the cross terms, and complex conjugation leaves the resulting sum invariant. Thus the objective is

$$|x-A|^2+\theta^2|B|^2+\theta^4|C|^2.$$

The candidate $10-\theta=\theta(\theta^2-1)$ lies in $J_F$, since $\theta\equiv1$ at every prime above 3. Its cost is $(x-10)^2+\theta^2<21$. In $y=\theta\lambda\sum h_i e_i$ the three coefficients $A,B,C$ are respectively $10\lambda/3,\lambda/3,\lambda/3$ times $\sum\zeta^{2i}h_i,\sum h_i,\sum\zeta^i h_i$. These three sums are congruent modulo $\lambda$. If either $B$ or $C$ vanishes, $A\in10\mathcal O_H$ and both $B,C\in\mathcal O_H$, since $\lambda^2/3$ is a unit.

Write $A=10\lambda(a+b\zeta)/3$, with $a,b\in\mathbf Z$. Its real part is $5a$ and its imaginary part, up to sign, is $5(2b-a)/\sqrt3$. A nonreal $A$ with cost below 21 must therefore have $|2b-a|=1$, hence $a$ is odd and its real part is 5 or 15. Such $A$ cannot lie in $10\mathcal O_H$, whose nonreal elements have imaginary part of absolute value at least $5\sqrt3$. Consequently both $B$ and $C$ are nonzero, each of squared modulus at least $1/3$. The excess over the cost of $10-\theta$ is bounded below by

$$
\begin{cases}
10x-75+c,&\mathrm{Re}(A)=5,\\
125-10x+c,&\mathrm{Re}(A)=15,
\end{cases}
\qquad c=(25+\theta^4-2\theta^2)/3>12.
$$

The bound on $c$ follows by cubing $4.6<\theta^2<4.7$ to check the endpoints. Both excesses are positive for $6.3<x<13$.

A real $A$ must lie in $10\mathbf Z$. Only $A=10$ can have cost below 21. If $C\ne0$, its contribution alone beyond $(x-10)^2$ is at least $\theta^4/3>\theta^2$. Thus $C=0$ and $B\in\mathcal O_H$. Now $10+B\theta=\theta(\theta^2+B)$ lies in $J_F$ exactly when $B\equiv-1\bmod\lambda$. The smallest squared modulus in this class is one, attained precisely by $B=-1,-\zeta,-\zeta^2$. Restoring the signs of $t$ yields the three orbits in the table.

The independent SageMath enumeration finds 78 elements of $J_F$ in a coordinate box containing every candidate of cost at most 21 for some $x\in[6.3,13]$. The difference from the proposed minimum cost is affine in $x$. Exact real-algebraic comparisons at both endpoints give three ties throughout and a strictly positive gap for every other element of the box. [Reproduce the enumeration](../../scripts/verify_tower.py)

Taking *all* three minima preserves Galois symmetry. Even this set fails the normalized-trace requirement across intermediate fields. From a different cubic the average sends $\theta$ to $-\theta'/2$, whose cube is $-5/4$. Adding the integer constant of a closest shift or changing its sign still gives a nonintegral average.
