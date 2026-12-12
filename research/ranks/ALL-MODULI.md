# Testing normalized depths modulo any fixed integer

**Project derivation under review.** The [near-rank argument](NEAR-RANKS.md) tests whether a depth is divisible by 2 or by 3. We extend its conclusions to any **fixed finite list** of integer moduli. The new input is a sieve for primes in a nonabelian Frobenius class. We use the version of the distribution theorem restricted to moduli coprime to the field discriminant and account separately for the primes it omits. The argument assumes neither abc nor a Riemann hypothesis.

## What the tests give

Use $E:y^2=x^3+9$, $H=(3,6)$, $P=[2]H$, $T=(0,3)$, $B=\{O,T,-T\}$. For a mark $M=H$ or $P$ at $p\ge5$, let $r_p$ be the order of $\bar M$ modulo $B$ and $m_p=1+k_p$ the normalized depth at this first contact. Write $U_0=T$, $U_1=-T$, $U_\infty=O$. These are the [rescaled coordinates and labels](NEAR-RANKS.md#statements).

Fix a nonempty finite set $\mathcal D\subseteq\{2,3,\ldots\}$. Let $N_D(M,n,\nu;\eta)$ count distinct rational primes satisfying
$$
 \begin{gathered}
 p\equiv1\bmod3,\quad r_p\mid n,\quad r_p\ge n^{1-\eta},\quad p\nmid n,\\
 {[n]}\bar M=U_\nu,\qquad D\nmid m_p.
 \end{gathered}
$$
The [return formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) gives normalized depth $m_p$ at $n$ too. Take the minimum of these counts over $M,\nu$ and $D\in\mathcal D$ and denote it by $N_{\mathcal D}(n;\eta)$. Put $\kappa=\tfrac32\log 2$ and $\beta=\tfrac12\log3$. For each $\varepsilon>0$ the following hold.

* For fixed $0<\eta<1$, at a set of indices of natural density one,
$$
               N_{\mathcal D}(n;\eta)\ge(\log n)^{\kappa-\varepsilon}.
$$
The construction works even with $r_p<n$ imposed.
* At exact first rank,
$$
 \begin{aligned}
 \#\{Y/2<n\le Y:N_{\mathcal D}(n;0)\ge(\log Y)^{\beta-\varepsilon}\}
    &\gg_{\mathcal D,\varepsilon} Y/(\log Y)^\varepsilon,\\
 \sum_{Y/2<n\le Y}N_{\mathcal D}(n;0)
    &\gg_{\mathcal D,\varepsilon}Y(\log Y)^{1-\varepsilon}.
 \end{aligned} \tag{1}
$$
In particular, for each specified $M,\nu,D$,
$$
 \boxed{\displaystyle
 \sum_{Y/2<n\le Y}
  \sum_{\substack{p\equiv1\bmod3,\ r_p=n\\ {[n]}\bar M=U_\nu,\ D\nmid m_p}}
          \log p\gg_{\mathcal D,\varepsilon}Y(\log Y)^{2-\varepsilon}.} \tag{2}
$$
This uses $p>r_p$ by Hasse and $3r_p\mid\#E(\mathbf F_p)$.

The minimum gives simultaneous **counts**. The individual primes can differ between tests. In particular, (2) does not force any $m_p=1$. There is no uniformity here for a list growing with $Y$.

## Reducing the problem to one auxiliary prime

Let $\mathcal P$ consist of 2, 3 and all prime divisors of the integers in $\mathcal D$. If $t\mid D$ and $t\nmid m_p$, then $D\nmid m_p$. It suffices to run the tests for the primes $t\in\mathcal P$. Choose the distinguished split prime $L$ in the progression
$$
                 L\equiv1\bmod \prod_{t\in\mathcal P}t .
$$
This progression has a divergent harmonic sum of primes, as needed when varying $L$.

Use $K=\mathbf Q(\zeta)$ with $\zeta$ a primitive cube root of unity, $\mathcal O=\mathbf Z[\zeta]$, $\lambda=1-\zeta$. Each ideal $J$ prime to 6 has a unique generator $b_J\equiv1\bmod 2\lambda$. Fix $\mathfrak a$ above $L$ and take $\alpha=b_{\mathfrak a}$. For $j\ge0$ and $e\in\{0,1,-1\}$ put
$$
 A_e=[3^j]M+eT,\qquad
 F(Q)=\prod_{V\in(E[\alpha]\setminus\{O\})/\{\pm1\}}(x(Q)-x(V)).
$$
Its simple zeros are the nonzero points in $E[\alpha]$. Its pole at the origin has order $L-1$, divisible by every $t\in\mathcal P$. Thus the [local product formula (4) and label rule (5)](NEAR-RANKS.md#a-function-for-one-label-and-one-oriented-split-factor) apply unchanged modulo $t$. In particular, for a permitted squarefree $I\ne(1)$ without an old place, a non-$t$th power residue of
$$
            Y_e(I)=\prod_{J\mid I}F([b_J]A_e)^{\mu(I/J)}
$$
at a place where all terms are units forces a witness of annihilator $\mathfrak a I$ with $t\nmid m_p$, subject to [the unit check](NEAR-RANKS.md#removing-the-unit-ambiguity). For $t\ge5$ this check is automatic since every element of $\mu_6$ is a $t$-th power in $K$.

For $t=2,3$ use the [existing scalar tests](NEAR-RANKS.md#detecting-rational-scalars). For each remaining pair $(e,t)$ we prove the same auxiliary assertion. Fix an integer $U\ge\max\mathcal P$ and a finite set $\mathcal E$ of rational primes $\ge5$ containing all such primes through $U$, the prime $L$, and all prime divisors $\ge5$ of the earlier moduli and the unit-check modulus. We need arbitrarily large primes
$$
      q=6r-1,\qquad (r,6)=1,\qquad R\notin\mathcal E\quad(R\mid r,\ R\text{ prime})
$$
with $q\equiv1\bmod t$. On $G=(\mathcal O/r)^\times$ let
$$
 g(u)=\log_t(F([b_u]\bar A_e)),\qquad
       b_u\equiv u\bmod r,\quad b_u\equiv1\bmod 2\lambda .
$$
Here $b_u$ denotes any lift and $\log_t$ is a homomorphism of $\mathbf F_{q^2}^\times$ onto the additive group $\mathbf F_t$ with kernel the $t$-th powers. As $q$ is inert, $\#E(\mathbf F_q)=6r$. The 3-part is $B$, the 2-part is killed by 2 and $L\nmid6r$. Therefore the lift acts unambiguously and invertibly on the indicated point, and the values are units once we omit the finitely many $q$ where $\bar A_e=O$ or $q\mid6L$. We seek a **rational scalar**
$$
 c\in(\mathbf Z/r)^\times,\qquad g(c)\ne g(1),\qquad
 \text{all prime factors of }\operatorname{ord}(c)>U. \tag{3}
$$

## A nonabelian Frobenius condition

Fix $t\ge5$ in $\mathcal P$. Let $C$ be a positive integer to be taken large, and put
$$
 b=\prod_{\ell\le U,\ \ell\text{ prime}}\ell^C,\qquad
 Q_b=[5^b]A_e,\qquad Z_b=F(Q_b)/F(A_e),\qquad
 W_b=N_{K/\mathbf Q}Z_b,\qquad N=72\prod_{\ell\in\mathcal E}\ell .
$$
The integer $N$ is fixed **before** $C$. For all sufficiently large $b$, there is a prime $p_0\nmid N$ with $t\nmid v_{p_0}(W_b)$. Indeed put $f=F/F(A_e)$. Its product $f\bar f$ with its coefficient conjugate belongs to $\mathbf Q(E)$. The two sets of nonzero kernel points are disjoint, giving $2(L-1)$ simple zeros. The only pole has order $2(L-1)$, divisible by $t$. Thus each twist of $z^t=f\bar f$ is geometrically integral, ramified just at the zeros, and its smooth projective model has genus $1+(t-1)(L-1)$ by Riemann–Hurwitz. If the assertion failed infinitely often, $W_b$ would lie in finitely many classes modulo $\mathbf Q^{\times t}$ along those failures, by taking valuations modulo $t$ at the primes of $N$. Some twist would have infinitely many rational points above the distinct $Q_b$, contrary to Faltings' theorem.

Put $A=\mathbf Q(\zeta_N)$ and $F_b=A(W_b^{1/t})$. The valuation at $p_0$ stays prime to $t$ in $A$. Since $\mu_t\subset A$, Kummer theory gives a Galois extension $F_b/\mathbf Q$ of degree $g_0=t\varphi(N)$. The degree is independent of $C$. Prescribe the automorphism of $A$ given by
$$
            q\equiv5\bmod72,\qquad q\equiv1\bmod\ell
                       \quad(\ell\in\mathcal E).
$$
It fixes $\mu_t$. Among its lifts to $F_b$ take those acting nontrivially on $W_b^{1/t}$. They form one conjugacy class $\mathscr C$ of size $t-1$. Indeed if a lift sends the chosen root to $\zeta_t^i$ times itself, conjugation by a lift of an automorphism sending $\zeta_t$ to $\zeta_t^u$ replaces $i$ by $ui$, and every $u\in\mathbf F_t^\times$ occurs. The group is nonabelian.

For unramified primes $q$ in this class away from the divisors of $W_b$ and $Z_b$, $W_b$ is a non-$t$th power modulo $q$. In fact the roots are distinct modulo $q$ and none is fixed by Frobenius. At the inert prime of $K$ the finite-field norm of $Z_b$ is $W_b\bmod q$. Thus $Z_b$ is a non-$t$th power in $\mathbf F_{q^2}$. As $5^b\equiv1\bmod2\lambda$, this gives $g(5^b\bmod r)\ne g(1)$. The prescribed classes ensure $(r,6)=1$ and exclude every prime in $\mathcal E$ from $r$.

## Distribution theorem and the ramified primes

We use Murty–Murty, *A variant of the Bombieri–Vinogradov theorem* (1987), in the precise form of [Thorner, equations (4.2)–(4.4) and Lemma 4.1](https://arxiv.org/pdf/1401.6677#page=8). For a fixed nonabelian Galois extension of $\mathbf Q$ of degree $g_0\ge4$ and discriminant $\Delta$, let $\pi_{\mathscr C}(X;m,a)$ count its unramified primes of a fixed Frobenius class in $[X,2X)$ congruent to $a\bmod m$, and let $\pi_{\mathscr C}(X)$ omit the progression. For $0<\theta<2/g_0$ and every fixed $A_0>0$,
$$
 \sum_{\substack{m\le X^\theta\\(m,\Delta)=1}}
 \max_{(a,m)=1}
 \left|\pi_{\mathscr C}(X;m,a)
       -\frac{\pi_{\mathscr C}(X)}{\varphi(m)}\right|
   \ll_{F_b,A_0,\theta}\frac X{(\log X)^{A_0}} . \tag{4}
$$
Chebotarev gives $\pi_{\mathscr C}(X)\sim(t-1)X/(g_0\log X)$. We use (4) only for $F_b$ fixed while $X\to\infty$.

**Why the restriction matters.** [Ji–Kazdan–McDonald, Theorem 4.1](https://arxiv.org/pdf/1907.12529#page=9) records a version with $F_b\cap\mathbf Q(\zeta_m)=\mathbf Q$. Here the maximal abelian subfield of $F_b$ is $A$ since conjugation on the order-$t$ kernel gives that whole kernel as commutator subgroup. Thus $(m,N)=1$ would suffice for disjointness. It need not imply $(m,\Delta)=1$. We will only invoke the discriminant-coprime estimate (4).

Let $S$ be the primes of $\Delta$ outside $N$. They divide the numerator or denominator of $W_b$, since adjoining a $t$-th root of a local unit is unramified in residue characteristic prime to $t$. For a finite set $S'$ of primes $\ge5$ write
$$
              B(S')=\prod_{s\in S'}\frac{s-1}{s-2}.
$$
The number of primes in $S$ satisfies
$$
                  |S|\ll 25^b. \tag{5}
$$
Indeed the absolute logarithmic height of $W_b$ is $O(1+\hat h(Q_b))=O(25^b)$ by the fixed rational function $f\bar f$ and the canonical height law. The dependence on $A_e,L$ is fixed.

### A lower sieve outside the discriminant

Fix $\theta=1/g_0$ and put $z=X^\delta$ for $\delta>0$ sufficiently small in terms of $g_0$. Sieve the primes of $\mathscr C$ in $[X,2X)$ by excluding $R\mid r$ for primes $5\le R<z$ outside $S\cup\mathcal E$. For squarefree products $m$ of these primes the condition $m\mid r$ is the single reduced class $q\equiv-1\bmod m$. Its relative density is $1/\varphi(m)$ and (4) controls the sum of the remainders up to $X^\theta$.

Use the [fundamental lemma as in the earlier sieve](../orbits/GENERAL-RECIPROCITY.md#keeping-only-large-prime-factors-in-the-order) at level $X^\theta$ in dimension one. The dimension bound is uniform in omitted primes, since removing primes only decreases the products of inverse survival factors on subintervals. Choosing $\theta/\delta$ sufficiently large, and taking $X$ large enough that $z$ exceeds all primes in $S\cup\mathcal E$, gives at least
$$
 \gg \frac X{\log X}
       \prod_{\substack{5\le R<z\\R\notin S\cup\mathcal E}}
         \left(1-\frac1{R-1}\right)
 \gg B(S)\frac X{\log^2 X} \tag{6}
$$
primes by Mertens' theorem. Constants here and in the upper sieves may depend on the fixed data including $U,\mathcal E,t,\delta$, but are independent of $C$ and $S$. The threshold for $X$ may depend on $C$. We discard the finitely many bad evaluation primes above. Every prime factor of $r$ is now in $S$ or at least $z$.

### Controlling the order of the scalar

Call a prime $R$ bad if $R\equiv1\bmod\ell^C$ for some prime $\ell\le U$. We show that we can exclude all bad factors from $r$ without exhausting (6). Only the scalar group matters in (3), so the exponent to control at $R^a$ divides $(R-1)R^{a-1}$.

**Factors in $S$.** For one $R\in S$ the number in (6) with $R\mid r$ is
$$
                    \ll \frac{B(S)X}{R\log^2 X}. \tag{7}
$$
To verify the upper bound, drop the Frobenius condition and write $q=Rh-1$. Below $z$, primes $s\ge5$ outside $S\cup\mathcal E$ forbid two classes of $h$, namely $0$ and $R^{-1}\bmod s$. Those in $S\cup\mathcal E$ other than $R$ forbid the one class $R^{-1}$. Omit $R$ itself at bounded cost. The product of surviving densities is $\ll B(S)/\log^2 X$, since changing two forbidden classes to one multiplies the factor by $(s-1)/(s-2)$. Use the upper sieve in dimension two, for instance at level $X^{1/2}$ with $\delta$ sufficiently small. The interval has length $\asymp X/R$, and the remainder costs $O(\sum_{m\le X^{1/2}}2^{\omega(m)})=O(X^{1/2}\log X)$. This is absorbed for every $R$ in the fixed finite set once $X$ is large.

For $P_0=c_0\,25^b$ with sufficiently large fixed $c_0$, (5) gives $|S|\le P_0$. For $h_0=\ell^C$ the harmonic sum over $R\in S$ congruent to $1\bmod h_0$ is
$$
           \ll \frac{\log(2h_0)+\log\log P_0}{h_0}+\frac1{P_0}.
$$
Use direct summation through $h_0^2$, Brun–Titchmarsh and partial summation from $h_0^2$ to $P_0^2$ with $\varphi(h_0)\ge h_0/2$, and the cardinality bound thereafter. The last step only uses the number of primes in $S$, allowing individual primes larger than $P_0^2$. Now $\log\log P_0=O_U(1+C)$ since $b=(\prod_{\ell\le U,\ \ell\text{ prime}}\ell)^C$. Consequently
$$
             \sum_{\substack{R\in S\\R\ {\rm bad}}}\frac1R=o(1)
                    \qquad(C\to\infty). \tag{8}
$$
Combining (7) and (8) removes a vanishing fraction of the lower bound.

**Factors outside $S$.** If $R\ge z$ is a bad factor, fix $\ell\le U$ with $R\equiv1\bmod\ell^C$ and write $r=uR$. Then $u\le X/z$ and each prime factor of $u$ is in $S$ or at least $z$. Write $S(u)=\{s\in S:s\mid u\}$. For fixed $u,\ell$ the number of choices is
$$
                 \ll \frac{X B(S(u))}{u\ell^C\log^2 X}.
$$
Indeed write $R=1+\ell^C h$ and sieve the two prime values $R,6uR-1$ on an interval of length $\asymp X/(u\ell^C)$. At primes below $X^{\delta/s_0}$, with $s_0$ a sufficiently large fixed constant, omit $2,3,\ell$. Every other prime forbids two classes unless it divides $u$, when it forbids one. The latter primes belong to $S(u)$. The same upper sieve at level $X^{\delta/2}$ has remainder $O(X^{\delta/2}\log X)$, absorbed uniformly in $u$ since the length is $\gg X^\delta/\ell^C$ and $C$ is fixed before $X$ grows.

The sum over all such $u$ satisfies
$$
 \sum_u \frac{B(S(u))}u
 \le\prod_{s\in S}\left(1+\frac{(s-1)/(s-2)}{s-1}\right)
      \prod_{z\le R\le X}(1-1/R)^{-1}
 \ll_\delta B(S).
$$
Thus the total cost is $\ll B(S)X(\log X)^{-2}\sum_{\ell\le U}\ell^{-C}$, with $\ell$ prime. The factor $B(S)$ is precisely the one in (6).

We can now choose $C$ sufficiently large for Faltings' conclusion and both removals, and **then** let $X$ grow. For a survivor every $R\mid r$ exceeds $U$ and $v_\ell(R-1)<C$ at every prime $\ell\le U$. Raising 5 to the exponent $b$ removes all those prime parts of its order modulo $r$, so $c=5^b\bmod r$ satisfies (3). When constructing the next test, add all prime factors of this $r$ to the next fixed $\mathcal E$. This gives pairwise coprime moduli for all the tests.

## Passing from the tests to the counts

There are $h=3|\mathcal P|$ tests for fixed $M,j,L$. As in [the translation argument](NEAR-RANKS.md#keeping-all-six-tests-alive), (3) supplies for each $g$ a character $\chi$ on the prime-to-$t$ part of $G$ of order $>U$ even on rational scalars. Indeed some component has $\chi(c)\ne1$, and $c$ has order prime to every prime $\le U$. On that component translation by $w$ minus identity is invertible whenever $\chi(w)\ne1$, since the $t$-part acts unipotently.

Require $\chi(b_{\mathfrak l})\ne1$ for every test and every orientation $\mathfrak l$ of an admissible rational prime. The split and inert densities among rational primes satisfy
$$
              \rho_s\ge\tfrac12-h/U,\qquad
              \rho_i\ge\tfrac12-h/(2U).
$$
For split primes count the bad degree-one ideals by the prime ideal theorem in fixed ray classes. For inert primes the generators are $-\ell$, and the prime number theorem in fixed progressions applies to the scalar subgroup. Both densities have the same harmonic-sum estimates as in the cited argument. For any squarefree ideal $J$ on admissible primes all $h$ iterated differences remain nonconstant. Prescribe one residue per test making its final difference nonzero. The Chinese remainder theorem, including the unit-check congruence, gives a single final ray class for $\mathfrak l_*$ from a fixed finite list. At $I=J\mathfrak l_*$ without old places we obtain all the desired witnesses, possibly different for every test.

This gives one extra conclusion for **each** such ideal $I$ and fixed $e$. The gcd of the $m_p$ over the primes represented by $\operatorname{Ann}_{\mathcal O}(\bar A_e)=\mathfrak a I$ is coprime to $\prod_{t\in\mathcal P}t$. Indeed there is a witness in this same group for every $t$. If the group consists of a single rational prime, its depth is coprime to the whole product. Two primes of depths 2 and 3 together would pass every test.

Here are the parameter changes in the two counting arguments.

* In [the density-one proof](NEAR-RANKS.md#proof-of-the-density-one-claim), the discarded logarithmic mass of inadmissible factors has expectation at most $(3h/(2U)+o(1))\log X$. The old-place exclusion depends only on $M,j$. The medium interval contains representatives for every one of the fixed final ray classes with probability tending to one. The $4^s2^i$ choices at the small split and inert divisors give exponent arbitrarily close to $\rho_s\log4+\rho_i\log2$, which tends to $\kappa$ as $U$ increases. For fixed $M,j,L$ the upper limiting exceptional fraction is $O(h/(\eta U))$ for arbitrarily large fixed $U$, hence zero. Truncate the geometric tail of $j=v_3(n)$ and use finitely many $L$ in the prescribed progression to leave an arbitrarily small uncovered fraction.
* In [the exact-rank proof](NEAR-RANKS.md#proof-at-exact-rank), take $j=0$ and any one fixed $L$ in the prescribed progression. For squarefree admissible $m_0\le Y^{1/4}$ with $s$ split factors, a fixed positive fraction of the $3^s$ ideals of exponent $m_0$ give the same final class. It provides $\gg Y/(m_0\log Y)$ final primes after the old-place exclusion. The two Euler products with weights $1$ and $3^s$ have logarithmic exponents $\rho_s+\rho_i$ and $3\rho_s+\rho_i$. They approach 1 and 2 respectively. With weight 1 we may restrict to $s\ge(\rho_s-\delta')\log\log Y$ for any fixed $\delta'>0$, yielding exponent arbitrarily close to $\beta$ for the per-rank count. This gives (1) on taking $U$ sufficiently large. The ranks are odd, so doubling preserves first rank and permutes the labels. This handles both marks simultaneously.

The [common divisor estimate (7)](NEAR-RANKS.md#how-the-counts-are-distributed-among-divisors) also holds for $N_{\mathcal D}(r;0)$ in place of $N_*(r)$. For each fixed support of the small factors, the positive fraction of orientations giving a common final class now works for all $h$ tests. The same count of supports applies. Likewise [the consequence for primitive triples](NEAR-RANKS.md#a-consequence-for-primitive-triples) holds for each $D\in\mathcal D$ with the test $D\nmid v_p(A)/3$ on each entry $A$.

These estimates do not give the explicit exceptional-set rate of [the earlier bound](../orbits/ODD-ORBIT.md#the-bound-at-each-label). Even (2) is far smaller than the order $Y^3$ of total weighted mass over those ranks. The [global height inequality](../orbits/FIXED-ORBIT.md#what-remains-to-bound) remains open.
