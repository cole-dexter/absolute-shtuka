# The trace and the integral division fiber

**Additional calculations.** [The higher moments of the Smith factors](SMITH-MOMENTS.md) distinguish averages from the maximum. [The filtered comparison](../descent/FILTERED-MARK.md) recovers the original truncated denominator exponents after wild field extension.

**Project derivation for independent review.** We recover the two costs in the [fixed-orbit problem](../orbits/FIXED-ORBIT.md) inside one finite algebra. One is the index of the image of the trace on the ring of integers. The other is the discriminant of that ring. We compute the discrepancy between the division equations and the ring of integers, including every elementary divisor. This gives an integral test through **every intermediate division level**.

A [test on permutation modules](../descent/WILD-MARK.md) recovers the trace exponent from inertia and bounds its change under ramified extension. [Five Lean proofs](../../formal/DivisionOrder.lean) verify the abstract duality and quotient implications and the layer counts given the elimination rule.

## The global statements

Work over $R=\mathbf Z[1/6]$ on the smooth elliptic curve
$$
 E:Y^2=X^3+576,\qquad P=(-15/4,183/8).
$$
For $M\ge1$ prime to 6 let $A_M$ be the coordinate algebra of the inverse image of the section $P$ by $[M]$. This is finite locally free of rank $M^2$. Let $C_M$ be its normalization in the generic fiber. By [the division theorem](DIVISION-DISCRIMINANT.md#the-theorem) the generic fiber is a field $L_M$, so $C_M=\mathcal O_{L_M}[1/6]$. The local calculations below also work with a product of fields and the sum of their traces. For $N\mid M$ use multiplication by $M/N$ for the map to the $N$-fiber, and write $\operatorname{Tr}_{M/N}$ for the relative trace.

At $p\mid M$ use
$$
 j=v_p(M),\quad k=k_p=v_p(\ell_E(P))-1,\quad s=\min(j,k),\quad d=j-s,
 \quad B=\begin{cases}p&p\equiv1\bmod 3,\\p^2&p\equiv2\bmod 3.\end{cases}
$$
Set $S(M)=\prod_{p\mid M}p^s$, $T(M)=M/S(M)$. For a fractional ideal over $R$ use the positive generator supported away from 2 and 3. Then
$$
 \boxed{\quad \exp_{\rm grp}(C_M/A_M)=S(M),\qquad
          \operatorname{Tr}_{M/1} C_M=T(M)R,\qquad
          \operatorname{Tr}_{M/1} A_M=MR.\quad} \tag{1}
$$
Here $\exp_{\rm grp}$ is the least positive integer killing the additive quotient. More precisely for every $a\ge1$ the dimension over $\mathbf F_p$ of the layer $p^{a-1}(C_M/A_M)/p^a(C_M/A_M)$ is
$$
          \begin{cases} M^2/B^a & a\le s,\\0 & a>s .\end{cases} \tag{2}
$$

The scalar for trace is chosen by the invariant differential, since $[M/N]^*\omega=(M/N)\omega$. The maps $\mathcal T_{M/N}=(N/M)\operatorname{Tr}_{M/N}$ compose exactly. The least positive integer clearing the denominators of $\mathcal T_{M/N}(C_M)$ in $C_N$ is
$$
                      \boxed{S(M)/S(N).} \tag{3}
$$
Thus these **least** denominators actually multiply through intermediate levels. The image need not be a scalar multiple of $C_N$. We give the precise local image below. The denominator is intrinsic to the tower. The use of the differential scalar as a comparison for a candidate absolute shtuka is an interpretation.

For $M_n=\prod_{r_p=n}p^{1+k_p}$ the [local minimum](DIVISION-DISCRIMINANT.md#the-theorem) is now $\log T(M_n)$, the log index of the integral trace image in $R$. The [global cost](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank) differs from $\log M_n$ by $o(1)$. In particular
$$
 \boxed{\begin{aligned}
 E_n&=\log S(M_n)=\log\exp_{\rm grp}(C_{M_n}/A_{M_n}),\\
 D_{\rm pt}(M_n)-D_{\rm loc}(M_n)&=\log S(M_n)+o(1).
 \end{aligned}} \tag{4}
$$
There is a sharp distinction here. By (2) and [the inverse-degree estimate](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank),
$$
 \frac{\log\#(C_{M_n}/A_{M_n})}{M_n^2}
   =\sum_{r_p=n}\sum_{a=1}^{k_p}\frac{\log p}{B_p^a}
   \ll_\varepsilon n^{-1+\varepsilon}.
$$
This controls the **mean** of the logs of the Smith factors. The **largest** of those logs is $E_n$. Bounding it by $o(n^2)$ is still open. None of these formulas discards large exceptional primes.

## Local orders and their factors

At $p\nmid 6M$ the order is finite étale and already normal. Now let $p\mid M$. Complete and make a finite unramified extension with integer ring $V$ splitting the reduced geometric points of the fiber at level $M$ and all its divisors. Normalization commutes with these operations for orders over number rings, by the product of completions and unramified base change on the integral closures. The elementary divisor multiplicities and the least scalar denominators can be checked there.

Each residue point has a compatible torsion lift as in [the disk decomposition](DIVISION-DISCRIMINANT.md#averaging-the-conjugate-choices). For the original rational residue the torsion lift is prime to $p$ and the formal remainder $P_{\rm f}$ has depth $k+1$. Subtracting the lifts and absorbing the prime-to-$p$ multiplier into the formal coordinate leaves, on each residue disk,
$$
                 [p^j](u)=u(P_{\rm f})
$$
in a parameter $u$ at the origin. The equation means the formal multiplication series. Since its reduction starts in degree $B^j$, Weierstrass preparation presents the completed order there as $V[u]/(G_j)$ for a monic distinguished polynomial of degree $B^j$. There are $M^2/B^j$ disks. For $i=v_p(N)$ the map to the lower disk in these coordinates is $[p^{j-i}]$, since the changes used the respective prime-to-$p$ parts of the two multipliers.

With $v(p)=1$, the factorization of $G_j$ has precisely the following rows, **one irreducible factor per row**. Call the last factor central.

| Row | Degree | Valuation of each root | Valuation of the different |
| --- | ---: | ---: | ---: |
| $a=1,\ldots,s$ | $(B-1)B^{j-a}$ | $1/((B-1)B^{j-a})$ | $j-a+1-1/(B-1)$ |
| Central | $B^{j-s}$ | $B^{s-j}$ if $s<j$, otherwise $k+1-j$ | $j-s$ |

To prove this, first invert one step on a target of depth $m\ge1$. The linear coefficient has valuation one, all coefficients below degree $B$ after the linear term are divisible by $p$, and the degree $B$ coefficient is a unit. If $m=1$ all $B$ depths are $1/B$. If $m\ge2$ the Newton polygon gives one depth $m-1$ and $B-1$ depths $1/(B-1)$. From any target of depth $0<m<1$ all inverse depths are $m/B$. Iteration gives the rows, where $a$ is the first step away from the unique deep choice. For any nonlinear row the reduced denominator of the depth equals the entire row size. The ramification index of a root is divisible by this size and conjugation preserves depth. Hence the row is one totally ramified factor, generated integrally by a uniformizer. Its polynomial is Eisenstein. The linear case is immediate.

At every root the derivative of the full distinguished polynomial has valuation $j$, by the invariant differential and the unit in preparation. Subtract the valuations of the other factors there to get the different of the root field. At a root in row $a$, each of the $a-1$ earlier rows contributes 1 by the strict ordering of depths. The deeper rows together have $B^{j-a}$ roots and each difference has the depth of row $a$. At a central root the earlier rows each contribute 1. This proves the last column and independently recovers the [weighted different calculation](DIVISION-DISCRIMINANT.md#a-local-minimum-with-a-torsion-correction).

### Smith factors

Consider the inclusion of the order into the product of the integer rings of its factors, evaluated on polynomials of degree below $B^j$. If $s=0$ this is already an isomorphism. Otherwise split off the first monic factor $f$, of degree $e=(B-1)B^{j-1}$. Use as domain basis
$$
       1,u,\ldots,u^{e-1},\qquad
       f,uf,\ldots,u^{B^j-e-1}f .
$$
This is an integral basis of the **order** by monicity. The upper left evaluation block in the first factor is the identity in its power basis, and the upper right block is zero. Clear the lower left block. The remaining block is the evaluation matrix on all deeper factors multiplied on the target by the diagonal action of $f$. At each such root $z$, $v(f(z))=1$ by the depth comparison. This action is $p$ times an automorphism of the remaining product of integer rings. Thus it increments every remaining Smith valuation by one. Repeat through the rows. After removing $a$ rows the remaining degree is $B^{j-a}$. This proves (2) after counting disks, and gives the exponent in (1).

### Trace to the base

The trace image of the integer ring of a totally ramified factor with normalized different valuation $\delta$ is $p^{\lfloor\delta\rfloor}V$ by [trace duality](../descent/RAMIFICATION.md#one-extra-condition-restores-the-minimum). The least floor in the table is $j-s$. For the unnormalized order the trace-dual lattice is $G_j'(u)^{-1}V[u]/(G_j)$, with inversion in the generic algebra. This follows from the monogenic dual basis or Lagrange interpolation. The derivative in the order is $p^j$ times a unit there, by the formal invariant differential and preparation. Thus the dual is $p^{-j}$ times the order. Its intersection with the scalar field is $p^{-j}V$, giving trace image $p^j V$. Taking products of disks and descending proves (1).

## Intermediate fields keep the whole exponent

Write $i=v_p(N)$, $t=\min(i,k)$ and let $\mathfrak U_{N,p}$ be the product of the primes of $C_N$ over $p$ with ramification index one. With the conventions for (3), we obtain the **fractional ideal**
$$
    D_{M/N}=\mathcal T_{M/N}(C_M)
       =\prod_{p\mid M/N}\mathfrak U_{N,p}^{-(s-t)}
       \quad\text{in }L_N. \tag{5}
$$
As usual the empty product is the unit ideal. For a noncentral row $a\le t$ downstairs every lift lies in the same row $a$ upstairs, since the first $i$ inverse steps agree. By subtraction of the two differents, the relative different has normalized valuation $j-i$. At the central factor downstairs the central lift exists and realizes the least relative different
$$
              (j-s)-(i-t)=j-i-(s-t).
$$
The other possible lifts have $a>t$, and the table gives strictly larger different there. The trace ideal at a lower factor is given by the least floor of its ramification index times the relative different valuation. Both minima above are integers before multiplication by that index. When $s>t$, necessarily $i=t<k$ and precisely the central factors downstairs have index one. This proves (5), including (3) since such factors occur over every $p$ with $s>t$. Primes with $p\nmid M$ contribute no cost.

On the original integral fibers $\mathcal T_{M/N}(A_M)=A_N$. Indeed, over a complete lower disk with parameter $w$ the upper disk is given by $[p^{j-i}](u)=w$ after the coordinate changes above. The prepared derivative is $p^{j-i}$ times a unit over this finite local ring, meaning the derivative evaluated in the upper algebra. The relative dual basis argument thus gives the trace ideal $p^{j-i}$ times the lower ring. For a prime-to-$p$ step the split residue disks map isomorphically onto the lower disks, also giving this formula with $j=i$. Every lower disk has a lift. This establishes the assertion by unramified descent.

There are consequently compatible surjections
$$
 C_M/A_M\twoheadrightarrow D_{M/N}/A_N
                 \twoheadrightarrow D_{M/1}/R=S(M)^{-1}R/R .
$$
In particular every intermediate quotient has exponent $S(M)$. This argument also works with any chain of divisors between $M$ and 1. Its full layer count at the intermediate level $N$ is
$$
  \dim_{\mathbf F_p}\operatorname{gr}_a(D_{M/N}/A_N)
   =\begin{cases}
        N^2/B^{\min(a,i)}&1\le a\le s,\\
        0&a>s,
     \end{cases} \tag{6}
$$
where $\operatorname{gr}_a$ is the layer used in (2). Indeed when $s=t$ use (2) at $N$. When $s>t=i$, in each lower disk the last rank-one lattice is enlarged by $p^{-(s-t)}$. The same elimination of the first $i$ factors still works, since the unit actions preserve this enlarged lattice. The final scalar block now adds $s-t$ to the former largest Smith valuation $t$.

For $M=M_n$ and $N=\operatorname{rad}(M_n)$ this gives
$$
  \frac{\log[D_{M/N}:A_N]}{N^2}
     =\sum_{r_p=n}\frac{k_p\log p}{B_p}.
$$
The right side tends to zero at a set of ranks of density one by [the sieve for the first inverse level](../orbits/ALL-LAYERS.md). The exponent retains all of $E_n$ even after passing to $N=1$. Thus control of a normalized index at the radical level also leaves the largest Smith factor unbounded on the required scale.

### A dual description

Use the trace pairing on $L_M$ and denote trace-dual lattices by a superscript $\vee$. We proved $A_M^\vee=M^{-1}A_M$. The conductor $\mathfrak f=\{x\in C_M:x C_M\subseteq A_M\}$ is $M C_M^\vee$. Indeed membership is equivalent to $\operatorname{Tr}(x C_M A_M/M)\subseteq R$ by duality, and $C_M A_M=C_M$. The pairing
$$
   (C_M/A_M)\times(A_M/\mathfrak f)\longrightarrow\mathbf Q/R,
       \qquad (x,y)\longmapsto \operatorname{Tr}(xy)/M\bmod R
$$
is perfect by lattice duality. The order of $1$ in $A_M/\mathfrak f$ is its additive exponent, by the ring structure. Pairing against that single element detects the entire exponent of $C_M/A_M$. This gives a second explanation of the relation between the trace and the largest Smith factor.

## Recovering the same calculation on the parameter line

Take a first contact $r_p=n>1$. For this part work over $\mathbf Q_p$ itself. Let $F=F_p$ be the pointed Frobenius lift on the parameter line in [the differential calculation](../foundations/DIAGONAL-FROBENIUS.md). Put $t_1=3/128$. It reduces to an interior point. The equation $F(t)=t$ has a unique root $\theta$ reducing to $\bar t_1$ by Hensel, since $F$ reduces to the $B$-power map. In that disk,
$$
        v_p(z-\theta)=
        -v_p\big((n^{-1}d_{\log}R_n^{\rm mult})(z)\big)
        \quad (z\ne\theta). \tag{7}
$$
Indeed $R_n^{\rm mult}$ sends $\theta$ to a fixed point of $F$ reducing to the contact label, so it sends it exactly to the label by Hensel there. Upstairs the cubic quotient is étale at every point above this interior disk, multiplication by $n$ is étale since $p>n$, and the quotient at the target has local degree three with unit leading coefficient. This gives target depth $3v_p(z-\theta)$ throughout the disk, using local parameters over an unramified extension to choose a lift. The [cubic differential identity](../foundations/DIAGONAL-FROBENIUS.md#how-much-does-one-inverse-branch-cost) gives (7). Thus $v_p(t_1-\theta)=1+k_p$.

The local expansion $F(\theta+u)-\theta$ has linear coefficient of valuation one by the divided differential on the interior, and reduces to $u^B$. Every root of $F^j(z)=t_1$ reduces to $\bar t_1$. Thus the **same table and Smith calculation** hold on this single disk, now with the roots measured from $\theta$. For the derivative use the chain rule and the unit divided differential at every interior point. The rational inverse equation after clearing its unit denominator has degree $B^j$ and unit leading coefficient by good reduction at infinity. This argument only uses the integral map on the parameter line once (7) is established.

In particular the number of irreducible factors over $\mathbf Q_p$ is exactly $1+\min(j,k_p)$. There is a rational root precisely when $j\le k_p$, and in that case just one. At $j=1$ and rank 21 the polynomial is totally ramified irreducible of degree 163 at 163. At 181 there is one rational point and a totally tamely ramified factor of degree 180. In the local viewer try **Research notes → Inverse branches** and select one branch at each prime.

### Reproducible checks

Run `gp -fq scripts/verify_division_order.gp` with PARI/GP. [The script](../../scripts/verify_division_order.gp) reconstructs the quotient on $y^2=x^3+9$ using the primitive of the invariant differential near zero. Concretely, put
$$
 U(x)=\sum_{i\ge0}\binom{-2/3}{i}\frac{(-x)^i}{3i+1},
 \qquad g(x)=x U(x)^3 .
$$
Integration in $x^{1/3}$ gives $g(F)=\pi^3g$, where $\pi$ is the Frobenius scalar of valuation one. The two polynomials in the cube root of $F/x$ have degree at most $h=(B-1)/3$ by [the inversion formula](../coefficients/RAW-COEFFICIENTS.md#second-proof-by-laurent-coefficients), so the first $2h+1$ coefficients recover their quotient by cross multiplication. The normalization of this cube root has no effect on $F$.

The script uses the map modulo $p^{12}$, factors the shifted inverse equation at precision seven, checks the product modulo $p^6$ and computes the Smith factors of the evaluation matrix modulo $p^5$. It also calculates traces on the factor power bases. On the actual mark it checks 163 and 181 at level one and 7 at level two. At 7 the latter polynomial has a single factor of degree 49. Tests on the separate inputs $1/2+p^m$ at 5 and 7 include all three level-two patterns at 7. For $m=3$ the degrees are $42,6,1$ and the seven nonzero Smith valuations are six ones and a two. These are finite precision checks of the formulas. The uniform proof and the open growth estimate are separate matters.
