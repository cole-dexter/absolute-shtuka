# Removing one layer by changing the model

**Project result for review.** A single construction gives the [arithmetic digits](ARITHMETIC-DIGITS.md), an extension measuring a Frobenius obstruction, and the radical term on a smooth pair. In the fixed elliptic example the remaining intersection length on this model is the full excess. We prove a restriction on detecting that length with bounded polynomial degree. The all-degree height bound is open.

**A global realization.** On the cubic curve, the inverse limit of these models has an [explicit homogeneous presentation](../foundations/GRADED-MODEL.md) in terms of sections with integral values. Their [precise degree thresholds](../heights/GLOBAL-SECTIONS.md#exactly-which-modification-is-needed) differ from those for a polynomial in one local parameter below.

## The local operation

Let $V$ be a complete DVR of characteristic zero with finite residue field $k$ of size $q$ and uniformizer $\pi$. Let $X/V$ be smooth of finite type and separated. For the first step take the reduced union $Z=X_k(k)$ inside the special fiber. On an affine chart with ring $A$ and ideal $J$ of $Z$ use
$$
                      A[J/\pi]\subset A[1/\pi].
$$
This is the usual dilatation, the chart of the blowup where $\pi$ generates the center ideal. See [Stacks, affine blowup algebras](https://stacks.math.columbia.edu/tag/052P). It represents maps from flat $V$-schemes whose reduction factors through $Z$, since division by $\pi$ then exists uniquely. The charts glue. Iterate on the resulting schemes and denote the stages by $X_h$, $X_0=X$.

Near each center choose étale coordinates $t_i$ vanishing on a lifted section. Locally one replaces $t_i$ by $\pi y_i$ because $J=(\pi,t_1,\ldots,t_d)$. The construction is étale over the chart in $y_i$ by flat base change, restricting to the chosen residue point. Hence it is smooth, with one affine tangent space per center on the special fiber, interpreted as a torsor until a lift is chosen. All $V$-points lift uniquely. At stage $h\ge1$ the special fiber components correspond to $X(V/\pi^h)$ and their $k$-points to $X(V/\pi^{h+1})$. Indeed after choosing a lift of a component's label one is recording $(t_i-t_i(\text{lift}))/\pi^h$. This also proves that two distinct sections of initial intersection length $m$ have length
$$
                         m_h=(m-h)_+ .                                 \tag{1}
$$
Length here means the valuation of the ideal of their equalizer, zero for distinct reductions.

On the affine line the centers are cut out by $\pi$ and $T^q-T$. The next center imposes the same equation on the last digit since all preceding coordinates already satisfy it modulo $\pi$. This recovers the recursion in [the arithmetic line](ARITHMETIC-DIGITS.md) for $V=W_p$. The construction is functorial and commutes with products by the description on flat sources, so it carries smooth group laws. It does not need a chosen global coordinate.

**One model before extending scalars.** Over $\mathbf Z_p$ one can instead use at each step the finite étale center of points fixed by $p^{f_p}$-power Frobenius on the special fiber. After unramified base change to $W_p$ this gives exactly the construction above. On a smooth separated scheme over $R=\mathbf Z[1/6]$, perform finitely many such modifications with any finite set of primes. The operations at distinct primes commute canonically by gluing over their disjoint supports. Their inverse system, with the generic fiber fixed, is our proposed extra data. For a proper $X$ an algebraic point lifts integrally at every stage and every place above $p$, for every good $p$, exactly when it belongs to $X(K)$ with $K=\mathbf Q(\zeta_3)$. Indeed a $K$-point extends by properness. For the converse apply the [density proof](ARITHMETIC-DIGITS.md#points-in-larger-fields) to the finite set of conjugate points, which remain distinct away from finitely many primes by separatedness. Use the field of definition of the point, not an arbitrary field in which it is presented.

**Intrinsic refinements in towers.** There is a separate operation in which every field uses its own residue field and uniformizer. For a finite local extension $V\subset V'$ of ramification index $e$, there is a natural map
$$
     (X_h)_{V'}\longrightarrow (X_{V'})_{eh}.
$$
It is the identity generically. Locally over each label the original condition $t_i-t_i(\text{lift})\in\pi^h$ becomes divisibility by $(\pi')^{eh}$. Thus the map realizes the open part retaining exactly the components whose labels come from $X(V/\pi^h)$. More explicitly at any such label both charts divide the same parameters by generators of the same ideal, so the inverse on that part follows by the universal property at every step. The maps compose by uniqueness. Also one may project to any earlier stage. At the corresponding depth $eh$, (1) scales by $e$. Taking just **one** native step everywhere gives $(em-1)_+=e(m-1)_++(e-1)\mathbf1_{m>0}$, with the extra $e-1$ at a contact. This is why fixed-model descent and native counting must be distinguished.

## A group extension that detects a Frobenius obstruction

Let $X=E$ be an elliptic scheme over $\mathbf Z_p$, $p\ge5$, with invariant differential $\eta$. For $V=W(k)$ unramified use the intrinsic construction. The points of the first modified special fiber fit into
$$
 0\longrightarrow(k,+)\longrightarrow E_1(k)
       \longrightarrow E_0(k)\longrightarrow0.                       \tag{2}
$$
Here $E_1(k)=E(V/p^2)$ by the chart above and $E_0(k)$ is the original reduction. The kernel coordinate is the formal logarithm divided by $p$ modulo $p$ in the given differential. For a point $G\in E_0(k)[p]$ take a lift $X_G$ and multiply by $p$ in (2). The resulting connecting homomorphism is
$$
          \partial(G)=\ell_\eta([p]X_G)/p\bmod p .
$$
This is independent of the lift. If reduction is ordinary and $G\ne0$, the [descent computation of the obstruction](../deformation/ARITHMETIC-KS.md#computing-the-obstruction) gives $\operatorname{ev}_{G,\eta}(\kappa_E)=a_p\partial(G)$, where $a_p=p+1-\#E_0(\mathbf F_p)$. In particular if $\#E_0(\mathbf F_p)=p$, taking $k=\mathbf F_p$ the extension of **abstract groups** is cyclic of order $p^2$ for nonzero obstruction, and split for zero obstruction. This follows by taking $p$ times any lift of a generator. In the [family at 53](../deformation/ARITHMETIC-KS.md#all-53-first-order-lifts-in-one-formula) these are 52 cyclic cases and one split case. For the split case, (2) alone still leaves the motion of the mark undetermined.

At a higher stage take a generator of geometric order $p^h$ defined over a sufficiently large finite residue field. In $E_h(k)=E(V/p^{h+1})$ take $p^h$ times any lift. The kernel of reduction is identified by $\ell/p$ with $V/p^h$. Thus this construction gives exactly the [Serre–Tate digits](../deformation/HIGHER-KS.md#the-two-readings) in the frame specified there, after the indicated unramified enlargement. This is a comparison with an established local theory, not a new definition of Kodaira–Spencer for number fields.

**The cubic test.** Here $k=\mathbf F_{b_p}$ and $p\nmid\#E_0(k)$. At split primes $3$ divides the order and Hasse gives $\#E_0(k)<3p$. At inert primes the trace over $\mathbf F_p$ is zero and the order over $\mathbf F_{p^2}$ is $(p+1)^2$. Consequently at every stage there is a unique splitting on these point groups by prime-to-$p$ torsion. Subtract the torsion section lifting the reduction. The remaining coordinate of $P$ is $\ell_E(P)/p\bmod p^h$ and it vanishes exactly for $h\le k_p$. This works by Hensel lifting prime-to-$p$ torsion and the formal logarithm. At inert primes the obstruction for the first $p$-power Frobenius is **nonzero** despite this splitting, as [its square lifts but the first map cannot](../deformation/ARITHMETIC-KS.md#supersingular-curves-and-the-cubic). The construction thus distinguishes two genuinely different uses of Frobenius.

## The logarithmic line and crossings

Let $D$ be a relative simple normal crossings divisor on a smooth $d$-dimensional $X/V$, and $D_h$ the successive strict transform. Let $P$ avoid $D$ generically. On a split local chart, write $m_i>0$ for the orders of the boundary coordinates at $P$. Unramified extension suffices to split branches meeting the reduction, using the pulled-back chart at that same point. Identify the generic cotangent spaces. In a basis made from the original log coordinates and ordinary transverse coordinates the elementary exponents of
$$
 \pi^h P_h^*\Omega^1_{X_h/V}(\log D_h)
                 \ \subset\ P^*\Omega^1_{X/V}(\log D)
$$
are $\min(h,m_i)$ and zeros for the transverse directions. Indeed each boundary chart replaces $t_i$ by $t_i/\pi$ until it becomes a unit. Before that step $d\log(t_i/\pi)=d\log t_i$ over the base. Once it is a unit, ordinary translations and divisions give the scaled differential $dt_i$, of valuation $m_i$ in the log basis. The transverse coordinates give $dt_j$ throughout. This also proves the claim without choosing a preferred lift of a center. When branches split only after unramified extension one computes on the base change of the actual chart, without asking the enlarged field for new centers.

For $h=1$ the annihilator of the quotient is the contact ideal $\mathfrak m_V$ if any branch occurs and the unit ideal otherwise. In all dimensions the **exponent** therefore counts the prime once. The determinant counts the number of meeting branches and would overcharge a crossing. In dimension one the scaled line itself is exactly the [one-count source of the proposed height map](../deformation/KS-HEIGHT.md#a-tower-test-for-a-candidate-comparison). For general dimension, twisting the log canonical line by the annihilator gives the same truncation as the [mixed inertia test](../foundations/LOGARITHMIC-MARK.md#a-genuine-representation-for-the-general-contact-test). The different term and archimedean norm in a global Vojta comparison still require their own argument.

## A uniform restriction on the height test

Write $Q$ for the image of $P=(-15/4,183/8)$ modulo the three boundary points on $E$. Let $r_p$ be the order of its reduction, $m_p=1+k_p$ the first contact depth, and $W_n=\sum_{r_p=n}m_p\log p\asymp n^2$. At rank $n$ the intersection of $[n]Q$ and the origin on the first modified model, restricted to first contacts and weighted by $\log p$, equals
$$
                         E_n=\sum_{r_p=n}(m_p-1)\log p.
$$
This follows from (1). Over all good primes their modified intersection also includes earlier ranks, giving exactly the [finite differential discrepancy](../foundations/DIAGONAL-FROBENIUS.md#a-comparison-of-two-differential-norms-on-the-fixed-orbit) by the return law. The [largest Smith factor](../heights/MULTICENTER.md) detects the same extra layers by a separate construction.

The first modification uses a different degree $b_p$ at each prime. How much is seen if we allow only the steps realizable by integer-valued polynomials of degree at most $d$, **in the parameter on the local disk**, with the polynomial integral on the full $W_p$? The [degree theorem](ARITHMETIC-DIGITS.md#how-much-degree-is-needed-to-see-one-digit) shows that the amount removed and its part beyond the first layer are
$$
 B_n(d)=\sum_{r_p=n}\min(m_p,h_p(d))\log p,\qquad
 V_n(d)=\sum_{r_p=n}(\min(m_p,h_p(d))-1)_+\log p,
 \quad h_p(d)=\lfloor\log_{b_p}d\rfloor .
$$
The comparison allows a separate polynomial at each place and gives an upper bound even with all first-contact primes supplied.

**Quantitative result.** For each fixed $0<\delta<4$ and every rank tending to infinity,
$$
 B_n(n^{4-\delta})=o(n^2),\qquad V_n(n^{8-\delta})=o(n^2).             \tag{3}
$$
Take integer parts of degrees. Write $F(a)$ for the [Dickman distribution function](../ranks/CM-RANK.md#a-statement-for-general-ranks). For fixed $a>0$,
$$
 \begin{aligned}
 \limsup B_n(n^4/(\log n)^{2a})/W_n&\le 1-F(a),\\
 \limsup V_n(n^8/(\log n)^{4a})/W_n&\le (1-F(a))/2 .                  \tag{4}
 \end{aligned}
$$
Thus, at $a=1$, at most about 22% of the total weight can be removed **as extra layers** even at the latter degree. This bounds what the polynomials can expose. It places no such bound on the actual excess.

**Proof.** Since $p>n$ at first contacts, all caps are at most 8. To contribute to $B$ requires $b_p\le d$, and to $V$ requires $b_p\le\sqrt d$. In (3) the split cutoffs are at most $n^{4-\delta/2}$ and the inert cutoffs at most $n^2$. The [initial layer estimate (1)](../orbits/LAYER-BOUNDS.md#two-bounds-on-the-same-sum) gives (3) with a power saving for fixed $\delta$. For (4), layers above the one in question require $b_p\le n^2$ for $B$ and $b_p\le n^{8/3}$ for $V$, so they contribute $o(n^2)$ by the same estimate. The remaining inert primes have $p\le n^2$ and also cost $o(n^2)$.

For the first layer at split primes use [the fixed-cap estimate following (6)](../orbits/LAYER-BOUNDS.md#summing-the-bounds) with cap 1. For the second, use cap 2 and $\mathbf1_{m_p\ge2}\le\min(m_p,2)/2$. In both cases the cutoff is $p\le n^4/(\log n)^{2a}$. Apply that estimate at $0<a'<a$ with $0<\rho<2(a-a')$, which absorbs the factor of 2 in the cap. Let $a'\uparrow a$ by continuity of $F$. This proves (4).

**What would settle the remaining bound.** Put $D_n=\max_{r_p=n} b_p^{m_p}$, with empty maximum 1. Then $V_n(D_n)=E_n$. The estimate needed is $V_n(d)=o(n^2)$ uniformly for $1\le d\le D_n$. We have no polynomial upper bound for $D_n$. Even proving every estimate (3) leaves open the possibility of a prime of exponential size occurring twice. Allowing all degrees in the arithmetic line also makes the integral cotangent divisible at every prime, so a size bound would need an independent global norm or comparison.

[Exact local and orbit checks](../../scripts/check_arithmetic_digits.py) · [Lean scope](../../formal/README.md)
