# A two-sample height inequality on the marked projective line

[Construction on the first jet](LINE-JETS.md) · [Digit matrices](LINE-PROBES.md) · [Geometric assumptions](PLANAR-INPUT.md)

**Conditional project result for review.** We derive a height inequality for arbitrary fixed rational marks on $\mathbf P^1$ from two Witt slots. It implies the desired nilradical bound on the original orbit and a weaker form of abc on unrestricted rational triples. It also gives the full asymptotic abc coefficient under a concentration condition on prime exponents. We do **not** assert the general abc inequality by this argument.

The arithmetic comparison uses [the two-slot argument](TWO-SLOT-BOUND.md) adapted from [OpenAI's abc manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf). Its external input can be taken as A.1 of their adelic manuscript or, via [our rational derivation](RATIONAL-HEIGHT.md), the [spectral geometry results](PLANAR-INPUT.md#what-we-import). The sections on the first jet of the line, their exponents and the profile calculation below are our derivation. The cited papers pursue stronger results. There is no claim of a new bound relative to the full theorem they announce.

The [higher-length calculation](EXPONENT-FLAGS.md) takes a different route to the full coefficient by tracking several filtrations. The two-sample argument here remains useful at length two.

## The distribution attached to a marked point

Use $b\ge3$ pairwise nonproportional fixed integral linear forms $L_i$ on two variables, each primitive. At a primitive pair of integers $(x,y)$ put
$$
         A_i=L_i(x,y)\ne0,\qquad H=\log\max_i |A_i|>0.
$$
Then $H=h([x:y])+O(1)$ for ordinary logarithmic projective height. For each $i$ draw a random variable $X_i$ as follows.

* For $q^e\Vert A_i$ with $e>0$, put mass $e\log q/H$ at $1/e$.
* Put the remaining mass $1-\log |A_i|/H$ at zero. This is the archimedean contribution.

Draw $X_i'$ independently with the same law. The usual radical counts the **mean**, since $H\,\mathbf E X_i=\log\operatorname{rad}|A_i|$. Our bound counts the **larger of two draws**:
$$
          \boxed{\quad
          \sum_{i=1}^b\mathbf E\max(X_i,X_i')\ \ge\ b-2-o(1)
          \quad (H\to\infty).\quad}                                     \tag{1}
$$
Equivalently,
$$
             \sum_i\int_0^1\Pr(X_i\le t)^2\,dt\ \le\ 2+o(1).
$$
Indeed a bounded nonnegative variable has expectation the integral of its tail probability. The coefficient 2 in the last bound is the negative of the canonical degree of the line. It will enter in the degree $2p$ of a first-slot determinant on the projective arithmetic jet.

## What follows for abc

For $A+B=C$ positive and coprime take the forms $x,y,x+y$ and $H=\log C$. Put $R=\log\operatorname{rad}(ABC)/H$. For any variable in $[0,1]$ with mean $r$,
$$
 \mathbf E\max(X,X')=r+\tfrac12\mathbf E|X-X'|
          \le 2r-r^2
$$
since $\min(X,X')\ge XX'$. Thus $1-o(1)\le2R-R^2/3$, giving
$$
               \boxed{\quad R\ \ge\ 3-\sqrt6-o(1)
                                      =0.550510\ldots-o(1).\quad}        \tag{2}
$$
For $b$ forms the same calculation gives a lower bound $b-\sqrt{2b}-o(1)$ on the sum of the radical ratios. Counting primes in the product of the forms once changes the sum by $O(1/H)$, since shared primes divide fixed pairwise determinants.

**Exactly where the proof loses information.** The extra allowance in (1) above the mean is half the expected absolute difference. If the laws each concentrate about a single value as the heights grow, that allowance tends to zero and (1) gives the full coefficient $b-2$. More generally it gives the explicit defect
$$
 \frac{\log\operatorname{rad}|\prod_i A_i|}{H}
                  \ge b-2-\frac12\sum_i\mathbf E|X_i-X_i'|-o(1).
$$
The allowance is real in the distribution problem. For example put mass $r=1-\sqrt{2/3}$ at one and the rest at zero in each of three laws. The two-sample sum is exactly one and the mean sum is $3-\sqrt6$. One can approximate the zero masses by reciprocal exponents tending to zero. These are test distributions, **not** asserted to come from triples. Thus (2) is sharp as a consequence of (1) on abstract laws. Improving the estimate needs another constraint or a stronger jet construction.

## A sharp boundary case

Suppose there are fixed $m_i\ge1$ with $\sum_i1/m_i=b-2$ and all but $o(1)$ of the mass of each law lies in $[0,1/m_i]$. Then the mass at distance at least any fixed $\delta>0$ below $1/m_i$ tends to zero. In fact clipping the exceptional upper masses costs $o(1)$ in (1), and the deficit from the upper limit at index $i$ is at least $\delta\Pr(X_i\le1/m_i-\delta)^2$. The gap from $1/m_i$ to $1/(m_i+1)$ isolates the exponent $m_i$ when $m_i$ is integral. Thus the mass at **exactly** that exponent tends to one. This includes the signatures
$$
             (3,3,3),\qquad (2,4,4),\qquad (2,3,6),\qquad (2,2,2,2).
$$
For $\sum_i 1/m_i<b-2$ the same hypotheses already contradict (1) for unbounded height.

For the cubic orbit, $|ABC|=6u^3$ and the entries are pairwise coprime. Away from 2 and 3 each positive exponent is a multiple of three. An exponent less than three at either exceptional prime contributes only $O(1/H)$ mass. Apply the boundary argument to $(3,3,3)$. The sum of $e\log q$ over all exponents greater than three is $o(H)$. This gives
$$
             D_n=o(n^2),\qquad \log\#\operatorname{Nil}(R_0/F_n)=o(n^2),
             \qquad R_0=\mathbf Z[1/6],
$$
by [the formula for $D_n$](SQUARE-PROBES.md#a-square-factor-measures-the-problem), its domination of first-contact excess, and the ordinary upper bound $H=O(n^2)$ on the fixed orbit. The heights tend to infinity since the curve map is finite and the mark has infinite order. This route needs **no Roth approximation** to first show the three archimedean sizes are comparable. Concentration also gives $\log|A_i|/H\to1$ for every entry.

There is a useful interpretation of this second derivation. The [cubic argument](CUBIC-WRONSKIAN.md) keeps the displacement on the actual elliptic torsor. The present proof asks how much can be recovered on the underlying marked line, without any choice of elliptic cover. At the boundary it gives the same bound for the whole orbit.

## Why a maximum of two samples?

For one law let $c(t)$ be a descending rearrangement of $1-X$ on $[0,1]$. Define the decreasing convex function and its minima
$$
           l(t)=\int_t^1 c(s)\,ds,\qquad
           \lambda(u)=\min_{0\le t\le1}(l(t)+tu).
$$
Here $0\le c\le1$. Then
$$
             \lambda(u)=\int_0^1\min(u,c(s))\,ds,\quad
             S_i:=\int_0^1 l(t)\,dt=\int_0^1 t c(t)\,dt,\quad
             \mathbf E\lambda(1-X)=2S_i.                               \tag{3}
$$
The first identity splits the integral where $c$ crosses $u$. The second uses Fubini. In the last, the smaller of two samples of $c$ is $c$ at the larger of two uniform parameters, whose density is $2t$. In particular $2S_i=1-\mathbf E\max(X_i,X_i')$.

This choice solves a variational problem. Given any integrable threshold $a(t)$ with finite relevant infima, the average guaranteed exponent from the thresholds is $\mathbf E\inf_t(a(t)+t(1-X))$. Its excess above the cost $\int_0^1 a$ is at most $S_i$. To see this couple $1-X$ to $c(t)$ with uniform $t$ and use that very $t$ in the infimum. Equality holds for $a=l$ by (3). This proves optimality for this specific family of vanishing conditions counted independently. It does not bound the value of dependent conditions, higher jets or different comparison operations.

## Proof of (1)

Suppose (1) fails. Equivalently $S=\sum_i S_i$ stays above $1+30\sigma$ on an unbounded sequence for some $0<\sigma<1/100$. Use the [finite factorization](LINE-PROBES.md#freezing-the-exponents) to replace the laws by laws on a fixed finite alphabet with loss at most $\sigma$ in $S$. Pass to limiting laws on that alphabet and let $S_\infty$ be the resulting sum, at least $1+29\sigma$. Multiply all thresholds $l_i$ of the limiting laws by
$$
             \theta=(1+20\sigma)/S_\infty,\qquad 0<\theta<1 .
$$
Their total cost is now $1+20\sigma$. Their total expected minima on those laws is at least $2+40\sigma$, because for nonnegative $tu$ one has $\theta l_i(t)+tu\ge\theta(l_i(t)+tu)$. Use degree parameter $\mu=2+24\sigma$. The [first jet of the line](LINE-JETS.md) has room for these thresholds since its normalized dimension is $\mu-1$. The [degree and content estimates](LINE-PROBES.md) therefore give bounded-aspect probes with a fixed saving and all but boundedly many targets have certificates at every sufficiently large $p$.

Apply the [two-slot comparison for the resulting matrices](LINE-PROBES.md#using-the-two-slot-comparison). This contradicts existence of the unbounded sequence. As with the elliptic proof the constants need only be chosen in the given order. There is no effective last exception estimate here.

[Finite distribution tests](../../scripts/check_profile_inequality.py) · [Lean bounds](../../formal/ProfileInequality.lean)
