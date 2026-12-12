# Inert contact primes from real signs

**Project derivation for independent review.** At a positive proportion of prime ranks, all six sets in [the half-rank calculation](ALL-SECTORS.md#separating-the-two-possible-ranks-of-the-half) contain inert primes of odd depth. We detect them by combining a real sign with a residue modulo three. This complements the [tests for split primes](NEAR-RANKS.md). The proof uses classical estimates on elliptic logarithms and prime exponential sums. It requires no assumption about abc or Wieferich primes.

## Results

Use $E:y^2=x^3+9$, $H=(3,6)$, $P=[2]H$, $T=(0,3)$, and $B_0=\{O,T,-T\}$. Denote the map to the triple by $f=(1-y/3)/2$. At $p\ge5$ write $r_p(M)$ for the order of $\bar M$ modulo $B_0$ and $m_p=v_p(\ell_E(P))=1+k_p$ for the [normalized first depth](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). The logarithm is for $dx/(2y)$, and replacing $P$ by $H$ leaves the valuation unchanged.

For $n$ prime to 6 the six sectors at exact rank $r_p(P)=n$ are indexed by
$$
         r_p(H)\in\{n,2n\},\qquad [n]\bar P\in B_0.
$$
In each sector ask whether the sum of $m_p$ over the **inert** primes $p\equiv2\bmod3$ is odd. A positive test guarantees at least one such prime of odd $m_p$. A negative test in this sense does not rule out such primes.

1. Among prime ranks $\ell$, the relative density with **all six sums odd** is $1/12$. The relative density with at least one odd is $11/12$. Both assertions hold even within either prime progression modulo 6. Thus at the former ranks each label has two different inert witnesses, one in each half-rank. The densities are for the parities of sums.
2. For every sufficiently large $Y$, the number of distinct ranks $Y/2<n\le Y$ with at least four odd sums, including one at **every label**, is
$$
                     \gg \frac{Y}{(\log\log Y)^3}                 \tag{1}
$$
One can instead require both sums odd at any one prescribed label, with the same lower bound. Along an unbounded sequence of $Y$ these lower bounds improve to $\gg Y$.

For example, at each specified label the number of distinct inert $p\le X$ of odd $m_p$, counted by their first contacts, is
$$
           \gg\frac{\sqrt{\log X}}{(\log\log\log X)^3}
$$
for large $X$, and $\gg\sqrt{\log X}$ along an unbounded sequence. Indeed $\log p\le Cn^2$ by the height of $f([n]P)$, so take $Y=\sqrt{\log X/C}$. A prime determines its first rank. Similarly (1) gives $\gg Y\log Y/(\log\log Y)^3$ in distinct inert logarithmic weight per label in that interval, since $p>n$ by Hasse and $3n\mid\#E(\mathbf F_p)$.

These conclusions allow every witness to have $m_p\ge3$. The logarithmic lower bound is far below the full mass of order $Y^3$ in that interval. We have no estimate here for the frequency of $m_p=1$.

## Two integers per label

Set
$$
 Q_0=H=(3,6),\qquad Q_1=H+T=(-2,-1),\qquad Q_2=H-T=(6,-15).
$$
For $k=0,1,2$, write $Q=Q_k$ and $[d]Q=(x_d,y_d)$. For positive $d$ prime to 30 let
$$
           B_d=\sqrt{\operatorname{den}(x_d)},\qquad
           C_d=\frac{|y_d|B_d^3}{|y(Q)|}.
$$
The denominator is positive in lowest terms and is a square by the curve equation. We suppress $k$ in both integers. The bad-place calculation below shows that neither integer has factors 2 or 3.

At $p\ge5$ the factors of $B_d$ occur precisely at $[d]\bar Q=O$. Those of $|y_d|B_d^3$ occur at $[d]\bar Q$ a nonzero two-torsion point. In either case the valuation in the corresponding integer is $m_p+v_p(d)$. Indeed the pole order of $x$ at $O$ is two and $y$ is a simple parameter up to a unit at every nonzero two-torsion point. Subtract the torsion lift and use the isometric formal logarithm. This is valid because $\ell_E(Q)=\ell_E(H)$. At $p=5$ the only starting ordinate divisible by 5 is $y(Q_2)$, of valuation one. That point reduces to order two, and $5\nmid d$, so dividing by $|y(Q_2)|$ cancels its factor exactly. This proves integrality away from 2 and 3.

Since $3\nmid2d$, in both cases the order of $\bar Q$ is prime to three and is therefore $r_p(H)$. More explicitly the first case has order dividing $d$ and the second has order $2s$ with $s\mid d$, because $d$ is odd. Conversely at exact rank $n$ of $P$ the label
$$
                         [n]\bar P=[-2nk]T                         \tag{2}
$$
is equivalent to $[2n]\bar Q=O$. The order of $\bar Q$ is then $r_p(H)=n$ or $2n$. As $k$ varies (2) gives the three labels.

At a prime $\ell>5$, no prime $p\ge5$ has $r_p(H)=1$ since $x(H)=3$, and the order-two contribution was cancelled in $C_\ell$. Also $p>r_p(H)$ by Hasse. Thus $B_\ell,C_\ell$ are exactly the two products of $p^{m_p}$ at the label (2), for half-ranks $\ell,2\ell$ respectively.

## Normalization and signs

Let $\psi_d$ be the usual division polynomial, with leading term $d x^{(d^2-1)/2}$ for odd $d$. The following congruences use ordinary rational signs, with $-1$ viewed modulo three.
$$
 \boxed{\begin{aligned}
 B_d&\equiv d\,\operatorname{sgn}\psi_d(Q),\\
 C_d&\equiv \operatorname{sgn}(y(Q)y_d)\,\operatorname{sgn}\psi_d(Q)
 \end{aligned}\pmod3.}                                             \tag{3}
$$

At good primes $\operatorname{ord}_p\psi_d(Q)=\operatorname{ord}_p B_d$ even when $p\mid d$. To see the normalization, on the good integral model the divisor of $\psi_d$ is $[d]^*[O]-d^2[O]$. The generic-fiber identity could only differ by a multiple of the irreducible special fiber. Near $O$ take $z=-x/y$. The quotient $z^{d^2}\psi_d/[d]^*z$ then has only this possible vertical divisor locally, and its value along $O$ is $d/d=1$ by the leading terms over the fraction field. Hence the multiple is zero. Pull back at the integral affine point $Q$.

Here are the calculations at 2 and 3. We use the odd division polynomial's scaling law $\psi_d(Q)=u^{d^2-1}\psi'_d(Q')$ under $x=u^2X$, $y=u^3Y+\text{constant}$. It follows from its divisor and leading coefficient. Translations of $x$ also preserve the polynomial after substitution. These polynomial identities specialize to singular fibers. On the cusp $Y^2=X^3$ the odd division polynomial is $dX^{(d^2-1)/2}$ by homogeneity, and the smooth group is additive with parameter $-X/Y$.

* At 3, $Q_1$ reduces to a smooth point with $x=1$ on the cusp. For $Q_0,Q_2$ use $u^3=3$ and $y=3Y$. The new equation $Y^2=X^3+1$ reduces to $Y^2=(X+1)^3$, with $X+1=1$ at both points. In all cases the smooth reduction of $[d]Q$ in the indicated coordinates is the reduction of $Q$ or $-Q$ according to $d\bmod3$. This follows from the additive group law, also obtained by specializing the multiplication formulas since the division polynomial is a unit. Hence $x_d$ is integral at 3, $y_d/y(Q)$ is a unit congruent to $d\bmod3$, and
$$
   3^{-f}\psi_d(Q)\equiv d\bmod3,\qquad
   f=\begin{cases}0&k=1,\\(d^2-1)/3&k=0,2.\end{cases}
$$
The computation after scaling is a residue-field equality for a rational 3-adic unit.
* At 2, $Q_0$ has $x=1$ on the cusp after shifting $y$ by one. Its reduction has order two, so $x_d$ is a unit and $\psi_d(Q_0)$ is odd. Also $v_2(y_d)=1$. Indeed $x([2]H)=-15/16$, and odd multiplication preserves its formal depth two. The duplication formula $x([2d]H)=9x_d^4/(4y_d^2)-2x_d$ now gives the assertion.
* At 2 for $Q_1,Q_2$ take $u^3=2$ and $y=2Y+3$. The new equation $Y^2+3Y=X^3$ has good reduction. Both points reduce at $X=0$ to nonzero points of order three, so their $d$-multiples stay affine and the transformed division polynomial is a unit. Thus $x_d$ is integral, $y_d$ is odd and $v_2(\psi_d(Q))=(d^2-1)/3$.

Consequently $B_d=|\psi_d(Q)|/(2^e3^f)$ with $e=0$ or $(d^2-1)/3$, always even. Both $B_d$ and $C_d$ are units at 2 and 3. The first congruence of (3) follows from $2^e\equiv1\bmod3$. The second follows from $y_d/y(Q)\equiv d\bmod3$ and the definition of $C_d$.

### The twelve intervals

Parametrize the connected group $E(\mathbf R)$ by $\mathbf R/\mathbf Z$ using the real elliptic logarithm divided by the positive real period, with $O$ at zero and $y<0$ on $(0,1/2)$. Then $T$ has parameter $2/3$. Write $t$ for the parameter of $H$ in this note. It is irrational since $H$ is nontorsion. We have $2/3<t<5/6$ since $H$ has positive ordinate and larger abscissa than $T$, and $H+T$ has negative ordinate. Thus $Q_k$ has representative $t_k=t-k/3$.

For odd $d$, the sign of $\psi_d(Q_k)$ is $(-1)^{\lfloor d t_k\rfloor}$. Indeed it starts positive at $0^+$, with simple zeros exactly at the nonzero real $d$-torsion parameters $j/d$. Also $\operatorname{sgn}(y_d)$ is negative if $\{d t_k\}<1/2$ and positive otherwise. Writing $s_k=\operatorname{sgn}y(Q_k)$, (3) becomes
$$
 B_d\equiv d\,(-1)^{\lfloor d t_k\rfloor},\qquad
 C_d\equiv -s_k\,(-1)^{\lfloor d t_k+1/2\rfloor}\pmod3.               \tag{4}
$$

For $d=\ell>5$ prime, a residue $-1$ is precisely odd total inert depth in its sector, since split primes are $1\bmod3$. For $a=\ell\bmod6$ and $x=\ell t\bmod2$ in $[0,2)$ use $x-ak/3$ in place of $\ell t_k$ in the sign functions. Counting the six residues equal to $-1$ gives the table below, with column $i$ for $i/6<x<(i+1)/6$.

| $a$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 4 | 3 | 2 | 1 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 5 |
| 5 | 5 | 6 | 5 | 4 | 3 | 2 | 1 | 0 | 1 | 2 | 3 | 4 |

By Vinogradov's theorem the parameters $\ell t\bmod2$ are uniformly distributed on this circle in either progression. Indeed the fixed congruence restriction expands into six additive characters and each nonzero Fourier mode still has irrational frequency. The prime number theorem in progressions supplies the normalization. The table proves the first assertion.

## Extracting the primitive signs at a multiple of a prime

For $n=m\ell$ take $(m,30)=1$ and $\ell>5$ prime with $\ell>m$. For either sequence $A_d=B_d$ or $C_d$ use the positive rational product
$$
               A_n^*=\prod_{d\mid n} A_d^{\mu(n/d)}
                    =\prod_{d\mid m}(A_{d\ell}/A_d)^{\mu(m/d)} .
$$
At $p\nmid 6n$ the valuations are exactly $m_p$ in the specified sector and zero elsewhere. This follows by inversion of the order conditions above. In the $C$ case an order $2s$ contributes whenever $s\mid d$, and the constant removed at $d=1$ cancels. At $p\mid m$ the valuations at $d\ell$ and $d$ agree. In fact $r_p(H)<p<\ell$, and if $\bar Q$ has order dividing $2d\ell$ that order is prime to 3, equals $r_p(H)$ and has no factor $\ell$. The depth correction $v_p(d)$ does not change.

Exclude primes $\ell$ with $r_\ell(H)\mid 2m$. There are $O(m^2)$ such primes since they divide the triple for $f([2m]H)$ of log height $O(m^2)$. For every remaining $\ell$, the prime $\ell$ contributes no valuation either, as $r_\ell(H)<\ell$. Thus both primitive products consist exactly of the intended primes to their powers $m_p$.

Fix $a=\ell\bmod6$ and consider the signs of these six products modulo 3 as functions of $x=\ell t\bmod2$. By (4), up to fixed signs depending only on $m,a,k$, they are
$$
       \prod_{\substack{d\mid m\\ \mu(m/d)\ne0}}
              (-1)^{\lfloor d(x-ak/3)+b/2\rfloor},
          \qquad k=0,1,2,\quad b=0,1,                                \tag{5}
$$
where $b=0$ denotes $B$ and $b=1$ denotes $C$. Reciprocal signs are equal to the signs themselves.

### Counting the flips

Divide $[0,2)$ into $12m$ intervals of length $1/(6m)$. At $x=j/(6m)$ exactly one of the six $d=m$ functions has a boundary, specified by
$$
                  j\equiv 2mak-3mb\bmod6 .
$$
The six classes are distinct and each pair for one label differs by three. Every boundary of a smaller $d$ coincides with a boundary of the same $m$ function, since $m/d$ is odd. At a boundary of that function, a divisor $d=m/e$ also has a boundary precisely when $e\mid j$, by $(e,6)=1$ and $e$ odd. Thus the number of factors changing sign is the number of squarefree divisors of $\gcd(j,m)$. The product flips exactly when $\gcd(j,m)=1$.

Suppose $\varphi(m)/m\ge23/24$. Group the intervals into $m$ consecutive blocks of twelve. At most $12(m-\varphi(m))\le m/2$ blocks lose a flip at an internal boundary. In every remaining block the sequence of six bits indicating negative residues flips in a fixed cyclic order, with partners three positions apart. In the twelve successive states each pair takes all four values three times. At least two states have at least four negative residues and meet every pair. For reproducibility, the following finite enumeration proves the last assertion. Number the positions in flip order, starting with the first internal boundary.

~~~python
from collections import Counter
from itertools import product

counts = Counter()
for initial in product((0, 1), repeat=6):
    bits = list(initial)
    successes = 0
    for i in range(12):
        hits_all = all(bits[j] or bits[j+3] for j in range(3))
        successes += int(hits_all and sum(bits) >= 4)
        bits[i % 6] ^= 1
    counts[successes] += 1
~~~

The counts for two, three and five successes are $12,28,24$ respectively. Hence at least $1/12$ of the circle satisfies the four-sector assertion. At least $1/8$ satisfies the two-sector assertion for a prescribed label, which determines $k$ by (2) for each fixed $m,a$.

## Uniformity as the multiplier grows

We give the quantitative details since ordinary equidistribution for each fixed multiplier would not suffice for (1). Write
$$
           M=\exp\!\left(c\frac{\log Y}{(\log\log Y)^3}\right)
$$
with a sufficiently small absolute $c>0$. For each $m\le M$, put $X=Y/m$. In either class $a=1,5$ the discrepancy of $\ell t\bmod2$ over primes $X/2<\ell\le X$, $\ell\equiv a\bmod6$, is $O(M^{-2})$. Discrepancy here means the maximum absolute difference of empirical and normalized length measures on one interval.

First, writing $\|\,\cdot\,\|$ for distance to the nearest integer, we have
$$
              \|ut\|\ge
        \exp(-C\log(2u)(\log\log(4u))^3)\qquad(u\in\mathbf Z_{\ge1}). \tag{6}
$$
Apply [S. David, Théorème 2.1, p. 10](https://www.numdam.org/item/MSMF_1995_2_62__1_0.pdf#page=11) with two copies of the fixed curve in the $4x^3-g_2x-g_3$ convention. The two fixed logarithms are $t\Omega$ and the real period $\Omega$ itself, allowed as a pole in that theorem. Take coefficients $u,-\operatorname{round}(ut)$ and constant coefficient zero. The form is nonzero, and the parameter $E$ there can be fixed at $\exp(1)$ with both $V_i$ fixed sufficiently large. Take $\log B\asymp\log(2u)$ to dominate the coefficient heights. The power $k+1$ in that theorem is three. Dividing by the fixed period gives (6).

For each $1\le h\le M^3$ and $0\le j<6$ put $\theta=ht/2+j/6$. Dirichlet approximation gives a reduced $b/q$ with $q\le\sqrt X$, $|q\theta-b|\le 2/\sqrt X$ and $|\theta-b/q|\le 1/q^2$. Then $q>M^{12}$. Otherwise $\|3qht\|\le12/\sqrt X$, contradicting (6) with $u\le3M^{15}$ once $c$ is small enough. For instance its lower bound then exceeds $Y^{-1/4}$ for large $Y$.

Use the classical Vaughan estimate (R. C. Vaughan, *The Hardy–Littlewood Method*, second edition, Theorem 3.1) with the von Mangoldt function $\Lambda$ and $e(z)=\exp(2\pi i z)$. For $X/2\le Z\le X$ it gives
$$
 \left|\sum_{v\le Z}\Lambda(v)e(\theta v)\right|
      \ll (X/\sqrt q+X^{4/5}+\sqrt{Xq})(\log X)^4
      \ll X M^{-5}.
$$
Remove prime powers, use partial summation and combine the six frequencies for the progression. After normalization by the prime count $\asymp X/\log X$, every indicated Fourier average is $O(M^{-5})$. Erdős–Turán with cutoff $\lfloor M^3\rfloor$ proves the discrepancy estimate. The same proof works along an unbounded sequence with $M=Y^{1/200}$. Indeed let $Q$ tend to infinity through convergent denominators of $t$ and put $Y=Q^4$. For $0<u<Q$, best approximation gives $\|ut\|>1/(2Q)$. Now $3M^{15}<Q$ and $12/\sqrt X<1/(2Q)$, so the same exclusion of small $q$ holds. The powers in the Vaughan bound still suffice.

The relevant sets of intervals in (5) number at most $12m$, so the total discrepancy cost is $O(m M^{-2})=o(1)$ in either case. The $O(m^2)$ exceptional primes also have negligible relative size uniformly. For every allowed $m$ with $\varphi(m)/m\ge23/24$ we obtain $\gg Y/(m\log Y)$ ranks for either assertion. The largest prime factor recovers $\ell$, so ranks from different $m$ are distinct.

Finally the sum of $1/m$ over these multipliers is $\gg\log M$. Restrict to integers free of prime factors through 61. Their harmonic sum $S$ through $M$ is $\asymp\log M$ by finite inclusion-exclusion. The weight of those with $1-\varphi(m)/m>1/24$ is at most $24S\sum_{p>61}1/p^2\le24S/61$, using $1-\varphi(m)/m\le\sum_{p\mid m}1/p$. This proves (1) and the asserted subsequence improvement.

## Finite checks

[The Python check](../../scripts/check_inert_sectors.py) uses exact rational multiples for (3) and (4), tests the prime table and checks the flip rule and the twelve-state count. These computations check the signs and indexing. The quantitative statements use the analytic arguments above.
