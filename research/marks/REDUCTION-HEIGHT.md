# Can the reductions alone recognize a global mark?

**Yes, in the elliptic model.** At each good prime take just one point on a finite curve, extracted from the [integral extensions](../foundations/ABSOLUTE-CANDIDATE.md#definition-without-a-distinguished-rational-section). Forget the logarithms, the full local points and even the Mordell–Weil group. Make one change of lattice at each of these primes. The minimum height of a line in the resulting lattices stays bounded exactly when the extensions come from a single global mark. We may even minimize over **all algebraic lines**, of unbounded field degree.

This gives a choice of a global condition on our trial objects. It avoids testing membership in the global Kummer image. It has no input at bad places and uses no finiteness conjecture for Tate–Shafarevich groups. The test is asymptotic. We give both a version allowing errors and one requiring every reduction to agree.

**At a glance.** For $Y^2=X^3+576$ with $H=(12,48)$ compare the actual $2H$ with the system using $2H$ in the 2-division tower and zero in every odd tower. The latter extends through every intermediate field and has a genuine point over each completion. The fraction of primes where its reduction differs from the origin is [exactly one fifth in the limit](MIXED-DENSITY.md). That fraction is also the asymptotic cost of its cheapest line as a share of the total weight of the primes. For a genuine point this share tends to zero.

## What do we need to observe?

Let $A/S$ be an elliptic scheme on a nonempty open in the integer ring of a number field $F$. Take a trial system of extensions $G_\ell$ with their ends fixed, as in [the proposal](../foundations/ABSOLUTE-CANDIDATE.md). At $v\in S$ finite let $k_v$ be its residue field and $Nv=\#k_v$. Over $k_v$ the extensions determine
$$
                      R_v\in A(k_v)
$$
by the [finite field classification](../foundations/ABSOLUTE-CANDIDATE.md#why-the-local-test-cannot-suffice). For the $\ell$-part use just the fiber over 1 at level $\ell^{v_\ell(\# A(k_v))}$ if the exponent is positive. For $\ell$ different from the residue characteristic this is ordinary finite étale Frobenius data with its translation column. At the residue characteristic one can work with the finite flat group. The lemma below uses only the former at each fixed $\ell$, omitting places above $\ell$.

**Rigidity lemma.** If two trial systems on the same elliptic scheme give identical reductions outside a set of primes of density zero, they are uniquely isomorphic fixing the ends. More precisely, two distinct systems disagree on a set containing, up to finitely many exceptions, a nonempty Chebotarev set in a finite extension.

**Context.** Compare [Stoll, *Finite descent obstructions and rational points on curves*, Theorems 3.10 and 3.11](https://arxiv.org/pdf/math/0606465v3#page=11) for the profinite Selmer group and the completed Mordell–Weil group. Our inputs only require extensions over a good open. We give the argument explicitly to avoid imposing Selmer conditions at the omitted primes.

**Proof.** For a fixed $\ell$ the difference on the generic Tate modules gives a continuous cocycle $z:G_F\to T=T_\ell A$ for the action $\rho$. Choose a lift of the quotient generator in each extension to obtain this cocycle. A change of lift changes it by a coboundary. For $v\nmid\ell$ good the finite affine representation modulo $\ell^n$ is unramified. If the reductions agree, the difference has a split extension on the finite residue field, so
$$
            z(g)\in(\rho(g)-1)T+\ell^n T
$$
for a Frobenius element $g$. This is the condition that an affine map has a fixed point modulo $\ell^n$, hence a condition on a conjugacy class. If it fails anywhere, finite Chebotarev applied to the joint affine image gives the asserted positive density of disagreement.

If it never fails, compactness gives $z(g)\in(\rho(g)-1)T$ for every $g$. In particular $z$ vanishes on $\ker\rho$, so is a cocycle on the linear image. By [Serre's homothety theorem, as stated in the proof of Stoll's Lemma 3.1](https://arxiv.org/pdf/math/0606465v3#page=6), this image contains a scalar $a\ne1$. Write $z(a)=(a-1)t$ for $t\in T$. Comparing $z(ag)$ and $z(ga)$ gives
$$
       (a-1)z(g)=(g-1)z(a)=(a-1)(g-1)t.
$$
Cancel $a-1$ on the torsion-free lattice. This proves integral triviality even when $a-1$ is a nonunit. At every finite level the generic isomorphism gives a section of the finite flat torsor of isomorphisms fixing the ends. It extends over the normal base by finiteness. The compatible maps are unique on towers by the [torsion argument](../foundations/ABSOLUTE-CANDIDATE.md#what-finite-levels-determine), and induce the prismatic identifications by functoriality. Apply this at each $\ell$. $\square$

## A modification on the fixed arithmetic base

Choose a projective embedding $A\hookrightarrow\mathbf P^N_F$ extending over a good open, shrinking $S$ if necessary. Write $d=[F:\mathbf Q]$. Order the places in this open by norm. Let $I_j$ be the first $j$ places, and put
$$
       D_j=\frac1d\sum_{v\in I_j}\log Nv .
$$
The prime ideal theorem gives $D_j\to\infty$ and $D_{j+1}/D_j\to1$. A tie affects only boundedly many terms. For each $v\in I_j$ replace $\mathcal O_v^{N+1}$ by
$$
       M_v=\{x\in\mathcal O_v^{N+1}:x\bmod v\in k_v R_v\}.
$$
Here $k_v R_v$ denotes the line of homogeneous representatives, including the zero vector. This elementary modification has quotient dimension $N$ over $k_v$. Leave other lattices unchanged. Use the sup norm at infinity.

For $Y=[y]\in\mathbf P^N(\bar F)$ take any finite extension $K/F$ defining $y$. Let $h(Y)$ be its absolute logarithmic projective height. At $w\mid v$ normalize $y$ to have a unit coordinate and all coordinates integral at $w$, choose a primitive lift $r_v$ of $R_v$ and define
$$
 s_w(Y)=\min\{e(w/v),\ \min_{i<k}\operatorname{ord}_w(y_i r_{v,k}-y_k r_{v,i})\}.
$$
Use valuation one on a uniformizer and $+\infty$ at zero. The cap makes the result independent of the lift. Define
$$
 \begin{aligned}
 L_j(Y)&=\frac1{[K:\mathbf Q]}\sum_{v\in I_j}\sum_{w\mid v}
              (e(w/v)-s_w(Y))\log Nw,\\
 C_j(Y)&=h(Y)+L_j(Y),\qquad \mu_j=\inf_{Y\in\mathbf P^N(\bar F)} C_j(Y).
 \end{aligned} \tag{1}
$$
These expressions are unchanged on enlarging $K$ by the local degree formula. In particular even an auxiliary ramified field cannot lower the charge on an existing line. This is the height for the modified lattices. In a basis starting with $r_v$, the last $N$ coordinates now require divisibility by a uniformizer of $F_v$. The increase in log norm at $w$ is exactly the loss $e(w/v)-s_w$, in units of $\log Nw$ with the global normalization above. For $Y$ rational over $F$, the loss counts just the primes where $Y$ misses the prescribed reduction.

**Recognition by absolute heights.** The following are equivalent.

1. The trial system comes from a single point $Q\in A(F)$.
2. The sequence $\mu_j$ is bounded.
3. $\mu_j=o(D_j)$.

Moreover in this case for every sufficiently large $j$ the unique minimizing line is $Q$ and $\mu_j=h(Q)$ in the chosen embedding. No condition that the tested lines lie on the curve is used.

**Proof.** The key bound for any distinct algebraic lines $Y,Z$ is
$$
                       D_j\le C_j(Y)+C_j(Z)+\log 2 . \tag{2}
$$
Work in a common number field. At $w$ the minors of the locally normalized vectors have valuation at least $\min(s_w(Y),s_w(Z))$, by taking a basis starting with $r_v$. This is at least $s_w(Y)+s_w(Z)-e(w/v)$. The product formula applied to any one nonzero minor, bounding it at infinity by twice the product of the sup norms, gives (2).

A genuine $Q$ has cost $h(Q)$ for all $j$. Inequality (2) forces every other line to cost at least $D_j-h(Q)-\log 2$. This proves 1 implies 2 and the uniqueness statement. Clearly 2 implies 3. Conversely, take $Y_j$ within 1 of the infimum. Since $C_j$ is nondecreasing in $j$ on each line,
$$
   C_j(Y_j)+C_j(Y_{j+1})+\log2\le \mu_j+\mu_{j+1}+2+\log2=o(D_j).
$$
Thus $Y_j=Y_{j+1}$ eventually. Conjugates over $F$ have the same cost so (2) also forces the common line $Y$ to be $F$-rational. It agrees with $R_v$ outside a set of logarithmic weight $o(D_j)$. In particular it lies on the curve, since a nonvanishing defining polynomial can vanish on reduction at only finitely many places. The difference between the trial system and the one from $Y$ cannot contain a nonempty Chebotarev set of disagreements, by the prime counting form of Chebotarev and partial summation. Apply the rigidity lemma. $\square$

This criterion is independent of the embedding, the good open and any finite extension of the base **as a yes or no test**. Indeed the conclusion is exactly existence of a point, and [geometricity descends](../foundations/ABSOLUTE-CANDIDATE.md#morphisms-and-descent). Under extension one must use the pulled-back integral modifications for the invariance of (1) at a fixed set of places. Replacing those by first reductions at new places and reordering gives a fresh sequence with the same recognition theorem. No equality of the new finite minima is asserted.

The same proof of stabilization works with $\limsup \mu_j/D_j<1/2$. The resulting line can miss a positive fraction of the reductions. In fact [there is no positive universal tolerance](MIXED-DENSITY.md) for this version of the criterion. This is why the last step uses sublinear cost.

## If every reduction must match

There is another test using ordinary heights alone. Let $b_j$ be the minimum of $h(Y)$ over **ambient** $Y\in\mathbf P^N(F)$ agreeing with all $R_v$ for $v\in I_j$. Weak approximation gives a line and Northcott's theorem gives a minimum. The same two-line proof gives recognition if $\limsup b_j/D_j<1/2$. We can strengthen it to
$$
     \boxed{\qquad \text{geometric}\quad\Longleftrightarrow\quad
                    \limsup_{j\to\infty} b_j/D_j<2/3 .\qquad} \tag{3}
$$
The constant here is sufficient. We do not claim sharpness.

**A finite-set lemma.** If all but finitely many $R_v$ lie in the reductions of a fixed finite subscheme $Z\subset A$, the trial is geometric. Pass to a finite Galois extension $F'/F$ splitting the support of $Z$. Away from finitely many primes every reduction now equals one of the reductions of $P_1,\ldots,P_m\in A(F')$ in that support. This follows by spreading out the finite union of points after ignoring nilpotents. Form the adelic cocycle $z_i$ of the difference from $P_i$ for each $i$ and let $N_0$ be the kernel of the action on all torsion over $F'$. On $N_0$ these are homomorphisms into $\prod_\ell T_\ell A$.

If none vanishes identically on $N_0$, every kernel there has infinite index and Haar measure zero since a nonzero image is infinite. A single element of $N_0$ then has nonzero translations in all $m$ actions. Choose a finite level detecting all of them. Chebotarev produces infinitely many places with no match, a contradiction. So some $z_i$ factors through the linear adelic image. For each $\ell$ use a central scalar whose $\ell$-component differs from 1, again by Serre. The same cocycle identity as above shows that $z_{i,\ell}$ is a coboundary over $V_\ell=T_\ell A\otimes\mathbf Q_\ell$. The kernel on passing from $H^1(F',T_\ell A)$ to $H^1(F',V_\ell)$ consists of Kummer classes of rational $\ell$-power torsion by the exact sequence with quotient $A[\ell^\infty]$. These torsion points add to a single $F'$-rational torsion point, by finiteness. Thus the trial is geometric over $F'$, hence over $F$. This argument is related to [Stoll's finite-set theorem](https://arxiv.org/pdf/math/0606465v3#page=11).

**Proof of (3).** The forward implication is boundedness. For the converse choose minimizing points with a fixed tie rule. If they eventually stabilize, apply the rigidity lemma as before. Otherwise list the successive distinct choices $Y_i$, writing $n_i$ for the last index before the change from $Y_i$ to $Y_{i+1}$, and $B_i=D_{n_i}$. For some $0<c<2/3$ and all sufficiently large $i$,
$$
                     h(Y_i)=b_{n_{i-1}+1}\le c B_{i-1}
$$
since successive $D$ ratios tend to 1. If three consecutive choices are noncollinear, a nonzero three-row minor gives
$$
 B_i+B_{i+1}
 \le h(Y_i)+h(Y_{i+1})+h(Y_{i+2})+\log6
 \le \tfrac32 c(B_i+B_{i+1})+\log6 .
$$
Indeed the three lines agree modulo all places through $n_i$, forcing divisibility twice by each of these primes after row subtraction. The last two agree through $n_{i+1}$, forcing the remaining factors. The upper bound uses $B_{i-1}\le B_i\le B_{i+1}$. This is impossible for large $i$. Thus all late triples are collinear. Consecutive pairs are distinct, so the entire tail is on one fixed projective line over $F$. Every prescribed reduction is eventually represented on that line. Its intersection with the embedded elliptic curve is finite, and the intersections reduce correctly away from finitely many primes. The finite-set lemma finishes the proof. $\square$

The [Lean calculation](../../formal/ProjectiveGap.lean) checks the stabilization and collinearity deductions given the numerical inequalities, slow growth and incidence laws. The arithmetic inputs, including the determinant bounds, are separate.

## What this adds to the candidate

One can now specify the global condition with just finite-field readings and line heights on the ordinary arithmetic base. The integral extensions are essential to the converse. For arbitrary lists of residue points, changing one place never affects sublinear cost. For trial systems, the rigidity lemma precludes such a change. The modification in (1) is an auxiliary one on the ambient projective coordinates, distinct from the [rank-three Frobenius modification](../foundations/PRISMATIC-BASE.md) on the marked 1-motive.

Boundedness in (1) is **for one system at a time**. On replacing $Q$ by $[n]Q$, the eventual minimum is the projective height of that multiple, generally quadratic in $n$. We still need a comparison with the weight of the distinct boundary primes to bound [the excess](../orbits/FIXED-ORBIT.md).

## A definition from the generic action alone

There is a smaller starting object for this theorem. Keep a fixed elliptic curve $A/F$ with good reduction on $S$, and a single continuous action of $G_F$ in an exact sequence of free profinite modules
$$
  0\longrightarrow \widehat T A\longrightarrow \mathbb T
        \longrightarrow\widehat{\mathbf Z}\longrightarrow0,
  \qquad \widehat T A=\prod_\ell T_\ell A .
$$
The action on the quotient is trivial. Require the $\ell$-part to be unramified at $v\in S$ when $\ell$ differs from the residue characteristic. No assumption of a finite flat model or crystalline realization is needed here.

**Reading the point.** At $v$ of residue characteristic $p$ keep the action of arithmetic Frobenius on the factors with $\ell\ne p$. The class of the translation of a lift of 1 lies in
$$
             T_\ell A/(\operatorname{Frob}_v-1)T_\ell A
                      \simeq A(k_v)[\ell^\infty] .
$$
Indeed finite-field Kummer and Lang give the identification modulo every power of $\ell$ by evaluation on the procyclic generator. Take the inverse limit, using proper smooth reduction for the prime-to-$p$ torsion. Only primes dividing $\#A(k_v)$ matter. Use their sum for $R_v$, **omitting entirely** the places where $p\mid\# A(k_v)$.

These omitted places have density zero. Those with residue degree greater than one already have negligible weight by counting rational primes up to the square root of the cutoff. For degree one and $p\ge7$, Hasse's bound implies the omitted places have trace 1. Fix one auxiliary prime $\ell$. In the finite linear image modulo $\ell^a$, multiplication by scalar units in the image translates the trace-1 set to pairwise disjoint sets. The number of these scalars tends to infinity by Serre's theorem. Finite Chebotarev thus gives upper density zero, also for log weights by partial summation. This argument concerns primes of the number field, even when the original curve descends to a smaller field.

**Conclusion.** Use the retained places instead of $S$ in (1), or require exact agreement on them in (3). Both recognition theorems still hold for the generic action. The prime ideal asymptotics are unchanged. The rigidity argument only needs the finite unramified affine representations and density-one observations. In the finite-set lemma the omitted places upstairs still have density zero, since the number above each place is bounded and the sum of residue degrees is bounded by the relative degree. Thus they cannot exhaust a nonempty Chebotarev set. For descent from the splitting field, uniqueness of a geometric mark follows from Kummer injectivity and finite generation. A matching mark upstairs is therefore invariant, and a matching isomorphism on these representations is unique since $(T_\ell A)^{G_{F'}}=0$. It is Galois equivariant downstairs.

Consequently **passing the test forces the missing integral models**. The recovered point gives the division groups over $S$ and the [prismatic comparison](../foundations/PRISMATIC-BASE.md) at every good place, even at the omitted primes. For specified ends there is at most one such extension of the generic tower by the normality and finite-torsor argument. The same proof applied to a pushout and pullback identifies maps exactly as in [the integral definition](../foundations/ABSOLUTE-CANDIDATE.md#morphisms-and-descent). This recovers the comparisons attached to the point. It would not force arbitrary independently supplied local comparison maps to coincide with them.

**A finite certificate with a height hypothesis.** If a geometric mark is known to have $h(Q)\le B$, any prefix with $D_j>2B+\log2$ determines it uniquely among lines of height at most $B$ matching that prefix, by (2). This is a uniqueness bound within the given hypothesis. It cannot certify that the rest of an unknown action comes from the same point.

## The height problem on two disjoint sets of primes

**An unconditional separation on the fixed orbit.** In the plane model $E:Y^2=X^3+576$, take $P=2H$, $L=\hat h_E(P)$ and the [contact notation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). For an integer $n\ge2$ take
$$
 X_n=n^2\log^6(2n),\qquad
 \mathcal S_n=\{5\le q\le X_n:q\text{ prime},\ q\equiv1\bmod3,\ r_q>n\}.
$$
These primes see **no contacts at all** for the first $n$ multiples. One can select them from the finite readings without the rational point, simply by adding the reduced point at most $n$ times and rejecting every visit to the boundary group. For $1\le m\le n$ use these same primes in (1) with readings $[m]R_q$. Call the absolute minimum $a_{n,m}$, initially defined as an infimum.

For all sufficiently large $n$ the unique minimizers are the actual plane points of **all** $[m]P$ simultaneously. Define
$$
         U_n=\sum_{d\mid n}\mu_{\rm Mob}(d)\,a_{n,n/d},
         \qquad B_n^*=\sum_{r_q=n}\log q,
$$
where $\mu_{\rm Mob}$ is the Möbius function. Then for every $\epsilon>0$
$$
 \boxed{\begin{aligned}
      U_n-B_n^*&=E_n+O_\epsilon(n^\epsilon),\\
      U_n-\sum_{r_q=n,\ q>X_n}\log q&=E_n+O_\epsilon(n^{1+\epsilon}).
 \end{aligned}} \tag{4}
$$
The first comparison uses disjoint ranks. The second separates even the sizes of the primes. In particular the missing global inequality can be stated solely in terms of the Frobenius readings of the generic action. It asks whether the large distinct primes of exact rank $n$ pay at least $U_n-o(n^2)$. This involves neither a local logarithm nor a measured multiplicity on either side.

**Proof.** Apply the [split counting bound](../orbits/LAYER-BOUNDS.md#two-bounds-on-the-same-sum) with cap 1 and sum over $2\le r\le n$. The removed log weight among split primes is
$$
 \ll 1+\sqrt{X_n\log(2X_n)}\sum_{r\le n}\tau(r^2)
 \ll n\sqrt{X_n\log(2X_n)}\log^2(2n)
 \ll X_n/\sqrt{\log(2n)} .
$$
Rank one contributes a fixed amount. For the sum, $\tau(r^2)\le\tau_3(r)$ by $2a+1\le\binom{a+2}2$ at prime powers, and counting ordered triples of product at most $n$ gives the bound by two harmonic sums. Thus the retained weight is $(1/2+o(1))X_n$ by the prime number theorem in progressions. The plane embedding has hyperplane divisor equivalent to $3[O]$, so $h([m]P)=3Lm^2+O(1)$. The retained weight exceeds twice every one of these heights plus $\log 2$. Apply (2).

Now $U_n=3LJ_2(n)+O(\tau(n))$, where $J_2(n)=n^2\prod_{q\mid n}(1-q^{-2})$ with the product over primes. By the [ideal mass estimate](../ranks/IDEAL-MASS.md#the-exact-ideal-and-the-estimate) the total new weight $W_n$ equals this main term up to $O_\epsilon(n^\epsilon)$, summing over at most $\tau(n^2)$ ideals of norm at most $n^2$ and choosing the error exponent there small enough. Subtract $B_n^*=W_n-E_n$. Finally, at rank $n$ alone, the [split and inert counts](../orbits/LAYER-BOUNDS.md#two-bounds-on-the-same-sum) with cap 1 bound the distinct-prime weight through $X_n$ by
$$
   O\left(\tau(n^2)\sqrt{X_n\log(2X_n)}
                    +X_n\log(2X_n)/n\right)=O_\epsilon(n^{1+\epsilon}).
$$
This proves (4). It gives no bound on the **multiplicities** of the discarded primes.

**A finite certificate.** At $n=21$ even the smaller cutoff 10,000 works. There are 564 retained split primes. Their log product is about 4645.008, above the required 4311.459 for the largest of the 21 heights. The [Python certificate](../../scripts/check_disjoint.py) checks the modular readings, the strict inequality by exact integer products, and the resulting Möbius combination $U_{21}\approx1877.088$. The prime 181 is absent from the input. Evaluating the recovered point gives $v_{181}(X([21]P))=2$ and no earlier contact there. This verifies a missing layer on the other side of (4). It does not determine the multiplicities in the two [unfactored residuals](RANK-CERTIFICATES.md#finite-certificates).

### Decoding with incorrect readings

The certificate actually recovers all 21 triples of projective coordinates **before** comparing them to rational multiplication. Its decoder takes only the 564 primes and the 21 reduced points at each. We then negated all the readings at the first 12 primes. Each altered row still obeys the group law on the finite curve. The same decoder recovered the same 21 rational points without being told the locations or number of changes.

Here is the error bound. Use the prime product $M$ and primitive coordinates $[a:b:z]$ with $z>0$. Suppose all supplied readings are affine, with product $D$ of primes where the coordinates disagree, and put $B=\max(|a|,|b|,z)$. If
$$
                          2(BD)^2<M ,
$$
the line is the unique global minimum by (2), since its cost is $\log(BD)$. In particular any fraction of log weight strictly below $1/2$ can be corrupted in the asymptotic sets $\mathcal S_n$, uniformly for the first $n$ multiples, for sufficiently large $n$ depending on that fraction. This statement concerns alterations **after** selecting the sets. The modified lists need not themselves come from Galois actions.

To reconstruct $a/z$, combine the first coordinates to a single residue $r\bmod M$. The pair $(Da,Dz)$ belongs to the lattice $u\equiv rv\bmod M$, even at a corrupted place. Both entries are bounded by $B_0=\lfloor\sqrt{(M-1)/2}\rfloor$. Any two pairs in this box have determinant of absolute value at most $2B_0^2<M$, so have the same ratio if both denominators are nonzero.

Start Euclid on $(M,0),(r,1)$ and stop at the first pair whose remainder is at most $B_0$. It will have second coordinate of absolute value at most $B_0$ whenever a nonzero pair in the box exists. Indeed the previous and current pairs are a lattice basis, their first coordinates are nonnegative with the previous one greater than $B_0$, and their second coordinates have opposite signs or the previous one is zero. A nonzero combination with absolute second coordinate smaller than the current one must use the previous pair. Its coefficients must have the same sign or the current coefficient must be zero, forcing the first coordinate outside the box. This proves the claim. Cancel common factors **after** finding the pair. Repeat for $b/z$, clear denominators, and verify the costs from the actual disagreements. No factorization of the coordinate numerators is required.

In the altered sample $\log D\approx62.128$, so even the worst cost comparison needs only $4311.459+2\cdot62.128<4645.008$. The program checks this with integers. It uses the starting point solely to generate the finite sample and to check the decoded output against the rational group law. This is a controlled experiment on a known orbit.
