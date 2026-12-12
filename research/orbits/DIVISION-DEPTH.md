# The abc test on one marked orbit

**Fixed-orbit results.** The [class group formula](FIXED-ORBIT.md) and [ramification calculation](../division/DISCRIMINANT-TOWER.md) separate the small relative different from the unknown unramified degree. The [generator proof](../marks/RANK-CERTIFICATES.md) identifies the exact family of triples tested. There are unconditional [odd-depth witnesses](../ranks/SPLIT-COUNT.md) and [concentration bounds](../ranks/CM-RANK.md), with the full estimate still open.

**Question.** Can we recover the height of a rational point by counting its contact primes just once? On all integer multiples of our starting mark, the obstruction has a precise meaning. It measures how many times the **original point** is divisible by $p$ in its own local group, at the primes that enter together.

We prove the equivalence below and a prediction for how the new primes divide among the three labels. The estimate on exceptional primes remains open. This is a project derivation using standard elliptic curves, the formal logarithm and Roth's theorem. It treats a single orbit. The [released rational abc statement](https://alpo.ge/statements_only.tar.gz) is uniform over all triples and specifies constants.

**Refinement.** [The ideal calculation](../ranks/IDEAL-MASS.md) sharpens the error on $W_n$ and each label to $O_\epsilon(n^\epsilon)$ using elliptic logarithm estimates. [The cutoff](../ranks/CM-CUTOFF.md) bounds the full contribution from small split primes. The original argument below needs only Roth for the archimedean step. [On a non-CM curve](NON-CM.md), contact excess and local division can differ even at a good prime.

**Three further tests.** We can [measure the excess by a difference of discriminants](../division/DIVISION-DISCRIMINANT.md). An [average estimate](AVERAGE-DEPTH.md) controls all the primes for four fixed maps when the starting fraction varies. On the fixed orbit an [interpolation bound](../heights/CRT-DEPTH.md) constrains all layers below a growing cutoff when the radical is small. A [finite sum](../coefficients/HYPERGEOMETRIC.md) tests the first excess layer at every prime. The two ranges of quantifiers are different.

## An exact local formula

Use the [marked curve](../deformation/MARKED-EXTENSION.md) and write
$$
 E:Y^2=X^3+576,\qquad P=(-15/4,183/8),\qquad
 t(Q)=\frac{1-Y(Q)/24}{2},\qquad t(P)=3/128 .
$$
In particular $P$ has infinite order by Nagell–Lutz. The three labels $0,1,\infty$ lift to $T=(0,24),-T,O$, forming a subgroup $B$ of order three. Write $t(nP)=a_n/c_n$ in lowest terms with $c_n>0$, and $b_n=c_n-a_n$. These numbers can have signs. Taking absolute values and placing the largest last gives a primitive positive triple. Put
$$
 H_n=\max(|a_n|,|b_n|,c_n),\qquad R_n=\operatorname{rad}(|a_nb_nc_n|),\qquad L=\hat h_E(P)>0 .
$$
The height machine gives $\log H_n=3Ln^2+O(1)$ since the polar divisor of $t$ is $3[O]$, and including $b_n$ changes the usual height by at most $\log 2$.

At each prime $p\ge5$ define two invariants of the one starting point,
$$
 r_p=\operatorname{ord}\big(\bar P\text{ in } E(\mathbf F_p)/B\big),
 \qquad
 k_p=\max\{j\ge0:P\in p^j E(\mathbf Q_p)\}.
$$
To compute the second, let $\eta=dX/(2Y)$. The residue group has order $N_p$ prime to $p$. Indeed it contains $B$ and $N_p<2p$ by Hasse for $p\ge7$, while $N_5=6$. The formal logarithm maps the reduction kernel isomorphically to $p\mathbf Z_p$ since $\eta$ is a unit invariant differential. The finite quotient has order prime to $p$, so
$$
 k_p=v_p\big(\ell_\eta(P)/p\big)
     =v_p\big(-9\ell_\eta(P)/p\big).
$$
The latter is the valuation of [our local functional on the reduced generator](../descent/LOCAL-DIRECTION.md#does-keeping-just-the-first-digits-help-with-heights). It is finite since $P$ is nontorsion. Also $k_p>0$ exactly when $[N_p]P\equiv O\bmod p^2$, the elliptic Wieferich condition for this point.

**For every $n\ge1$ we get**
$$
 v_p(a_nb_nc_n)=
 \begin{cases}
 0 & r_p\nmid n,\\
 3(1+k_p+v_p(n)) & r_p\mid n .
 \end{cases}
$$
In fact contact occurs precisely when $nP$ reduces into $B$. Subtract the unique point of $B$ with that reduction. The formal parameter of the difference has valuation $v_p(n\ell_\eta(P))$ since the logarithm kills torsion. The map $t$ has local degree three there, with unit leading factor at every $p\ge5$. The exponent is therefore three times that valuation. On returning to a contact its label is multiplied in $B$ by $n/r_p$. The label need not stay the same.

**A check that fails the simplest possible rule.** At 181 we get $N_p=189$, $\operatorname{ord}(\bar P)=63$, $r_p=21$ and $k_p=1$. At $21P,42P,63P$ the label is respectively $1,0,\infty$, each of depth **six**. At the first contact $181$ contributes $2\log181$ after division of depth by three, while the radical pays $\log181$. This disproves the rule that every new contact costs exactly one normalized layer. It leaves open how often such losses accumulate.

[PARI/GP](../../scripts/verify_division_depth.gp) checks the division polynomial for $[N_p]$ modulo $p^2$ at all 78,496 primes in $5\le p\le10^6$. Only 181 qualifies. There the script independently computes $\ell_\eta(P)/181^2\equiv150\bmod181$ and performs the three rational multiplications above. The search is bounded. One hit in this interval cannot justify a density claim.

## Distinct primes versus total depth

Define the new weighted mass and its excess over counting once,
$$
 W_n=\sum_{r_p=n}(1+k_p)\log p,\qquad
 E_n=\sum_{r_p=n}k_p\log p .
$$
Only primes $p\ge5$ enter these sums. There are finitely many at each rank by the product formula for the integer triple. Since $t(nP)(1-t(nP))=6(-X(nP)/24)^3$, we have $a_nb_nc_n=6u_n^3$ with $u_n\in\mathbf Z$ (the rational cube root has no denominator by cube-freeness of 6). Thus both 2 and 3 always occur. The exact radical is
$$
 \log R_n=\log 6+\sum_{r\mid n}(W_r-E_r).
$$

**Unconditional project result.** For $J_2(n)=n^2\prod_{\ell\mid n}(1-\ell^{-2})$ the second Jordan totient, we have
$$
 W_n=3LJ_2(n)+o(n^2).
$$
Even the distribution among the labels is determined asymptotically. Assign each prime of rank $n$ to the reduction of $nP$. In the order $0,1,\infty$, the proportions of $W_n$ tend along the two indicated sets of indices to
$$
 \begin{array}{c|ccc}
 &0&1&\infty\\ \hline
 3\nmid n&1/3&1/3&1/3\\
 3\mid n&3/8&3/8&1/4
 \end{array}
$$
Every sufficiently large integer $n$ therefore introduces a distinct new rational prime at each label. These proportions concern **weighted logarithms**, with no assertion about the proportions of the number of primes.

### Proof of the proportions

First, the logarithm of each of $|a_n|,|b_n|,c_n$ is $3Ln^2+o(n^2)$. Here is the needed archimedean approximation argument. A much smaller one of the three entries would mean exponential proximity of $t(nP)$ to the corresponding label, in chordal distance. Fix an integer $m\ge2$ and write $n=mj+r$, $0\le r<m$. The preimages of the labels under $Q\mapsto t([m]Q+[r]P)$ form a finite algebraic set. Every local multiplicity is three since multiplication by $m$ is unramified. By compactness and local parameters, the positive log proximity of the image to a label is at most three times the maximum log proximity of $jP$ to these inverse points, plus $O_m(1)$.

The $X$-map is Lipschitz in smooth compact metrics on $E(\mathbf C)$ and the sphere. Thus proximity upstairs is bounded above by proximity of $X(jP)$ to one of finitely many algebraic coordinates, up to $O_m(1)$. Exact coordinate coincidences affect only finitely many $j$ since $P$ is nontorsion. Roth's theorem bounds this by $3h(X(jP))+O_m(1)$, using exponent 3 for convenience. Rational targets and infinity follow directly from denominators, and nonreal targets stay away from real points. As $h(X(jP))=2Lj^2+O(1)$, the limsup of image proximity divided by $n^2$ is at most $18L/m^2$. Let $m$ tend to infinity. This is an ineffective asymptotic, not the announced effective Roth bound.

At the fixed places 2 and 3 the contact depths are $O(1+\log n)$. Outside small neighborhoods of $B$ this follows by compactness. In a sufficiently small neighborhood of a branch point subtract that point. Its logarithm is $n\ell_\eta(P)$, the local parameter has valuation $v_p(n)+O(1)$, and the label parameter is a unit times a cube up to a fixed local constant. No good reduction at these two places is required.

Let $\mathbf D_n$ be the vector of total good-prime depths at the three labels, weighted by $\log p/3$. The two preceding paragraphs give $\mathbf D_n=L n^2\mathbf1+o(n^2)$. The return corrections $v_p(n)\log p$ have sum at most $\log n$. Remove them to get $\mathbf D'_n$. Write $\mathbf W_n$ for the three new masses and let $T_a$ send the mass at a point of $B$ to its multiple by $a$, adding masses when labels merge. Then
$$
 \mathbf D'_n=\sum_{r\mid n}T_{n/r}\mathbf W_r,\qquad
 \mathbf W_n=\sum_{d\mid n}\mu(d)T_d\mathbf D'_{n/d}.
$$
This is Möbius inversion since $T_dT_e=T_{de}$. The operators have norm one on the sum of absolute coordinates. The error remains $o(n^2)$ by summability of $\sum d^{-2}$ and a fixed finite prefix followed by a uniformly small tail.

When $3\nmid d$, $T_d\mathbf1=\mathbf1$. Otherwise $T_d\mathbf1=(0,0,3)$, because tripling sends every branch to $O$. Separating the factor 3 in the Möbius sum gives the equal proportions if $3\nmid n$. When $3\mid n$ it gives
$$
 \mathbf W_n=L n^2\!\!\prod_{\ell\mid n,\ \ell\ne3}\!\!(1-\ell^{-2})
 \,(1,1,2/3)+o(n^2).
$$
Summation gives the asserted formula for $W_n$ in both cases. Since $J_2(n)/n^2\ge1/\zeta(2)$, all three components grow.

**Independent calculation.** [Python](../../scripts/check_benchmarks.py) computes exact rational multiples through 60. It strips 2 and 3, takes exact cube roots of the three absolute entries and uses repeated gcds with previous primitive parts at proper divisors to remove old primes completely. No factorization of the large entries is needed. As a cross-check it rebuilds every original good part using the label transitions and the $v_p(n)$ return factor. The **New contact shares** panel reads [these data](../../docs/orbit-data.js). The measured proportions for $n=20$ are close to thirds and for $n=21$ close to $3:3:2$.

## The remaining estimate stated as a division problem

The following three assertions are equivalent **on this one orbit**.

1. For every $\varepsilon>0$ some constant $K_\varepsilon$ works in $H_n\le K_\varepsilon R_n^{1+\varepsilon}$ for every $n$.
2. $\log R_n/\log H_n\longrightarrow1$.
3. $\displaystyle \sum_{r_p=n} k_p\log p=o(n^2)$.

Indeed $\sum_{r\mid n}W_r=3Ln^2+o(n^2)$ by the total-depth calculation, so the exact radical formula gives
$$
 \log H_n-\log R_n=\sum_{r\mid n}E_r+o(n^2).
$$
Nonnegativity gives the upper bound on the radical ratio needed for 1 to imply 2. The reverse implication absorbs a finite prefix into $K_\varepsilon$. Since $E_n\ge0$, negligible divisor sums imply negligible individual terms. The converse uses $\sum_{r\mid n}r^2\le\zeta(2)n^2$, splitting at a fixed cutoff.

Equivalently, one may discard all primes with $k_p>0$ and ask whether the remaining **distinct** new primes still supply the full predicted mass. For $k_p\ge1$ their lost weighted contributions lie between $k_p\log p$ and $2k_p\log p$. A positive answer would in particular give a new elliptic non-Wieferich prime at each label at every sufficiently large rank. We have no proof of this last estimate. Even that would leave the explicit uniform tower constant and arbitrary starting triples in [`AbcInequalityRationals.lean`](https://alpo.ge/statements_only.tar.gz) unresolved.

[How the extra layer at 181 determines six digits at other ranks](RANK-RECIPROCITY.md#reproducing-the-products) · [How the local direction detects divisibility](../descent/LOCAL-DIRECTION.md) · [Comparison with iteration of a single CM map](ITERATES.md) · [Which tests actually identify a construction?](../benchmarks/BENCHMARKS.md)
