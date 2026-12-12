# A lower height bound from Frobenius collisions

**The test.** Can the maps in the [cubic model](../foundations/FROBENIUS.md) force a nonzero algebraic point of infinite order to have some minimum size? Yes, with a substantial established input, the Baker–Petsche discrepancy inequality. This gives the two `HeightGap` conclusions from [`LangSilvermanConjecture.lean`](https://alpo.ge/statements_only.tar.gz) on all elliptic curves of $j=0$. The direction of the inequality is essential. A lower bound on the size of a nontorsion point still permits the point to be arbitrarily large.

There are stronger classical results for points on a fixed CM elliptic curve. See Laurent's bound quoted in [Masser, p. 248, (1.4)](https://www.numdam.org/item/10.24033/bsmf.2120.pdf#page=3). Here the goal is a short, explicit derivation from our comparison maps. No novelty or attribution of this argument to Alpöge is intended.

## A comparison that forces close pairs

Write $E:Y^2=X^3+16$. Use the absolute Néron–Tate height $\hat h$ for the divisor of the origin. For a nontorsion algebraic point $P$ put $D=[\mathbf Q(P):\mathbf Q]$. We will prove
$$
 \hat h(P)\ge 2^{-50}D^{-5}.
$$

**Established input.** For a set $Z$ of $N$ distinct algebraic points of $E$, let $\bar h$ be their mean canonical height. [Baker–Petsche, Theorem 8, equation (32)](https://arxiv.org/pdf/math/0507228#page=13) gives
$$
 N^2\mathcal D(Z)\le 4N^2\bar h+N\big(\tfrac12\log N+16/5\big)
$$
since $h(j)=0$. The discrepancy is a weighted sum of nonnegative local discrepancies over a field of semistable reduction containing all the points. The weights above any one rational prime sum to 1. At a good place over $p$, the contribution to $N^2\mathcal D_v$ is the sum over **ordered** distinct pairs reducing alike of
$$
 v_p(z(A-B))\log p,
$$
with $v_p(p)=1$ and $z$ a formal parameter at the origin of a good model. Pairs reducing differently contribute zero. See [the local formulas](https://arxiv.org/pdf/math/0507228#page=9). In particular enlarging the working field does not divide these normalized local distances by the new ramification index.

**Project calculation.** By Bertrand's postulate choose a rational prime
$$
 X_0<p<2X_0,\qquad X_0=2^{18}(3D)^2.
$$
Let $S$ be the set of the $D$ conjugates of $P$. Let $\pi$ be a normalized generator of a prime above $p$ in $\mathbf Q(\zeta_3)$ and put
$$
 Z=S\cup[\pi]S\cup[\bar\pi]S
$$
with duplicates removed. The conjugate map is included so we have the right Frobenius at **every** place above $p$. At a split prime the appropriate map reduces to $p$-power Frobenius. At an inert prime the two maps agree and $[-p]$ reduces to $p^2$-power Frobenius. This follows from the [CM lift construction](../foundations/FROBENIUS.md#from-one-map-to-all-good-primes). Hence $D\le N\le3D$, $\bar h\le p^2\hat h(P)$ and $S$ is disjoint from its two images. Indeed isogeny multiplies the canonical height by the degree, and $\hat h(P)>0$ by the classical torsion criterion. No quantitative minimum is used here.

Fix a place above $p$ and identify the points in a local algebraic closure. Write $[\alpha]$ for the right lift at this place and $q$ for its degree. Group the embeddings of $\mathbf Q(P)$ into clusters, first by the induced prime and then by the embedding of the maximal unramified subextension of that completion. A cluster consists of $e$ distinct conjugates, where $e$ is that local ramification index. They have a common reduction by properness and the common residue embedding. Different clusters may have the same reduction.

Choose a point $A$ in the cluster and a local Galois element $g$ inducing $q$-power Frobenius on residues. Then
$$
 B=[\alpha]g^{-1}A\in Z\setminus S
$$
has the same reduction as $A$. Its local field of definition has ramification index at most $e$, since $g^{-1}A$ is defined over a conjugate local field and the endomorphism field at $p$ is unramified.

**Why this works even at highly ramified primes.** Lift the common residue point once to a point $U$ over a finite unramified extension by smoothness. Each of the $e$ original points and $B$, separately, differs from $U$ by a formal point of valuation at least $1/e$, allowing infinity for the origin. Adjoining an unramified field preserves each separate ramification index. The integral formal group law then gives the same lower bound on every pairwise difference. Estimating only in the joint field could have lost this bound.

Count $e(e-1)$ ordered pairs inside the cluster and $2e$ more between it and $B$. These pairs cannot be repeated by a different cluster, even if its chosen $B$ is the same. Their total contribution is at least $(e+1)\log p$. Summing over the clusters gives $N^2\mathcal D_v\ge D\log p$ at every place above $p$. This is a gain from the comparison map even if every original point had a distinct reduction.

Summing with local weights and applying the established inequality gives
$$
 36D^2p^2\hat h(P)
 \ \ge\ D\log p-3D\big(\tfrac12\log(3D)+16/5\big)
 \ \ge\ D .
$$
The last inequality uses $18\log 2-48/5>1$. Finally $36Dp^2<36\cdot81\cdot2^{38}D^5<2^{50}D^5$. This proves the bound.

## The released gap and count, restricted to one geometric class

Let $F$ have degree $d$. Every $j=0$ elliptic curve over $F$ has a short equation $Y^2=X^3+b$ and becomes isomorphic to $E$ over an extension of degree at most six by adjoining $(b/16)^{1/6}$. This identification preserves the origin and the canonical height. Thus all its nontorsion $F$-points have
$$
 \hat h(P)\ge2^{-50}(6d)^{-5}\ge2^{-63}d^{-5}.
$$

**Comparing embeddings.** Lines 155–157 and 304–330 of the release use projective charts and define `canon` as the limit of the coordinate height of $nP$ divided by $n^2$. The chart conditions normalize one nonzero coordinate to 1, identify the overlaps by ratios and separate geometric points. They give a nonconstant projective morphism $f$. The identity of ratios on field-valued points suffices on a reduced curve by evaluating at the generic point. Charts not containing $P$ contribute the all-zero tuple. All charts containing it give one projective height. The pullback of $\mathcal O(1)$ has degree $b_f\ge1$.

By the classical height machine on an elliptic curve, the absolute height of $f(nP)$ divided by $n^2$ tends to $b_f\hat h(P)$. Indeed the degree-zero difference from $b_f[O]$ is represented by $[Q]-[O]$ over an algebraic closure. Its height on $nP$ is a difference of translated quadratic heights and grows at most linearly in $n$. Bounded errors also disappear. The [Mathlib projective height](https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/NumberTheory/Height/Basic.lean) uses [the places with multiplicity](https://github.com/leanprover-community/mathlib4/blob/master/Mathlib/NumberTheory/Height/NumberField.lean). With this relative projective log height divided by $d$ we get $b_f\hat h(P)$. Even allowing an extra division by $d$ gives the conservative bound
$$
 h_c(P):=\mathrm{canon}_c(P)\ge H_0=2^{-63}d^{-6}
$$
for every nontorsion point. This is a mathematical comparison of height conventions. We did not compile the full released algebraic geometry definitions against this workspace's Mathlib.

**Counting.** For the `HeightGap` quantifiers on lines 351–361 take $B=(2d)^{\operatorname{ack}(32,1)}$. In fact $B\ge(2d)^{70}$ suffices here. Then $B\ge9/H_0$ and $B$ bounds the torsion cardinality by the [explicit CM estimate](../benchmarks/CM-TORSION.md#changing-the-ground-field). This proves $1\le B h_c(P)$ for every nontorsion $P$.

By Mordell–Weil, a subgroup $\Gamma$ of rank at most $r$ gives a Euclidean lattice modulo torsion with squared norm $h_c$. Distinct vectors have distance at least $\sqrt{H_0}$. Pack open balls of radius $\sqrt{H_0}/2$ around vectors of squared norm at most $T$. Comparing volumes in their span gives at most $(1+2\sqrt{T/H_0})^r$ vectors, also valid in rank zero. Each represents at most $B$ points. For integers $T\ge1$ we have $1+2\sqrt{T/H_0}\le\sqrt{BT}\le\lfloor\sqrt{BT}\rfloor+1$. For $T=0$ use the torsion bound directly. Hence
$$
 \#\{P\in\Gamma:h_c(P)\le T\}
 \le B\big(\lfloor\sqrt{BT}\rfloor+1\big)^r .
$$
This is the released form including the integer square root. It does not establish the separate `LangSilverman` or `OverGround` conjuncts, which include comparisons with metrics on forms and models, nor the gap for arbitrary abelian varieties.

## Why this still leaves the hard direction

The proof converted a local coincidence into a lower bound on the global height. The desired abc inequality would put an **upper** bound on the height of the original section using its reduced contact primes. The discrepancy theorem used here bounds a local contribution by the height itself. Substituting the preceding lower bound into that upper bound would reverse an inequality. [A test where even finite marked division data stay fixed](../benchmarks/BENCHMARKS.md#what-finite-division-data-forget)
