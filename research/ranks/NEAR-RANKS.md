# Many split contacts with first rank close to the index

**Project derivation under review.** We force many split primes of odd depth, and many of depth prime to three, even if we keep only contacts whose first ranks are close to the current index on a logarithmic scale. We can also force both tests at **exact** rank on a substantial set of indices. This uses Faltings' theorem, the sieve and ray class arguments in [the product calculation](../orbits/GENERAL-RECIPROCITY.md) and standard prime distribution results. It assumes no form of abc.

[The extension to any fixed finite set of moduli](ALL-MODULI.md) gives both estimates below with separate witnesses for each test.

## Statements

On $E:y^2=x^3+9$ take either $H=(3,6)$ or $P=[2]H$, the mark of $3/128$. These are the [usual marks after rescaling](../coefficients/HYPERGEOMETRIC.md#one-series-for-every-depth). Write $M$ for the chosen mark, $T=(0,3)$ and $B=\{O,T,-T\}$. The labels $0,1,\infty$ correspond to $T,-T,O$. At a prime $p\ge5$ let $r_p$ be the order of $\bar M$ modulo $B$ and $m_p=1+k_p$ the normalized depth there. The rank depends on the choice of $M$. The [depth](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) is the same for both because 2 is a unit at $p$.

For $t=2,3$ let $N_t(n,\nu;\eta)$ count distinct split primes $p$ with
$$
   r_p\ge n^{1-\eta},\quad r_p\mid n,\quad p\nmid n,\quad
   [n]\bar M\ \text{at label }\nu,\quad t\nmid m_p.
$$
Their normalized depth at $n$ is still $m_p$. For $\eta=0$ these contacts are new. Put $\kappa=\tfrac32\log2=1.03972\ldots$ and $\beta=\tfrac12\log3=0.54930\ldots$. For every $\varepsilon>0$ we obtain the following bounds.

**Density one.** For each fixed $0<\eta<1$, at density one of the indices $n$, simultaneously for both $t$, both marks and all three labels,
$$
               N_t(n,\nu;\eta)\ge(\log n)^{\kappa-\varepsilon}. \tag{1}
$$
Consequently the corresponding product of distinct primes has logarithm at least $(\log n)^{1+\kappa-\varepsilon}$, using $p>r_p$ and first reducing $\varepsilon$. The construction can use only proper divisors of $n$ here.

**Exact rank.** Write $N_*(n)=\min_{M,t,\nu}N_t(n,\nu;0)$, taking the minimum over both marks as well. Then
$$
 \#\{Y/2<n\le Y:\ N_*(n)\ge
                  (\log Y)^{\beta-\varepsilon}\}
            \gg_\varepsilon Y/(\log Y)^\varepsilon . \tag{2}
$$
There is also a bound for the total number of these primes over an interval of ranks,
$$
       \sum_{Y/2<n\le Y}N_*(n)
                \gg_\varepsilon Y(\log Y)^{1-\varepsilon}. \tag{3}
$$

For $t=2$ the primes in (3) alone contribute $\gg_\varepsilon Y(\log Y)^{2-\varepsilon}$ in distinct logarithmic weight per label outside the stratum $k_p=1$. The entire weighted mass over this interval is of order $Y^3$. Even the two tests together allow one prime of depth 3 and another of depth 2. They do not imply infinitude of depth-one primes. The [earlier return bound](../orbits/ODD-ORBIT.md) still has advantages for other moduli and for its explicit rate in the exceptional set.

## A function for one label and one oriented split factor

Write $K=\mathbf Q(\zeta)$, $\mathcal O=\mathbf Z[\zeta]$, $\lambda=1-\zeta$ as in [the product calculation](../orbits/GENERAL-RECIPROCITY.md#coordinates-and-conventions). Fix a split rational prime $L\ge7$ and one of its prime factors $\mathfrak a=(\alpha)$, with $\alpha\equiv1\bmod 2\lambda$. For each ideal $D$ prime to 6 let $b_D$ be its unique generator congruent to 1 modulo $2\lambda$. Fix $j\ge0$, and for $d=0,1,-1$ put
$$
 A=A_d=[3^j]M+dT,\qquad M'=[3^j]M,\qquad
 F(Q)=\prod_{V\in(E[\alpha]\setminus\{O\})/\{\pm1\}}(x(Q)-x(V)).
$$
The product is over pairs. It is defined over $K$ by Galois invariance and has divisor
$$
             \sum_{0\ne V\in E[\alpha]}[V]-(L-1)[O].
$$
The zeros are simple. The pole order is divisible by both 2 and 3.

For a squarefree ideal $I\ne(1)$ prime to a fixed finite list of excluded primes including those over $6L$, set
$$
         Y_d(I)=\prod_{D\mid I} F([b_D]A_d)^{\mu(I/D)}\in K^\times ,
$$
using ideal Möbius. At a good place $v$ over $p\nmid6L$ put $J_v=\operatorname{Ann}_{\mathcal O}(\bar A_d)$. Write $r'_p$ for the order of $\bar M'$ modulo $B$, so $r'_p=r_p/\gcd(r_p,3^j)$. Then
$$
 \operatorname{ord}_v Y_d(I)\equiv
 \begin{cases}
 m_p& J_v=\mathfrak a I,\\
 1& v\mid I,\quad J_v=\mathfrak a I/v,\\
 0&\text{otherwise}
 \end{cases}\pmod t . \tag{4}
$$
In the middle line $v$ denotes the prime ideal. We call this an old place.

**Proof.** A pole contributes zero modulo $t$. A zero in reduction occurs exactly when $J_v=\mathfrak a D_0$ with $D_0\mid D$, since $D$ is prime to $\mathfrak a$. The reduced point is then nonzero $\alpha$-torsion. Subtract its unique lift in this kernel. The logarithm of the difference is $b_D 3^j\ell(M)$, where $\ell$ is the elliptic logarithm in $dx/(2y)$. The place is unramified, and the formal logarithm is isometric. Since the kernel points remain distinct with simple zeros, the valuation is $m_p+v(b_D)$. Also $J_v$ has no factor over $p$, as $\bar A_d$ is rational and $p\nmid\#E(\mathbf F_p)$ by Hasse and rational three-torsion. Summing over $D_0\mid D\mid I$ gives (4) by inclusion-exclusion.

At places over $6L$ the valuation of $Y_d(I)$ is zero after the following fixed exclusions. Pass locally to a finite extension giving good reduction and containing all the kernel points. This is possible by potential good reduction since the $j$-invariant is zero. Exclude from $I$ all primes over the rational divisors of the orders of the resulting finite residue groups $E(k)$. Then $[b_D]$ permutes $E(k)$, by composing with its conjugate, and permutes $E[\alpha]$. It acts invertibly on the formal disk as its differential is a unit. On the smooth proper model the divisor of $F$ is the sum of the indicated horizontal sections with their coefficients, plus a fixed multiple of the irreducible special fiber. Intersect with $[b_D]A$. Each intersection with $[b_D]V$ equals that of $A$ with $V$, including $V=O$, by the two invertibilities. Thus the valuation of each factor is constant, even if kernel points collide. Möbius inversion cancels it.

If $J_v=\mathfrak a I$ or $\mathfrak a I/v$, passage to the quotient by $B$ preserves this annihilator since it is prime to $\lambda$. Hence $r'_p$ equals its additive exponent. In the first case, writing $m=\exp(\mathcal O/I)$, we have $r'_p=Lm$ and the prime $p$ must be split, since the annihilator is asymmetric at $L$ and $\bar A_d$ is rational. At each $n=3^j n'$ with $Lm\mid n'$ and $3\nmid n'$, we get
$$
              [n]\bar M=[-dn']T,\qquad Lm\le r_p\mid n. \tag{5}
$$
This covers all three labels as $d$ varies. If $j=0$ and $n=Lm$, these are first contacts.

### Removing the unit ambiguity

We will use $I=J\mathfrak l_*$ with one further prime factor chosen last. There is a fixed positive integer $a$ divisible by 6 such that requiring $b_{\mathfrak l_*}\equiv1\bmod a$ makes $Y_d(I)\equiv1\bmod2$ at the inert place above 2. Indeed on the compact group $E(K_2)$ the set
$$
         \{R:\ |\ell(R)|_2=|\ell(A_d)|_2\}
$$
is compact and contains all $[b_D]A_d$ for odd $D$. The logarithm of $A_d$ is nonzero, since a common integer multiple takes the whole group into a formal disk on which the logarithm is injective, and $A_d$ is nontorsion. Thus the set avoids all the zeros and poles of $F$. By compactness, $F(R+Z)/F(R)\equiv1\bmod2$ there for all $Z$ in a sufficiently small formal disk about $O$.
Choose $a$ annihilating the finite quotient by this disk and divisible by 6, simultaneously for the three $d$. Then $[b_{\mathfrak l_*}-1]R$ lies in the disk, as it is $[a]$ times a point in $E(K_2)$. Pairing the divisors of $I$ that differ by $\mathfrak l_*$ proves the claim.

If the valuations in (4) all vanish modulo $t$, principality gives $Y_d(I)=u z^t$ with $u\in\mu_6$ and $z\in K^\times$. At any inert test prime $q\ge5$ where $Y_d(I)$ is a unit, the residue of $u$ is a square in $\mathbf F_{q^2}$ since $12\mid q^2-1$. For $t=3$, reduction at 2 gives $u\equiv1\bmod2$ since every nonzero residue there has cube one. This forces $u=\pm1$, a cube. Consequently, a non-$t$th power residue at $q$ with **no old place** forces an actual witness with $t\nmid m_p$ and $J_v=\mathfrak a I$.

## Detecting rational scalars

For each of the six pairs $(d,t)$ use an inert auxiliary prime $q=6r-1$ as in [the auxiliary prime lemma](../orbits/GENERAL-RECIPROCITY.md#manufacturing-the-finite-field-tests), with $r$ prime to $6aL$ and 5. Let $G=(\mathcal O/r)^\times$ and put
$$
       g(u)=\log_t(F([b]\bar A_d)),\qquad b\equiv u\bmod r,\quad b\equiv1\bmod 2\lambda ,
$$
using the order-$t$ power residue test on $\mathbf F_{q^2}^\times$. We omit finitely many $q$ where $\bar A_d=O$ or $q\mid6L$. The group $E(\mathbf F_q)$ has order $6r$, the 3-part is $B$, and $L\nmid 6r$. Thus the action on $\bar A_d$ is well defined, preserves its order, and avoids all zeros and poles of $F$.

For any fixed integer $U\ge3$ we claim we can arrange
$$
         g(c)\ne g(1),\qquad c\in(\mathbf Z/r)^\times,\qquad
         \text{every prime factor of }\operatorname{ord}(c)>U . \tag{6}
$$
The key is to have $c$ **rational**. The resulting character will detect factors over inert primes as well as split ones.

### Producing the ramified character

Take $Q_b=[5^b]A_d$ and $Z_b=F(Q_b)/F(A_d)$. For every sufficiently large $b$, some rational prime $p_0\ge73$ has odd valuation in $N_{K/\mathbf Q}Z_b$ when $t=2$. For $t=3$ some place over such a prime has valuation of $Z_b/\bar Z_b$ prime to three.

Indeed take $f=F/F(A_d)$ and its coefficient conjugate $\bar f$. The functions $f\bar f$ and $f/\bar f$ have simple zeros since the two kernels have disjoint nonzero parts. The cyclic cover taking a $t$-th root of the appropriate function is therefore geometrically integral and ramified, of genus greater than one by Riemann–Hurwitz. The points $Q_b$ are rational and distinct. If the assertion failed infinitely often, the corresponding function values would have valuations divisible by $t$ outside a fixed finite set in $K$. By the finite class group and finite generation of units after inverting that set, these values lie in finitely many classes modulo $K^{\times t}$. Hence some fixed twist of the cover would have infinitely many $K$-points, contradicting Faltings' theorem.

Now take $b=\prod_{l\le U,\ l\text{ prime}}l^C$ with $C$ large and $c=5^b\bmod r$. This lift is normalized since $b$ is even. In the quadratic case impose that $N Z_b$ be a nonsquare modulo $q$. In the cubic case require nontrivial Frobenius in the cubic subfield of $K(\sqrt[3]{Z_b/\bar Z_b})$. These are exactly the [two character arguments](../orbits/GENERAL-RECIPROCITY.md#forcing-a-nonconstant-value) with $Z_b$ in place of the original ordinate. The chosen large ramified prime gives the same absolute lower bound for the fraction of permitted classes. The [sieve proof](../orbits/GENERAL-RECIPROCITY.md#keeping-only-large-prime-factors-in-the-order) consequently gives arbitrarily large $q$, with all prime factors of $r$ large and all $l$-parts of the exponent of $G$ for $l\le U$ killed by $b$. Its constants are uniform in $C$ as required before fixing $C$. Thus $c$ has the asserted order property and $Z_b$ is a non-$t$th power in the residue field, proving (6). Choose the six values of $r$ pairwise coprime, as the sieve permits.

### Keeping all six tests alive

For each pair take a character $\chi$ occurring in $g$ as in [the translation argument](../orbits/GENERAL-RECIPROCITY.md#differences-that-survive-many-factors) with $\chi(c)\ne1$. In detail, decompose over $\overline{\mathbf F}_t$ for the prime-to-$t$ part of $G$, extending characters trivially on the $t$-part. Since $c$ has order prime to $t$, (6) implies the assertion. The order of $\chi$ even on the scalar subgroup $(\mathbf Z/r)^\times$ is $>U$. Write $T_w g(u)=g(wu)$. On this component $T_w-1$ is invertible whenever $\chi(w)\ne1$, as the remaining $t$-part acts unipotently.

Call a rational prime $l$ admissible if it is outside the fixed exclusions, prime to all moduli, and $\chi(b_{\mathfrak l})\ne1$ for **every** $\mathfrak l\mid l$ and every chosen character (using reduction modulo its own $r$). The admissible split and inert primes have respective densities $\rho_s,\rho_i$ among all primes, with
$$
       \rho_s\ge1/2-6/U,\qquad \rho_i\ge1/2-3/U .
$$
Indeed degree-one prime ideals equidistribute in normalized generator classes modulo the product of the six $r$ by the prime ideal theorem in fixed ray classes, since units map bijectively modulo $2\lambda$. A single bad orientation loses at most one rational split prime, giving the first bound by the union bound on prime ideals. For inert $l$, the generator is $-l$, equidistributed among scalars conditional on $l\equiv2\bmod3$. This gives the second bound by the ordinary prime number theorem in progressions. Both sets have harmonic sums through $x$ of the form $\rho\log\log x+O(1)$, and sums weighted by $(\log l)/l$ of the form $(\rho+o(1))\log x$, by the fixed-field versions and partial summation.

For **any** squarefree ideal $J$ supported on admissible primes, including both orientations if desired, the six functions
$$
          g_J=\prod_{\mathfrak l\mid J}(T_{b_{\mathfrak l}}-1)g
$$
are nonconstant. For each select $w$ with $g_J(w)\ne g_J(1)$. Prescribe all six residues $b_{\mathfrak l_*}\equiv w\bmod r$ and also $b_{\mathfrak l_*}\equiv1\bmod a$. The Chinese remainder theorem gives a fixed ray class from a **finite** list depending only on the setup. Each class has positive prime-ideal density. If $\mathfrak l_*$ has split rational prime norm outside all exclusions and prime to $NJ$, the six nonzero differences equal the power residue tests on $Y_d(J\mathfrak l_*)$ by expansion. All terms are units at their test primes by the definition of $g$. The last prime need not be admissible. Thus if old places are absent, all six witnesses exist.

## Proof of the density-one claim

Fix $M,j,L$ for now. Let $n$ be uniform through $X$. We want the result on the subset with $v_3(n)=j$ and $L\mid n$. We estimate exceptional counts as fractions of **all** integers through $X$. We may discard $n<\sqrt X$. Choose small fixed $\delta>0$ and use the cutoffs
$$
  B_1=\exp((\log X)^{1-3\delta}),\qquad
  B_2=\exp((\log X)^{1-2\delta}),\qquad
  B_3=\exp((\log X)^{1-\delta}).
$$
With probability tending to one the following hold.

* The numbers $s,i$ of distinct admissible split and inert prime factors of $n$ up to $B_1$ satisfy
$$
 s\ge((1-3\delta)\rho_s-\delta)\log\log X,\qquad
 i\ge((1-3\delta)\rho_i-\delta)\log\log X .
$$
* In $(B_2,B_3]$ there are at least two distinct rational prime factors of $n$ that can supply $\mathfrak l_*$ for **each** of our finite list of ray classes. In fact for each class take rational primes underlying its degree-one prime ideals. Their harmonic sum on the interval tends to infinity, since each prime has at most two orientations and the prime-ideal sum is a positive constant times $\delta\log\log X+O(1)$.

Both assertions follow by second moments. For any of the indicated sets of primes the number dividing $n$ has mean its harmonic sum up to $O(B_3/X)$ and variance at most that sum plus $O(B_3^2/X)$ by counting multiples and pairs. The list is fixed while $X$ grows.

**Excluding old places and further depth.** With probability tending to one there is no $p>B_2$ satisfying both $p\mid n$ and $r'_p\mid n$. Indeed $p>r'_p$ and $\log p\ll_j (r'_p)^2$ by the pole height of $[r'_p]\phi(M')$ on $E/B$. Thus the probability is at most
$$
          \sum_{p>B_2}\frac1{p r'_p}
           \ll_j \sum_{p>B_2}\frac1{p\sqrt{\log p}}=o(1)
$$
by the prime number theorem. This one exclusion works for all choices of ideals below.

**Retaining enough of $n$.** Put $D_n=\prod_{l\mid n,\ l>B_3,\ l\text{ admissible}} l$. For fixed $\eta$ the upper limiting fraction failing $D_n\ge n^{1-\eta}$ is $O(1/(\eta U))$. Indeed the expected value of $\log(n/D_n)$ is at most
$$
     \sum_{l\le B_3}\frac{\log l}{l}
     +\sum_{\substack{l\le X\\ l\text{ inadmissible}}}\frac{\log l}{l}
     +\sum_l\frac{\log l}{l(l-1)}
      \le (9/U+o(1))\log X
$$
over primes $l$. Apply Markov with threshold $(\eta/2)\log X$. The last sum handles higher powers.

Choose one ideal over each prime of $D_n$. Include all of them in $J$. At the $s$ small split factors choose neither, either one, or both orientations. At the $i$ small inert factors include or omit the one prime ideal. These choices give $4^s2^i$ ideals $J$. For each use one medium prime factor of $n$ in the required ray class to complete $I=J\mathfrak l_*$. Then $Lm\mid n/3^j$ for $m=\exp(\mathcal O/I)$ and $m\ge D_n$. At least one other medium prime factor is left out.

An old place in (4) over $p$ would have $p\mid n$ and $r'_p\mid n$. Moreover $p>r'_p$ forces $p$ to be the largest rational factor of $Lm$, since $r'_p$ retains every other factor. In particular $p>B_2$, already excluded. At a successful new place $p>r'_p=Lm>B_2$ so $p\nmid n$ too. Thus (5) applies and its first rank is at least $n^{1-\eta}$. It is a proper divisor since $r_p\mid 3^j Lm$.

For fixed $d,t$ all these primes are distinct. The orientation at $L$ rules out conjugation between distinct choices of $\mathfrak a I$, and the unique medium prime in $I$ recovers $J$ by removal. As $d$ varies, (5) runs through all labels. Choose $\delta$ sufficiently small then $U$ sufficiently large that the above lower bounds give $4^s2^i\ge(\log X)^{\kappa-\varepsilon}$. The upper limiting fraction of exceptions for fixed $j,L$ is $O(1/(\eta U))$ for arbitrarily large $U$, hence zero. Finally $v_3(n)$ has a geometric tail, and the upper density of integers divisible by none of a finite list of split primes $L$ is $\prod_L(1-1/L)$, arbitrarily small by divergence of their harmonic sum. This proves (1), taking a finite union for the two marks.

## Proof at exact rank

Take $j=0$, fix $L=7$, and use squarefree rational $m_0\le Y^{1/4}$ supported on admissible primes. For each $m_0$, write $s=s(m_0)$ for its number of split factors. There are $3^s$ squarefree ideals $J$ of exponent $m_0$, since each split factor allows either orientation or both. Partition them according to the required final ray class. One class works for at least $c\,3^s$ ideals, where $c>0$ is independent of $Y,m_0$.

Take split prime ideals $\mathfrak l_*$ of that class with rational norm $\ell$ in
$$
                  \frac{Y}{2Lm_0}<\ell\le\frac{Y}{Lm_0}.
$$
There are $\gg Y/(m_0\log Y)$ distinct such $\ell$ by the fixed ray class prime ideal theorem, uniformly since the lower endpoint tends to infinity and the list is finite. The only possible old place is above $\ell$ since it must be the largest factor. It would require $r_\ell=Lm_0$. The sum of $\log\ell$ over these old candidates is $O_L(m_0^2)$ by the pole height of $[Lm_0]\phi(M)$, independently of the orientations. This discards $O_L(m_0^2/\log Y)$ primes, negligible even at the upper end of the $m_0$ range.

We obtain distinct ranks $n=Lm_0\ell$ since the largest factor recovers $\ell$. Each has at least $c\,3^s$ distinct primes **per test and label** by (4), (5) and the fixed orientation at $L$. For clarity, $d$ selecting a particular label can depend on $n$, but all three $d$ work at each of these ranks.

For $z=1$ or $3$ the needed harmonic estimate is
$$
  \sum_{m_0\le Y^{1/4}}\frac{z^{s(m_0)}}{m_0}
      \gg(\log Y)^{z\rho_s+\rho_i}
$$
on the allowed integers. Indeed take the Euler product over admissible primes $l\le Y^\tau$ of $1+w_l/l$ with $w_l=z$ for split and 1 for inert. It has this order by the harmonic sums. In the corresponding probability distribution prime choices are independent with probabilities $w_l/(l+w_l)$. The mean of $\log m_0$ is at most $(3\tau+o(1))\log Y$ so a small fixed $\tau$ retains at least half the weight by Markov. For $z=1$ we may also impose $s(m_0)\ge(\rho_s-\delta)\log\log Y$ for fixed $\delta>0$, since its mean is $\rho_s\log\log Y+O(1)$ and its variance $O(\log\log Y)$.

For (2) use $z=1$, choosing $\delta$ small and $U$ large enough that $(\rho_s-\delta)\log3>\beta-\varepsilon$ and $\rho_s+\rho_i>1-\varepsilon$. For (3) use $z=3$ and $3\rho_s+\rho_i>2-\varepsilon$. In both cases multiply the harmonic lower bound by the factor $Y/\log Y$ from the final prime. It suffices to run the construction for $M=H$. The successful ranks are odd, so doubling preserves the order modulo $B$, permutes the three labels and leaves the normalized depths unchanged. The very same witnesses therefore give the estimates for $P$ on the same ranks. This completes the two exact-rank arguments.

## How the counts are distributed among divisors

There is a way to keep all six tests at the **same first ranks**, even when the ambient index $n$ is arbitrary outside a density-zero set. For fixed $0<u\le1$, let
$$
    h(u)=-u\log u-(1-u)\log(1-u),\qquad h(1)=0.
$$
For every fixed $0<\eta<1$ and $\varepsilon>0$, almost every $n$ has at least
$$
        (\log n)^{(\log2+h(u))/2-\varepsilon}
$$
distinct proper divisors $r\ge n^{1-\eta}$ with
$$
        N_*(r)\ge (\log n)^{u(\log3)/2-\varepsilon}. \tag{7}
$$
For $u=1$, this gives the exponent of (2) at many nearby divisors of almost every index. For $u=3/4$, the sum of the two exponents before losses is $\kappa$.

**Proof.** Use the density-one construction with $M=H$ and $j=0$ throughout, now asking only for a divisor of $n$. We can drop the condition $v_3(n)=0$ since $3$ never enters $Lm$ and we are making no label prescription at $n$. Choose exactly $b=\lfloor us\rfloor$ of the small admissible split primes, and an arbitrary subset of the small admissible inert ones. For each support there are $3^b$ choices of orientations including both. As in (2), one final ray class works for at least a fixed positive fraction of them, and we use **one** medium prime for this class. All these choices now have the same exact rank $r=Lm$ prime to 6. They work for both marks as in (2). Distinct supports give distinct $r$, recoverable by their small factors. The earlier old-place exclusion still applies since $r\mid n$. We get $\binom{s}{b}2^i$ such ranks. The same second moments give $s,i=O(\log\log X)$ with probability tending to one. Stirling's formula gives $\log\binom{s}{b}=s h(u)+O(\log(s+2))$. The choices of $\delta,U$ and the finite list of $L$ finish the proof as for (1).

**Size of the gap.** The construction omits a second medium prime, so every one of the constructed ranks satisfies $r\le n/B_2$. At $n$ the combined weight of **all** contacts of these ranks is
$$
          \ll n^2\sum_{d>B_2}d^{-2}+\log n=o(n^2)
$$
by [the mass formula and return corrections](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth). Thus even many first ranks very close in logarithm can contribute negligible weight when they return. This explains why the estimate cannot be transferred to the full height simply by counting successes.

### What can one witness per ideal achieve?

The numbers of ideals of additive exponent dividing $n$ and exactly $n$ are respectively
$$
 C(n)=(2v_3(n)+1)
        \prod_{\ell^a\parallel n,\ \ell\text{ split}}(a+1)^2
        \prod_{\ell^a\parallel n,\ \ell\text{ inert}}(a+1),
 \qquad
 A(n)=2^{\mathbf1_{3\mid n}}\prod_{\ell^a\parallel n,\ \ell\text{ split}}(2a+1).
$$
Indeed the two orders at a split prime have maximum at most $a$ or exactly $a$. At 3 one takes the ceiling of half the ideal order. At density one of the indices, in the sense of convergence in probability,
$$
        C(n)=(\log n)^{\kappa+o(1)},\qquad
        A(n)=(\log n)^{\beta+o(1)}.
$$
To see this, count distinct split and inert factors through $X^{1/4}$ by the second moments used above. Each count is $(1/2+o(1))\log\log X$ in probability, with at most four factors above that threshold. The mean of $\sum_{\ell^k\mid n,\ k\ge2}1$ is bounded by $\sum_\ell 1/(\ell(\ell-1))$, so all extra powers contribute $o(\log\log X)$ to the logarithms in probability. Finally
$$
       \sum_{n\le Y}A(n)
       \le 2Y\prod_{\ell\le Y,\ \ell\text{ split}}
                         (1+2/(\ell-1))\ll Y\log Y
$$
by expanding $2a+1=1+2\sum_{b=1}^a1$ and applying Mertens in progressions. Thus (1) and (3) approach the available counts up to arbitrarily small powers of the logarithm for a method extracting one witness per ideal. We have **no** such upper bound on the number of primes per ideal or on their total logarithmic weight.

### A consequence for primitive triples

For almost every primitive positive $a+b=c$, $a\le b$, $abc=6v^3$ ordered by $c$, for both $t=2,3$ and every entry $A$, (1) gives
$$
 \log\prod_{\substack{p\equiv1\bmod3,\ p\mid A\\ t\nmid v_p(A)/3}}p
       \ \ge\ (\log\log c)^{1+\kappa-\varepsilon}.
$$
Use the [identification with the generator orbit](../orbits/ODD-ORBIT.md#consequence-for-the-family-of-triples) and (1) with smaller $\varepsilon$ to absorb the fixed constant in $\log\log c=2\log n+O(1)$.

## Checks and limits

[The PARI check](../../scripts/verify_return_tests.gp) takes $M=H$, $d=j=0$, $\alpha=-3-2\zeta$ and the two other factors $-5,3+4\zeta$ of norms 25 and 13. It verifies the polynomial $F=x^3-(72+108\zeta)/7$ and all six nonzero kernel points modulo 27031. The exact product reduces to $1626+271\zeta$ at $q=7577$. It passes both power tests there. For this small example $q+1=18\cdot421$ so the check retains the extra factor 9 in the scalar modulus. All sixth roots of unity are cubes and squares in this residue field. The check directly examines the small exceptional places. It does not use the asymptotic sieve choices. Independently the group order of the **point** $H$ modulo 27031 is $455=7\cdot5\cdot13$, prime to 3, and the normalized depth is one.

[An ordinate-based check](../../scripts/verify_scalar_tests.gp) instead uses the products from [the original calculation](../orbits/GENERAL-RECIPROCITY.md#a-product-testing-one-label) with $[3^j]H+dT$ at $j=0,1,2$. It tests translation by a rational scalar at a nonrational argument, and verifies depth-one contacts for $P$ at ranks 35, 105 and 315. The two scripts check examples. Neither gives a distribution estimate.

The remaining [global inequality](../orbits/FIXED-ORBIT.md#what-remains-to-bound) asks for asymptotically the entire mass of each new rank in distinct-prime weight. In (1) the witnesses can all come from smaller ranks. In (2) even the ranks counted there could lose most of their mass at large exceptional primes.
