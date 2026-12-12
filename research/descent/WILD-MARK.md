# A wild inertia test for the mark

**Recovery after restriction.** [The ramification filtration](FILTERED-MARK.md) on a sufficiently high division set over the new field recovers the original rational depth exactly, even when the unfiltered inertia test changes.

**Project derivation.** In the [elliptic candidate](../foundations/ABSOLUTE-CANDIDATE.md#a-proposed-definition-in-the-cubic-example) one can detect the extra depth from the action on a set, without choosing an elliptic logarithm or coordinates on the cover. This test is unchanged by every tame extension. A wild extension can change it. We give a sharp estimate using the different and an exact correction if the original inertia action is retained.

## The test and its stability

Fix the rational orbit mark $P$ on $Y^2=X^3+576$, a prime $p\ge5$ and an algebraic closure of $\mathbf Q_p$. Let $X_j$ be the fiber over $1$ in the level-$p^j$ marked extension. It is the finite Galois set of $p^j$-division points of $P$. Include $X_0=\{P\}$. For a finite local extension $F/\mathbf Q_p$ let $I_F$ and $P_F^{\rm wild}$ denote inertia and wild inertia. Write
$$
 \kappa(F)=\sup\{j:X_j^{P_F^{\rm wild}}\ne\varnothing\}.
$$
Use $v(p)=1$, $e_F=e(F/\mathbf Q_p)$, $\delta_F=v(\mathfrak D_{F/\mathbf Q_p})$ and $B=p^f$ with $f=1$ at split primes, $f=2$ at inert primes in $\mathbf Q(\zeta_3)$. Then
$$
 \boxed{\begin{gathered}
 \kappa(\mathbf Q_p)=k_p,\qquad
 0\le\kappa(F)-k_p\le
       \min\{\lfloor\delta_F\rfloor,\lfloor v_p(e_F)/f\rfloor\},\\
 0\le\kappa(L)-\kappa(F)\le v_p(e(L/F))\qquad(L/F\text{ finite}).
 \end{gathered}} \tag{1}
$$
The first upper bound can be attained with both entries of the minimum equal, at every positive integer. No hypothesis of normality or bounded degree is needed.

**Changing the group.** For every $F$, the following are equivalent.
* Wild inertia fixes some point of $X_j$.
* Some $I_F$-orbit in $X_j$ has size prime to $p$.
* $I_F$ fixes some point of $X_j$, or equivalently $P\in[p^j] E(F^{\rm nr})$ for the maximal unramified extension.

Indeed, the orbit of a wild-fixed point factors through tame inertia, a pro-prime-to-$p$ group. For an orbit of size $b$ prime to $p$, the sum of its points is an $I_F$-fixed lift of $[b]P$ under $[p^j]$. Take an integer inverse of $b$ modulo $p^j$ and correct the resulting multiple by an integer multiple of $P$. This gives an $I_F$-fixed lift of $P$. The converse is immediate. The two fixed sets need not coincide.

**Absolute bound.** The [local divisibility calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) gives a rational $p^{k_p}$-division, hence the lower bound. Suppose $j>k_p$ and $I_F$ fixes a point. It is defined over a finite unramified extension $F'/F$. Apply the [local factor table](../division/DIVISION-ORDER.md#local-orders-and-their-factors) with $M=p^j$ after further unramified extension to split the residue disks. Every possible root field over the unramified base has normalized different at least $j-k_p$ and ramification index divisible by $B^{j-k_p}$. It lies inside the enlarged $F'$, whose absolute different valuation and ramification index are still $\delta_F,e_F$. Transitivity gives both bounds. This also proves finiteness and $\kappa(\mathbf Q_p)=k_p$.

For equality take the central root field of that table with $j=k_p+a$ over a sufficiently large finite unramified base. It has $e_F=B^a$, $\delta_F=a$ and contains a division point of level $j$. Thus $\kappa(F)=k_p+a$.

**Intermediate fields.** Inertia for $L$ is the intersection of $I_F$ with the absolute Galois group of $L$. It has index $e(L/F)$ in $I_F$, as follows by adjoining the maximal unramified extension of $F$. Take an $I_L$-fixed lift $Y$ of level $j$. Put $h=v_p(e(L/F))$. For $g\in P_F^{\rm wild}$ its procyclic subgroup has a $p$-power orbit on $Y$. To bound its size, use the full wild group first. Its orbit on $I_F/I_L$ has size dividing $e(L/F)$ since wild inertia is normal and all its orbits have equal size. Thus the cyclic orbit of $Y$ has size at most $p^h$, and $g^{p^h}Y=Y$.

The CM endomorphisms are defined over an unramified extension. Inertia therefore acts on the Tate module through the units of $\mathcal O\otimes\mathbf Z_p$ with $\mathcal O=\mathbf Z[\zeta_3]$, since this Tate module is free of rank one there. Its unit group modulo $p$ has order $(p-1)^2$ or $p^2-1$. Hence every wild element acts by a matrix $U\equiv 1\bmod p$. On $E[p^j]$ we have
$$
     0=g^{p^h}Y-Y=(1+U+\cdots+U^{p^h-1})(gY-Y).
$$
The sum is $p^h$ times an invertible integral matrix. Indeed factor it into sums of $p$ powers of $U^{p^i}$ for $0\le i<h$. Each such sum is $p$ times the identity modulo $p^2$ by binomial expansion and $p$ odd. Thus $[p^h]Y$ is fixed by every wild element. For $j>h$ this gives $\kappa(F)\ge j-h$. Restricting fixed points gives monotonicity. This proves (1) also through nonnormal intermediate fields.

## Reading all layers from permutation modules

For $I=I_{\mathbf Q_p}$ and $W=P_{\mathbf Q_p}^{\rm wild}$, let $\mathbf Z_p[X_j]$ be the free permutation module. Its augmentation $\epsilon$ sends every basis vector to 1. Write $s=\min(j,k_p)$ and $d=j-s$. Then
$$
 \boxed{\quad
 \epsilon(\mathbf Z_p[X_j]^W)=\epsilon(\mathbf Z_p[X_j]^I)=B^d\mathbf Z_p,
 \qquad
 \operatorname{rank}_{\mathbf Z_p}\mathbf Z_p[X_j]^I
        =(p^2/B)^j(s+1).\quad} \tag{2}
$$
Over the maximal unramified extension the factors in the table stay irreducible since each is totally ramified. Thus each of the $(p^2/B)^j$ disks contributes exactly $s+1$ inertia orbits. Their sizes are $B^d$ and $(B-1)B^{j-a}$ for $1\le a\le s$. Orbit sums are an integral basis of invariants. The gcd of the orbit sizes is $B^d$. Splitting an inertia orbit into wild orbits preserves the $p$-part of its size, since the quotient is pro-prime-to-$p$ and acts transitively on the wild orbits. This proves (2).

In particular the trace ideal at $p$ of the normalized division fiber in [the trace theorem](../division/DIVISION-ORDER.md#the-global-statements) has **$f$-th power** equal to the image of the augmentation in (2). At inert primes this power is essential. This calculation uses a single rational Galois action with the distinguished quotient in the candidate. It makes no choice of a rational division point. If one forgets that action and restricts to a splitting field at a finite level, all points at that level become fixed. Thus the original depth cannot be inferred from that restricted permutation action alone.

## A global bound on the error from changing fields

For a number field $F$ use the original rational first ranks $r_p$. At $w\mid p$ write $e_w$ and $f_w$ for ramification index and residue degree. Keep the same geometric marked extension and put
$$
 E_n(F)=\frac{1}{[F:\mathbf Q]}
     \sum_{r_p=n}\sum_{w\mid p} e_w f_w\,\kappa(F_w)\log p .
$$
Then
$$
 0\le E_n(F)-E_n\le
 \frac{1}{[F:\mathbf Q]}
 \sum_{r_p=n} v_p(|\operatorname{disc} F|)\log p . \tag{3}
$$
This follows by summing the different bound in (1) and the local norm formula. The upper bound is supported on just the primes of that rank. Moreover the left side is zero at tame places by (1), so all but finitely many ranks give equality for any fixed $F$. Even with **varying** $F=F_n$, the desired subquadratic estimate is equivalent over the two bases if the restricted logarithmic root discriminant on the right is $o(n^2)$. This gives a quantitative field comparison, with the increase through each intermediate step bounded by the weighted wild parts of the relative ramification indices in (1). It gives no absolute upper bound on $E_n$.

These are facts about our marked elliptic example. Interpreting wild inertia as the arithmetic comparison in a general absolute shtuka would require additional input. In particular there is no construction here of a Kodaira–Spencer class on a common arithmetic base.

## Which wild extensions actually change the test?

For **Galois** local extensions there is a stricter criterion. Write $K_0=\mathbf Q_p^{\rm nr}$, $k=k_p$. Subtract the prime-to-$p$ torsion lift of the reduction of $P$ and take the formal $p^k$-division given by the logarithm. Denote the resulting depth-one point by $P_0$. Put $V_a$ equal to the formal $p^a$-torsion, choose any formal solution $[p^a]Z_a=P_0$, and set
$$
            R_a=K_0(V_a,Z_a)\qquad(a\ge1).
$$
This field is independent of the chosen solution. By [the local affine theorem, (7)](../division/DISCRIMINANT-TOWER.md#the-local-affine-tower), its Galois group is
$$
   V_a\rtimes(\mathcal A/p^a)^\times ,
$$
where $\mathcal A$ is the completion of the CM integers on the formal factor, of residue cardinality $B$. The unramified base here can be handled by finite unramified extension throughout, since the displayed group is the inertia image.

**Criterion.** If $I_F\trianglelefteq I_{\mathbf Q_p}$, in particular if $F/\mathbf Q_p$ is Galois, then
$$
        \boxed{\qquad\kappa(F)\ge k+a
                \quad\Longleftrightarrow\quad R_a\subset F K_0 .\qquad} \tag{4}
$$
For arbitrary $F$ the right side suffices, and the left side forces the same containment for the normal closure in place of $F$.

**Proof.** The rational torsion lift can be divided by $p^{k+a}$ inside its own prime-to-$p$ group. Adding such a division to $Z_a$ gives a lift of $P$ at level $k+a$. This proves sufficiency since $F K_0=F^{\rm nr}$.

For necessity let $N=I_F$ be normal and suppose it fixes some level-$(k+a)$ lift. Work in the inertia image on that fiber, with the lift just constructed from $Z_a$ as origin. The [same affine theorem](../division/DISCRIMINANT-TOWER.md#the-local-affine-tower) with torsion level $k+a$ gives the entire group
$$
             V_a\rtimes(\mathcal A/p^{k+a})^\times.
$$
The remaining étale factor at a split prime is unramified. In particular a pure linear element acting by $-1$ on the formal factor belongs to this image. For each $(c,u)$ in the image of $N$, commuting with that element gives the pure translation by $-2c$ in the image of $N$, by normality. A nonzero translation fixes no lift. Thus $c=0$ since $p$ is odd. Equivalently the common fixed locus on the formal factor contains both a vector and its negative, forcing the translation part of every element of $N$ to vanish. [Lean](../../formal/WildMark.lean) checks this second argument and propagation through translations. So $N$ fixes the chosen origin. Normality then forces it to fix the entire orbit of that origin, which contains its translates by every element of $V_a$. It therefore fixes $Z_a$ and $V_a$, proving (4).

**Consequences.**

* If $F K_0/K_0$ is Galois and $\kappa(F)-k=a>0$, then
  $$
          (B-1)B^{2a-1}\mid e_F .
  $$
  Indeed this is the degree of $R_a/K_0$. The bound is attained by taking a finite splitting field for the $p^a$-division of $P_0$ with the formal torsion. Its compositum with $K_0$ is $R_a$, since the étale torsion is unramified. Then $R_{a+1}$ has too large a degree. Here one can use the global group law on the local elliptic curve to define the full finite splitting field of that point.
* If the inertia of the normal closure is nilpotent, $\kappa(F)=k$ **regardless of its discriminant**. Already $R_1$ has nonnilpotent group, since conjugation by $-1$ commuted with translations gives all translations, so they survive every term of the lower central series. A quotient of a nilpotent group cannot have this property.
* In particular for every finite number field $F$ with nilpotent normal closure group we have $E_n(F)=E_n$ at **every** rank. The same holds if only the local inertia groups of its normal closure at the primes in question are nilpotent. For example, it holds throughout the torsion fields $\mathbf Q(\zeta_3,E[M])$ for all $M$, since the CM quadratic field is unramified at $p\ge5$ and the remaining action is abelian. It fails in general for division of the mark itself.

**Point fields.** In the notation of [the division order](../division/DIVISION-ORDER.md), let $F$ be any completion at $p$ of $L_M$, or of its Galois closure, and $j=v_p(M)$. Then
$$
                    \kappa(F)=\max(k,j). \tag{5}
$$
There is a point at level $j$ in $F$. For the upper bound pass to the Galois closure and put $b=\max(k,j)+1$. The inertia image at level $b$ contains every pure translation by $V_{b-k}$. Choose a nonzero translation of order $p$. It fixes every point of level $j$ by $b>j$, and inertia fixes all prime-to-$p$ divisions by good reduction. It therefore fixes all $M$-divisions by Bézout. It belongs, as an action on the level-$b$ fiber, to the image of inertia over the Galois closure of the point field. It fixes no point of level $b$. The inertia criterion proves (5).

Thus for $M=M_n$ even the nonnormal point field yields $E_n(L_M)=\log M$. The increase is exactly $D_{\rm loc}(M_n)$, whereas the torsion field leaves the original reading unchanged. This is a test distinguishing two towers in our reconstruction. It still permits $E_n$ to be a positive fraction of the height.

**Sharpness through intermediate fields.** [The cyclic construction](../division/CYCLIC-JUMP.md) attains the upper bound in the second line of (1) even for inert primes. It shows that the absolute different in the first line cannot simply be replaced by a relative different in a tower. [The finite group check](../../scripts/check_wild_mark.py) enumerates the wild and full inertia orbits in small formal disks.
