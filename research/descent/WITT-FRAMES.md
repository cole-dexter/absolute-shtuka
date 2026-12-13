# When can a change of Witt coordinates hide a different curve?

[The elliptic pushout](../jets/JET-PUSHOUT.md) · [Precision with a fixed frame](../deformation/JET-PRECISION.md) · [The proposed comparison](../foundations/ABSOLUTE-CANDIDATE.md)

**Project derivation for review.** We can compare two supersingular lifts without fixing the differential or even the coordinates of the additive group of Witt vectors. The result depends on whether we keep Frobenius in mixed characteristic. In the special fibre alone **every lift gives an isomorphic additive tower**, even with the recurrences. Keeping the additive recurrence targets with truncation and Frobenius modulo $p^N$ lets us distinguish the curve modulo $p^N$ as soon as we reach order $2N-2$. We give a sharp finite formula, a second test using one quadratic scalar, and a local substitution that cannot come from a global curve.

This is an equivalence calculation for a specified part of our elliptic candidate. Our comparisons fix the identification of the special curve. We first omit the mark and then [put it back](#adding-a-marked-point). All jets are $p$-typical.

## The objects and the equivalence test

Use the [normalized lifts](../deformation/JET-PRECISION.md#the-precision-theorem) $E,E'$ of a supersingular $E_0/\mathbf F_p$ at $p\ge5$. Write $b,b'$ for the varying Weierstrass coefficient. On $E_0$ we have $V_E=-F_E$, $F_E^2=[-p]$. At order $j$ the [pushout calculation](../jets/JET-PUSHOUT.md#data-and-statement) gives
$$
 \begin{gathered}
 H_j=\ker F_E^j,\qquad I_j=\ker(F_W+V_W:W[j]\to W[j]),\qquad
 \chi_j:H_j\xrightarrow{\sim} I_j,\\
 J_j(E)=(E_0\times W[j])/\{(g,-\chi_j(g)):g\in H_j\}.
 \end{gathered}
$$
Here $J_j(E)$ denotes the special fibre. On the length-$j$ Witt group over $\mathbf F_p$, $F_W$ raises slots to the $p$th power and $V_W$ shifts right with a zero inserted. The projection, truncation and recurrence are respectively
$$
 [x,t]\longmapsto V_E^j x,\qquad
 [x,t]\longmapsto [V_E x,\rho t],\qquad
 q_j([x,t])=(F_W+V_W)t .
$$
The symbol $\rho$ drops the last slot.

1. At orders $1\le j\le m$ compare these **additive group schemes** over $E_0$, respecting truncation. Allow the corresponding changes of coordinates on the recurrence targets.
2. At precision $N\ge1$ require that the induced changes on those targets lift to additive automorphisms of $W[j]$ over $\mathbf Z/p^N$, commuting with truncation and with the **length-decreasing Witt Frobenius** $\Phi:W[j]\to W[j-1]$. This shift drops the first ghost. It reduces to $\rho F_W$. Only the maps of additive targets are lifted. We never require an isomorphism of the two input elliptic lifts.

Why these targets? In the supersingular case $q_j$ is exactly the [map to the spectrum of all global functions](../jets/JET-PUSHOUT.md#all-global-regular-functions). It is also the descent of the [integral recurrence](../jets/JET-TRANSFER.md#a-smooth-integral-recurrence) from order $j+1$. That recurrence already takes values in the order-$(j-1)$ jets of the dilatation at the identity. Modulo $p^N$ these targets are the indicated additive Witt groups. Indeed in the formal parameter $z$ the dilatation has coordinate $z/p$ on completion along $p$, and $\ell_E(pX)/p$ is an invertible restricted additive coordinate for its group law. Apply it on length-$j$ Witt vectors of any $\mathbf Z/p^N$-algebra. They have nilpotent $p$ since the Witt vectors modulo $p$ are killed by $p^j$ and the kernel of reduction is killed by $p^{N-1}$ as shown below. This makes the series finite and the identification commutes with truncation and $\Phi$. Changing the differential multiplies by a $p$-adic unit, which commutes with both operations. We are retaining this particular lift of the targets. We do not identify it with an affinization computed anew in mixed characteristic.

**Claim.** The two systems pass the test through order $m\ge1$ at precision $N$ exactly when
$$
             \boxed{\ b\equiv b'\pmod{p^{\min(N,\lfloor m/2\rfloor+1)}}.\ }       \tag{1}
$$
For instance, at orders two and three no precision sees beyond $p^2$. With all orders available, precision one forgets all variation, precision two retains the first deformation digit, and unbounded precision determines the whole lift. The result uses the finite group schemes, including their nilpotents.

## The freedom in characteristic p

The pointed lift $\iota_j(x)=[x,0]$ of $V_E^j$ is unique by properness of $E_0$ and affineness of $W[j]$. Every comparison must therefore send $\iota_j$ to its counterpart, and on the vertical group it induces an additive automorphism $B_j$ of $W[j]$. The exact criterion is
$$
                B_j\chi_j=\chi'_j,\qquad \rho B_j=B_{j-1}\rho .              \tag{2}
$$
Indeed $[x,t]\mapsto[x,B_jt]$ descends precisely under the first equality. Every such $B_j$ over $\mathbf F_p$ commutes with $F_W$ by naturality and with $V_W$ since $V_W F_W=[p]$ and $F_W$ is faithfully flat. It follows that the induced automorphism on the recurrence target is the very same $B_j$. As $q_j$ is surjective, there is no independent choice of that automorphism. The reduced shifts on the jets are Frobenius followed by truncation. Even the reduced [minimum transfers](../jets/JET-PUSHOUT.md#the-vertical-group-and-the-last-digit) are respected. From order one to order $j$ they send $[x,t]$ to $[x,V_W^{j-1}t]$ by uniqueness on $E_0$ and the last-slot calculation on the vertical line.

To build comparisons take $u_j=\chi_j^{-1}\chi'_j$ on $H_j$. Truncation gives $V_E u_{j+1}=u_j V_E$. Since $u_{j+1}$ is defined over $\mathbf F_p$ it commutes with $V_E=-F_E$. Cancel the faithfully flat map $V_E:H_{j+1}\to H_j$ to see that $u_{j+1}|_{H_j}=u_j$. The kernels exhaust the formal neighbourhood of the identity, so we have an automorphism $u$ of the formal group over $\mathbf F_p$.

Every such endomorphism has a unique expansion, using formal group addition,
$$
                    u=\sum_{i\ge0}[d_i]F_E^i,\qquad 0\le d_i<p .
$$
Subtract the integer multiplication given by its derivative. The remainder has zero differential everywhere by invariance of the differential, hence is a series in $T^p$. Factoring off $F_E$ gives another homomorphism by injectivity of substitution by $p$th powers in the formal group identity. Iterate. On $H_j$ only $i<j$ matter, and the first nonzero digit at index $i$ has initial degree $p^i$. For an automorphism $d_0\ne0$.

Since $\chi_j$ intertwines Frobenius and $F_W=-V_W$ on $I_j$, take
$$
                    B_j=\sum_{i<j}[d_i](-V_W)^i .
$$
This is triangular with invertible diagonal, commutes with truncation and realizes (2). **All lifts pass at $N=1$.** These comparisons are defined over the prime field and remain compatible after every residue field extension. Merely asking for that base change cannot recover the deformation.

## What Frobenius forces modulo a prime power

Write $a=N-1$ and $R=\mathbf Z/p^{a+1}$. We claim that any lift as in the test reduces on $I_j$ to **one integer scalar** for $j\le\min(m,2a+1)$.

Choose an integer $c$ representing the derivative of the lift at length one. It is a unit at $p$. Subtract $[c]$ at every length and denote the resulting additive morphisms over $R$ by $C_j$. At length one,
$$
                    C_1(X)=p^a P(X)
$$
where $\bar P$ over $\mathbf F_p$ is additive with no linear term. Indeed for every degree $d>1$ some interior binomial coefficient $\binom di$ has valuation at most one. Take $i=p^r$ for a nonzero base-$p$ digit of $d$ with $p^r<d$, or $i=p^{r-1}$ when $d=p^r$, using the binomial theorem modulo $p$ in the first case and $\binom{d}{i}=(d/i)\binom{d-1}{i-1}$ in the second. Additivity forces the claimed divisibility. Cancel $p^a$ in the polynomial identity to get additivity modulo $p$.

Use $\langle X\rangle=(X,0,\ldots)$ for the Teichmüller vector. Put $t=C_j(\langle X\rangle)$ in $W[j](R[X])$. Compatibility with the shifts determines its ghosts
$$
              \sum_{k=0}^i p^k t_k^{p^{i-k}}=p^a P(X^{p^i})\qquad(i<j).
$$
By induction $t_i$ is divisible by $p^{a-i}$ for $i<a$. In the equation for $i\le a$ each earlier term vanishes in $R[X]$, since $k+(a-k)p^{i-k}\ge a+1$ for $k<i\le a$. If present, slot $a$ therefore satisfies $\bar t_a=\bar P(X^{p^a})$.

We need a constraint even on the later slots, where ghosts lose precision. **All $\bar t_i$ lie in $\mathbf F_p[X^{p^a}]$.** To prove this for $j>a$, apply the shift $\Phi^a$ to $t$. Each term $V^i\langle t_i\rangle$ with $i<a$ in its Witt decomposition becomes $[p^i]\langle t_i^{p^{a-i}}\rangle=0$. Here $V$ increases length, $\Phi V=[p]$, and on vectors whose entries are divisible by $p^r$ with $r\ge1$, multiplication by $p$ gains at least one power. Its linear terms are $p$ times the identity and the remaining terms have degree at least two. In particular $[p^a]$ kills the kernel of reduction modulo $p$. The tail obeys
$$
            [p^a](t_a,\ldots,t_{j-1})=C_{j-a}(\langle X^{p^a}\rangle).
$$
The right side has all slots in $R[X^{p^a}]$. Work successively on the left. Replace each earlier tail slot by a lift of its reduction in this subring, which leaves the product unchanged by the kernel observation. The next output slot is $p^a t_i$ plus a polynomial in the earlier slots, by triangularity of Witt addition. Thus $p^a t_i$ is in the subring, proving the assertion on $\bar t_i$. For $j\le a$ there is no tail.

Now take an arbitrary $x\in I_j$ over a test algebra. Its components satisfy $x_0^p=0$, $x_i^p=-x_{i-1}$ for $i>0$. In particular $x_i^{p^{i+1}}=0$. By additivity, truncation and commutation with $V_W$ on reduction,
$$
            \bar C_j(x)=\sum_{i<j} V_W^i\bar C_j(\langle x_i\rangle).
$$
Terms with $i<a$ vanish by the polynomial constraint and zero constant terms. Terms with $i+a\ge j$ vanish by the initial zero slots. For $j\le2a+1$ the only possible survivor is $i=a$ at $j=2a+1$. Its last slot is $\bar P(x_a^{p^a})=0$ since every monomial of $\bar P$ has degree at least $p$. This proves the scalar claim, including $a=0$.

Apply the [precision theorem](../deformation/JET-PRECISION.md#the-precision-theorem) to (2) at order $\min(m,2a+1)$. It gives exactly the necessary congruence (1).

## Why the precision is sharp

Conversely, suppose (1) holds. In normalized frames the finite characters coincide through order $r=\min(m,2a+1)$. If $r=m$ take the identity. Otherwise the series for $u-1$ above begins at index at least $2a+1$. Write it as $\sum_{i\ge 2a+1}[e_i]F_E^i$. On $I_j$ we have $F_W^2=-[p]$, so the required automorphism there is the restriction of
$$
         1+ [p^a](-1)^a
                   \sum_{2a+1\le i<j+2a}[e_i](-V_W)^{i-2a}.              \tag{3}
$$
Terms with $i\ge j$ vanish on $I_j$ after the indicated multiplication. The upper cutoff keeps all lower powers of $V_W$ needed for compatibility on the ambient groups.

Use exactly the same polynomial in the truncated Verschiebung over $R$. It is an additive automorphism by the finite geometric series, since the correction strictly raises the slot filtration. It commutes with truncation. Its commutator with $\Phi$ is $[p^a]$ times a map vanishing modulo $p$, hence zero. This proves sufficiency at every order simultaneously. Already $1+[p^a]V_W$ acts nontrivially on $I_{2a+2}$ and trivially at all lower lengths. On the vector $(1,0,\ldots)$ its shift discrepancy in slot zero one precision higher is $p^{a+1}$.

The [Witt check](../../scripts/check_witt_frames.py) uses integral ghost calculations at $5,7$ for $N=1,2,3$ and the corrections $[p^{N-1}]V_W^k$ with $k=1,2$. It tests addition, inversion, truncation and 420 shifts at each of two precisions. All pass at $N$, and 324 shifts fail at $N+1$. The same script tests the first surviving correction on the universal nilpotent parameter of $I_j$.

## Another test using one quadratic scalar

There is a way to achieve the unbounded-$N$ answer at any given order entirely in characteristic $p$. Keep (2), and ask that $B_j$ commute after base change with multiplication by **one** Teichmüller element $\langle\lambda\rangle$ for $\lambda\in\mathbf F_{p^2}\setminus\mathbf F_p$. On the vertical Witt group this sends slot $i$ to $\lambda^{p^i}x_i$. Require equality as morphisms over the quadratic field. We impose this on the ambient group. The scalar need not preserve $I_j$. This is an extra action to respect, distinct from the ability to extend the base field.

Here is a direct proof. An additive endomorphism of $W[j]$ over $\mathbf F_p$ respecting this scalar is a finite sum of terms
$$
              V_W^r\, M_c\, F_W^k,\qquad r\equiv k\bmod 2 ,
$$
where $M_c$ multiplies by $\langle c\rangle$ for $c\in\mathbf F_p$. To see this, suppose the first $r$ slots of a residual map vanish. Its next slot is additive into $\mathbf G_a$, hence kills $[p]W[j]$. That image is the kernel of the initial slot as a flat sheaf since $[p]=V_W F_W$. Thus the slot is an additive polynomial $\sum c_k x_0^{p^k}$ by the binomial theorem. Scalar compatibility requires $\lambda^{p^k}=\lambda^{p^r}$ whenever $c_k\ne0$, exactly the parity condition. Subtract the corresponding terms by Witt addition. Each respects the action in every slot by the same parity check. Induction finishes the decomposition.

On $I_j$, $V_W^r F_W^k=(-1)^r[-p]^{(r+k)/2}$, and $M_c$ already acts by a scalar in $W[j](\mathbf F_p)=\mathbf Z/p^j$. Thus $B_j$ restricts to an integer scalar. It must be a unit because an automorphism is injective on the nontrivial subgroup killed by $p$ in $I_j$. By the precision theorem (2) now forces $b=b'\bmod p^{\lfloor m/2\rfloor+1}$. Conversely at this precision the identity works on all targets in normalized frames. So **the two tests distinguish exactly the same pairs of curves** once $N\ge\lfloor m/2\rfloor+1$. We have not identified their full automorphism groups.

## Substituting one lift at 5

At $p=5$ take $E_d:y^2=x^3+5d x+576$. The reduction is supersingular for every $d$. With $T=-x/y$, on the scheme $T^{25}=0$ the [ghost formula](../deformation/JET-PRECISION.md#what-the-last-ghost-remembers) gives
$$
        \chi_2(E_d)(T)=(-T^5,\ T+2dT^5+4T^7+T^{19}).
$$
Indeed $\chi_1(T)=T\bmod T^5$, so the first slot follows from $V_E=-F_E$. Its lifted fifth power vanishes modulo $T^{25}$. The second slot is consequently $\ell_{E_d}\bmod (5,T^{25})$, with degree-five coefficient $2(5d)/5$. The [independent calculation](../../scripts/check_inert_pushout.py) uses multiplication by 25 on a Frobenius preimage and checks the entire group law, including the Witt carry, for all five values of $d\bmod5$.

The change $(x_0,x_1)\mapsto(x_0,x_1-2d x_0)$ takes the character for $E_0$ in this family to the one for $E_d$. It works over every residue extension. But for $\lambda^2=2$ in $\mathbf F_{25}$ we have $\lambda^5=-\lambda$, so the commutator in the second slot at $(1,0)$ is $2d(\lambda^5-\lambda)$, nonzero for $d$ a unit. The script tests all 625 Witt vectors over this field for each $d$. Formula (1) also rules out **any** alternative comparison lifting with the shifts modulo 25 for a unit $d$.

Now start with the global curve $y^2=x^3+576$ at every prime $p\ge5$. Replace only its lift at 5 by $E_1$. For the purely additive special-fibre comparison the entire new family is realized by the original curve, even at all orders. For the stronger test with $m=N=2$ at 5, **no rational elliptic curve realizes these data**. Indeed its $j$-invariant would reduce to zero at every good prime in the family and hence be zero in $\mathbf Q$. But every such lift at 5, normalized to $B=576$, has $A=0$. The test forces $A\equiv5\bmod25$. Even the local invariant
$$
                   j=1728\,\frac{4A^3}{4A^3+27B^2}
$$
has valuation exactly three for every lift passing the substituted test. This detects a discrepancy before reading $j$ modulo $5^4$ directly.

## A global test and its limitation

Consider the data at 5 together with reductions at a finite set $S$ of other primes $\ge5$. Write a candidate rational invariant as $u/v$ in lowest terms, $v>0$. In the substituted example the height satisfies
$$
             \max(|u|,v)\ \ge\ |u|\ \ge\ 5^3\prod_{p\in S} p .
$$
Indeed the numerator is nonzero and has all the displayed divisors. Yet every finite set of the local comparisons, through any finite orders, is realized by a rational curve **if we allow bad reduction outside the tested primes**. Keep $B=576$ and use the Chinese remainder theorem on $A$, taking $A\equiv5$ at 5 and $A\equiv0$ elsewhere, modulo $p^{m_p+1}$ for each requested order $m_p$. This even matches the elliptic inputs to the special-fibre jets at those orders. With a fixed allowed set of bad primes, Shafarevich finiteness instead gives a finite witness to failure.

More generally the decoded supersingular coefficients give compatible local $j$ residues at increasing precisions. Include the reductions of $j$ at other good primes. For any finite collection of these congruences take the smallest possible $\max(|u|,v)$ with denominators prime to the tested primes. Uniform boundedness over all finite collections is **equivalent to existence of one rational $j$**. One direction is immediate. Conversely there are only finitely many fractions below a fixed bound, so if each failed somewhere, finitely many tests would rule all of them out. At bound $H$ and combined modulus greater than $2H^2$ there is at most one such fraction by cross multiplication. This test addresses only the invariant. Twists, the identification of the reductions and the mark require their own comparisons.

This separates additive gluing from the integral Frobenius condition using a false family. It gives no intrinsic upper bound for the height of genuine data.


## Adding a marked point

Still assume supersingular reduction and normalized coordinates. Let $P\in E(\mathbf Z_p)$ and $P'\in E'(\mathbf Z_p)$ have the same reduction $P_0$. We require our comparisons to carry the successive reductions of $P$ to those of $P'$. Since $\#E_0(\mathbf F_p)=p+1$, there is a unique prime-to-$p$ torsion lift $P_*$ of $P_0$, by étale lifting. Define
$$
                 z=\ell_E(P-P_*)/p\in\mathbf Z_p
$$
and define $z'$ in the same way on $E'$. This is the vertical coordinate of the mark relative to $\iota_j$. Indeed $V_E^j$ acts by $(-1)^j$ on $E_0(\mathbf F_p)$, so the unique rational base preimage maps by $\iota_j$ to the prime-to-$p$ torsion lift. The [vertical logarithm](../jets/JET-PUSHOUT.md#the-vertical-group-and-the-last-digit) has no Frobenius twist on $W[j](\mathbf F_p)=\mathbf Z/p^j$.

**Claim.** For a marked comparison we need (1), the common reduction, and exactly one further condition. Put
$$
        d=\min\{\max(1,N-1),\lceil m/2\rceil\}.
$$
Then
$$
        \boxed{\ z'\equiv u z\bmod p^m\quad
                      \text{for some }u\in 1+p^d\mathbf Z_p.\ }              \tag{4}
$$
Equivalently $z'-z$ must vanish modulo $p^{\min(m,d+v_p(z))}$, using infinite valuation for zero. Thus taking both parameters to infinity recovers the marked lift. For a fixed rational curve with the fixed special-fibre identification, just one such supersingular tower can distinguish any two rational marks by injection into the local points.

**Necessity.** $B_m$ acts by a unit $u$ on the cyclic group of rational Witt vectors. Write $a=N-1$ as above. On lengths up to $\min(a,m)$ it acts by $c$ on the entire group by the initial vanishing of $\bar t_i$ and Teichmüller decomposition. Its restriction to $I_r$ at $r=\min(m,2a+1)$ is $c$. Equation (2) and the precision theorem force $c\equiv1\bmod p^{\lceil r/2\rceil}$. Also $B_1$ is the identity, since a polynomial automorphism of the additive line over the field is linear and must agree with the identity on the nonzero first character. These give $u\equiv1\bmod p^d$.

**Sufficiency.** The comparison in (3), or the identity at the shorter lengths, acts on rational Witt vectors by $u_0\equiv1\bmod p^{\min(N,m)}$ since $V_W$ acts there by $p$. We can adjust its scalar by any factor $u/u_0$ allowed in (4), while fixing every $I_j$ for $j\le m$.

- If $d=\lceil m/2\rceil$, use scalar multiplication. On $I_j$, $[p^d]=(-1)^d F_W^{2d}=0$.
- Otherwise, for $a\ge1$, take $1+[k p^a](\widetilde F+V_W)$ over $\mathbf Z/p^{a+1}$, where $\widetilde F$ raises slots to the $p$th power and the sum uses Witt addition. Although $\widetilde F$ alone may fail additivity and shift compatibility, both defects reduce to zero, hence are killed by $[p^a]$. On reduction the correction is strictly triangular since $[p]=V_W F_W$. Its inverse lifts across the nilpotent base ideal. Explicitly lift the inverse polynomials arbitrarily, then each composite differs from the identity by a multiple of $p$. Iteratively correcting this error gains at least one power at each step. The reduction fixes $I_j$ and acts on rational Witt vectors by $1+k p^a(1+p)$, giving all required factors.
- For $a=0$, the triangular automorphism $1+[k]V_W(F_W+V_W)$ fixes $I_j$ and gives $1+kp(1+p)$.

All these adjustments commute with truncation. This proves (4).

### One false mark on the original curve

On $Y^2=X^3+576$ at 5 take $P=(-15/4,183/8)$. Here $P_*=(0,-24)$ has order three, and the parameter $-X/Y$ of $P-P_*$ is $20/131$. Thus $z\equiv4\bmod5$. Replace $P$ by $[31]P$ **only at 5**. As $31\equiv1\bmod3$, the new reduction is the same and $z'=31z$. The difference has valuation one.

| Test at 5 | Outcome |
| --- | --- |
| $N=1$ or $2$, any order | Passes. The respective adjustments above with $k=1$ have scalar 31. |
| $m=1$ or $2$, any precision | Passes. Scalar 31 fixes the finite characters at both orders. |
| $m\ge3$ and $N\ge3$ | Fails. Already $31\not\equiv1\bmod25$ and $z$ is a unit. |

This replacement is impossible for a single rational point of the fixed curve. Its required reductions away from 5 agree with $P$ at infinitely many primes, which forces equality to $P$ by separatedness. The [exact check](../../scripts/check_witt_frames.py) uses the rational group law for $[31]P$, compares the parameters in the torsion disk and checks the adjusting maps on Witt vectors. Every finite stage of the first row can accept the same incorrect local substitution. Increasing the order alone cannot repair this.

## Ordinary reduction changes the answer

Use the same unmarked comparison at an ordinary good prime, replacing $F_W+V_W$ by $L_j=F_W-[a_p]+V_W$ and $H_j$ by $\ker V_E^j$. Here we retain the given recurrence targets, even when $q_j$ is not the full affinization. The exact invariant through order $m$ is **only** the [capped Frobenius-lifting depth](../deformation/HIGHER-KS.md#a-test-without-a-choice-of-differential) $d_m$, at every $N$.

Indeed (2) still holds and preserves the rank $p^{d_m}$ of the kernel. Conversely $H_m$ and $\ker L_m$ are finite étale with cyclic geometric groups of order $p^m$. For the latter use the [unit-root calculation](../jets/JET-TRANSFER.md#reading-the-deformation-intrinsically). Two maps between these cyclic groups with the same kernel size differ by multiplication by a unit of $\mathbf Z/p^m$. This is an equality of group scheme maps since both groups are étale. The same unit works at every lower level by truncation and faithful flatness of $V_E:H_{j+1}\to H_j$. Integer multiplication lifts on every Witt target and commutes with both operations. For all orders at once the allowed sets of units in $\mathbf Z_p^\times$ are nested compact sets, so there is a common choice if every depth matches.

For example at 5 on $y^2=x^3+x+B$, $B\equiv1\bmod5$, the [ordinary calculation](../../scripts/check_jet_pushout.py) compares all 25 lifts with fixed $A=1$ modulo 125. They give 25 distinct character pairs in the chosen frames and just **three** classes of sizes 20, 4 and 1 after allowing a common scalar. Any two matching unmarked infinite towers admit matching local marks if the second mark is free to vary. Transport the first along the isomorphism on $\mathbf F_p$-points at every order, then use $\varprojlim_j E'(\mathbf Z/p^{j+1})=E'(\mathbf Z_p)$. A prescribed global mark is a stronger constraint.

**A test across primes.** At 7 the same change from $P$ to $[31]P$ passes every local comparison here. We [test the derivatives at several primes together](FRAME-DESCENT.md) and find a conditional way to rule it out.

**Next question.** Does an independent global structure force the unit at different places to be the change of a single differential frame? At ordinary primes [Serre–Tate theory](../deformation/HIGHER-KS.md#the-two-readings) distinguishes the curve in a specified frame. At supersingular primes the integral target test already fixes the lift. An intrinsic rule for comparing frames across primes would have to explain this difference and exclude inconsistent marks without assuming their source. Even recognition of the global object would leave the [fixed-orbit height inequality](../orbits/FIXED-ORBIT.md) to prove.
