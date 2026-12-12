# Which parts of the division order see the excess?

**Project derivation for independent review.** On the fixed orbit, the
logarithms of the Smith factors, divided by the weight of the rank, tend
to zero in every $L^r$ with $1\le r=o(\log n)$. The required estimate
concerns $L^\infty$. We compute exactly how much can be seen by taking
the intersection of up to $h$ translates of the conductor, even if the
translations are chosen optimally. We also identify an exponential
moment that recovers the full excess.

## Reading the ordered list

Use [the integral division fiber](DIVISION-ORDER.md#the-global-statements)
$A_M\subset C_M$ of $P=(-15/4,183/8)$ on $E:y^2=x^3+576$ over
$R=\mathbf Z[1/6]$, for $M$ prime to 6. Write $d=M^2$ and list the
positive Smith factors of the inclusion in **decreasing** order,
including ones, as $\sigma_1,\ldots,\sigma_d$. For $p\mid M$ let
$j=v_p(M)$, $s_p=\min(j,k_p)$, $k_p=v_p(\log_E P)-1$, and $B_p=p$
at split primes in $\mathbf Q(\zeta_3)$, $B_p=p^2$ at inert primes.
Put $S(M)=\prod_{p\mid M}p^{s_p}$. Define
$$
 F(X)=\sum_{p\mid M}\sum_{a=1}^{s_p}
          \mathbf 1_{\{B_p^a\le X\}}\log p \qquad (X\ge1).
$$
Then
$$
 \boxed{\quad \log\sigma_m=F(d/m),\qquad
   \log\sigma_1=\log S(M)=F(d).\quad} \tag{1}
$$
Indeed the $p$-adic valuations of the factors also decrease, by the
divisibility chain. The $a$-th layer has dimension $d/B_p^a$ for
$a\le s_p$ by [the elimination calculation](DIVISION-ORDER.md#smith-factors).
Precisely this many initial entries have valuation at least $a$.

## Intersecting translates of the conductor

Take a finite number field $L$ containing the CM field, all $M$-division
points of $P$ and all $M$-torsion. Write $X_M=[M]^{-1}P$ for the geometric
fiber. Extend the [conductor](DIVISION-ORDER.md#a-dual-description)
$\mathfrak f=M C_M^\vee$ by evaluation to the split product
$D=\prod_{Y\in X_M}\mathcal O_L[1/6]$ and put $I=\mathfrak fD$.
We are extending the original ideal, **before** any recomputation of
the different over $L$. Translation by $T\in E[M]$ permutes the factors
and acts on ideals by pullback $\tau_T^*$. For an integer $h\ge1$ put
$$
 C(h)=\max_{\substack{H\subset E[M]\\1\le |H|\le h}}
    \frac{\log[D:\bigcap_{T\in H}\tau_T^*I]}{d[L:\mathbf Q]} .
$$
With $c_p=1/(B_p-1)$ one has
$$
 \boxed{\quad C(h)= h\int_h^\infty F(X)\,\frac{dX}{X^2}
  +\sum_{p:\,s_p>0}c_p\big(1-\min(1,h/B_p^{s_p})\big)\log p .\quad} \tag{2}
$$
In particular $C(1)=2\log[C_M:A_M]/d$. The least $h$ with
$C(h)=\log S(M)$ is $\max_{s_p>0}B_p^{s_p}$, interpreted as 1 if
there are no such primes. The intersection over **all** translations
is exactly $S(M)D$. In contrast the sum of all the translated ideals
has normalized log index $\sum_{s_p>0}c_p\log p$.

**Proof.** At a place over $p$ take $v(p)=1$ and abbreviate $s=s_p$,
$B=B_p$, $c=c_p$. The extended ideal has valuation $j-\delta$ on
each component, with $\delta$ the normalized different valuation of
the original root field. The [local factor table](DIVISION-ORDER.md#local-orders-and-their-factors)
gives zero everywhere if $s=0$. Otherwise the valuation is $a-1+c$
in row $a=1,\ldots,s$, and $s$ on the central row.

Here is how the rows move under translations. In a residue disk take
one central root as origin. The formal torsion group $V_j$ of order
$B^j$ acts simply transitively in this disk. It is free of rank one
over the local CM ring modulo $p^j$. This is the formal line of
$E[p^j]$ at a split prime and the whole module at an inert prime.
For $z\in V_j$ put $\nu(z)=\max\{a\le j:z\in p^aV_j\}$. If
$\nu(z)<s$, the formal depth of $z$ is
$1/((B-1)B^{j-\nu(z)-1})$, by the multiplication polygon for torsion.
It is strictly smaller than the central root depth. Thus its translate
is in row $\nu(z)+1$. All other translates are central, by counting
or by the same depth comparison. The prime-to-$p$ part of $E[M]$ and
the étale line at a split prime give the other disks by unramified
translations. They preserve the local table, since over an unramified
base they identify the root fields. Use their translates of the original
central root in those disks.

The valuation at $z$ in any such disk is therefore
$$
 c+\sum_{a=1}^{s-1}\mathbf 1_{\{z\in p^aV_j\}}
       +(1-c)\mathbf 1_{\{z\in p^sV_j\}} .
$$
Intersection takes the maximum over translations. The conditions for
successive $a$ are nested, so this replaces each indicator by the
indicator of the union of the corresponding translated classes. In the
uniform mean over $z$, the result at level $a$ is bounded by
$\min(1,h/B^a)$. This bound holds at every place.

For simultaneous equality, enumerate the integers $0\le b<h$. In
each local CM component of $E[M]$, put the first $j$ base-$B$ digits of
$b$, least significant first, into a fixed system of residue digit
representatives in the CM ring modulo $p^j$. Do this in **both** lines
at split primes. The Chinese remainder isomorphism gives a torsion point
for each $b$ and we take the set of these points. Every projection
modulo $p^a$ has exactly $\min(1,h/B^a)B^a$ images. This count is unchanged
under a change of generator or interchange of the split lines. Therefore
the same set works at every place of $L$. Averaging the valuations
and summing over places gives (2), since
$h\int_h^\infty \mathbf 1_{\{u\le X\}}\,dX/X^2=\min(1,h/u)$.
The statements about all translates use the maximum and minimum of the
displayed valuation. At $h=1$ use $c(1-B^{-s})=\sum_{a=1}^s B^{-a}$. $\square$

There is a separate integral assertion. Let $R[G]$ denote the coordinate
ring of the finite flat group $G=E[M]$. For its coaction $\rho$ on the
division fiber,
$$
 \{x\in C_M:\rho_{\mathbf Q}(x)\in C_M\otimes_R R[G]\}=A_M .
$$
Indeed the torsor isomorphism after pullback to $\operatorname{Spec} C_M$
identifies $C_M\otimes_R A_M$ with $C_M\otimes_R R[G]$, carrying
$1\otimes x$ to the coaction generically. Membership descends by faithful
flatness of $C_M/R$. Thus the least scalar clearing the coaction on the
normalization is $S(M)$. Merely checking integrality of the values after
all geometric translations would accept every $x\in C_M$.

## Uniform estimates on the actual orbit

Now take $M=M_n=\prod_{r_p=n}p^{1+k_p}$, with $r_p$ the order of the
reduction modulo the boundary subgroup of order three. Then
$W_n=\log M_n\asymp n^2$ and $E_n=\log S(M_n)$. Use subscripts
$\mathrm{sp},\mathrm{in}$ to retain just the indicated primes in any
of (1)–(2). The second term in (2) is $O_\varepsilon(n^{-1+\varepsilon})$
uniformly by the [inverse-degree bound](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank).
For either $U=F$ or $U=C$, and all integers $h\ge1$,
$$
 \begin{aligned}
 U_{\rm sp}(h)&\ll_\varepsilon n^\varepsilon
               \min(h/n,\sqrt h,n^2),\\
 U_{\rm in}(h)&\ll_\varepsilon n^\varepsilon
               \min(\sqrt h/n,n^2).
 \end{aligned} \tag{3}
$$
For $F$ the same estimates hold at real $h\ge1$. Consequently even
$n^{4-\delta}$ optimally chosen translations give $o(n^2)$ for any
fixed $0<\delta<4$. The inert contribution stays negligible up to
$n^{6-\delta}$. If $E_n^{\rm sp}\gg n^2$ along a sequence, some split
prime there must have $p^{k_p}\ge n^{4-o(1)}$. The analogous necessary
condition in the inert case is $p^{2k_p}\ge n^{6-o(1)}$.

**Proof.** For $X\le n^4$ at most four split layers occur, since $p>n$.
Use [the two counting bounds per ideal](../orbits/LAYER-BOUNDS.md#two-bounds-on-the-same-sum).
At an ideal of norm $D_0$ and exponent $n$ the cost is
$O(\min(D_0,X\log(2X)/D_0))$. This is at most both
$O(X\log(2X)/n)$ and $O(\sqrt{X\log(2X)})$. There are at most
$\tau(n^2)=n^{o(1)}$ such ideals. For $X\le n^6$ at most three inert
layers occur, with $p\le\sqrt X$ and $3n\mid p+1$. Beyond each cutoff
use $F(X)\le W_n$. This gives (3) for $F$. In (2) the integral of a
square root gives twice that square root. For the linear bound integrate
up to $n^4$, absorbing the logarithm into $n^\varepsilon$, then use
$W_n$ above $n^4$. The correction term fits both estimates, using
$\sum_{r_p=n,\,\mathrm{in}}\log p/(p^2-1)\ll\log(2n)/n^2$ in the
inert case. The necessary conditions follow by taking $h$ large enough
to recover the whole contribution of the given type.

## Ordinary and critical moments

Choose $m$ uniformly in $\{1,\ldots,d\}$ and put $Z=\log\sigma_m$.
For **all real** $r\ge1$ the following bounds have constants independent
of $r$:
$$
 \boxed{\quad
 \mathbf E (Z/W_n)^r\ll_\varepsilon n^\varepsilon
  \begin{cases}
      n^{-r-2}&1\le r\le2,\\
      n^{-4}&r\ge2 .
  \end{cases}\quad} \tag{4}
$$
For $Z_{\rm in}$ alone replace $n^{-r-2},n^{-4}$ by
$n^{-2r-2},n^{-6}$ respectively. Indeed for each part the second moment
is bounded by $\int_1^\infty F(X)^2\,dX/X^2$, by comparing the right
endpoint sum for $F(1/u)^2$ with its integral over $0<u\le1$.
Integrate (3) to $n^4$ or $n^6$, respectively, and bound the tails by
$W_n^2$ times the reciprocal cutoff. This gives
$\mathbf E Z^2\ll_\varepsilon n^\varepsilon$ and
$\mathbf E Z_{\rm in}^2\ll_\varepsilon n^{-2+\varepsilon}$.
The first moments are $O_\varepsilon(n^{-1+\varepsilon})$ and
$O_\varepsilon(n^{-2+\varepsilon})$ by the layer dimensions and the
inverse-degree estimate. Interpolate by Hölder and use $Z/W_n\le1$
above exponent two. This proves (4).

Thus $\|Z/W_n\|_r\to0$ for $r=o(\log n)$. At the other end,
$$
 e^{-2W_n/r}\,E_n\le\|Z\|_r\le E_n
$$
by the largest entry alone. For $r\gg W_n$ the desired estimate is
equivalent to decay of the normalized norm. The argument does not
determine the transition between these two ranges.

There is also an exact local exponential weighting. For $0\le\beta<1$ set
$$
 J(\beta)=\sum_{p\mid M_n}\frac{\log p}{1-B_p^{\beta-1}}
       \left(\mathbf E B_p^{(1-\beta)v_p(\sigma_m)}-1\right).
$$
Telescoping and $\Pr(v_p(\sigma_m)\ge a)=B_p^{-a}$ for $1\le a\le k_p$
give
$$
 J(\beta)=\sum_{r_p=n}\sum_{a=1}^{k_p}B_p^{-\beta a}\log p,\qquad
 J(0)=E_n,\qquad J(1)=\mathbf E Z
$$
where the last value is by continuity. Uniformly for $0\le\beta\le1$,
$$
 \begin{aligned}
 J_{\rm sp}(\beta)&\ll_\varepsilon n^\varepsilon
              (n^{1-2\beta}+n^{2-4\beta}),\\
 J_{\rm in}(\beta)&\ll_\varepsilon n^\varepsilon
              (n^{-2\beta}+n^{2-6\beta}).
 \end{aligned} \tag{5}
$$
In fact $J(\beta)=\beta\int_1^\infty F(X)X^{-1-\beta}\,dX$ for
$\beta>0$. In the split integral use (3) up to $n^2$, then up to $n^4$.
In the inert integral start at $n^2$ and stop at $n^6$. On each range
bound the power of $X$ multiplying $dX/X$ by its larger endpoint value
and absorb $\log n$ into $n^\varepsilon$. Integrate the bound $W_n$ on
the remaining tails. At zero the result is immediate. Even closer to
the critical weight, the direct comparisons
$$
 e^{-2\beta W_n}E_n\le J(\beta)\le n^{-\beta}E_n
$$
follow from $n<B_p^a\le M_n^2$ for every term. Thus $\beta\log n\to\infty$
gives decay after division by $W_n$, while $\beta=O(1/W_n)$ retains the
open problem.

[The finite check](../../scripts/check_smith_moments.py) enumerates the Smith
layers and the translated classes on small formal disks. It tests the
counting identities given the local table. It does not test the asymptotic
estimate for the largest entry.
