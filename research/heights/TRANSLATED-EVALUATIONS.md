# How much can translated evaluations cancel?

**Project derivation for review.** There are two different obstructions to using determinants on the [fixed orbit](../orbits/DIVISION-DEPTH.md). The first applies to the **actual nonzero integer** obtained by evaluating a section. The second applies even if we take a supremum only along a translated complex curve after making all the cancellations in the determinant. The number of factors can grow arbitrarily.

* Write $A$ for the total degree in the moving factors and $t$ for the largest vanishing order at the three boundary marks after restriction. If $A/t\le n^{4-\delta}$, the integer itself still pays almost the full contact weight. For the [single small section](GLOBAL-SECTIONS.md#small-size-forces-simultaneous-multiplicity) with $t\gg\sqrt d$ this works through $d\le n^{8-\delta}$, provided the evaluation is nonzero.
* In one variable with just the first modification we can minimize the actual nonzero value **exactly**, at every degree and prescribed multiplicity.
* With centered translations the supremum estimate still pays almost the full weight whenever the logarithm of the **largest individual moving degree** is $o(n^2)$.

These are limitations of a height argument, with hypotheses below. They neither prove a lower bound for the repeated part of the contact weight nor give the desired upper bound on it. We have no identification of this test with Alpöge's unpublished construction.

## One variable for a whole tuple

Keep $E:Y^2=X^3+576$, $P=(-15/4,183/8)$, $B=\{O,(0,\pm24)\}$, and $L=\hat h_E(P)>0$. We use the plane embedding and normalized absolute values of [the section calculation](GLOBAL-SECTIONS.md#a-lattice-of-sections). The height $h$ of a point is the logarithmic projective height in this embedding, so $h(R)=3\hat h_E(R)+O_E(1)$ uniformly over $\overline{\mathbf Q}$.

Take integers $k_i=nq_i+a_i$ for $1\le i\le m$, $n\ge1$. The $a_i$ may be signed. Consider the curve
$$
 \Gamma(V)_i=[a_i]P+[q_i]V,\qquad
 \Gamma([n]P)=([k_i]P)_i .
$$
Let $F$ be any rational multihomogeneous section on $E^m$ of plane degrees $d_i/3$, so its individual degrees on the curve are $d_i$. Assume it has integral coefficients at 2 and 3 in the ordinary product lattice, and integral values at every tuple in $E(W_p)^m$ at $p\ge5$ using primitive local representatives. Here $W_p$ is unramified with residue size $b_p=p$ for split primes and $p^2$ for inert primes in $\mathbf Q(\zeta_3)$. Sums and products, in particular determinants, are allowed subject to these conditions. The integrality is required of the final section.

At the given tuple use primitive integral coordinates in each factor. Assume
$$
 Z=F(([k_i]P)_i)\ne0.
$$
Thus $Z$ is a nonzero integer. Put $f=\Gamma^*F$, $t_T=\operatorname{ord}_T f$ for $T\in B$, $t=\max_T t_T$, and
$$
 A=\sum_{q_i\ne0}d_i,\quad d=\max_{q_i\ne0}d_i,\qquad
 D=\sum_i d_i q_i^2.
$$
We consider $t>0$. The pullback has degree $D$ by the degree of multiplication, so $D\ge\sum_T t_T>0$. The orders may be due to simultaneous collisions or to cancellation in the sum defining $F$. No diagonal divisor on $E^m$ is required.

For each $p\ge5$ let $r_p$ be the order of $\bar P$ modulo $B$, and $m_p=1+k_p$ the depth at first contact. When $r_p\mid n$, put $T_p=[n]\bar P\in B$ using the unique lift in $B$. The [local intersection length](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) is $m_p+v_p(n)$. Define
$$
 C_{n,T}=\sum_{r_p\mid n,\ T_p=T}(m_p+v_p(n))\log p,\qquad
 M=\sum_{T\in B}t_T C_{n,T}.
$$
This counts returns as well. The [translated height calculation](../ranks/IDEAL-MASS.md#the-exact-ideal-and-the-estimate) gives $C_{n,T}=Ln^2+O_E(\log^2(2n))$ for each $T$. Indeed apply the pole calculation to $[n]P-T$, retaining the return terms. Even the first contacts alone carry weight $\asymp n^2$ at each label by [the label formula](../ranks/IDEAL-MASS.md#the-three-labels-within-one-ideal).

## What the actual integer has to pay

For every $\epsilon>0$, uniformly in all the data above,
$$
 \boxed{\qquad\log|Z|\ \ge\ M-O_{E,\epsilon}\big(n^\epsilon\sqrt{At}\big).\qquad} \tag{1}
$$
In particular $\log|Z|\ge(1-o(1))M$ if $A/t\le n^{4-\delta}$ for any fixed $\delta>0$. There is no centering assumption here. In one variable take $\Gamma(V)=V$, $A=d$. This gives the degree range in the introduction by taking $0<\epsilon<\delta/4$.

**Denominator bound.** First evaluate all $q_i=0$ slots on their fixed primitive integral coordinates. The residual section on the moving slots still has integral values at every local tuple. Let $K_p(u)$ be the [largest denominator exponent](GLOBAL-SECTIONS.md#exact-elementary-divisors) for degree $u$ on $E$, setting $K_p(0)=0$. All ordinary coefficients of this residual section have denominator exponent at most
$$
 B_p^*=\sum_{q_i\ne0} K_p(d_i)\ll_E A/b_p,\qquad
 \sum_{p\ge5}B_p^*\log p\ll_E A\log(2d). \tag{2}
$$
In fact over $W_p$ the span of the tuple evaluation rows is the tensor product of the single-factor row lattices, by independent choice of inputs. In diagonal bases the exponents add, so the largest exponent is the displayed sum. The single-factor bound is $K_p(u)\le u b_p/((b_p-1)\#E(\mathbf F_{b_p}))$, and $K_p(u)=0$ if $\#E(\mathbf F_{b_p})>u$. Hasse and $\sum_{p\le x}(\log p)/p=O(\log(2x))$ prove both estimates.

Multiplication and translation extend on the good model. After clearing $p^{B_p^*}$, pull back and expand in an integral parameter at $T_p$. The coefficients below $t_{T_p}$ vanish identically. Therefore
$$
 v_p(Z)\ge \max\{0,t_{T_p}(m_p+v_p(n))-B_p^*\}\qquad(r_p\mid n). \tag{3}
$$
The zero comes from integrality of values. In particular (2) gives the alternative estimate $\log|Z|\ge M-O_E(A\log(2d))$.

**Summing just the possible loss.** We claim for all $Y>0$ that
$$
 \sum_{r_p\mid n}\min\{m_p+v_p(n),Y/b_p\}\log p
       \ll_{E,\epsilon} n^\epsilon\sqrt Y . \tag{4}
$$
The $v_p(n)$ terms separately cost at most $\min(1,Y)\log n$. Work at exact rank $r\mid n$. The full weight $W_r=\sum_{r_p=r}m_p\log p$ is $O_E(r^2)$, so $Y\ge r^4$ is immediate. Otherwise the primes above $r^4$ cost $O_E(Y/r^2)=O_E(\sqrt Y)$ by the same bound.

For split primes up to $r^4$ use the [count at each ideal](../orbits/LAYER-BOUNDS.md#two-bounds-on-the-same-sum). For an annihilator ideal of norm $J$ the full weight is $O_E(J)$, and the number of primes up to $X$ is $O(X/J)$. Indeed the nonzero Frobenius differences $\pi-1$ belong to that ideal and have absolute value at most $2\sqrt X$. Summing over dyadic blocks shows that the capped weight for this ideal is
$$
 \ll_E \min\{J,Y\log^2(2r)/J\}\le \sqrt Y\log(2r).
$$
There are at most $\tau(r^2)$ ideals of exponent $r$. For inert primes $3r\mid p+1$ gives $\sum(\log p)/p^2\ll \log(2r)/r^2$ by summation over all integers in the progression. The geometric mean of the resulting cap and $O_E(r^2)$ is $O_E(\sqrt{Y\log(2r)})$. Summing over divisors $r\mid n$ proves (4) by the divisor bound. Finally (3) loses at most $t$ times the sum in (4) with $Y=C_E A/t$ for a sufficiently large constant. This proves (1).

## The exact minimum at the first modification

Use the [first-stage lattice](GLOBAL-SECTIONS.md#a-test-using-just-the-first-modification) $M_d^{(1)}$ in one variable. Fix any $R=(X_R,Y_R,Z_R)\in E(\mathbf Q)\setminus B$ in primitive integral coordinates. Prescribe vanishing of order **at least** $u\ge1$ at all three points of $B$, and take $d\ge3u$ divisible by three. Put
$$
 N_p=\# E(\mathbf F_{b_p}),\qquad
 c_p=\min\left\{u,\left\lfloor\frac{d-3u}{N_p-3}\right\rfloor\right\}.
$$
Then the precise answer is
$$
 \boxed{\quad
 \min_{\substack{s\in M_d^{(1)},\ \operatorname{ord}_T s\ge u\ (T\in B)\\s(R)\ne0}}
 |s(R)|=
 \frac{|X_R|^u}{\displaystyle\prod_{\substack{p\ge5\\p\mid X_R}}p^{c_p}} .
 \quad} \tag{5}
$$
In particular, removing one full layer per unit of multiplicity at a contact requires and suffices to have $d\ge u N_p$. This concerns the minimum without any constraint on coefficient size.

**Lower bound.** The divisor of the linear form $X$ is the reduced sum of $B$, so $s=X^u g$ over $\mathbf Q$. At any prime, clearing the ordinary coefficient denominator of $s$ also clears that of $g$. Indeed multiplication by $X$ is injective modulo that prime in the plane coordinate ring since the cubic is not divisible by $X$. This gives the factors at 2 and 3.

At a good prime let $k\ge0$ be the ordinary denominator exponent of $s$. If $k>0$, the reduction after clearing $p^k$ is nonzero and vanishes to order at least $k$ at every residue point. This follows from the [first-stage presentation](GLOBAL-SECTIONS.md#a-test-using-just-the-first-modification), since the reduction contains the $k$th power of the form through all $N_p$ points. At $B$ it also vanishes to order at least $u$. Hence $d\ge3u+(N_p-3)k$. At a contact of depth $e=v_p(X_R)>0$, this gives $v_p(s(R))\ge ue-k$. Also $v_p(s(R))\ge u(e-1)$ by expansion at the matching point in the first scaled parameter, where the section is integral. The stronger of the two bounds is at least $ue-c_p$.

**Sharpness.** For every good $p$ there is an ordinary integral form $H_p$ of degree $N_p/3-1$ in the plane whose reduction cuts out exactly the residue points off $B$. Indeed the divisor of all residue points is a hyperplane multiple by the [elliptic divisor law](GLOBAL-SECTIONS.md#exact-elementary-divisors). Divide its section by $X$. The resulting line of sections is Frobenius stable, so it has a generator over $\mathbf F_p$, which lifts in the ordinary basis. Thus $G=XH_p/p$ is a choice of the first generator, and $H_p$ is a unit at all three boundary reductions. At $p\mid X_R$ take
$$
 s=G^{c_p} X^{u-c_p} C^{(d-3u-(N_p-3)c_p)/3}
$$
where $C$ is a coordinate that is a unit at $R$ modulo $p$. It has exactly the required valuation. At the other primes, including 2 and 3, take $X^u C^{d/3-u}$ with $C$ chosen for that prime. These are global sections in the given lattice. The evaluation image of the vanishing sublattice is a nonzero ideal of $\mathbf Z$. Its positive generator attains all the prime minima simultaneously, proving (5).

The same **local** minimum holds in the full value lattice when $d<N_p b_p$, since the [next generator](../foundations/GRADED-MODEL.md#generators-and-relations) does not yet occur. For $R=[n]P$, letting $d$ increase until every contributing $c_p$ reaches $u$ removes precisely the radical of the good part of $X_R$ to the power $u$. This recovers the repeated part, including returns, without bounding it.

**A test without choosing primes.** For $R=[n]P$ write $V_n$ for the minimum in (5) at $d=3u(|X_R|+1)^2$. This degree suffices by Hasse since $N_p\le(p+1)^2$. Then
$$
 \frac{\log V_n}{u}=\sum_{r\mid n}E_r+O_E(\log^2(2n)),\qquad
 E_r=\sum_{r_p=r}(m_p-1)\log p.
$$
Indeed the extra return terms cost at most $\log n$. The part of $\log|X_R|$ at 2 and 3 is nonnegative and at most $h(R)-\sum_T C_{n,T}=O_E(\log^2(2n))$. Thus $E_n=o(n^2)$ is equivalent to $\log V_n=o(un^2)$ by positivity and $\sum_{r\mid n}r^2\le\zeta(2)n^2$. Formula (1) precludes the latter size at the much smaller degrees $d/u\le n^{4-\delta}$, even for the full value lattice.

## Even a supremum on the translated curve

For $R_i$ represented by complex vectors $z_i$ define
$$
 \|F(R_1,\ldots,R_m)\|=\frac{|F(z_1,\ldots,z_m)|}{\prod_i\|z_i\|_\infty^{d_i/3}}.
$$
Use the upper bound
$$
 \log|Z|\le U=\log\sup_{V\in E(\mathbf C)}\|F(\Gamma(V))\|
                  +\sum_i (d_i/3)h([k_i]P).
$$
This takes account of every cancellation on that curve. Both a supremum on the full product and the usual coefficient sum give weaker bounds. Put $J=\sum_i d_i k_i q_i$. For arbitrary translations we have
$$
 \boxed{\qquad U\ \ge\ \max\{M,LJ^2/D\}-O_E(A\log(2d)).\qquad} \tag{6}
$$

**Proof.** The first term follows from (3) and (2). To get the other, choose a rational $x=u/v$ with $v>0$. Take a division point $V_0$ with $[v]V_0=[u]P$. There are infinitely many torsion translates $V$ of $V_0$ and only finitely many zeros of $f$. Choose one with $f(V)\ne0$. Every complex conjugate of the tuple lies on the same curve. At all finite places above $p\ge5$ evaluation on primitive representatives loses at most $B_p^*$ by the ordinary coefficient bound, valid over arbitrary extensions. The product formula for this algebraic tuple, with local weights summing to one over each rational prime, gives
$$
 0\le\log\sup_{V'\in E(\mathbf C)}\|F(\Gamma(V'))\|
    +\sum_i(d_i/3)h(\Gamma(V)_i)+O_E(A\log(2d)).
$$
The frozen slots cancel exactly on comparing with $U$ since we fixed the same primitive coordinates in (2). Equivalently apply the product formula directly to the residual section on moving slots, whose log supremum includes the heights of the frozen representatives.

By the canonical height law, $\hat h(\Gamma(V)_i)=(a_i+q_i x)^2 L$. Comparing the two projective heights costs $O_E(A)$ in total. Hence
$$
 U\ge L\sum_i d_i\big(k_i^2-(a_i+q_i x)^2\big)-O_E(A\log(2d)).
$$
The sum is $2(n-x)J-(n-x)^2D$. Take the rational choice $x=n-J/D$ to prove (6).

**Centered translations.** Suppose $|a_i|\le n/2$ for every moving slot, as when grouping indices by their nearest residue representatives modulo $n$. Then $J\ge nD/2$ because $|q_i|\le q_i^2$. With $A\le D$, (6) implies
$$
 \boxed{\qquad U\ \ge\
       \left(1-C_E\frac{\log(2d)}{n^2}\right)M
       \quad\text{for a constant }C_E>0.\qquad} \tag{7}
$$
Indeed $M$ and $Ln^2 D/4$ are each at most the maximum in (6), and the error divided by that maximum is $O_E(\log(2d)/n^2)$. This applies even when the number of moving slots or $D/t$ is very large. For translations with $J$ small, (6) supplies no such conclusion in general.

## Examples and limitations

**A genuine one-layer loss.** At $p=7$ the cubic $X(Y^2-Z^2)/7$ has integral values. The residue points with $X\ne0$ have $Y^2=Z^2$, as one checks using the cubes modulo 7. The section vanishes simply at each $T\in B$, and $Y^2-Z^2$ is a unit at each reduction. At $[21]P$ the contact at 7 has depth two, of which this section retains exactly one. Thus it matters that (3) allows a denominator.

**Translated determinants.** On a primitive triple $R=(X,Y,Z)$ put
$$
 U_0(R)=X^3+2304Z^3,\qquad V_0(R)=X^2 Z.
$$
Their ratio is the abscissa on $E/B$. For a fixed nonzero integer $a$, take $a_i=a$ and distinct slopes $q_i$. Form the product of the two-row determinants $U_0(R_i)V_0(R_j)-U_0(R_j)V_0(R_i)$ to nonnegative powers $w_{ij}$. At $V=T\in B$ all quotient points agree. Each determinant vanishes simply along $\Gamma$, since the quotient map is étale, $[a]P$ has nontorsion image away from the branch points of the abscissa, and the difference of slopes is nonzero. Consequently $t_T=\sum_{i<j}w_{ij}$ at all three marks. With $a=1$, slopes $-1,0,1,2$ and $w_{ij}=s_i s_j$ for $(s_i)=(1,2,3,1)$ the order is 17. At rank 21 the actual valuations are 17 at 163 and 34 at 181.

The [direct check](../../scripts/check_translated_evaluations.py) tests these determinants and divisibilities on primitive rational points, the denominator example, the gcd of witness values in 355 cases of (5), and the optimization in (6). Run `python3 scripts/check_translated_evaluations.py`.

**What remains open.** In both bounds the full mass $M$ already allows every first contact to contribute all its layers. The tests give no control of how much comes from repeated layers. Equation (1) leaves open sharper actual-value estimates when $A/t$ is large. Equation (7) rules out obtaining such an estimate just by replacing that value with a complex maximum in its stated range. The results do not cover quotients by separately estimated evaluations, prime-dependent choices of test, or a comparison that subtracts other known local costs.
