# One pole for a whole crossing

[What the pole pays for](CONTACT-FRAMES.md) · [Global comparison](LOG-HEIGHT.md) · [Power flags on a line](PROJECTIVE-FLAGS.md)

**Project argument for review.** We use the logarithmic Witt coordinates and the concentration argument of [OpenAI, *Vojta's conjecture and strong Bombieri–Lang*, §§12–14](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L6289-L6977). Our additional conditions concern **one normal variable after a birational modification and a root substitution**. The point is to pay for a crossing once in the arithmetic calculation. All estimates here are in algebraic geometry over the residue field. They use no tensor comparison.

## The assertion

Let $X/\mathbf Q$ be smooth, geometrically integral and projective of dimension $n>0$, $D$ a reduced strict normal crossings divisor, $A$ very ample, and $\epsilon>0$ rational. Write $L=\epsilon A-K_X-D$ additively. Fix a **finite** list
$$
                  (Y\overset{\pi}{\longrightarrow} X,E,g)
$$
where $Y$ results from successively blowing up intersections of boundary components, taking the new reduced boundary each time, $E$ is a smooth boundary component on $Y$, and $g\ge1$ is an integer. The identity modification is allowed. We use components over the base field, allowing a disjoint union of geometric components. Spread the data over a localization of $\mathbf Z$.

There are integers $m,T_0\ge1$ such that at all large primes $p$, with
$$
 P=p^m,\quad d=T_0 P,\quad h_m=\sum_{j=1}^m 1/j,\quad
 B=(nm+1)d/h_m ,
$$
there is a **nonzero** section of
$$
      \mathcal J^{\log}_B(X_p,D_p)\otimes\mathcal O(dL)
$$
satisfying the following condition at every entry on the list. Choose $T_0$ to clear all fixed fractional twists and the denominator of $B/d$. The jets use the specified lift modulo $p^{m+1}$.

Pull back to $Y$. In a log coordinate chart with $u=0$ defining $E$, put $u=v^g$ using Witt arithmetic. Write the result in the **ordinary positive slots of $v$**, keeping the other boundary coordinates logarithmic. Multiplication by $v_0^d$ must make the result regular, including over $v_0=0$. Local frames for the twist are pulled back from the base. The statement holds in every such chart. There is no global choice of a root of $\mathcal O(E)$.

## The two filtrations

At length $s=m+1$ use étale coordinates $t_i$ adapted to $D$. A boundary variable is written $t_i=[t_{i0}]N_i$, where $N_i=(1,y_{i1},\ldots,y_{im})$, and the positive $y_{ij}$ are independent even at $t_{i0}=0$. For the remaining variables use ordinary positive slots $y_{ij}$. Keep monomials indexed by $\alpha$ with
$$
  \sum_{i,j} j p^j \alpha_{ij}\le B,\qquad
  w_i=\sum_j p^j\alpha_{ij}.
$$
Denote their number by $r$. These functions form the locally free energy filtration $\mathcal J^{\log}_B$. For the details of the construction see the cited §§12 and 14. Briefly, the [pure-slot rule](PROJECTIVE-FLAGS.md#two-filtrations-on-the-same-polynomials) bounds the energy in ring operations. A simple étale equation is solved one slot at a time by division by a unit on the base. A boundary coordinate transforms by multiplying normalized units, including normalized monomials. The linear part in level $j$ is the logarithmic Jacobian raised entrywise to $p^j$, with the other terms using only lower levels. The same descriptions hold for the stated blowups, where the logarithmic Jacobian is invertible by elementary subtraction. They give an isomorphism of the pulled-back bundle with the bundle on $Y$.

Filter by multidegree in the levels, lexicographically starting with the highest. For $a_j=\sum_i\alpha_{ij}$ the graded pieces before twisting are
$$
        \bigotimes_{j=1}^m
        \operatorname{Sym}^{a_j}((F^j)^*\Omega_X^1(\log D)).
                                                                    \tag{1}
$$
Here $F$ is absolute Frobenius on the special fibre. This filtration is different from the cut by the weight of a single normal variable, which a change of coordinates can mix.

## Size of the unrestricted space

We record the dimension margin because mere existence of one section is insufficient. Uniformly over large $p$, for large $m$ then sufficiently divisible large $T_0$, the dimension is at least
$$
                        c\,r d^n                                      \tag{2}
$$
with $c>0$ independent of $m,T_0,p$.

For fixed $m$, normalized uniform counting on the monomials approaches uniform volume on the simplex with coordinates $U_{ij}=jp^j\alpha_{ij}/B$, $\sum U_{ij}\le1$, as $T_0\to\infty$, uniformly in $p$. Use the equal rectangular cells on this grid. Their union contains the simplex and lies in its enlargement by the sum of the meshes, which tends to zero. For each fixed finite moment order $a\ge1$ the resulting limiting law satisfies
$$
                    \|w_i/d-1\|_{L^a}\le C_{n,a}/h_m .
                                                                    \tag{3}
$$
Indeed write the $nm$ coordinates and one slack as independent mean-one exponentials divided by their sum $S$. The proportions are independent of $S$ by the change of variables in the density. With $N=nm+1$, the random variable $(w_i/d-1)S/N$ is
$$
             \frac1{h_m}\sum_j\frac{X_{ij}-1}j-\frac{S-N}N .
$$
The first centered sum before dividing by $h_m$ has bounded moments since its exponential moments at $\pm1/2$ have log bounded by a constant times $\sum j^{-2}$. Similarly $(S-N)/\sqrt N$ has bounded moments. Use independence and $\|S/N\|_{L^a}\ge1$. We also have uniform bounded moments for $1+\sum_i w_i/d$ in the same limiting sense.

As in the canonical twist calculation of the cited §13, make a fixed smooth projective modification $\rho$ over a finite extension so that $\rho^*\Omega_X^1(\log D)$ has a flag by subbundles with line quotients $M_i$. Resolve a rational section of its flag bundle. Write $\epsilon\rho^*A=H+R$ with $H$ ample rational and $R$ effective rational by bigness. Clear denominators in $T_0$ and spread all these data. Pull back the twisted bundle and subtract $dR$. Refining (1) gives line quotients
$$
                      d H+\sum_i(w_i-d)M_i .
$$
For $z=\sum_i|w_i-d|$ their $h^0-h^1$ is at least
$$
      d^n H^n/n!-O\big(d^{n-1}+z(1+d+z)^{n-1}\big).
$$
Indeed start with Serre vanishing and the Hilbert polynomial for $dH$. Write each fixed line class as the difference of two very ample ones and change one twist at a time. On a fixed complete intersection of dimension $l$, cohomology of twists of total absolute coefficient at most $a$ is $O((1+a)^l)$ by the restriction sequences and induction from dimension zero. Only finitely many proper intersections to depth $n$ are needed, so the bound is uniform on spreading. The long exact sequence makes $h^0-h^1$ of an extension at least the sum of the two end values. By (3) the average error divided by $d^n$ tends to zero in the stated order of choices. Multiply by the section of $dR$ and use $\rho_*\mathcal O=\mathcal O$. Cohomology dimensions are unchanged by extending the ground field. This proves (2).

## Counting the cost on a single divisor

Work on $Y$, writing $D_Y$ for its boundary and $\mathcal B$ for the pulled-back twisted bundle. In a chart change the normal fibre variables by
$$
                        N_u=N_v^g.
$$
This is an invertible constant change on the energy space for $p>g$ by the [power calculation](PROJECTIVE-FLAGS.md#two-filtrations-on-the-same-polynomials). Write $w$ for the normal row weight in the new variables. Since $u_0=v_0^g$, the allowed submodule $\mathcal C\subset\mathcal B$ is diagonal in this frame. The coefficient of such a monomial must belong to
$$
            (u_0^{b(w)}),\qquad b(w)=\left\lceil (w-d)_+/g\right\rceil .
                                                                    \tag{4}
$$
Indeed moving to ordinary $v$ slots introduces $v_0^{-w}$. The condition is intrinsic. Replacing $u$ by a unit times $u$ changes $v$ by a unit after an étale extraction of its $g$th root. The lifted unit exists by the simple-root rule. This changes the regular ordinary-$v$, logarithmic-other-slots polynomial algebra isomorphically, and changes $v_0^d$ by a unit. Thus the submodules agree by faithful flatness. Off $E$ there is no condition.

Here it is important to count the **quotient** on $E$. A coefficient computed in a single rational frame on $Y$ may have very large poles elsewhere. We bound $h^0(Y,\mathcal B/\mathcal C)$ as follows.

1. Give the quotient the image filtration from (1). The power change is triangular for that filtration with nonzero diagonal on the normal slots. Thus in the graded bundle the surviving coefficient modules are precisely $\mathcal O/(u_0^{b(w)})$ in the indicated monomials. This follows locally by using the transformed frame to filter both modules in (4).
2. Within each graded quotient filter by powers $k\ge0$ of the ideal of $E$. In layer $k$ keep exactly $w>d+gk$ and tensor by $\mathcal O_E(-kE)$. On $E$ use
$$
  0\longrightarrow \Omega_E^1(\log((D_Y-E)|_E))
       \longrightarrow \Omega_Y^1(\log D_Y)|_E
       \overset{\operatorname{res}_E}{\longrightarrow}\mathcal O_E
       \longrightarrow0 .
$$
   Tangential slots transform without a normal contribution on $E$. A normal slot may pick up tangential terms. Filtering in increasing normal weight therefore gives on this layer the tangential symmetric powers with the specified normal exponents and the trivial normal residue lines, as well as the restricted twist. More explicitly the symbols with $w\le d+gk$ form the subbundle killed in this layer. Replacing even one normal factor by a tangential one strictly decreases $w$. This also handles ties in $w$ between distinct exponent vectors.
3. Make a fixed flag modification for the tangential bundle on $E$ as above. Each resulting line contributes at most $C(1+d+\sum_i w_i+k)^{n-1}$ sections by the same hyperplane estimate. This works in dimension zero as a length bound. The constant may depend on the chosen modification, never on $m$. Pullback to this modification is injective on sections of the locally free pieces. The dimension of sections of an extension is bounded above by the sum for its pieces.

As $k<b(w)\le 1+w$, this bounds the loss divided by $rd^n$ by
$$
       C'\operatorname{avg}_{\alpha}
       \left[\left((w/d-1)_+/g+1/d\right)
                     \left(1+\sum_i w_i/d\right)^{n-1}\right] .
                                                                    \tag{5}
$$
Cauchy–Schwarz and (3) make (5) arbitrarily small. For the finite list, first choose $m$ so the sum of limiting bounds is less than $c/2$, then take $T_0$ large as above. The simultaneous kernel of the maps from the original section space to all these quotient spaces is nonzero. The conditions are linear over the ground field. The use of geometric fibres in estimating dimensions has not required choosing a section over an extension.

The finite list must be fixed **before** $m$. The [arithmetic construction](CONTACT-FRAMES.md) shows how to do that even with unbounded orders of contact. No concentration estimate uniform in the number of modifications is asserted.

[Exact mixed-unit tests](../../scripts/check_toroidal_orders.py) · [Lean order calculations](../../formal/ToroidalOrders.lean)
