# From an elliptic point to three integral matrices

[Strengthened two-slot lemma](CUBIC-WRONSKIAN.md) · [Both kinds of primes](CUBIC-TORSOR.md) · [The contact atlas](../jets/CONTACT-ATLAS.md) · [Height comparisons](README.md)

**Project derivation for review, 12 December 2026.** We construct a simultaneous comparison for the rational orbit using only **two Witt slots at an auxiliary prime**. The key is to work on a smooth diagonal cubic. A polynomial along its first arithmetic jet can vanish at all three points over a chosen coordinate hyperplane at low cost. A large square factor of that coordinate then forces a measurable saving. The three matrices are fixed *before* choosing the auxiliary prime or the target.

**What we assume.** The construction of the matrices, their estimates and the matching polynomial below use no conjectural height bound. For the **global conclusion** the brief argument on this page invokes the [finite obstruction theorem, §2 of OpenAI's abc manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L769-L825). This is a substantial external input about lists of matrices. The [two-slot derivation](TWO-SLOT-BOUND.md) instead reduces this case to the separate adelic comparison theorem A.1. Neither route takes the abc or Vojta conclusion as an assumption. Our reduction adapts the manuscript's [digit and coefficient pairing method, §4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1504-L1861). The [cubic argument](CUBIC-JETS.md) replaces its general simultaneous vanishing step for this family. We make no priority claim or identification with Alpöge's unpublished proposal.

## A square factor measures the problem

At $[n]P$ on $Y^2=X^3+576$ with $P=(-15/4,183/8)$ write $t=(24-Y)/48=A/C$ in lowest terms and $B=C-A$. Set $h=\log\max(|A|,|B|,|C|)$. The [orbit identities and approximation argument](../orbits/DIVISION-DEPTH.md#proof-of-the-proportions) give
$$
 |ABC|=6u^3,\qquad u\in\mathbf Z_{>0},\qquad
 \log u\le h,\qquad \log u=h+o(h),\qquad h\asymp n^2 .
$$
The asymptotic uses the ordinary, ineffective Roth theorem. At $q\ge5$, let $m_q=v_q(u)$ and define
$$
 Y_*=\prod_{q\ge5}q^{\lfloor m_q/2\rfloor},\qquad
 D_n=\log\#\mathcal D_n=\sum_{q\ge5}(m_q-\mathbf1_{q\nmid m_q})\log q .
$$
Here $\mathcal D_n$ is the [quotient of two lattices](../jets/CONTACT-ATLAS.md#what-is-being-compared). The largest square dividing the prime-to-six part of $u$ is $Y_*^2$. We have
$$
 \boxed{\quad \log Y_*\le D_n\le \tfrac52\log Y_* .\quad}                 \tag{1}
$$
Indeed the ordinary excess $(m-1)_+$ is between $\lfloor m/2\rfloor$ and twice that number. At a positive multiple of $q$ the Euler loss is $m$ instead. For odd $m$ in this case $m\ge5$, so $m\le(5/2)\lfloor m/2\rfloor$. The coefficient is sharp at $m=q=5$, realized by $n=625$. [Lean checks](../../formal/SquareContact.lean) include zero, this sharp case, weighted sums and the numerical margin estimates.

Suppose $D_n\ge\eta h$ for unbounded $n$ and some fixed $0<\eta\le1$. Split the signed entries $A,B,-C$ as $c_i u_i^3$, where the $u_i$ are positive, $\prod_i u_i=u$ and $c_i\in\{\pm1,\pm2,\pm3,\pm6\}$. This is possible by pairwise coprimality and the factor 6. The $u_i$ are pairwise coprime. Relabel so that the largest square divisor away from 2 and 3 occurs in $u_2$. Then
$$
 c_1u_1^3+c_2u_2^3+c_3u_3^3=0,\qquad
 u_2=x y^2,\qquad \log y\ge 2\eta h/15 .                                \tag{2}
$$
Here $y$ is the positive square root of that divisor. We allow $x$ and $y$ to share primes. For instance at $n=21$, the square root for the coordinate over label 1 includes 181, as the valuation is exactly two there. No information on the squarefreeness of any outstanding cofactor is needed.

## What the finite obstruction tests

Use the following special case of the external theorem. Fix constants $C_*\ge1$, $0<\rho,\zeta\le1$, Witt length two and a positive integer $T_0$. For every sufficiently large digit parameter $k$ and given bounds on the input dimension and the ratio of rows to columns, there are a list length $L$, a lower height and a separation factor $\Lambda>1$ forbidding the following simultaneous data.

* Integer vectors $z_j$ of a common dimension with $\|z_j\|_\infty\le\exp(2h_j/k)$. Heights start above the lower bound and grow by factors at least $\Lambda$.
* For every sufficiently large multiple $T$ of $T_0$, three full column rank integral matrices $S_{ji}$ per label $j$, of common dimensions, supported on disjoint row blocks for $i=1,2,3$. The row count grows polynomially in $T$ for the fixed list. For the maximum entry norms with $|q|_q=1/q$,
$$
 \max_i\log\|S_{ji}\|_\infty\le3Th_j,\qquad
 \sum_v\min_i\log\|S_{ji}\|_v\le-\zeta Th_j .                             \tag{3}
$$
* For each such $T$ and arbitrarily large auxiliary primes $p$, every target $j_*$ admits a matrix $G$ of scalar polynomials over $\mathbf F_p$ in the slots of the input, of weight at most $C_*Tp$. At every $z_j$ the three products $GS_{ji}$ agree as Witt jets through weight $\rho Tp$. At the target the common jet is the identity. The residual matrices are interpreted over $\mathbf F_p$.

For the manuscript's number field condition take $\mathbf Q(\sqrt{-3})$ and split auxiliary primes $p\equiv1\bmod 3$. Its normalized sums on rational data agree with (3). There are arbitrarily large such primes, for example by taking prime factors of $m^2+m+1$ with $m$ a multiple of 3 and of all previously chosen primes. Taking a placewise minimum in (3) is essential. The product formula on a single matrix does not exclude these data.

## The common digit array

Choose an even $M\ge300/\eta$ and put
$$
 T_0=2M,\quad \rho=\frac{1}{100M^2},\quad
 \zeta=\frac{1}{M^2},\quad C_*=8 .
$$
Take $k\ge100M^2$ large enough for the obstruction. Discard a finite initial set so that $\log u\ge(1-M^{-2})h$. For each label write $u_1,x,y,u_3$ in base $b=\lceil\exp(h/k)\rceil$. Include $b$ itself together with all digits in $z$. Every coordinate is at most $2\exp(h/k)$, which suffices at $h\ge k\log 2$. A value $w$ uses at most $1+k\log(w)/h$ digits. Pass to an infinite subsequence on which the signed coefficients, the permutation and the four digit counts are fixed. Thus the dimension $f$ satisfies $f\le 1+4(k+1)$.

Use the **same** four polynomials $g_1,g_x,g_y,g_3$ at every label. A block with $b'$ digits has polynomial $\sum_{a=0}^{b'-1}t_a t_b^a$ in its digit variables and the common base variable. Each has degree $b'$ and coefficient sum $b'$. Put $g_2=g_xg_y^2$. Since $u_i^3\le e^h$,
$$
 \max_i\deg g_i\le k/3+3,\qquad
 (k/3+3)(3+4/M^2)\le \mu:=k(1+2/M^2).
$$
We will obtain aspect ratio at most $3(8k/\rho)^{1+4(k+1)}$. Take the list parameters supplied by the obstruction for these bounds. Select $L$ labels as far apart and as large as required, increasing the starting height for the archimedean estimate below. For every sufficiently large $p$, all entries are units modulo $p$. Their Witt vectors satisfy the cubic exactly, by the integer map $\mathbf Z\to W_2(\mathbf F_p)$. The [strengthened two-slot lemma](CUBIC-WRONSKIAN.md#strengthened-two-slot-lemma) gives every target for all multiples of $T_0$, even if two base points coincide modulo $p$. We use the split primes for the stated external theorem. The [torsor construction](CUBIC-TORSOR.md) supplies the polynomial identities at the inert primes too.

## Integral matrices and the saving

Write $T=MN$ with $N$ even and $J=\lfloor \rho T\rfloor$. Define
$$
 H_1=g_1^{T-2J},\qquad H_3=g_3^{T-2J},\qquad
 H_2=g_x^{T-2J}g_y^{2T+N/2-2J},\qquad
 L_i=\lceil\mu T\rceil+J-\deg H_i .
$$
Here $\deg H_i\le\mu T$, since $g_y$ has degree at most $1+k/6$, and
$\deg H_2\le T(k/3+3)+(N/2)(1+k/6)$. Put one row block per $i$ with rows $|I|\le L_i$ and columns $|K|\le J$ indexed by multi-indices in $f$ variables. The $i$th matrix vanishes outside that block and has entries
$$
 S_{ji}[(i,I),K]=[w^K]\ H_i(z_j+w)(z_j+w)^I .                           \tag{4}
$$
The matrix has full column rank because translation of polynomials of degree at most $J$ spans the truncated ordinary jets, and multiplication by $H_i$ is invertible there over $\mathbf Q$ at $z_j$. There are $\binom{J+f}f$ columns and $\sum_i\binom{L_i+f}f$ rows. For sufficiently large $T$, $L_i\le2kT$ and $J\ge\rho T/2$, giving the asserted aspect bound by the product formula for binomial coefficients. This also gives polynomial growth.

At a finite prime use the block belonging to the entry containing that prime. Extracting any coefficient through order $J$ consumes at most $J$ factors in each power. Thus the saving at finite places, divided by $T$, is at least
$$
 -\frac1T\sum_{v\ne\infty}\min_i\log\|S_{ji}\|_v
 \ \ge\ (1-3\rho)\log u+\frac{\log y}{2M}
 \ \ge\ (1-3\rho-M^{-2}+\eta/(15M))h_j .
$$
Coprimality is needed between the three entries only. At infinity the coefficient sum of $H_i(t)t^I$ is at most $(k+1)^{4T}$. Translation by $z_j$ costs at most $3\exp(h_j/k)$ per degree. As the total degree is at most $\lceil\mu T\rceil+J$, we have
$$
 \frac1T\log\|S_{ji}\|_\infty
 \le 4\log(k+1)+(\mu+2)(h_j/k+\log3)
 \le (1+4/M^2)h_j
$$
once $h_j\ge M^2(4\log(k+1)+(\mu+2)\log3)$. Since $\eta/(15M)\ge20/M^2$, these estimates give (3) with room to spare.

## One polynomial matrix for all three blocks

Fix $T,p$ and a target on the selected list. Apply the two-slot lemma and substitute $U_i=g_i(Z)$ using Witt arithmetic, with $Z$ the $f$ input vectors of length two. Call the resulting polynomials $\Phi_i$. They agree on the required jets since in the Witt difference $g_i(z+\Xi)-g_i(z)$ the two slots have increment orders at least $1,p$, by the ring laws. The common value is nonzero at the target. The weight of $\Phi_i$ is at most $\mu Tp$. The part of any monomial's weight coming from slots of index one is at most $(3+4/M^2)Tp$, **independently of $k$**, by the final substitution observation of the lemma.

Put $U=Z_0^p$ componentwise. By the extra divisibility in that lemma the respective polynomials contain the factors
$$
 B_1(U)=g_1(U)^T,\quad B_3(U)=g_3(U)^T,\quad
 B_2(U)=g_x(U)^T g_y(U)^{2T+N/2}.
$$
Indeed $(p-1)N\ge pN/2$ and the digit polynomials are defined over the prime field. Divide by $B_i(U)$ and take each remaining exponent of a base slot modulo $p$. Restoring the factors writes $\Phi_i$ as a sum of terms $m(Z)Q(U)$ with $Q(U)=B_i(U)U^I$. Here $m$ is a monomial times a scalar and
$$
 \deg_Z m\le(3+4/M^2)Tp+f(p-1),\qquad
 \deg_Z m+p\deg Q\le\mu Tp .
$$
The bounds survive division because weighted degrees of nonzero products add, and the divisor has no positive slots.

Introduce independent ordinary variables $t$. In each term replace $Q(U)$ by
$$
 \sum_{|K|\le2J} [w^K] Q(t+w)\,(U-t)^K .
$$
At $Z=z_j+\Xi$ in Witt coordinates and $t=\bar z_j+w$ in ordinary coordinates, $U-t=\Xi_0^p-w$ since the bases are in $\mathbf F_p$. Terms of order $>2J$ vanish on the product of the two truncated jet rings. Each retained ordinary Taylor coefficient contains $H_i(t)$ since it can use up at most $2J$ copies of each digit factor. The result is $H_i(t)B'_i(Z,t)$, of $t$-degree at most $\mu T$ and $Z$-weight at most $(3+4/M^2)Tp+f(p-1)+2Jp\le7Tp$ for $T\ge f$. It has the same product jet $\Omega_j$ for every $i$ at each $j$.

For each row $K$ of $G$, invert $\Omega_{j_*}$ at the target and represent $w^K/\Omega_{j_*}$ by a polynomial $V_K(Z,t)$ of weights at most $\rho Tp,J$ in the two sets of variables. This is possible by nilpotence and translation back from the target in the two jet rings. Put
$$
 G[K,(i,I)]=[t^I]\,V_K B'_i .
$$
The ordinary degree fits $L_i$, so (4) pairs with the *entire* product. Thus the entry $(K,K')$ of $GS_{ji}$ equals the ordinary coefficient of $w^{K'}$ in $V_K(Z,\bar z_j+w)\Omega_j$, in the ring of scalar polynomials in Witt increments truncated by weight. This is independent of $i$, and gives the identity at $j_*$. The weight is at most $8Tp$. Although the construction used $\overline{\mathbf F}_p$, these requirements are linear equations over $\mathbf F_p$ in the unknown coefficients of $G$. Solvability descends by equality of matrix ranks.

This completes the construction of every input to the obstruction. The only use of the external theorem is now to rule out these simultaneous data.

## What follows and what is still missing

**Conditional theorem.** Assuming the finite obstruction for these matrices, (3) and the polynomial certificates contradict the assumed unbounded sequence. Hence
$$
 D_n=o(n^2),\qquad \log Y_*=o(n^2),\qquad
 \sum_{r_q=n} k_q\log q=o(n^2).
$$
The last sum uses good primes at their first contact only, so it is bounded by $D_n$. This would settle the [additional discriminant cost of global conjugacy](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank) on this orbit. The argument makes no effective pointwise claim about which rank is the last exception.

**A smaller target for an independent proof.** It suffices to exclude (3) with the specific Taylor rows (4), the four digit factors from (2), and certificates obtained from the first jet of the cubic. The [identification of its coordinate with our own elliptic comparison](CUBIC-JETS.md#return-to-the-original-elliptic-curve) explains how the arithmetic section enters the construction. The integral rows still use a choice of base for the digits, and the global incompatibility of their placewise savings with the certificates needs a proof. An inequality for an isolated label cannot suffice. At one label the three disjoint full rank blocks admit separate constant left inverses modulo every sufficiently large prime. Combining the inverses realizes the identity without any polynomial variation.

**Two independent restrictions.** The [second-slot degree bound](WITT-DEGREE.md) rules out long separated lists if the second-slot degree is uniformly below $\rho T$ by a fixed proportion of $T$. The [determinant estimate](MASK-BUDGET.md) rules out the later transport data when few output masks suffice. The constructed polynomials can use high degree, and the manuscript's transport uses many masks. Neither restriction implies the full obstruction. A [further determinant argument](FRAME-HEIGHT.md) treats arbitrary second-slot degree at a common prime. It would give the orbit estimate from a local upper bound on the height of lifting part of a single jet.

### Checking the external formulation

The release also gives the [Lean statement](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ABC/Obstruction.lean) and [its reduction to two further results](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ABC/FiniteObstruction.lean). We checked the declarations. We have not replayed this external proof library. The precise Lean statement starts at Witt length $s=10^6$. The following observation bridges that difference.

For any $s\ge2$, pull our matrix back by truncation to the first two slots and raise each entry to $p^{s-2}$. This preserves the matrix identities over $\mathbf F_p$ because Frobenius fixes all the probe entries. Truncation commutes with Witt addition. Every nonzero error monomial of weight $>\rho Tp$ now has weight $>\rho Tp^{s-1}$, and the degree bound becomes $8Tp^{s-1}$. No additional slot is read.

In the [explicit scale convention](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ABC/Scale.lean), take $S=\max(10^{10},M^2)$, so $S^{-3}\le\rho$, $S^{-1}\le\zeta$, $S^2\ge8$. Use $s=10^6$, $k=\lceil\exp(S^{225})\rceil$, and $F=1+4(k+1)$. Choose a power of two $Q\ge F$ and a positive multiple $n_0$ of $Q^2$ at least $\log(3(8k/\rho)^F)$. This meets the [input](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ABC/Seed.lean), [probe](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ABC/Probes.lean) and [certificate](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/OAI/NumberTheory/ABC/Certificate.lean) conventions over $\mathbf Q$, with starting height also at least $\max(k^2,k\log F)$. The minimum of log norms is supported on finitely many places since all matrices are integral and nonzero.

**Finite version conditional on that precise statement.** For a single coefficient pattern and four fixed digit counts, impose $\log u\ge(1-M^{-2})h$ directly. There cannot be
$$
 \left\lceil\exp(1000 n_0 S^{200})\right\rceil
$$
labels satisfying the above bounds and (2), with successive log heights separated by factors at least $1+64S\lceil\exp(100 n_0 S^{200})\rceil$. This follows by using every label as a target, without any infinite sequence or use of Roth. The size makes clear why simply increasing the number of computed orbit points would not test the full argument.
