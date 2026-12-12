# Recovering the rational depth after wild base change

**Project derivation for review.** In our [elliptic candidate](../foundations/ABSOLUTE-CANDIDATE.md) there is a local quantity that can change by an arbitrarily large amount when restricted to a ramified field. We can recover its original value **from the restricted action itself**, provided we retain the ramification filtration and enough division levels. At a single sufficiently high level even the lengths of the jumps can be discarded. If we retain lengths as well, the area under a particular function gives the exact global conjugacy cost, including its small discriminant correction.

The classical inputs are Herbrand's theorem, the different formula and good reduction. We also use the [affine inertia and conductor calculation](../division/DISCRIMINANT-TOWER.md#computing-all-the-conductors) for this example. These results describe a comparison one could require in this model. We have no identification with Alpöge's proposed definition.

## A finite rule

Fix $p\ge5$ and a finite extension $F/\mathbf Q_p$ in an algebraic closure. No normality is required. Write $e=e(F/\mathbf Q_p)$. Take the fiber $X_j$ over 1 of the marked extension modulo $p^j$, equivalently the $p^j$-divisions of $P=(-15/4,183/8)$ on $E:Y^2=X^3+576$. Let $X_0=\{P\}$. Put
$$
 B=\begin{cases}p & p\equiv1\bmod3,\\ p^2 & p\equiv2\bmod3,\end{cases}
 \qquad c=\frac1{B-1},\qquad k=k_p=v_p(\ell_E P)-1.
$$
The frame is $dX/(2Y)$. The [wild inertia test](WILD-MARK.md) gives a finite integer $\kappa(F)\ge k$, the last $j$ for which inertia fixes some element of $X_j$. It can be found by taking successive levels up to the first failure. At a level
$$
                  j\ \ge\ \kappa(F)+v_p(e)+2,                         \tag{1}
$$
form the ordinary lower ramification groups of the finite Galois splitting field $F(X_j)/F$, starting at inertia and ending at the trivial group. For each group take its **common** fixed points in the set $X_j$. Then
$$
 \boxed{\quad k_p=\#\{\text{distinct nonempty proper fixed subsets in this chain}\}.\quad} \tag{2}
$$
The distinct positive sizes, in order, are
$$
             p^{2j}/B^{k_p},\ p^{2j}/B^{k_p-1},\ \ldots,\ p^{2j}.
$$
In particular if the first nonempty set is the full set, there is no extra depth. There is no need to label a division point, choose an origin, or give a map from the original absolute Galois group to the permutation group. Equivalently (2) is the eventual constant as $j\to\infty$, a rule with no field-dependent cutoff in its definition. The finite cutoff only certifies when it is safe to stop.

The assumption that this is the restriction of the specified rational tower matters. The theorem does not establish descent of an arbitrary local representation. A fixed low level can be made entirely trivial by base change.

## The two breaks over the rationals

Use left-continuous upper numbering $G_D^v$ for the absolute Galois group of a local field $D$, with $G_D^0$ inertia. For $j>k$ put $d=j-k$. In a formal disk at level $j$ over the maximal unramified extension, use the affine description of [the local tower](../division/DISCRIMINANT-TOWER.md#the-local-affine-tower). The translation group is the formal $p^d$-torsion and the linear group acts through the units of the unramified integer ring of residue size $B$ modulo $p^j$. The other factor in the ordinary case is unramified. The images of upper groups are products of their pure translations and their pure linear subgroups. This follows by commuting with $-1$ as in that calculation.

For $u\ge0$ let $f_j(u)=|X_j^{G_{\mathbf Q_p}^u}|/p^{2j}$. Then
$$
 f_j(u)=\begin{cases}
 0&0\le u\le d-1+c,\\
 B^{\min(j,\lceil u\rceil)-j}&u>d-1+c.
 \end{cases}                                                       \tag{3}
$$
Indeed formula (9) there gives weight $d+c$ to the initial segment of lower groups with a nonzero translation. Index zero has weight one. The sum of the subsequent weights up to the last such group is its upper index $d-1+c$. Throughout this segment a pure nonzero translation forbids any fixed point. Afterwards the origin is fixed. By formula (10) the linear image on formal $p^r$-torsion, dies strictly after $r-1$. More explicitly for $0<u\le j-1$ the image consists of units congruent to 1 modulo $p^{\lceil u\rceil}$ by the character conductors, since characters separate all the finite abelian quotients. These fix exactly $B^{\lceil u\rceil}$ formal vectors, as seen using $1+p^{\lceil u\rceil}$. Every étale coordinate is fixed. This proves (3), including the endpoints.

## How far up the filtration suffices?

Write $\delta=v_p(\mathfrak D_{F/\mathbf Q_p})$ with $v_p(p)=1$ and $\beta=\delta-1+1/e$. Then
$$
 0\le\beta\le v_p(e),\qquad
 \boxed{\quad G_F^{\,e(u-\beta)}=G_{\mathbf Q_p}^{\,u}
                   \quad\text{if }u>\beta+1/(p-1).\quad}           \tag{4}
$$
This is equality of subgroups inside the absolute Galois group.

**The last break of the normal closure.** Let $N$ be that closure, $G=\operatorname{Gal}(N/\mathbf Q_p)$, $H=\operatorname{Gal}(N/F)$ with lower groups $G_i$ and $H_i=G_i\cap H$. Put $K'=N^{G_0}$ and $M=N^{H_0}=FK'$. Both downstairs fields have only changed by unramified extension. Transitivity of the different gives
$$
       \beta=\frac{1}{|G_0|}\sum_{i\ge1}(|G_i|-|H_i|)\ge0.
$$
For any uniformizer $\pi$ of $M$ let $a(X)=\sum a_i X^i$ be its Eisenstein polynomial over $K'$. Nonzero terms of $a'(\pi)$ have valuations distinct modulo one. Thus $\delta=v_p(a'(\pi))$ is their minimum, at most $v_p(e)+1-1/e$. For $r\ge2$ the coefficient of $X^r$ in $a(\pi+X)$ has valuation at least $\delta-v_p(r)-(r-1)/e$ by $\binom ir=(i/r)\binom{i-1}{r-1}$. If $v_p(X)>1/e+1/(p-1)$ the linear term strictly dominates since $v_p(r)\le(r-1)/(p-1)$. Thus any other conjugate of $\pi$ differs by an element of valuation at most $1/e+1/(p-1)$.

When $G_1=1$ set $b=0$. Otherwise take $m\ge1$ maximal with $G_m\ne1$, so the last upper break is $b=\sum_{i=1}^m |G_i|/|G_0|$. Choose $\sigma\in G_m$ outside $H$, possible since $G_m$ is normal and the core of $H$ is trivial. Let $\theta$ be a uniformizer of $N$ and take $\pi=\operatorname{Norm}_{N/M}\theta$, a uniformizer generating the integers of $M$ over those of $K'$. With $v_N(\theta)=1$,
$$
 v_N(\sigma\pi-\pi)=\sum_{h\in H_0}v_N(\theta-\sigma h\theta)
                     =\sum_{i=0}^m |H_i| .
$$
For the first equality subtract $g(\theta)=0$ from $(\sigma g)(\theta)$ for $g(X)=\prod_{h\in H_0}(X-h\theta)$. All coefficient differences are divisible by $\sigma\pi-\pi$ because the coefficients are polynomials in $\pi$ over the integers of $K'$. The constant difference is exactly this up to sign, so it has strictly least valuation. For the second equality, $\sigma h\in G_i$ precisely when $h\in H_i$ for $i\le m$, and $\sigma h\ne1$. Thus
$$
       b=\beta+v_p(\sigma\pi-\pi)-1/e\le\beta+1/(p-1).
$$

**Passing to the absolute groups.** Take any finite Galois overfield of $N$ and write $\widetilde G,\widetilde H$ for its groups over the two bases. By Herbrand's quotient theorem above $b$ the upper group over $\mathbf Q_p$ fixes $N$. At the corresponding lower index $r$ the two lower groups therefore coincide, and so do all later ones. Write $\varphi$ for the lower-to-upper functions. By the lower different sum above, now in this overfield,
$$
 \varphi_{\widetilde G}(r)-e^{-1}\varphi_{\widetilde H}(r)=\beta .
$$
Indeed the difference of the two integrands vanishes beyond $r$, and the full integral of their difference is the sum for $\beta$, by transitivity. Passing over all such overfields proves (4). This uses the standard lower subgroup and upper quotient theorems of local ramification theory, for example Serre, *Local Fields*, chapters IV and VI.

**A check of the strict endpoint.** Take $F=\mathbf Q_p(p^{1/p})$, with $e=p$, $\delta=2-1/p$ and $\beta=1$. Every other conjugate of the chosen uniformizer differs by an element of valuation $1/p+1/(p-1)$. The calculation of $b$ therefore gives equality $b=1+1/(p-1)$. At this last break the image over the normal closure is still nontrivial and normal, so it cannot lie in $H$. Thus (4) would fail with a non-strict threshold.

**Intermediate fields.** For $F\subset L$, write $\beta_F,\beta_L$ for the absolute constants and $a=e(L/F)$. The relative shift in $F$-units is $e_F(\beta_L-\beta_F)$ by the different tower law. The change of parameter $v\mapsto a(v-e_F(\beta_L-\beta_F))$ sends $e_F(u-\beta_F)$ to $e_L(u-\beta_L)$. Thus the high groups agree through any sequence of intermediate fields once the threshold for each has been passed.

**Proof of (2).** Under (1) we have $d-1+c>\beta+1/(p-1)$. At this upper index (3) still gives no fixed point. By (4) and nesting over $F$, all earlier groups over $F$ also have none. After this index (4) gives exactly the whole list from (3). The first interval is $(d-1+c,d]$ and the next ones have unit length in the rational numbering. The distinct positive proportions are therefore $B^{-k},\ldots,1$, as claimed. Upper and lower numbering yield the same chain of subgroups in a finite quotient. Repetitions can be discarded since the fixed subsets are nested.

## A level chosen in advance

Even the preliminary measurement of $\kappa(F)$ can be avoided. Let $q\ge1$ be the number of extra layers to test. Denote by $C_F(j)$ the number on the right of (2), **whether or not** (1) holds. Then
$$
  \boxed{\qquad \min(q,C_F(j))=\min(q,k_p)
      \qquad\text{for every } j\ge q+1+v_p(e).\qquad}                   \tag{5}
$$
Indeed $j-q>\beta+1/(p-1)$, so we have the original groups from $u=j-q$ onward. If $k\ge q$, translations have already disappeared at that index. This includes $k\ge j$, when a rational $p^j$-division gives a fixed origin at all times. At $u=j-q,j-q+1,\ldots,j-1$ the $q$ different proper proportions $B^{-q},\ldots,B^{-1}$ all occur. If $k<q$, the last translation index $j-k-1+c$ is strictly larger than $j-q$. Formula (3) and nesting give exactly $k$ distinct proper nonempty sets in the whole chain as before.

Thus the test for **any** extra depth needs just level $2+v_p(e)$. If the count is below $q$, it is exact. Otherwise increase $q$. Taking $q$ to be the prescribed exponent of any prime $p$ in an arbitrary level $M$ computes the truncated exponent in [the trace denominator](../division/DIVISION-ORDER.md), without first determining $M_n$. This also makes the rule compatible through every intermediate field at finite precision.

## An area formula for the actual cost

For (1) define
$$
 f_{F,j}(v)=\frac{\#X_j^{G_F^v}}{\#X_j},\qquad
 A_{F,j}=\frac1e\int_0^\infty
           \mathbf 1_{\{f_{F,j}(v)>0\}}\big(1-f_{F,j}(v)\big)\,dv .
$$
At each step with at least one stationary lift, charge the fraction of lifts moved by some element of the group. Steps with none, or with every lift stationary, cost zero. The integral is just a finite sum of rectangle areas. In particular the integrand differs from the usual Artin conductor integrand, which uses the **number of orbits** on a permutation representation.

By (3) and (4) the factor $e$ cancels the change in lengths, and
$$
 \boxed{\quad A_{F,j}
 =\sum_{i=1}^k(1-B^{-i})-c(1-B^{-k})
 =k-\frac{2(1-B^{-k})}{B-1}.\quad}                                      \tag{6}
$$
The formula includes $k=0$ with area zero. The subtraction $c(1-B^{-k})$ shortens the very first interval. The geometric sum supplies the rest of the correction. At 181, $k=1$. For $F=\mathbf Q_{181}$ directly by (3), already at $j=2$ the fraction fixed changes from zero to $1/181$ at the right of $1/180$ and to one at the right of 1. The area is $(179/180)(180/181)=179/181$. At 163 it is zero.

On the orbit put $M_n=\prod_{r_p=n}p^{1+k_p}$. At each $p$ independently choose *any* finite $F_p/\mathbf Q_p$ and *any* level satisfying (1). By the [global transitivity and different calculation](../division/DIVISION-DISCRIMINANT.md#why-every-inverse-point-has-degree-m2),
$$
 \boxed{\quad D_{\rm pt}(M_n)-D_{\rm loc}(M_n)
             =\sum_{r_p=n} A_{F_p,j_p}\log p .\quad}                      \tag{7}
$$
The high level used to observe the cost may exceed the actual exponent in $M_n$. Formulas (2) and (6) recover respectively that exponent minus one and the exact difference at that exponent. Using all places of a number field with local degree weights gives the same result. In particular the [cyclic example](../division/CYCLIC-JUMP.md) changes the raw inertia reading by order $n^2$ and leaves (7) exactly unchanged.

The first ranks are also unchanged by residue field extension, by injectivity on the group of points of the special fiber modulo the same rational subgroup. For the rational marks $[m]P$ with $m\ne0$ the same local proof has $k$ replaced by $k+v_p(m)$ by linearity of the logarithm. The depth-one formal point remains primitive, so the same affine argument applies. The global transitivity input in (7) is used only for the original mark.

**Scope.** This gives a field-independent comparison in the proposed elliptic definition. It does not bound the sum. The length with some but not all points fixed, divided by $e$, is exactly $(k-c)_+$, and throughout this interval at least $1-1/B$ of the lifts move. There can be no saving of the required order from a more favorable distribution of the fixed fractions on these intervals. What needs global control is their aggregate length. Neither an arithmetic Kodaira–Spencer class on a general base nor an estimate of that length follows from these local calculations.

## Checks

[The exact script](../../scripts/check_filtered_mark.py) starts with the absolute translation and linear breaks. It converts the intervals to lower indices, intersects with subgroups fixing one division, torsion, or both, and computes upper lengths again over the new field. It tests 3,161 filtered actions, including 900 comparisons with the independent mean of root-field differents. [Lean](../../formal/FilteredMark.lean) checks the parameter composition, compatibility given the two cases of (5), and the sum and field normalization in (6). Neither check constructs the absolute local representations or proves the conductor inputs.
