# An average bound for the missing contact excess

On the [integer orbit](DIVISION-DEPTH.md) the unresolved term is the sum of extra layers at the primes reaching a label for the first time. Here we bound that entire sum, without a cutoff on primes or depth, in a different range. We vary the initial fraction and keep the map fixed. We obtain a finite limiting mean, an exponential tail and a height inequality with a power saving in the exceptional proportion.

The four tests are multiplication by 2, 3 and 4 on the cubic cover and the [degree-seven Frobenius comparison](../foundations/FROBENIUS.md). The arguments use classical elliptic curves, elementary counting and Hasse's bound. The application to these maps and the calculations below are project derivations. We make no claim of priority for the sieve. The proof uses neither abc nor a heuristic distribution for Fermat quotients.

## The results

Sample uniformly from
$$
 \mathcal T_X=\{t=a/c:0<a<c\le X,\ (a,c)=1,\ 2a\ne c\}.
$$
Excluding $1/2$ avoids a torsion mark. For each $t$ choose the cubic twist $C_m$ with $t(1-t)=m u^3$ as in [the twist construction](../foundations/SYMMETRY.md#archimedean-mass-and-the-cubic-cover), taking $m$ cube-free and positive. Put $P=(-4mu,4m(1-2t))$. Write $R_n(t)$ for the parameter of $[n]P$, independent of the choice of sheet. Let $R_\beta$ denote the norm-seven map over $K=\mathbf Q(\zeta_3)$, of degree seven. Multiplication by 7 has degree 49.

For $n=2,3,4$ let $D_n(t)$ be the excess at first rank $n$. At a prime $p\ge5$ with $t$ reducing away from $0,1,\infty$ where $R_n(t)$ first hits one of them, write $3e_p$ for its depth there and count $(e_p-1)\log p$. For the seventh-degree map do the analogous **one step** from $t$ to $R_\beta(t)$, summing over prime ideals of $K$ away from $2,3,7$ with $\log N\mathfrak p$. Denote this sum by $D_\beta(t)$, before division by the field degree.

1. There are constants $C,\eta>0$ such that, simultaneously for the four maps,
   $$
    \Pr_X\{\max_i D_i>u\}\le C e^{-\eta u}\quad(u\ge0).
   $$
   In particular the excess has bounded moments of every fixed order. We compute the limiting means below.
2. For a map $R$ of degree $d$ on the list put $y=R(t)$. Write $\mathcal R(y)$ for the sum of $\log N\mathfrak p$ over the distinct primes where $y$ reduces to $0,1,\infty$, divided by the degree of the fixed field of the map. Use $\mathbf Q$ for the integer maps, $K$ for $R_\beta$. With the usual absolute logarithmic height,
   $$
    h(y)=d\log c+O(1),\qquad
    \Pr_X\{ |\mathcal R(y)-(d+2)\log c|>u\}\le C e^{-\eta u}.
   $$
   Thus $\mathcal R(y)-h(y)$ is typically $2\log c$ up to a bounded-in-probability error. For every fixed $\epsilon>0$ outside a proportion $O_\epsilon(X^{-\delta_\epsilon})$ we have
   $$
    \left|\mathcal R(y)/h(y)-(1+2/d)\right|<\epsilon
   $$
   for some $\delta_\epsilon>0$ as $X\to\infty$. To divide by the height discard $c\le\sqrt X$, a proportion $O(1/X)$. This proves $h(y)\le\mathcal R(y)$ outside a power-saving exceptional set in these samples. For rational $y$ the radical here is exactly the log radical of the primitive triple, even if $y$ lies outside $(0,1)$.

There is a change of quantifiers. This sample ranges over twists, usually with many primes in the starting triple. The single twist and growing multiplication index in [the outstanding height test](DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem) constitute a thin sequence here. Even a power saving in the whole sample cannot bound that sequence.

## From the marked logarithm to binary forms

Define these polynomials in $z$, in order of the final labels $0,1,\infty$.
$$
\begin{aligned}
 f_2&=(z+1,\ z-2,\ 2z-1),\\
 f_3&=(z^3+3z^2-6z+1,\ z^3-6z^2+3z+1,\ z^2-z+1),\\
 f_4&=(z^4+10z^3-12z^2+4z-2,\ z^4-14z^3+24z^2-14z+1,\\
    &\hspace{3em} 2z^4-4z^3+12z^2-10z-1),\\
 f_\beta&=(z^4+z^3+6z^2-14z+7,\ z^4-5z^3+15z^2-5z+1,\\
    &\hspace{3em}7z^4-14z^3+6z^2+z+1).
\end{aligned}
$$
Let $F_i(a,c)$ be the product of the three separately homogenized entries of $f_i$. The degrees are $3,8,12,12$. Put $S_i=\{2,3\}$ in the first three cases and $S_\beta=\{2,3,7\}$. Write
$$
 D_S(F)=\sum_{p\notin S} (v_p(F)-1)_+\log p .
$$
Then **exactly** $D_i(t)=D_{S_i}(F_i(a,c))$.

To check the polynomials, scale the cover to $Y^2=X^3+1$ over the algebraic closure with $Y=1-2z$. Doubling and tripling by the chord law give
$$
 R_2(z)=\frac{(z-1)(z+1)^3}{(2z-1)^3},
 \qquad
 R_3(z)=\frac{(z^3+3z^2-6z+1)^3}{27z(z-1)(z^2-z+1)^3}.
$$
Subtract each from 1 and compose $R_2$ with itself to get the remaining rational factors. For example the three quartics for $R_4$ come from pulling back the three linear factors through $R_2$. For $R_\beta$ take norms of $A,B,D$ in [the degree-seven formula](../foundations/FROBENIUS.md#a-map-one-can-compute-directly). The norm of $u+v\beta$ is $u^2-uv+7v^2$. The displayed quartics include both conjugates, so this calculation descends without a choice of prime over a split rational prime.

All the zeros in each list are simple, disjoint from the starting labels and disjoint across the lists outside the excluded primes. For example the ordinary discriminant of $z(1-z)$ times all entries of the first three lists is $2^{32}3^{352}$. Including the last list gives $2^{32}3^{847}7^7$. Leading coefficients are units outside the respective sets. For a rational input and a divisor of a norm in the last list, the two conjugate factors cannot vanish at the same place. Thus such a prime splits and the contribution of that norm comes from one place of the chosen map. For the rational maps the exact rank follows from the group law modulo the three-element subgroup $B$, since a first rank divides any return index. The earlier factors at ranks 1 and 2 have been removed from $f_4$.

At a new contact the twist is good and $p$ does not divide the group order, by the same order-three and Hasse argument as in [the local formula](DIVISION-DEPTH.md#an-exact-local-formula). The invariant logarithm on the twist will be written $\ell$. Translation by the matching point of $B$ gives
$$
 e_p-1=v_p\big(\ell(P)/p\big).
$$
Indeed the multiplier $n$ or $\beta$ is a local unit, the formal logarithm preserves order, and the projection cubes the parameter. Thus $D_i$ really counts the excess detected by [the Frobenius-fixed lift against the Hodge plane](../foundations/RECONSTRUCTION.md#two-measurements). Simplicity of the relevant factor shows exactly one lift of a root per additional digit. In the following estimate the large-prime step turns these local statements into a bound on their sum.

For the full radical let $G_0=ac(c-a)$. Away from the finite sets, the rational supports are those of
$$
 G_0 F_2,\qquad G_0 F_3,\qquad G_0 F_2 F_4,
$$
respectively. In the last case of degree seven the normalized radical is the log radical of $G_0$ plus **half** that of $F_\beta$, up to $O(1)$. The starting labels are unchanged at both places over a split prime. The weighted degrees are therefore $6,11,18,9$, respectively $d+2$. The logarithmic height identity follows from the degree of a fixed map of projective lines.

## Bounding the losses uniformly in the sample

Here is the counting lemma we need. Let $F$ be a fixed squarefree homogeneous integral form in two variables, each factor having degree at most four. Remove the finitely many primes in $S$ where the projective zero set fails to be étale of the correct degree. Omit any primitive pair giving zero. For positive $X$ large enough, all probabilities below are on the remaining primitive triangle of size $\asymp X^2$.

**Counting one root.** A projective root modulo $m$ imposes a congruence $a\equiv rc\bmod m$ in an affine chart, or the analogous projective relation. Any two solutions have determinant divisible by $m$. The fractions $a/c$ of distinct primitive pairs consequently differ by at least $m/X^2$. Thus a single root accounts for at most $1+X^2/m$ pairs. For primes outside $S$ every root has a unique lift at each depth. For any $m$ supported there the number of roots is at most $d^{\omega(m)}$ for $d=\deg F$.

**Large squares.** For $Z\ge2$ we claim
$$
 \Pr_X\{\exists p>Z,\ p\notin S,\ p^2\mid F(a,c)\}
 \ll_F Z^{-1}+X^{-1/16}. \tag{1}
$$
For $p\le X^{2-1/16}$ this follows by summing the single-root estimate with $m=p^2$, since the terms $1/X^2$ together cost at most $X^{-1/16}$. Beyond this range only a quartic factor $f$ can be responsible when $X$ is large. Indeed the factors have disjoint roots outside $S$. Then
$$
 f(a,c)=k p^2,\qquad 0<|k|\ll_F X^{1/8}.
$$

We give the square test for each such signed $k$. Work first on the full integer square $1\le a,c\le X$, allowing nonprimitive pairs. For primes $\ell$ in $[X^{1/3},2X^{1/3}]$ outside the fixed bad set, consider the indicator $I_\ell$ that $kf(a,c)$ is a square or zero modulo $\ell$. These primes do not divide $k$ for sufficiently large $X$. The mean $\mu_\ell$ over a full residue square is $1/2+O_f(\ell^{-1/2})$. Indeed for $c\ne0$ reduce to $k f(z,1)$ by homogeneity. The smooth completion of $y^2=k f(z,1)$ is a genus-one curve with at most two points at infinity. Hasse's bound gives the required character sum (equivalently apply the Weil bound for curves). The zero values and the line $c=0$ change the mean by $O_f(1/\ell)$.

For distinct $\ell,\ell'$ the complete mean of $(I_\ell-\mu_\ell)(I_{\ell'}-\mu_{\ell'})$ modulo their product is zero by the Chinese remainder theorem. On the square of side $\lfloor X\rfloor$ the incomplete strips give error $O(\ell\ell'/X)=O(X^{-1/3})$. If $N\gg X^{1/3}/\log X$ primes are used, the second moment of $\sum_\ell(I_\ell-\mu_\ell)$ is at most $O(N+N^2 X^{-1/3})$. At a solution every indicator is one, giving a sum $\gg N$. The resulting proportion for each $k$ is $O(X^{-1/3}\log X)$. Sum over $k$ and the fixed list of factors and restrict to the primitive triangle. This proves (1). This extra step is why primes of size close to $X^2$ cause no loss in the limiting mean.

**Accumulation of small squares.** Put $D=D_S(F)$. For $0\le u\le(\log X)/8$ take $Z=e^u$, increasing constants for bounded $u$. Outside the event (1), if $D\ge u$ then
$$
 \prod_{p\notin S} p^{(v_p(F)-1)_+}
$$
has a divisor $m\in[e^u,e^{2u}]$, obtained by multiplying its prime factors one at a time. Consequently $m\operatorname{rad}m\mid F$ and $m\operatorname{rad}m\le X^{1/2}$. The one-root estimate bounds this probability by
$$
 \ll\sum_{m\ge e^u}\frac{d^{\omega(m)}}{m\operatorname{rad}m}
 \le e^{-u/2}\prod_p\left(1+\frac d{p(\sqrt p-1)}\right).
$$
The product converges. Adding (1) gives exponential decay up to $(\log X)/8$. Beyond that point use monotonicity and $D\le d\log X+O_F(1)$ to obtain exponential decay with a smaller fixed exponent throughout. This proves the first result.

**Passing to heights.** At each excluded prime the full valuation $v_p(F)$ also has a uniform exponential tail. In the two primitive charts on $\mathbf P^1(\mathbf Z_p)$ the zeros of $F$ are simple over $\mathbf Q_p$. Near each zero its valuation is a constant plus the valuation of the distance to the zero. On the compact remainder it is bounded. Thus $v_p(F)\ge j$ lies in a fixed number of projective disks modulo $p^{j-O_F(1)}$ for $j$ large. Apply the same spacing estimate and use $j\log p\le d\log X+O_F(1)$ for nonzero values to absorb the $1/X^2$ term. At infinity,
$$
 \log|F(a,c)|=d\log c+\log|F(t,1)|.
$$
An error below $-u$ requires $t$ within $O_F(e^{-u})$ of one of finitely many simple real roots. The same spacing with modulus 1 and the bound $|F(a,c)|\ge1$ give exponential decay. The positive error is bounded. Applying these estimates to the full supports above proves the radical assertion. There are only finitely many errors to add, so no independence is needed.

## Limiting law and numerical check

For $p\notin S_i$ put $\rho_i(p)=\#\{z\bmod p:F_i(z,1)=0\}$. At fixed $p$, for any $j\ge1$,
$$
 \lim_{X\to\infty}\Pr_X\{v_p(F_i)\ge j\}
 =\frac{\rho_i(p)}{(p+1)p^{j-1}}.
$$
Primitive pairs equidistribute over the primitive residue pairs modulo every fixed modulus. To see it, exclude common divisors by Möbius inversion. Only divisors coprime to the modulus enter for an allowed residue pair, and their main terms are the same for every such pair. The summed boundary error is $O_m(X\log X)$. Dividing by the number of unit scalars gives $p^{j-1}(p+1)$ projective classes. This proves the formula and independence over any fixed set of distinct primes.

In the limit, take independent valuations with these tails and sum their excesses times $\log p$. Only finitely many terms are nonzero almost surely by summability. Estimate (1) lets the prime cutoff tend to infinity after taking the limit for finite sets. This proves convergence in distribution. The exponential bound gives uniform integrability of all powers, hence convergence of moments. In particular
$$
 \boxed{\quad\lim_{X\to\infty}\mathbf E_X D_i =
       \sum_{p\notin S_i}\frac{\rho_i(p)\log p}{p^2-1}.\quad}
$$
This comes from summing the valuation tails starting at $j=2$. Independence here is across primes for a given map. At a fixed prime the different rows can have mutually exclusive roots.

The [Python check](../../scripts/check_average.py) uses the chord law on 772 fractions and tests unique lifting at selected primes. [PARI/GP](../../scripts/verify_average.gp) computes the root sum through 100,000 and separately factors the inputs. The omitted tail of each series is less than $0.001502$ by integrating $12\log x/x^2$ and correcting by $(1-10^{-10})^{-1}$. The sample at $X=800$ contains 194,748 fractions.

| Map | Series through 100,000 | Mean at 100 | Mean at 400 | Mean at 800 | Nonzero at 800 |
| --- | ---: | ---: | ---: | ---: | ---: |
| $[2]$ | 0.60473 | 0.37614 | 0.48250 | 0.51328 | 40,900 |
| $[3]$ | 0.32720 | 0.32432 | 0.32715 | 0.32724 | 20,206 |
| $[4]$ | 0.25082 | 0.23353 | 0.25444 | 0.25381 | 15,012 |
| $[\beta]$ | 0.22216 | 0.22608 | 0.22487 | 0.22191 | 12,836 |

The tail bound concerns truncation of the **series**. There is no such small error promised at a finite sample size. Doubling illustrates slow convergence. Its linear factors have size at most $2X$, so the sample cannot see any squared prime above $\sqrt{2X}$.

## How far does the method extend?

For any fixed integer $n>1$ the same cover gives a reduced first-rank divisor on the parameter line. Geometrically the preimage of the labels under $[n]$ has $3n^2$ points upstairs, three fixed under the deck action and the rest in triples. Exact first rank $n$ gives $J_2(n)$ free orbits since $E/B$ has $J_2(n)$ elements of exact order $n$ and each has three preimages. At good primes away from $n$ these sets remain disjoint by finite étaleness. The resulting degree-$J_2(n)$ binary form over $\mathbf Q$ controls the same local excess outside a finite set.

A bound for the **deepest** layers survives even in large degree. If the largest irreducible factor has degree $b$, set $h=\max(2,\lceil b/2\rceil)$. The proof gives an exponential tail and a finite limiting mean for
$$
 \sum_{p\notin S} (v_p(F)-h+1)_+\log p .
$$
Here one sieves for $p^h$ instead of $p^2$. Up to $X^{2-1/(8h)}$ the same spacing proof applies. Above that threshold only degree $2h$ factors can occur for large $X$ and $f(a,c)=kp^h$ with $|k|\ll X^{1/8}$. Take a prime $l\mid h$ and auxiliary primes $\ell\equiv1\bmod l$ of size $X^{1/3}$, available by the prime number theorem in progressions. Test whether $k^{l-1}f$ is an $l$th power or zero. The residue density is $1/l+O_f(\ell^{-1/2})$ by the Weil bound for the smooth model of $y^l=k^{l-1}f(z,1)$, geometrically integral by the simple zeros. The genus is bounded in terms of the fixed degree by Riemann–Hurwitz. The second moment proof is unchanged. For the small-prime product one now needs $m(\operatorname{rad}m)^{h-1}\mid F$ and uses $u\le(\log X)/(4h)$. The series for the mean starts at $j=h$.

For example at $n=5$ the three new factors have degree eight by the three label fibers, each with one old label and eight triple roots. This bounds the excess above **three** normalized layers. The losses at layers two and three still matter. Even with fixed $n$ the proof does not automatically control all the excess when the factors have degree greater than four.
