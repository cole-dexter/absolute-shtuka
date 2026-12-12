# Products at every rank and two tests for the multiplicities

**Unconditional project derivation.** We extend the [prime-power calculation](RANK-RECIPROCITY.md) in two directions. A quotient of boundary functions gives a signed Frobenius product at **every** CM ideal of rank greater than one. Its distance from 1 at 2 is explicit, including the possible correction from a smaller rank. A second product, evaluated in finite fields, forces many new split contacts of odd depth and many of depth prime to three.

More precisely, prescribe one of the three labels, and count rational split primes $p\le X$ at that label **at their first rank**. For every $\varepsilon>0$,
$$
 \boxed{\quad
 \#\{p:\ 2\nmid (1+k_p)\}\gg_\varepsilon
 \frac{\log X}{(\log\log X)^\varepsilon},
 \qquad
 \#\{p:\ 3\nmid(1+k_p)\}\gg_\varepsilon
 \frac{\log X}{(\log\log X)^\varepsilon}.
 \quad} \tag{1}
$$
There are many exact ranks at which both tests succeed at all three labels. The primes passing the two tests can differ. Even at a single label one could have depths 2 and 3 without any depth 1. This improves the [split-prime count](../ranks/SPLIT-COUNT.md) for moduli divisible by 2 or 3 but does not prove infinitude of elliptic non-Wieferich primes.

The argument uses standard formal groups, the prime number theorem for fixed ray classes, Bombieri–Vinogradov and the fundamental lemma of sieve theory. We make no priority claim. No part presupposes a definition of absolute shtukas.

[Using a split isogeny kernel instead of the ordinate](../ranks/NEAR-RANKS.md) extends the counting argument to ranks with inert factors. It improves (8) to $\gg_\varepsilon Y/(\log Y)^\varepsilon$ ranks with many witnesses at each label.

## Coordinates and conventions

Use $K=\mathbf Q(\zeta)$, $\zeta^2+\zeta+1=0$, $\mathcal O=\mathbf Z[\zeta]$, $\lambda=1-\zeta$. The rescaled curve and points are
$$
 E:y^2=x^3+9,\qquad H=(3,6),\quad
 P=2H=(-15/16,183/64),\quad T=(0,3),\quad B=\{O,T,-T\}.
$$
Multiplication by $\zeta$ sends $(x,y)$ to $(\zeta x,y)$. Its fixed subgroup is $B$. At a place $v\mid p\ge5$ put
$$
 I_v=\{a\in\mathcal O:[a]\bar P\in B\},\qquad
 r_p=\exp(\mathcal O/I_v),\qquad m_p=1+k_p=v_p(\ell_E P)
$$
using the logarithm for $dx/(2y)$. Thus $r_p$ is the first rank and $m_p$ is the normalized depth. Indeed $3r_p\mid\#E(\mathbf F_p)$ and the group order is prime to $p$ by Hasse and the rational three-torsion. In particular $r_p<p$. Whenever $[a]\bar P=S\in B$, the formal parameter of $[a]P-S$ has valuation $m_p+v(a)$, by the isometric logarithm at an unramified good place. The same formula holds with $P$ replaced by $H+dT$ since their logarithms differ by a unit factor.

Write $\alpha_v$ for the generator of $v$ acting as residue-cardinality Frobenius. At a split prime it has trace $p+1-\#E(\mathbf F_p)$ and zero differential modulo $v$. At an inert one it is $-p$. These [CM formulas](RANK-RECIPROCITY.md#points-labels-and-the-choice-of-frobenius) imply $\alpha_v\equiv1\pmod\lambda$ because it fixes $T$. Also $\alpha_v-1\in I_v$.

For an ideal $J$ prime to $\lambda$ write $b_J$ for a multiplicative generator. At odd primes normalize by $b_{\mathfrak l}\equiv1\bmod 2\lambda$, possible and unique since the six units map bijectively onto $(\mathcal O/2\lambda)^\times$. Use $b_{(2)}=-2$. All these generators act trivially on $B$. Write $\mu$ for ideal Möbius.

## An exact product at every nontrivial ideal

Let $I=(\lambda)^aJ\ne(1)$ with $\lambda\nmid J$, $A=\lambda^a b_J$ and $n=\exp(\mathcal O/I)$. Put
$$
 f=\frac{y-3}{y+3},\qquad
 F(I)=\prod_{D\mid J} f([\lambda^a b_D]P)^{\mu(J/D)}.
$$
The divisor of $f$ is $3[T]-3[-T]$. At a place with $I_v\mid I$ define $e_v=1,-1,0$ according as $[A]\bar P=T,-T,O$ respectively. Use the following set of old places
$$
 \mathcal C(I)=
 \{v\mid p\ge5:\ v^b\parallel J,\ b\ge1,\ I_v=I/v^b\}.
$$
Here $v$ in an ideal expression means the prime ideal. Then
$$
 \boxed{ F(I)=
    \prod_{I_v=I}\alpha_v^{3e_v m_p}
    \prod_{v\in\mathcal C(I)}\alpha_v^{3e_v}. } \tag{2}
$$
Only good places occur in these products. In particular the formula covers factors above both 2 and 3 in $I$.

**Good-place calculation.** A nonunit value requires $I_v\mid(\lambda)^a D$. If the $\lambda$-exponent of $I_v$ is below $a$, then the image in $B$ is $O$, giving valuation zero. Otherwise put $J_v=I_v/(\lambda)^a$. For $J_v\mid D\mid J$ the label is constant since $b_J/b_D$ fixes $B$. Thus the valuation contributed before inversion is $3e_v(m_p+v(b_D))$. This also follows directly from $(y-3)(y+3)=x^3$ and the unit differential in the coordinate $x$ at $\pm T$. The constant part survives only for $J_v=J$. Since $p\nmid r_p$, the ideal $J_v$ has no factor over $p$. The term $v(b_D)$ survives with coefficient one exactly when $J/J_v$ is a positive power of $v$. This proves the valuations in (2).

The set $\mathcal C(I)$ has size at most one. An old place over $p$ requires that $v$ be the only prime of $I$ above $p$, with $r_p=n/p^{v_p(n)}$. Since $p>r_p$, it must be over the largest rational prime factor of $n$.

**Bad places and units.** At 2 the point $P$ is formal of depth two, all CM multiples remain formal and every value of $f$ is $1\bmod 2$. At $\lambda$ the point $[\lambda]H$ is formal since $x([\lambda]H)=-7/(3\zeta)$. Thus for $a\ge1$ each value of $f$ is $1\bmod\lambda$. When $a=0$ we have $J\ne(1)$. We may rotate each $b_D$ by a cube root of unity to make it $1\bmod3$ without changing $y$. Then $[b_D]P-P$ has formal depth at least two at $\lambda$. For an integral point $R$ and formal $Z$ with parameter $z=-x(Z)/y(Z)$, the expansions
$$
 x(R+Z)=x(R)+2y(R)z+O(z^2),\qquad
 y(R+Z)=y(R)+3x(R)^2z+O(z^2)
$$
have integral coefficients by the chord law, which after clearing powers of $z$ inverts only a unit series. Since $x(P),y(P)+3,y(P)$ all have $\lambda$-valuation two, the identity $f=x^3/(y+3)^2$ gives $f([b_D]P)/f(P)\equiv1\bmod\lambda$. The constant cancels under Möbius inversion. Thus $F(I)$ is a unit at both bad places with residue 1. The right side of (2) has the same residues since $\mathbf F_4^\times$ has order three. These two residues determine the global unit.

### The exact digit at 2

Put $b=v_{(2)}(J)$. With the valuation over 2 normalized by $v_2(2)=1$ define
$$
 W(I)=7+3\max(b-1,0)+
       \sum_{\substack{\mathfrak l\mid J\\\mathfrak l\nmid2}}
            v_2(b_{\mathfrak l}^{\,3}-1).
$$
Then
$$
 \boxed{v_2(F(I)-1)=W(I).} \tag{3}
$$
If the old factor in (2) is nontrivial, its distance valuation from 1 is $v_2(b_v^3-1)<W(I)$, since $\alpha_v$ and $b_v$ differ by a cube root of unity. In that case the primitive product alone has exactly this smaller distance valuation. Otherwise the primitive product has valuation (3) after subtracting 1. In particular **every** such $I$ has a primitive place with $[A]\bar P\ne O$ and
$$
             v_2(m_p)+v_2(\alpha_v^3-1)\le W(I). \tag{4}
$$
Indeed raising a unit congruent to 1 modulo 2 to the power $\pm m_p$ increases the valuation of its difference from 1 by at least $v_2(m_p)$. If every factor failed (4), (3) and the old-factor calculation would be impossible. The label here is for $A$. Passing to $nP$ can merge the two finite labels into infinity when $\lambda\mid n/A$.

**Proof of (3).** In formal logarithm coordinate $t$ write
$$
 \log f(\exp_E t)=6t^3+\sum_{j>3,\ 3\mid j} c_j t^j,
 \qquad v_2(c_j)\ge1-(j-3).
$$
For details, the parameter of $\exp_E t$ has linear coefficient one and coefficient valuations at degree $j$ at least $-v_2(j!)\ge-(j-1)$ by iterating the integral invariant derivation in the formal disk. The series $1/y$ in the parameter is integral with leading term $-z^3$. After substitution its coefficients have valuations at least $-(j-3)$. Expand $\log(1-3/y)-\log(1+3/y)$ using only odd powers, each with a factor two. Invariance under $\zeta$ gives the indicated support. These series converge at $v_2(t)\ge2$.

Set $t=\lambda^a\ell_E(P)$ at 2, of valuation two. Passing from the log of $f$ to the log of $F$ multiplies its degree $j$ term by
$$
          \prod_{\mathfrak l^h\parallel J}
             b_{\mathfrak l}^{(h-1)j}(b_{\mathfrak l}^j-1).
$$
At $j=3$ this gives exactly $W(I)$ including $6t^3$. For all other terms the product's valuation cannot decrease, since $3\mid j$. Their original valuations are strictly greater than seven. Finally each factor of $F$ is already $1\bmod 4$, where the 2-adic logarithm preserves distance valuations. This proves (3).

The right side in (4) is typically small. Uniformly over ideals of exponent $n$ it is at most
$$
 7+3v_2(n)+2\sum_{\ell\mid n,\ \ell\ge5}v_2(\ell-\chi_K(\ell)),
$$
where $\chi_K$ is $1$ at split primes and $-1$ at inert primes. Take norms at split primes, using that cubing permutes the units modulo every power of two. At inert primes $b_{(\ell)}=-\ell$. The mean of this bound through $N$ is $O(\log\log(3N))$. Indeed for $u=2^j$ the harmonic sum of primes $\ell\equiv\pm1\bmod u$ through $u^2$ is $O(\log(2u)/u)$ by direct summation. Above $u^2$ it is $O(\log\log(3N)/\varphi(u))$ by Brun–Titchmarsh and partial summation. Sum over $j\ge1$. This bounds the 2-part of some depths, without bounding their odd part.

## A product testing one label

For the rest of the argument $I\ne(1)$ is prime to 6. For $d=0,1,-1$ put
$$
 H_d=H+dT=(3,6),(-2,-1),(6,-15)\ \text{respectively},\qquad
 Y_d(I)=\prod_{D\mid I} y([b_D]H_d)^{\mu(I/D)}.
$$
Consider only places with $[b_I]\bar P=[-2d]T$. There $[b_I]\bar H_d$ is two-torsion, possibly zero. Put $s_v=-3$ at zero and $s_v=1$ otherwise. Then, restricting both products to the selected label,
$$
 Y_d(I)=\pm
 \prod_{I_v=I}\alpha_v^{s_v m_p}
 \prod_{v\in\mathcal C(I)}\alpha_v^{s_v}. \tag{5}
$$
Indeed at good places $y$ has a triple pole at $O$ and a simple zero at each nonzero two-torsion point. These give the indicated orders by the formal logarithm after subtracting the corresponding torsion lift. The label and the distinction between zero and nonzero two-torsion stay fixed on all contributing divisors since the generators are $1\bmod 2\lambda$. The inversion is the same as in (2).

At 2, $[b_D]H_d-H_d$ is a formal multiple of $P$ of depth at least two, so the ordinates agree modulo 4 and their ratios are $1\bmod2$. At $\lambda$ the difference is formal. For $d=1$ the ordinate remains a unit, and otherwise the expansions used above give $v_\lambda(x)\ge2$ and hence $v_\lambda(y)=2$ from the equation. This cancels both bad places. On the right of (5), $\alpha_v^{s_v}\equiv1\bmod2$ even for $s_v=1$, since Frobenius then fixes a nonzero two-torsion point and $\mathcal O/2$ is a field. Thus only a sign remains. In any inert residue field $\mathbf F_{q^2}$ of odd characteristic both signs are squares and cubes.

An immediate test follows. Suppose $\mathcal C(I)$ is empty, $t=2$ or 3 and $Y_d(I)$ is a unit and a **non-$t$th power** at an inert $q\ge5$. Then there is a primitive place at this label with $t\nmid m_p$, provided no individual factor is above $q$. We will ensure this last proviso by requiring every $b_D$ to be invertible on the reduction at $q$. For $t=3$ the witness necessarily has $s_v=1$.

## Manufacturing the finite-field tests

We need a fixed auxiliary field where prime-ideal differences can be applied many times without killing a power-residue test. Here is the precise input.

**Auxiliary prime lemma.** Given $d$, $t\in\{2,3\}$ and any $M\ge3$, there are arbitrarily large inert primes $q=6r-1$ with $r$ prime to $42$, such that the following holds. Write $G=(\mathcal O/r)^\times$. For $u\in G$ take a lift $b\equiv1\bmod 2\lambda$. Define
$$
 g(u)=\log_t\big(y([b]\bar H_d)\big)\in\mathbf F_t
$$
where $\log_t$ denotes a surjective homomorphism $\mathbf F_{q^2}^{\times}\to\mathbf F_t$ with kernel the $t$th powers. There exists $c\in G$ of order having **no prime factor at most $M$** such that $g(c)\ne g(1)$.

To see that $g$ is defined, cubing permutes $\mathbf F_q$, so $\#E(\mathbf F_q)=q+1=6r$. The rational 3-primary subgroup is precisely $B$. Thus $b$ acts as identity on the 2- and 3-parts of $\bar H_d$ and is invertible on its other parts. The point stays away from two-torsion including $O$ and depends only on $u$. Its ordinate at $u=1$ is rational.

### Forcing a nonconstant value

Take $\gamma=-3-2\zeta=\zeta(1+3\zeta)$ of norm seven, normalized modulo $2\lambda$. For *every* positive integer $b$ put $Z=y([\gamma^b]H_d)$. In each row of the following table $Z$ has valuation one at the indicated place and zero at its conjugate.

| $d$ | rational prime $p_0$ | $\zeta\bmod v$ |
| ---: | ---: | ---: |
| 0 | 73 | $-9$ |
| 1 | 14109103 | $-2086090$ |
| $-1$ | 968311 | $429506$ |

For $b=1$ this is a small chord-law check, reproduced in the [script](../../scripts/verify_general_reciprocity.gp). In particular $I_v=(\gamma)$ because $[\gamma]\bar H_d$ is nonzero two-torsion while $\bar P\notin B$. More powers of $\gamma$ preserve the nonzero two-torsion and the parameter depth since $\gamma$ is prime to $2p_0$. At the conjugate place $I_{\bar v}=(\bar\gamma)$ never divides $(\gamma^b)$. This proves the table for all $b$.

Choose a large fixed integer $C$ as specified below and take
$$
                 b=\prod_{l\le M,\ l\ \mathrm{prime}} l^C .
$$
We require $q\equiv5\bmod72$ and one additional condition, imposed by a Dirichlet character depending on $Z$.

* For $t=2$, the rational norm $N_{K/\mathbf Q}Z$ has odd valuation at $p_0$. Require it to be a quadratic nonresidue modulo $q$. This makes $Z$ a nonsquare modulo the inert prime while a rational unit is a square.
* For $t=3$, $R=Z/\bar Z$ has valuation one at $v$. The extension $K(\sqrt[3]R)/K$ is cyclic cubic and ramified at $v$. It is abelian over $\mathbf Q$. Indeed complex conjugation inverts both a chosen cube root, of complex modulus one, and $\zeta$, so commutes with the order-three automorphism. By Kronecker–Weber there is a cubic Dirichlet character for the cubic subfield, ramified at $p_0$. Require its value at $q$ to be nontrivial. Frobenius over $K$ is the square of the rational Frobenius, hence still nontrivial in the cubic group. Thus $R$ is a noncube in $\mathbf F_{q^2}$ by Kummer theory. If $Z$ were a cube, $R$ would also be one. Every rational unit is a cube here since $3\nmid q-1$.

Exclude the finitely many primes of bad reduction of these values. In both cases the character is nontrivial at the local factor $p_0\ge73$. Consequently, among residue classes $q\equiv5\bmod72$ with $q\not\equiv0,-1\bmod l$ for all primes $l\ge5$ dividing the character conductor, an absolute positive fraction give the desired condition. Indeed vary just the class modulo $p_0$, where at most half the units are forbidden by the character and one more by $q\ne-1$. The prime-to-6 part of either conductor is squarefree, by the orders of the characters. The part over 2 and 3 divides 72.

### Keeping only large prime factors in the order

Here are the sieve details since the conductor in the preceding step can be very large. The lower bound constant must survive choosing $C$. Fix a sufficiently small absolute $\delta>0$, put $z=X^\delta$, and consider primes $X<q\le2X$ in the classes just described with $r=(q+1)/6$ having no prime divisor below $z$.

We use the classical Bombieri–Vinogradov theorem at moduli up to $X^{1/3}$ and the fundamental lemma of the combinatorial sieve in dimensions one and two. In the latter we use that at level $D=z^s$ with $s$ sufficiently large in fixed dimension, the sifted main term is bounded above and below by positive constant multiples of the initial mass times the product of surviving local densities. The error costs at most the sum of absolute remainders through $D$ using upper and lower weights of size at most one. The local dimension conditions below follow from Mertens' prime product. Standard references are Iwaniec–Kowalski, *Analytic Number Theory*, on sieves and Bombieri–Vinogradov, and Friedlander–Iwaniec, *Opera de Cribro*, on the fundamental lemma.

Write $L$ for 72 times the product of the primes $l\ge5$ dividing the character conductor. For each allowed class modulo $L$, a squarefree divisor $j$ of $r$ prime to $L$ imposes one reduced class modulo $Lj$, of relative density $1/\varphi(j)$. Sieve with $D=X^{1/4}$ and $\delta$ small enough for the lower bound. Since $L$ is fixed as $X\to\infty$, Bombieri–Vinogradov makes the total remainder $o_L(X/\log^2 X)$. The resulting lower bound after summing classes is
$$
 \gg
 \frac{X}{\log X}
 \prod_{\substack{l\mid L\\l\ge5}}\frac{l-2}{l-1}
 \prod_{\substack{5\le l<z\\l\nmid L}}
       \left(1-\frac1{l-1}\right)
 \gg \frac{X}{\log^2 X}.
$$
Products here and in the next paragraph are over primes. The two products complete each other once $z$ exceeds the largest conductor prime. In particular the constant is independent of $C,M,L$, although the threshold is not.

Discard $q$ for which some prime $R_0\mid r$ has $v_l(R_0^2-1)>C$ at a prime $l\le M$. This implies $R_0\equiv\pm1\bmod l^C$, also at 2 since just one of $R_0\pm1$ has valuation one. Write $r=uR_0$, so $u\le X/z$ is itself $z$-rough. For fixed $u$ and one of the two progressions, the number of candidates with both $R_0$ and $6uR_0-1$ prime is
$$
                         \ll_\delta \frac{X}{u l^C\log^2 X}.
$$
Indeed parameterize the progression by consecutive integers in an interval of length $\asymp X/(u l^C)$. Sieve by primes below $X^{\delta/s_0}$ for a sufficiently large absolute $s_0$ at level $X^{\delta/2}$. The two linear forms exclude two distinct classes at every such prime other than $2,3,l$, since all prime factors of $u$ are at least $z$. Omit these three primes at bounded cost. The remainder is $O(\sum_{j\le X^{\delta/2}}2^{\omega(j)})=O(X^{\delta/2}\log X)$, absorbed for fixed $l^C$ as $X\to\infty$. This proves the displayed bound with a uniform constant.

The sum of $1/u$ over these rough integers is $O_\delta(1)$ by the Euler product over $z\le p\le X$. Thus the total discarded is
$$
          \ll_\delta \frac{X}{\log^2 X}\sum_{l\le M}l^{-C}.
$$
Choose $C$ large enough that even the sum over all primes makes this smaller than half the lower bound. This is legitimate by its uniform constant.

For a surviving $q$, every prime $R_0\mid r$ exceeds $M$ and 7 for large $X$. The exponent of $(\mathcal O/R_0^a)^\times$ divides $(R_0^2-1)R_0^{a-1}$ by reduction and the binomial theorem. Taking the least common multiple over the factors of $r$ shows that $c=\gamma^b\bmod r$ has order prime to every $l\le M$. The prescribed character gives $g(c)\ne g(1)$. This proves the auxiliary prime lemma. Repeating with larger $X$ allows any fixed number of such $r$ to be pairwise coprime.

## Differences that survive many factors

Use the auxiliary lemma once for each of the six pairs $(d,t)$, choosing pairwise coprime $r$. Consider one pair. On functions on $G$ write $T_w g(u)=g(wu)$. Over $\overline{\mathbf F}_t$ decompose under the prime-to-$t$ subgroup of $G$ into character spaces. This is possible by averaging, and all translations commute with this decomposition. Since $c$ has order prime to $t$ and $g(c)\ne g(1)$, some nonzero component has character $\chi$ with $\chi(c)\ne1$. Extend $\chi$ trivially on the $t$-part. Its order is greater than $M$. Whenever $\chi(w)\ne1$, $T_w-1$ is invertible on this component, since the $t$-part acts unipotently.

Call an odd prime ideal $\mathfrak l$ away from 3 and all six moduli admissible if $\chi(b_{\mathfrak l})\ne1$ for each of the six chosen characters. For each squarefree product $J$ of admissible primes the function
$$
                 g_J=\prod_{\mathfrak l\mid J}(T_{b_{\mathfrak l}}-1)g
$$
still has a nonconstant component. Pick $w\in G$ with $g_J(w)\ne g_J(1)$, independently for each pair. By the Chinese remainder theorem one can prescribe the six values $w$ as the residues of the generator of one further prime ideal $\mathfrak l_*$. For $I=J\mathfrak l_*$ with $\mathfrak l_*\nmid J$, expansion gives
$$
             \log_t(Y_d(I)\bmod q)=g_J(w)-g_J(1)\ne0. \tag{6}
$$
Every individual ordinate is a unit at its test prime by construction. For $\mathcal C(I)=\varnothing$, (5) now gives both required witnesses for each $d$.

## How many exact ranks pass the tests?

We give the counting argument, including the cost of excluding old places. Fix $\varepsilon>0$ and choose $M$ with $6/M<\varepsilon$. Restrict $J$ to prime ideals over split rational primes and allow at most one of the two orientations at each prime. The prime ideal theorem in fixed ray classes applies to the generators $b_{\mathfrak l}$. In fact, since $\mathcal O$ is principal and reduction on units modulo $2\lambda$ is bijective, the ray class group for $2\lambda\prod r$ identifies by normalized generators with $\prod (\mathcal O/r)^\times$. Prime ideals of degree two contribute $O(\sqrt x)$ through norm $x$. Hence the admissible degree-one primes have relative density $\theta\ge1-6/M$ by the union bound. For fixed moduli their harmonic sum through norm $x$ is $\theta\log\log x+O(1)$ by the prime ideal theorem with its fixed-field error term.

Take $NJ\le Y^{1/3}$. For each such $J$, impose the residues for (6) and choose $\mathfrak l_*$ of rational prime norm $\ell$ in
$$
                      \frac{Y}{2NJ}<\ell\le\frac{Y}{NJ}.
$$
There are $\gg Y/(NJ\log Y)$ choices uniformly, since the ray classes are a fixed finite list. The only possible old place is $\mathfrak l_*$ and would require $I_{\mathfrak l_*}=J$. But
$$
                     \sum_{I_v=J}\log Nv\ll NJ
$$
by the pole height of $[b_J]\phi(P)$ for $\phi:E\to E/B$, or the [ideal mass bound](../ranks/IDEAL-MASS.md). This removes only $O(NJ/\log Y)$ choices, a negligible fraction uniformly. Each resulting ideal $I$ has additive exponent $n=NI\in(Y/2,Y]$, squarefree with all factors split. In particular $n\equiv1\bmod3$, and $[n]\bar P=[-2d]T$ is the prescribed rational label. Indeed $n/b_I=\bar b_I\equiv1\bmod\lambda$. All witness primes split since $I$ is not conjugation-stable. Each rational prime represents at most two ideals. The largest factor recovers $\mathfrak l_*$ uniquely.

For clarity, for $z_0=1$ or $1/2$ we have
$$
        \sum_{NJ\le Y^{1/3}}\frac{z_0^{\omega(J)}}{NJ}
             \gg (\log Y)^{z_0\theta} \tag{7}
$$
over the allowed $J$, where $\omega(J)$ counts prime factors. Take the product over split rational primes $l\le Y^\eta$ of $1+z_0 a_l/l$, where $a_l\in\{0,1,2\}$ counts admissible orientations. Its size is $\asymp_\eta(\log Y)^{z_0\theta}$ by the harmonic sum. In the corresponding probability distribution the mean of $\log NJ$ is at most $2\sum_{l\le Y^\eta}(\log l)/l\le 2\eta\log Y+O(1)$. For small fixed $\eta$, at least half the weight has $NJ\le Y^{1/3}$. This proves (7).

Summing the choices of $\mathfrak l_*$ with $z_0=1$ gives $\gg_\varepsilon Y/(\log Y)^\varepsilon$ successful **ideals**. Every witness prime has $\log p\le C_0 NI$ by the same pole bound. Taking $Y=(\log X)/C_0$ proves (1). With $z_0=1/2$, each rational rank contributes at most two to the weighted count because there are at most $2^{1+\omega(J)}$ orientations. Therefore
$$
 \boxed{\#\{Y/2<n\le Y:\ \text{both tests pass at all three labels of rank }n\}
       \gg_\varepsilon \frac{Y}{(\log Y)^{1/2+\varepsilon}}.} \tag{8}
$$

**Relation to the height problem.** The witnesses here are new at their rank. For each label and each $t\in\{2,3\}$ they give
$$
 \sum_{Y/2<n\le Y}
     \sum_{\substack{r_p=n,\ p\ \mathrm{split}\\
             \mathrm{specified\ label},\ t\nmid m_p}}\log p
          \gg_\varepsilon Y(\log Y)^{1-\varepsilon},
$$
since $p>n$. For $t=2$ this is weight outside the stratum $k_p=1$. The full weight over these ranks has order $Y^3$. The two residue tests give no matching lower bound for distinct-prime weight and no estimate $E_n=o(n^2)$ for the [total excess](FIXED-ORBIT.md#what-remains-to-bound).

## Reproducing finite cases

Run `gp -fq scripts/verify_general_reciprocity.gp`. The [script](../../scripts/verify_general_reciprocity.gp) checks small signed products and the correction from rank 7 at a place above 13. It also checks the three seed valuations at exponents 1, 2 and 3. The argument above propagates them to all powers.

At rank $91=7\cdot13$ take $I=(\gamma)(-1-4\zeta)$. There is no old correction in this orientation. The script tests (6) directly with exponent 144 in place of the large sieve exponent. It checks that the corresponding $c$ has order prime to six. It also verifies the following witnesses separately by rational point multiplication.

| $[91]\bar P$ | auxiliary $q$ for $t=2$ | auxiliary $q$ for $t=3$ | primitive split $p$ | $m_p$ |
| --- | ---: | ---: | ---: | ---: |
| $O$ | 401 | 257 | 9847003 | 1 |
| $T$ | 257 | 173 | 3181 | 1 |
| $-T$ | 401 | 173 | 2744692394029 | 1 |

These computations test the algebraic identities. The asymptotic bounds use the proofs above.
