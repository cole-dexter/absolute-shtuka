# A quadratic jump with arbitrarily small relative discriminant cost

**What survives this example?** The [filtered fixed-point count](../descent/FILTERED-MARK.md) and normalized area recover the same rational depth and discriminant difference on both sides of the cyclic extension.

**Project counterexample to a proposed descent estimate.** The [wild inertia reading](../descent/WILD-MARK.md) is unchanged under tame extensions and under passage from the rational field to the torsion fields. Its increase over the rational field is bounded by the absolute different. Could one control its change **between intermediate fields** by the change of their logarithmic root discriminants? Even cyclic extensions can defeat this proposal on the full quadratic scale, at every sufficiently large rank of the fixed mark. The field is allowed to vary. This does **not** disprove the desired estimate over $\mathbf Q$.

## Statement

Keep the original ranks $r_p$ and let $k_p$ be the extra depth of the mark $P=(-15/4,183/8)$ on $E:Y^2=X^3+576$. For a number field $F$ define
$$
 E_n(F)=\sum_{r_p=n}\log p\sum_{v\mid p}
                  \frac{[F_v:\mathbf Q_p]}{[F:\mathbf Q]}\,\kappa(F_v).
$$
Here $\kappa$ is the largest $a$ at which wild inertia fixes some $p^a$-division of $P$. The choice of such a division is allowed to depend on the place. We have $E_n(\mathbf Q)=E_n=\sum_{r_p=n}k_p\log p$. Set
$$
 M_n=\prod_{r_p=n}p^{1+k_p},\qquad
 W_n=\log M_n=W_n^{\rm in}+W_n^{\rm sp}\asymp n^2 ,
$$
partitioning the [first-rank mass](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth) according to inertia or splitting of $p$ in $K=\mathbf Q(\zeta_3)$. Write $\operatorname{rd}(F)=|\operatorname{disc}F|^{1/[F:\mathbf Q]}$ using **all** finite primes.

For every $n>1$ and integer $b\ge2$ there exist number fields $F\subset L$, depending on $n,b$, with $L/F$ cyclic of degree $M_n$ and
$$
 \boxed{\begin{aligned}
 E_n(L)-E_n(F)
      &= W_n^{\rm in}+\tfrac12 W_n^{\rm sp}\ge\tfrac12 W_n,\\
 0\le\log\frac{\operatorname{rd}(L)}{\operatorname{rd}(F)}
      &\ll_\varepsilon n^{-b+\varepsilon}.
 \end{aligned}} \tag{1}
$$
The upper bound is uniform in $b\ge2$ and tends to zero also at fixed $n>1$ as $b\to\infty$. For large $n$ the jump is comparable with $n^2$ regardless of how small or large $E_n$ is. There is no assertion that either absolute root discriminant is small.

## One more torsion level than the division requires

We first work with any positive integers $h_p$ at $r_p=n$. At each such prime abbreviate
$$
 h=h_p,\quad k=k_p,\quad j=k+h,\quad t=bj,\qquad
 B=\begin{cases}p&p\equiv1\bmod3,\\p^2&p\equiv2\bmod3.\end{cases}
$$
Set $D=\prod_{r_p=n}p^j$ and take
$$
       H=K(E[D^b]),\qquad L=H(Y),\qquad [D]Y=P .
$$
The extension $L/H$ is Galois with group contained in $E[D]$ by the action by translations since $H$ contains $E[D]$. Over $\mathbf Q$ the top field is also Galois, as all divisions are present. The empty product case gives the trivial extension.

At a place above $p$ pass to an unramified extension splitting the residue points. The local fields for $H,L$ after this extension are exactly $T_t,R_{h,t}=T_t(Z_h)$ of [the affine tower](DISCRIMINANT-TOWER.md#the-local-affine-tower). Indeed the $p$-part of the torsion has level $t$, whereas a $p^j$-division of the mark uses only $h=j-k$ divisions of its formal depth-one point, with all the other choices differing by torsion already present. Prime-to-$p$ divisions are unramified at $p$. We have used the two parameters of that calculation independently, with $h\le j\le t$.

Consequently the inertia of $L/H$ is exactly the subgroup $V_h$ of formal $p^h$-torsion, embedded in the $p$-primary translation group. The projection from the $D$-fiber to the $p^j$-fiber uses the multiplier $D/p^j$, a unit on this subgroup. At an inert prime $V_h=E[p^h]$. At a split prime it is one of the two cyclic CM summands, one for each place of $K$ over $p$. At a fixed place of $K$ this choice is independent of the place above it, since the CM action is defined over $K$ and the corresponding line is stable. These assertions also follow from [the inertia calculation in the global quotient](DISCRIMINANT-TOWER.md#the-global-inertia-quotient).

**Top reading.** At every completion $L_w$ above $p$,
$$
                              \kappa(L_w)=j.
$$
The lower bound is given by the global division. For the upper bound retain the same torsion level $t$ but take one more division, of level $j+1\le t$. The affine theorem now gives every pure translation in $V_{h+1}$ over that torsion field in inertia. A translation of order $p$ fixes all $p^j$-divisions and all other prime components by good reduction, so it fixes $L$. It has no fixed point on the level-$(j+1)$ fiber. This rules out even a wild-fixed point by [the inertia criterion](../descent/WILD-MARK.md#the-test-and-its-stability).

## The cyclic subextension

Choose a cyclic subgroup $C_p$ of order $p^h$ inside $V_h$, making one choice of the two places of $K$ in the split case. These groups belong to $\operatorname{Gal}(L/H)$ by the inertia computation and act in separate primary factors. Their product $C=\prod C_p$ is cyclic of order $\prod p^h$. Put $F=L^C$. The relative inertia at $w$ for $L/F$ is $C\cap V_h$ with $V_h$ taken at that place.

* At every inert place and the chosen side of a split prime, this intersection is $C_p$. An inertia lift of a generator translates $p^j$-divisions by a point of order $p^h$ and fixes the torsion of level $t$. Projecting to the level $k+1$ multiplies the translation by $p^{h-1}$, leaving a nonzero translation on that entire fiber. Hence $\kappa(F_v)=k$ by the inertia criterion, with the lower bound from rational divisibility.
* Above the other place of a split prime the intersection is trivial, since the two CM summands have zero intersection. The completion $L_w/F_v$ is unramified, giving $\kappa(F_v)=j$.

Each of the two places of $K$ at a split prime contributes exactly half the local degree weight after extension to $F$, by the local degree sum. This does not require $F/\mathbf Q$ to be normal. We have proved
$$
       E_n(L)-E_n(F)
         =\sum_{r_p=n,\ p\ {\rm inert}} h_p\log p
           +\frac12\sum_{r_p=n,\ p\ {\rm split}} h_p\log p . \tag{2}
$$
In particular the local bound $\kappa(L_w)-\kappa(F_v)\le v_p(e(L_w/F_v))$ is sharp even at inert primes and for any prescribed positive jump.

## Relative discriminant

At $p\mid D$, [the conductor sum, (12)](DISCRIMINANT-TOWER.md#computing-all-the-conductors) gives, in the normalization $v_p(p)=1$,
$$
 v_p(\mathfrak D_{L_w/H_u})=
    \frac{2(B^{2h}-1)}{(B^2-1)B^{t+h-1}}
    \le \frac{2}{1-B^{-2}} B^{-(t-h+1)}
    \le 3 B^{-b},
$$
since $t-h+1\ge(b-1)j+1\ge b$. By transitivity this also bounds the different for $L_w/F_v$. There is no relative ramification at good primes outside $D$ by finite étaleness. At 2 and 3 [the bad-place splitting proof](DISCRIMINANT-TOWER.md#the-global-inertia-quotient) supplies a local $D$-division of the mark already over $\mathbf Q_2$ or $\mathbf Q_3$. It remains valid after adjoining the higher torsion. Thus no additional relative cost occurs at these places either.

Taking the local degree weighted sum and applying the [inverse-degree bound](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank), using $B_p\ge p>n$, gives
$$
   \log\frac{\operatorname{rd}(L)}{\operatorname{rd}(F)}
       \le 3\sum_{r_p=n}\frac{\log p}{B_p^b}
       \le 3n^{1-b}\sum_{r_p=n}\frac{\log p}{B_p-1}
       \ll_\varepsilon n^{-b+\varepsilon}.
$$
Set $h_p=1+k_p$ in (2) to obtain (1). Taking larger $b$ makes even the individual normalized relative differents arbitrarily small without changing the jump.

## Two variations

**Galois over the rationals.** With $h_p=1+k_p$, choose the entire subgroup $E[M_n]$ instead of $C$. It is present by the inertia computation, using both orientations at every split prime. It is stable under conjugation over $\mathbf Q$ because conjugation acts on translations by the linear action on torsion. The two fields are now Galois over $\mathbf Q$. At every place above a rank prime the relative inertia contains an element of order $p^{h_p}$ translating in the formal direction. The jump is the full $W_n$ and the relative discriminant bound is unchanged. The relative group now has two cyclic factors of order $M_n$. Alternatively, to keep a cyclic relative group and obtain the numerical jump $W_n$ in (2), take $h_p=2(1+k_p)$ at split primes only and $h_p=1+k_p$ at inert primes. This changes the degree.

**A nested tower.** Use the cyclic construction successively at any strictly increasing sequence of ranks $n>1$. At each new rank take the compositum of both fields with the previous top field. That old field is unramified at every new rank prime by good reduction and disjointness of first ranks. Its base change to $F$ is still unramified there. The inertia groups of $L/F$ at these primes generate $C$, since each $C_p$ occurs. Hence the intersection of $L$ with the enlarged lower field is exactly $F$, preserving cyclic degree. The local readings are unchanged by unramified base change, and no new relative ramification occurs elsewhere. Thus (1) holds on each selected step of one nested tower. The intervening field enlargements can be expensive.

**Scope.** This construction rules out controlling changes of the wild inertia reading by a uniform small relative discriminant error over arbitrary intermediate fields. The [absolute comparison](../descent/WILD-MARK.md#a-global-bound-on-the-error-from-changing-fields) remains valid. Any use of intermediate fields for the height problem must account for the original action or additional information lost under restriction. No estimate here bounds the original excess $E_n(\mathbf Q)$.

**Finite group check.** Run `python3 scripts/check_wild_mark.py`. Given the CM actions, [the script](../../scripts/check_wild_mark.py) enumerates wild and full inertia orbits on 75,279 elements of formal disks, checks the two orientations in the cyclic argument and sums the character conductors in 48 examples. The realizations by number fields and the asymptotic bound use the mathematical argument.
