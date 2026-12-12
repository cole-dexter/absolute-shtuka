# Distinct primes at one exact rank, with a small part and a rough part

**Project derivation for independent review.** We extend the [bound for rough ranks](ROUGH-RANKS.md) in two directions. A rank may have small prime factors to arbitrary powers. At the remaining factors we keep the separate complex multiplication ideals, including ideals with different norms at the **same** rational rank. The proof shortens the approximation interval according to the mass of the old divisors. It uses [spaced residues](../heights/SPACED-RESIDUES.md), [torsion translates](SECTOR-DEPTH.md), and [the cubic factorization](CUBIC-SECTORS.md).

Throughout this note old means outside the desired set. For the main bound only **first contacts** at the indicated rank count. We place no upper bound on the radical of the full triple. These are estimates on a logarithmic scale, far below the quadratic estimate sought in [the fixed-orbit problem](../orbits/FIXED-ORBIT.md).

## What the formula gives

Use $E:y^2=x^3+9$, $H_0=(3,6)$, $P=2H_0$, $B_0=\{O,\pm T\}$ with $T=(0,3)$. Write $K=\mathbf Q(\zeta)$, $\zeta^2+\zeta+1=0$, $\mathcal O=\mathbf Z[\zeta]$, $\lambda=1-\zeta$, and $\phi:E\to E/B_0$. At a place $v$ above $p\ge5$ put
$$
 I_v=\operatorname{Ann}_{\mathcal O}(\overline{\phi(P)}),\qquad
 r_p=\exp(\mathcal O/I_v),\qquad
 W_n^*=\sum_{r_p=n}\log p .
$$
For $n\to\infty$ write $L=\log n$, $J=\log L$. Choose a squarefree divisor $b$ of $n$ containing all its prime factors in $\{2,3\}$. Fix $0<\eta<1$ and require $b^2\le L^{1-\eta}$. Define $\ell_0$ as the smallest prime factor of $n$ outside $b$, with $\log\ell_0=+\infty$ if none.

We give the formula first for
$$
                     \log\ell_0\ge L/(20J). \tag{1}
$$
Examples include $n=2^a3^c$, powers of a fixed prime, prime powers of bounded exponent, and products of a bounded number of primes of comparable log size. More generally the outside factors need only satisfy (1). The exponents on small primes have no direct size restriction.

Let $\mathcal I_n$ be the [ideals of additive exponent $n$](IDEAL-MASS.md#how-many-new-primes-are-forced). For each $I=(g)\in\mathcal I_n$ take $\mathfrak a=I+(b)=(a)$, $\alpha=g/a$, $A=N\mathfrak a\le b^2$, with $N$ the absolute ideal norm. Start with $g=n,a=b$ for $I=(n)$. For each prime $\ell\mid n$ outside $b$ put
$$
 c_{I,\ell}=\begin{cases}
  2 &\ell\text{ inert, or split with equal exponents in }I,\\
  1 &\ell\text{ split with unequal exponents in }I.
 \end{cases}
$$
Set
$$
 G_I=\min\{\log N(\alpha),\ \min_{\ell\mid n,\ \ell\nmid b} c_{I,\ell}\log\ell\},
 \qquad
 B_I=G_I\max\{0,\log(G_I/A)\}.
$$
An empty inner minimum is infinite. For $I=(n)$, $G_I=\min(2\log(n/b),2\log\ell_0)$. Define
$$
 t_I=\begin{cases}
  7& (n,6)=1,\ I=(n),\\
  8& (n,6)=1,\ I\ne(n),\\
  4&2\mid n,\ 3\nmid n,\ I=(n),\\
  5&2\mid n,\ 3\nmid n,\ I\ne(n),\\
  4&2\nmid n,\ 3\mid n,\\
  2&6\mid n .
 \end{cases}
$$
Our first-rank bound is
$$
 \boxed{\qquad W_n^*\ \ge\
 (1-o_\eta(1))\left(t_{(n)}B_{(n)}
                +\tfrac12\sum_{I\in\mathcal I_n,\ I\ne(n)}t_I B_I\right).\qquad} \tag{2}
$$
Here $o_\eta(1)$ is uniform in the admissible $b$. Formula (2) holds **even without (1)**. When (1) fails it follows directly from the existence of a first contact at every ideal for large $n$, by [ideal mass](IDEAL-MASS.md). In fact $B_I\le2\log\ell_0\log(2L)$, $t_I\le8$, and each ideal needs at least one place of log norm $>L$ since $p>n$. A place from the central ideal $(n)$ contributes together with all its conjugates, hence at least $L$ even after division by two.

**Examples.** In units of $(2\log n)\log(2\log n)$, the lower coefficients for $W_n^*$ are as follows, each with a relative loss $o(1)$ for fixed parameters.

| First rank $n$ | Coefficient |
| --- | ---: |
| $\ell^e$ for a growing inert prime and fixed $e\ge1$ | $7/e$ |
| $\ell^e$ for a growing split prime and fixed $e\ge1$ | $4+7/e$ |
| Product of $u$ growing split and $v$ growing inert primes, distinct with asymptotically equal log sizes, $u+v\ge1$ | $(5+2\cdot 3^u)/(u+v)$ |
| $2^e$ with $e\to\infty$ | $4$ |
| $3^e$ with $e\to\infty$ | $6$ |
| $q^e$ for a fixed split prime $q$, $e\to\infty$ | $6e$ |

For the last line use $b=q$. The central log norm is $2e\log q$. The other $2e$ ideals have log norms $(e+i)\log q$, twice each for $0\le i<e$. The lower coefficient grows like $6e$ since their sum is $(3e^2-e)\log q$. For growing split $\ell$ take $b=1$. At every noncentral ideal of exponent $\ell^e$ the scale $G_I$ is $\log\ell$ independently of its norm. For squarefree products any noncentral ideal has an unequal pair at some split factor. These computations use the [elementary count of ideals](IDEAL-MASS.md#how-many-new-primes-are-forced).

## The approximation with discarded divisors

We state precisely the variant of the determinant we need. Take $L,J,\eta$ as above, $L/(20J)\le G\le 2L$. Let $F$ have degree $d\ll L^{1-\eta}$ and $\Delta=\log|\operatorname{disc}F|\ll dJ$. Let $z\in F^\times\setminus\{1\}$ have absolute log height $H$ with $\log H\asymp L$ and $G\le\log H+O(1)$. Partition its nonzero finite orders into two sets.

* At the retained places let $\sum \log Nu\le L^C$ and require their number to be $\ll L^{1-\eta}J^5$. Here $C$ is fixed.
* At all discarded places together assume
$$
           \sum |\operatorname{ord}_u z|\log Nu\le H e^{-G} L^C .
$$
Then at every place $w$ with $\log Nw\ge L$,
$$
  \operatorname{ord}_w(z-1)\le(1+o(1))
       \frac{dH}{G\log(G/d)}. \tag{3}
$$
Only large $L$ is considered so $\log(G/d)\asymp_\eta J$. The little-oh term is uniform with the indicated constants fixed.

**Proof.** Put $R=\log(G/d)$, $m_w=\operatorname{ord}_w(z-1)$. By $m_w\log Nw\le d(H+\log2)$, it suffices to treat $\log Nw<GR$ and $m_w\ge dH/(GR)$. Fix $0<\delta<1/8$ and $\xi=L^{-C-12}$ with $C\ge2$ enlarged if necessary. For $A_0=\lceil H\rceil$ take
$$
       1\le j\le \exp((1-\delta/2)G),\qquad s_j=j/A_0 .
$$
These indices are distinct modulo $A_0$. Use the [ideal and archimedean construction](SECTOR-DEPTH.md#approximating-fractional-exponents-without-large-unit-generators), forming the rounding ideals **only on retained places**.

In detail, group the rounding ideals by ideal class and by intervals of width $\xi$ for the retained rounding errors. The log number of classes is $O(d+\Delta)$ by Minkowski, and the other groupings cost $O(L^{1-\eta}J^6)=o(G)$ in logarithm. For two indices in one group the sum of absolute errors in finite orders with weights $\log Nu$ is at most
$$
     E=\xi L^C+O(e^{-\delta G/2}L^C)\ll L^{-12}.
$$
Crucially this is a sum of **uniform placewise bounds**, by $|s_i-s_j|\le e^{(1-\delta/2)G}/H$ at the discarded places. For ratios to one reference index choose generators of the principal fractional ideals. The mean archimedean log error is at most $E/d$ by the product formula. As in the linked construction, multiply each generator by an integer of log norm $O(d+\Delta)$ making the centered log errors $O(d+\Delta)$ at every embedding. Group by the ideal of this integer and by boxes of width $\xi$ for the centered errors. This costs $O(dJ+\Delta)=o(G)$ in logarithm. After dividing by a common reference we obtain $w$-units $U_j$ such that pairwise ratios approximate the fractional powers $z^{s_i-s_j}$ in the sense of those finite order bounds and log errors at most $\xi+2E/d$ at each embedding. No actual fractional powers are taken.

For $\log Nw\le(1-\delta)G$ put $t=0$, $g_0=(\log Nw)/d$ and use only the integer correction 1. Otherwise put
$$
       g_0=(1-2\delta)G/d,\qquad t=(\log Nw)/d-g_0.
$$
In this case $dt\ge\delta G$. The [box count by translation](SECTOR-DEPTH.md#the-corrections-and-the-arcs) supplies $\exp(dt-o(G))$ nonzero integral corrections $\rho$ of absolute value at most $e^t$ at every embedding. They are distinct and nonzero modulo $w$, since $d\log 2=o(G)$ and $dg_0\gg G$.

Group the remaining $(j,\rho)$ by the residue of $\rho U_j$ at $w$. There are at least $\exp(\delta G/3)$ distinct indices in one group by $dg_0\le(1-\delta)G$. [Pasten's arc lemma 4.1](https://arxiv.org/pdf/2612.02284v1#page=4) and the prime number theorem give a prime $q\in((1-\delta)m_w,m_w]$ with these classes $qs_j$ meeting every arc of radius $\xi$. Indeed the exceptional count is $O((m_w+A_0)\exp(-\delta G/3)\xi^{-3})=o(m_w/\log m_w)$ by $A_0/m_w\ll GR$, $\log m_w\asymp L$. Taking ratios to one selected pair now works exactly as in [the finite determinant](SHARP-SECTORS.md#the-common-approximation-construction).

Here are the estimates to verify the constant. Put $D=mq$, $K_1=D+q$. For the two regions of [the field determinant, (5) and (6)](SHARP-SECTORS.md#determinant-and-height-costs) with $k$ variables, width parameter $s$, maximum $y$-degree $Y$ and $0<u<1$, we have
$$
 (1-u)g_0\le
  (sK_1/D+1+2Y\xi/q)\frac H D+
  O(Y L^{-12}/D)
  +(Y/D-1)t+O(m u^{-k}\log(2Y/D)).
$$
The proof there works over $F$ with $g_0=(\log Nw)/d-t$ by the product formula. For the height use the log interval of the displayed width and sum the upper endpoints over the places with positive logarithms of $z$, the lower endpoints at those with negative logarithms. The errors are valid by the uniform finite bounds summing to $E$ and the archimedean bound above. The row-rank argument is over $\mathbf Q$ and hence over any $F$.

Use the one-variable region at $t=0$, with $s=k=1$, $m=\lfloor J^2\rfloor$, $Y=mK_1$, $u=1/2$. Since $g_0\ge L/d$, the errors are $o(g_0)$, and the height term is $O(H/(m q))=o(g_0)$ by $m_w\ge dH/(GR)$ and $G\le2L$. This is impossible. Otherwise use the spaced region with
$$
 k=\lfloor(1-\delta)R^2\rfloor,\quad s=\lceil R\rceil,\quad
 m=ks,\quad Y=K_1,\quad u=1-1/R .
$$
Multiply by $k$. The correction cost is $t/s=O(G/d)$. The error $O(km u^{-k})=\exp((1-\delta)R+O(\log R))$ is $o(G/d)$ and the width is $s+1+o(1)$. Hence
$$
 ((1-\delta)(1-2\delta)+o(1))GR/d
                  \le(1+o(1))H/q+o(GR/d).
$$
Let $L\to\infty$, then $\delta\to0$, proving (3).

## Controlling the old places at one ideal

For the rest assume (1). For each $I$ define $W(I)=\sum_{I_v=I}\log Nv$. Its **neighbors** here are $I/\mathfrak l$ where $\mathfrak l$ lies over a split $\ell\nmid b$ having equal positive exponents in $I$. These neighbors have the same exponent $n$. There are $O(J)$ of them by (1). Each ideal is also a neighbor to $O(J)$ others, since any such ideal must be obtained by multiplying it by one prime above an outside factor of $n$.

Call $I$ light if it and all its neighbors have $W\le L J^3$. We will show
$$
 \frac{W(I)}2\ge (1-o(1))
       \begin{cases}
          t_I B_I & I=(n),\\
          t_I B_I/2 & I\ne(n)
       \end{cases}
                 \qquad(I\text{ light}). \tag{4}
$$

This suffices. Every term on the right costs $O(LJ)$. Each ideal with $W(I)>LJ^3$ can pay for itself and all its $O(J)$ affected neighbors in the reverse direction. More formally, assign each nonlight term to one such large ideal among itself and its neighbors. The total assigned per large ideal is $O(LJ^2)$, below $W(I)/2$ for large $n$. As $W_n^*=\sum_I W(I)/2$, summing then proves (2).

Fix a light $I$. We may replace both $a,g$ by their negatives to preserve $\alpha$. When $3\nmid n$ we can instead negate $\alpha$ and $g$ together to ensure $\alpha\equiv1\bmod\lambda$, relabeling the two nonzero labels. Keep $a=b$ for $(n)$, allowing $g=\pm n$. Write
$$
 F_0=\begin{cases}\mathbf Q&I=(n),\\K&I\ne(n).\end{cases}
$$
For each $U\in B_0$ allowed by the ideal, choose $S$ with $\operatorname{Ann}_{\mathcal O}(\phi(S))=\mathfrak a$ and $[a]S=U$. The allowed labels are all three if $3\nmid n$ and just $\pm T$ otherwise. The choices exist by [the torsion construction](SECTOR-DEPTH.md#selecting-a-label-by-a-torsion-translate). Choose a point $D_0$ with $[2]D_0=S$. If $n$ is odd, choose the unique such half of odd order, and also consider a separate choice $D_1$ of even order. When $n$ is even only the choice $D_0$ will be needed, and it has even order. For either chosen $D$, put
$$
             F=F_0(D),\qquad Q=[\alpha]H_0-D,\qquad
             H_*=\hat h(H_0)N(\alpha).
$$
The fields and parameters can be different for each choice. The field degree $d\ll A$ and $\Delta\ll dJ$ by the [torsion degree estimate](SECTOR-DEPTH.md#selecting-a-label-by-a-torsion-translate), also over the smaller field by discriminant transitivity. In detail adjoining $K$ and $E[2]$ costs a bounded factor and the resulting degree is $O(A)$, with absolute discriminant log $O(d\log(2A))$.

### Accounting for support

Our first auxiliary function is
$$
             z=y(Q)^2/x(Q)^3,\qquad z-1=9/x(Q)^3.
$$
Its height is $H=6H_*+O(1)$ by $h(x(Q))=2H_*+O(1)$. Away from $6b$ a nonunit of $z$ or $z-1$ requires $\bar Q\in B_0$ or $\bar Q\in E[2]$. For each place $w$ of $F$ causing this, choose a place $v$ of $K$ under a common extension. Then $[\alpha]\bar P=\bar S\bmod B_0$ and
$$
           (I_v:(\alpha))=\mathfrak a .
$$
Indeed $\phi(S)$ retains its exact annihilator by prime-to-$p$ torsion reduction. This equality forces $I_v\mid I$ with all prime ideal exponents over $b$ unchanged. At all remaining primes it permits any lower exponent. For the rational case the same holds for either $v$ because $\mathfrak a=(b)$ and $\alpha$ is an integer.

Retain the orders of $z$ at those $w$ for which $I_v=I$ or is a neighbor. For the rational case this condition is invariant under conjugation. Every retained $w$ has $\log Nw>L$ since $p>n$. Their log norm sum is at most $O(dLJ^4)$ by lightness and the neighbor count, charging at most $d\log p$ at each rational prime. Thus their number is $O(L^{1-\eta}J^4)$.

For every other divisor $I_v$ allowed above, $N(I/I_v)\ge e^{G_I}$. A loss of one prime ideal over a tied split prime was retained. Any two losses together have log norm at least $2\log\ell_0\ge G_I$. A single loss over any other outside prime has log norm at least $G_I$ by definition.

At good places away from $6b$ the sum of the absolute orders of $z,z-1$ is bounded by an absolute constant times $m_p+\operatorname{ord}_v(\alpha)$ with $m_p=1+k_p$. Indeed subtract the torsion lift at the indicated reduction. The formal depth is the valuation of $\alpha\ell_E(H_0)$ by the isometry in this unramified field. The zero and pole orders on the curve are bounded. Thus the discarded contribution off $6b$ is
$$
 \ll d\left(\log N(\alpha)+
     \sum_{\substack{I'\mid I,\ (I/I',(b))=1\\N(I/I')\ge e^{G_I}}}NI'\right)
 \ll H_* e^{-G_I} L^{O(1)}. \tag{5}
$$
For the first inequality use the [upper mass bound per ideal](IDEAL-MASS.md#the-exact-ideal-and-the-estimate). The sum includes only divisors retaining all exponents over $b$ as shown above. Indeed there are at most $O(J)$ prime ideal factors **with multiplicity** outside $b$ by (1), hence at most $\exp(O(J))=L^{O(1)}$ choices. Also $NI=A N(\alpha)$ and $H_* e^{-G_I}\gg1$.

The same reasoning bounds the contribution of neighbors to the orders by $o(H_*)$, since $N(I/I')\ge\ell_0\ge\exp(L/(20J))$. These terms were retained for the approximation, but can be dropped from the mass being estimated.

### Small primes and infinite places

We justify the negligible costs at all places over $6b$ even where the torsion translate is ramified. Use valuation $v(p)=1$. Since $[6b]D=O$, take $c_p=\# E(\mathbf F_p)$ at good primes and fixed $c_p$ placing $[c_p]H_0$ in a deep formal disk at 2 and 3. The formal parameter depth of $[6bc_p]Q=[\alpha][6bc_p]H_0$ is bounded after multiplication by $\log p$ by
$$
                    O((bc_p)^2+\log N(\alpha)).
$$
Indeed over the original unramified field at good primes the logarithm is isometric on the formal disk. At bad primes one works at depth at least two. Use the rational $x$-height for $[6bc_p]H_0$ before CM multiplication, which adds only the valuation of $\alpha$ to the log depth. The formal group law and the explicit cube-root automorphism preserve these disks.

This estimate controls all orders needed here, up to absolute constants. A pole of $x(Q)$ already measures twice its formal depth, which does not decrease under integral multiplication. For integral $x,y$, if $v(x)>v(6)$, one sign of $y\pm3$ has valuation $v(6)$ by $(y-3)(y+3)=x^3$. The chord formula for $x(Q\pm T)$ then gives a formal point of depth $v(x)-v(6)$. A large $v(y)$ gives a formal point $[2]Q$ by $x([2]Q)=(3x^2/(2y))^2-2x$, since $v(y)>v(3)$ forces $3v(x)=2v(3)$. In particular the depth is at least $v(y)-3$ when $v(y)>3$. The multiple $[6bc_p]Q$ is a multiple of each corresponding formal point. Hence the summed absolute orders with log norm weights cost $L^{O(1)}$, absorbable in (5).

The complex logs of distances of $Q$ to any point of $B_0\cup E[2]$ are $O(L^2)$ in absolute value in a fixed bounded metric, by multiplying by $6b$ and using the [fixed elliptic logarithm estimate](IDEAL-MASS.md#the-exact-ideal-and-the-estimate) for $[6b\alpha]H_0$ or its conjugate. Indeed a lift of a short displacement to the tangent line gets multiplied by $6b$, providing an upper bound on the distance of that multiple to the period lattice. The multiple is nontorsion. This bounds the archimedean log contributions as well.

### Charging a pole once

The places with $I_v=I$ and $\bar Q=O$ therefore account for a sum of positive orders of $z-1$, weighted by $\log Nw$, equal to $(1+o(1))dH$. This follows from $h(z-1)=H+O(1)$, since $z-1=9/x(Q)^3$ has no other zeros outside $6b$ and all other costs just listed are $o(H)$. Apply (3) with $G=G_I$ using (5). Since $d\ll A$, the **distinct** log norm sum over these target places is at least
$$
                    (1-o(1)) B_I . \tag{6}
$$

For $I\ne(n)$ this charges places $v$ of $K$ only once. In each embedding into an algebraic closure of $K_v$ the reduction of $D$ has to equal $[\alpha]\bar H_0$. The prime $p>n$ is prime to $6b$ for large $n$, so at most one conjugate of $D$ can have that reduction, by injectivity on $E[6b]$. Thus at most one embedding counts. Since $F=K(D)$ here, this also forces residue degree one over $v$. For $I=(n)$ exactly the same argument over $\mathbf Q_p$ counts a rational prime just once, as $F=\mathbf Q(D)$ and $\alpha$ is an integer.

Different $U$ cannot give the same place in (6) since $[g]\bar P=U$. For odd $n$ the two choices of parity are also disjoint since the order of the reduction of $[\alpha]H_0$ has that same parity. This already supplies two sets per allowed label for odd $n$, one for even $n$.

## Additional sets from the cubic identity

Suppose $(n,6)=1$ and take $U=O$. For this label **replace** the even choice $D_1$ in the preceding argument. Keep $F=F_0(D_0)$, $Q=[\alpha]H_0-D_0$ with $D_0$ of odd order. As $[a]S=O$ and $a\mid b$, that order divides $b$ and is prime to 3. We have
$$
               y(Q)-3=3V^3,\qquad V\in F.
$$
Indeed the function $y-3$ has divisor $3[T]-3[O]$. Its class modulo cubes on points away from these two points is additive by the usual descent pairing, equivalently by Weil reciprocity on degree-zero divisors moved off this support. The class kills points of order prime to 3. More explicitly the principal divisor $[Q]-[[\alpha]H_0]-3([Z+R]-[R])$ for $[3]Z=-D_0$ and generic $R\in E(F)$ disjoint from the support gives the quotient of the two function values as a cube by reciprocity. Such $R$ exist by the infinite order of $H_0$. For $[\alpha]H_0$ itself use the [cubic descent identity](CUBIC-SECTORS.md) for $\alpha\equiv1\bmod\lambda$. For rational $\alpha$ the cube root for $(y([\alpha]H_0)-3)/3$ may be taken rational, since a rational number that is a cube in $K$ is a cube in $\mathbf Q$. After translation we only claim $V\in F$.

Here $h(V)=H_*+O(1)$ by the degree-three pole of $y$. Use the following parameters $z$, all with targets given by $z=1$ in reduction.

| Field used | Parameter $z$ | Target factor | Height |
| --- | --- | --- | --- |
| $F_0=K$ | $-V/\omega$ for $\omega=1,\zeta,\zeta^2$ | $V+\omega$ | $H_*+O(1)$ |
| $F_0=\mathbf Q$ | $-V$ | $V+1$ | $H_*+O(1)$ |
| $F_0=\mathbf Q$ | $(V+1)^2/(3V)$ | $V^2-V+1$ | $2H_*+O(1)$ |

For all these parameters nonunits of $z$ or $z-1$ away from $6b$ still require $\bar Q\in B_0\cup E[2]$ since $y(Q)=3(1+V^3)$. Positive orders of $z-1$ require precisely the indicated target at a unit $V$, so $\bar Q$ is a nonzero two-torsion point. The earlier estimates apply. For detail, a nonunit of $V$ is controlled by $y(Q)-3$ and a target factor at a unit $V$ by $y(Q)/3$. At the small primes the other factors of $V^3+1$ are integral when $V$ is a unit and cannot conceal a large positive valuation. At complex places a very small target factor forces small $y(Q)$, and hence closeness to $E[2]$, bounded as before. Thus (3) proves (6) for each parameter.

At each target $[\alpha]\bar P=\bar S$ and $[g]\bar P=O$. The reduction of $D_0$ is the unique odd-order half of $\bar S$. As before there is only one embedding of $F$ over the base place giving the target, **even across the union of the rows**. In that embedding the target factors are disjoint away from 3. These places are disjoint from the original odd choice since $\bar Q$ is nonzero two-torsion. Thus for $U=O$ we have one odd set plus three even sets over $K$, or one odd plus two even sets over $\mathbf Q$. Adding the other two labels gives the counts eight and seven. When $3\mid n$ the basic counts already give $t_I$. The last case requires avoiding the loss of powers of 2.

## Even ranks and full control of the two-part

Suppose $2\mid n$ and $3\nmid n$. Keep the two basic sets at $U=\pm T$. **Replace** the set at $U=O$. Use $b'=b/2$, generate $I+(b')$ by $a'$, and set $\alpha'=g/a'$, adjusting the sign of $g$ so $\alpha'\equiv1\bmod\lambda$. In the central case take $a'=b'$. Use the odd-order choice $[2]D=S$ for $\mathfrak a'=(a')$, $[a']S=O$. Then
$$
 Q=[\alpha']H_0-D,\qquad y(Q)=3(1+V^3),\qquad V\in F_0(D)
$$
as before. The earlier parameters can now have support where the full two-part of $I$ is lost. To exclude this support fix $\rho=\sqrt[3]{9}$ and work with
$$
 F=F_0(D,\rho,\omega),\qquad
 u=\frac{x(Q)}{\rho V},\qquad v'=\frac V\omega,\qquad
 t=u-v',\qquad
 z=1-\frac{(2-t)^3}{2(1+t)^3}
   =\frac{3(t^3+6t-2)}{2(1+t)^3}.
$$
Over $K$ use separately $\omega=1,\zeta,\zeta^2$, and over $\mathbf Q$ use just $1,\zeta$. Adjoining these fixed extra elements preserves the degree and discriminant bounds by the compositum discriminant inequality. Directly
$$
 u^3-(v')^3=2,\quad uv'=\frac{2-t^3}{3t},\qquad
 y(Q)^2=9\left(1+\left(\frac{2-t^3}{3t}\right)^3\right).
$$
The last map has degree nine in $t$ and $z$ has degree three. Hence $h(z)=2\hat h(H_0)N(\alpha')+O(1)$, with $\log N(\alpha')=\log N(\alpha)+\log 4$.

Away from $6b$ a nonunit of $z$ or $z-1$ requires one of these reductions. At $t=\infty$ the value is $3/2$.

* At $t=2$ or $t=-1$, $uv'=-1$ and $y(Q)=0$. The target $z=1$ requires $t=2$, which forces $(u,v')=(1,-1)$ and hence $V=-\omega$.
* At $t^3+6t-2=0$, $uv'=2$ and $y(Q)=\pm9$. These points are exactly $W\pm T$ with $W$ a nonzero two-torsion point, by adding $T$ to $(x,0)$ with $x^3=-9$ and negating.

In all cases $\bar Q$ is a nonzero two-torsion point modulo $B_0$. Thus $(I_v:(\alpha'))=(a')$ as before. Moreover the two-part of the order of $[\alpha']\bar H_0$ equals two since $D$ has odd order. As 2 is inert, writing $s=v_2(n)$ the two-part of the order of $\bar H_0$ is exactly $2^{s+1}$. That of $\overline{\phi(P)}$ is $2^s$. Thus the **original** small-prime exponents used in (5) are all retained, including at 2.

To check the error terms, the orders of the target factors and poles are bounded by a constant times the valuation of $y(Q)$ and those of the zeros by the valuation of $y(Q)^2-81$. Indeed the displayed identity for $y(Q)^2$ has the corresponding factors in the numerator after clearing the denominator, a unit at those places. These functions have simple zeros on the curve away from $6$, at the indicated torsion points. The formal depth estimate in (5) applies. At 2 and 3 the same bounds hold with bounded additive and multiplicative errors for large orders. Factor the polynomials in a fixed splitting field. Near one root all factors at distinct roots have bounded valuation. Outside those disks the orders are bounded. A large valuation of the vanishing expression puts $Q$ close to one of the indicated points of $E[6]$, since $x^3=y^2-9$ and the three roots of $-9$ or $72$ are separated by fixed distances. The parameter at $O$ pulled back by $[6]$ vanishes there, so the formal depth of $[6]Q$ is at least this closeness in valuation units up to a bounded loss by regularity. The same argument applies with negative log distance at infinity. Thus the bounds for $[6bc_p]Q$ and $[6b\alpha']H_0$ above give the required negligible errors.

Finally the targets are charged once. Since $[2]\bar Q=O$, the odd half $\bar D$ of $[\alpha']\bar P$ is uniquely determined. In the resulting embedding $V$ is fixed, so $\omega=-V$ and $\rho=x(Q)/V$ in reduction determine all remaining generators uniquely. Distinct embeddings of these roots of unity and cube roots stay distinct at good primes. The three choices over $K$ have disjoint targets. Over $\mathbf Q$ the two choices distinguish $\omega=1$ from primitive $\omega$. All targets have $[g]\bar P=O$. Thus (3) gives (6) separately for these three or two sets. Together with the two nonzero labels this proves (4) and completes (2).

[Exact computational checks](../../scripts/check_exact_sectors.py) test the finite algebra and accounting. No finite sample establishes the asymptotic bounds.
