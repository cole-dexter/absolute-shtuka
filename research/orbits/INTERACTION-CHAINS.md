# How much excess can pass through a chain of other primes?

**Project derivation for independent review.** At a fixed first rank, some primes allow extra class group maps at others. We bound chains of these interactions **without a size cutoff on the primes**. If a prime's full division level is visible at another rank prime, followed by $d-1$ further steps each detecting at least two torsion layers, then all primes of this kind together carry at most $2^{1-d}$ times the distinct logarithmic weight of the rank. This counts their full depth. A prime can also have a large depth with no such interaction. That case is open.

We also get a quantitative approximation by a bounded number of torsion fields. On the support of the exceptional primes, $d+1$ fields at the original levels recover at least $2^d/(1+2^d)$ of the excess after a correction using residue groups. A small increase of the last level makes the formula exact. Finally, an adaptive calculation can recover every depth from the rank primes, residue groups and counts of equivariant maps out of class groups, with the **sum** of the logarithms of the levels after the support test at most four times the excess.

## An estimate for all paths

Use the [fixed orbit](FIXED-ORBIT.md) on $E:y^2=x^3+576$ with $P=(-15/4,183/8)$ and the order-three boundary group $B_0$. Let $\Sigma$ be any subset of the primes $p\ge5$ of one first rank $n>1$, so $\bar P$ has order $n$ modulo $B_0$. With $k_p=v_p(\log_E(P))-1$ in $dx/(2y)$ define for $X\subseteq\Sigma$
$$
 R(X)=\sum_{p\in X}\log p,\qquad
 E(X)=\sum_{p\in X} k_p\log p,\qquad
 W(X)=R(X)+E(X).
$$
Thus $R$ denotes a logarithm here. For the whole rank $W(\Sigma)=W_n\asymp n^2$, $E(\Sigma)=E_n$. The [inertia criterion](../descent/WILD-MARK.md#the-test-and-its-stability) interprets $k_p$ as the last level at which wild inertia fixes a $p$-power division of $P$ over the original base.

Put $K=\mathbf Q(\zeta_3)$. For distinct $p,q\in\Sigma$, let $h_{pq}$ be the largest $j\ge0$ for which **all** $E[p^j]$ is rational over the residue field of $K$ at a prime above $q$. This is $\mathbf F_q$ at split $q$ and $\mathbf F_{q^2}$ at inert $q$. Let $g_q=2$ in the split case and 1 in the inert case. Use a directed edge $p\to q$ when $h_{pq}>0$, with integer weight $a_{pq}=g_q h_{pq}$. Set $a_{pp}=0$.

The [residue group calculation](CROSS-RANK.md#how-large-can-the-correction-be) gives
$$
       \sum_{p\in\Sigma}a_{pq}\log p
       \le\log\frac{\#E(\mathbf F_q)}{3D_q}
       <\log q-\log n .                                      \tag{1}
$$
At inert $q$ take $D_q=n$ and use $h_{pq}=v_p(q+1)$. At split $q$ take $D_q$ to be the norm of the annihilator of the reduced quotient point. Then $3D_q\mid\#E(\mathbf F_q)$, $n\le D_q\mid n^2$ and $p^{2h_{pq}}\mid\#E(\mathbf F_q)$. These factors are coprime since $p>n$ by Hasse and $3n\mid\#E(\mathbf F_p)$. The strict inequality follows from $(\sqrt q+1)^2<3q$.

In particular $q>np^{a_{pq}}$ on every edge. For each $d\ge0$ sum over all paths $\gamma=(p_0,\ldots,p_d)$ of $d$ edges in this graph, giving a path weight $a(\gamma)=\prod_{i=1}^d a_{p_{i-1}p_i}$. A zero-edge path has weight one. Then
$$
 \boxed{\displaystyle
 \sum_{|\gamma|=d}a(\gamma)\log p_0
 +\log n\sum_{i=0}^{d-1}\sum_{|\gamma|=i}a(\gamma)
 \le R(\Sigma).}                                               \tag{2}
$$
Indeed sum over the first step into the initial vertex of each shorter path and apply (1). Iteration proves (2), including for any subgraph. The same proof restricts the endpoint of every path in both sums to any $Z\subseteq\Sigma$, replacing the right side by $R(Z)$. The graph is acyclic since every edge increases the prime. Taking $d$ beyond its maximum path length bounds the total number of paths, even counting their weights, by $R(\Sigma)/\log n$.

## Which marked layers are bounded?

Fix an integer $b\ge1$ and set $c=b+1$. Retain edges with $h_{pq}\ge c$. Let $S_d$ consist of all primes that start a path of at least $d$ retained edges, with $S_0=\Sigma$. By (2),
$$
               R(S_d)\le c^{-d}R(\Sigma).                       \tag{3}
$$
In fact within $S_d$ the primes admitting such a path of length $d$ with at least $r$ split targets have weight at most $2^{-r}c^{-d}R(\Sigma)$. This follows by charging just one path for each starting prime, since each of the $r$ steps brings another factor of two.

For $d\ge1$ put
$$
 u_d(p)=\min\left(k_p,\ \max_{q\in S_{d-1}\setminus\{p\}} (h_{pq}-b)_+\right),
 \qquad A_d=\{p:u_d(p)>0\},\qquad U_d=\sum_p u_d(p)\log p ,
$$
using zero for an empty maximum. Thus the $i$th extra layer at $p$ is counted for $1\le i\le k_p$ if an initial step with $h_{pq}\ge b+i$ can be followed by $d-1$ retained steps. Choose one maximizing $q$ per $p\in A_d$. Charging the first step to (1) gives
$$
 \boxed{\displaystyle
 U_d+bR(A_d)\le
     \sum_{q\in S_{d-1}}\frac{\log(q/n)}{g_q}
     \le c^{1-d}R(\Sigma).}                                   \tag{4}
$$
Equivalently, extending each chosen step to a path and using (2) gives the last bound directly. Requiring at least $r$ split targets in the path improves the last bound by $2^{-r}$ when the maximum in $u_d$ is taken over just such paths.

For $0<\eta\le1$ let $X_d(\eta)=\{p:k_p>0,\ u_d(p)\ge\eta k_p\}$. Then
$$
 \begin{aligned}
 W(X_d(\eta))&\le \eta^{-1}c^{1-d}R(\Sigma),\\
 E(X_d(\eta))&\le \frac{W(\Sigma)}{1+\eta c^{d-1}} .
 \end{aligned}                                                \tag{5}
$$
The first bound uses $u_d(p)+b\ge\eta(k_p+1)$ there, the second uses $R(\Sigma)\le W(\Sigma)-E(X_d(\eta))$. For $b=\eta=1$, this is the full-level condition in the introduction. For example, with $d=3$ such primes carry at most a fifth of the entire $W_n$ in excess. When the three targets must all split, the fraction drops to $1/33$. No bound on the lengths of the other paths is assumed.

**A restriction on the last prime.** Let $X_d(\eta;Z)$ consist of the primes satisfying the same condition using only paths ending in $Z\subseteq\Sigma$. Put $Z_0=\{q\in Z:k_q=0\}$. The endpoint version of (2) gives
$$
 \eta c^{d-1}W(X_d(\eta;Z))\le R(Z)
        \le\frac{W(Z)+W(Z_0)}2 .
$$
Indeed the first edge of a qualifying path has weight at least $b+\eta k_p\ge\eta(1+k_p)$, and every exceptional endpoint has weight at least twice its distinct weight. Thus if the left side exceeds half the full weight of $Z$, the nonexceptional primes in $Z$ contribute at least twice the difference. This is a conditional test. We have no lower bound forcing that hypothesis. If instead $k_q\ge K_0$ for all $q\in Z$, the upper bound becomes $W(Z)/(1+K_0)$.

On the complementary set one has $E(\Sigma\setminus X_d(\eta))\ge E(\Sigma)-\eta^{-1}c^{1-d}R(\Sigma)$. In particular a failure of $E_n=o(n^2)$ cannot be supported on $X_{d_n}(\eta)$ alone for any $d_n\to\infty$ and fixed $\eta>0$. The distinction between (3) and (5) matters. A very deep prime can start a long path involving only two of its torsion layers. Then its entire excess need not be charged by (4).

## Approximating the class group expression

The following steps use the [composite Selmer calculation](../division/COMPOSITE-SELMER.md#a-formula-from-pairs-of-primes), which relies on the [rank and BSD inputs](FIXED-ORBIT.md#checking-the-bsd-input). For $X\subseteq\Sigma$ and exponents $a_p=k_p+b$ put
$$
 M_X=\prod_{p\in X}p^{a_p},\qquad F_X=K(E[M_X]),\qquad G_X=\operatorname{Gal}(F_X/K),
$$
$$
 J_X=\prod_{\substack{p,q\in X\\p\ne q}}p^{g_q\min(a_p,h_{pq})},\qquad
 C_b(X)=\tfrac12\log\#\operatorname{Hom}_{G_X}(\operatorname{Cl}(F_X),E[M_X])
                  -\log J_X .
$$
Use $C_b(\varnothing)=0$. With $H_p(X)=\max_{q\in X\setminus\{p\}} h_{pq}$, the cited calculation gives
$$
 C_b(X)=E(X)-\sum_{p\in X}e_p(X)\log p,\qquad
 0\le e_p(X)\le\min(k_p,(H_p(X)-b)_+).                         \tag{6}
$$
Thus within any set with no retained edges the corrected expression is exact. An edge need not cause any actual loss.

Partition the original set into $S_i\setminus S_{i+1}$ for $0\le i<d$ and the last set $S_d$. A retained edge from $p$ to $q\in S_i$ forces $p\in S_{i+1}$, so none occurs within any of the first $d$ sets. Sum $C_b$ on these $d+1$ pieces and call the result $C^{(d)}$. The loss in the last set is at most $U_{d+1}$. Hence, for $d\ge0$,
$$
      0\le E(\Sigma)-C^{(d)}\le c^{-d}R(\Sigma).               \tag{7}
$$
For example taking $b=1$ and $d=\lceil\log_2\log n\rceil$ for large $n$ gives an error $O(n^2/\log n)$ with $O(\log\log n)$ fields. Compare [the partition into size intervals](LAYER-BOUNDS.md#paying-for-only-one-witness), which is exact using $O(\log n)$ fields.

There is a relative bound on any support with $k_p\ge K_0\ge1$ throughout. Write $A=A_{d+1}$ and $U=U_{d+1}$. By (4),
$$
 \begin{aligned}
 E(\Sigma)&\ge U+K_0(R(\Sigma)-R(A))\\
           &\ge(1+K_0 c^d)U+K_0(b c^d-1)R(A).
 \end{aligned}
$$
This sharpens (7) to
$$
        \boxed{\quad
        \frac{K_0 c^d}{1+K_0 c^d}E(\Sigma)\le C^{(d)}\le E(\Sigma).
        \quad}                                                 \tag{8}
$$
For $b=K_0=1$ and $d=0$ this recovers [the half bound](../division/COMPOSITE-SELMER.md#removing-interactions-from-an-asymptotic-test). Restricted to split rank primes one can replace $c^d$ in (8) by $2^{d+1}c^d$, by the split-target improvement to (4). For the full support with $k_p=0$ allowed, (7) still holds.

**Exact calculation with an increase in the last level.** On $S_d$ alone replace $a_p$ by $k_p+\max(b,H_p(S_d))$ and recompute $J$ at these exponents. Formula (6) with the indicated margin separately at each prime gives zero loss. The increase in the sum of the logarithms of the integer levels is
$$
   \sum_{p\in S_d}(H_p(S_d)-b)_+\log p\le R(S_d)\le c^{-d}R(\Sigma)
$$
by (1) summed over $S_d$. In particular for $b=1$ and the entire rank, the product of the $d+1$ exact levels is at most $M_n\exp(2^{-d}R(\Sigma))$, where $M_n=\prod_{r_p=n}p^{1+k_p}$.

## If the depths are unknown

The comparison (7) uses levels depending on the very depths one wants to recover. There is also an improvement to the [adaptive procedure](../division/COMPOSITE-SELMER.md#keeping-the-levels-small) which only needs the rank primes, the residue groups and counts of equivariant maps out of class groups.

First identify $T=\{p\in\Sigma:k_p>0\}$ as in that procedure, with exponents $1+H_p(\Sigma)$. The log level is at most $2R(\Sigma)$ by (1). In general, at cap $a\ge1$ and active support $X$ use the level
$$
                V(X,a)=\prod_{p\in X}p^{a+H_p(X)}.
$$
By [the comparison at capped levels](../division/COMPOSITE-SELMER.md#a-formula-from-pairs-of-primes), the $p$-valuation of the square root of the equivariant map count divided by $J_X$, truncated at $a$, gives $\min(k_p,a)$. Here $J_X$ always uses the current level. Also $\log V(X,a)\le(a+1)R(X)$.

Start with $X=T$ and caps $a_j=2^j-1$ for $j=2,3,\ldots$. After each test **remove every prime with reading below the cap**. Its depth is known. Recompute the maxima on the smaller support before the next step. At a prime last tested in round $j$ we have $k_p\ge2^{j-1}-1$ by the previous cap, including the initial test at one. Its share of the upper bounds for the sum of log levels after the initial test is at most
$$
              \sum_{i=2}^j 2^i\log p
                 =(2^{j+1}-4)\log p\le4 k_p\log p.
$$
Thus all levels together satisfy
$$
        \boxed{\quad
          \sum_{\text{tests}}\log V\le 2R(\Sigma)+4E(\Sigma).
        \quad}                                                 \tag{9}
$$
There are $O(\log n)$ tests since $k_p\log p\ll n^2$. The product of the degrees of the torsion fields **over $K$** has logarithm at most twice the right hand side by the CM image bound. This controls the field sizes. Computing the class groups can still be impractical.

The constant four after the initial test is optimal for the following numerical budgeting rule alone. A deterministic increasing sequence of integer caps starts with $a_1=1$. A subsequent test at $a_j$ is charged $a_j+1$ until $a_j>k$ for an unknown positive depth $k$. If every $k$ cost at most $Ck$, then at $k=a_{j-1}$ one would have $s_j=\sum_{i=2}^j(a_i+1)\le C a_{j-1}$. For $j\ge4$ the ratios $r_j=s_j/s_{j-1}>1$ would satisfy $r_j\le C(1-1/r_{j-1})$. For $C<4$ this last function is strictly below its argument on $[1,\infty)$, so the ratios decrease to a limit at least 1 violating the same inequality. The argument makes no optimality claim for the actual fields.

**Remaining problem.** A large prime that ends a chain can support significant excess. So can one that interacts through far fewer levels than $k_p$. None of (2)–(9) bounds those contributions by $o(n^2)$ in aggregate. The estimates use the original rational mark throughout.

## Independent checks

Run [the finite check](../../scripts/check_interaction_chains.py) with `python3 scripts/check_interaction_chains.py`. Exact doubling and point counting recover the single rank-two edge $11\to131$ with $h=1$, which disappears at the two-layer threshold. To test longer chains, the script also uses 11,664 abstract four-vertex graphs satisfying (1) with integer lengths in place of logarithms. It enumerates all paths, tests the largest allowed losses and checks the increases in the last level. Those graphs are numerical tests of the inequalities without a claim of realization by the elliptic curve. Finally it checks (9) through depth 10,000.
