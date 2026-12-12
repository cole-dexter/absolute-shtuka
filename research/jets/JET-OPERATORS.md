# One comparison at several primes

**What is forced in our elliptic example?** Suppose we use arithmetic jets of $E:Y^2=X^3+576$, require an algebraic group map back to the curve, and want its values to vanish at least once at every chosen prime. We get a unique smallest operator up to sign and shifts, even allowing arbitrarily many more jet variables. Over the Eisenstein field it breaks into comparisons of consecutive ghosts. Over the rationals its divided logarithm is the classical arithmetic Laplacian. At exact rank $n$ the logarithm of its minimum norm differs from the logarithm of the radical by $o(1)$.

These are derivations for review under the stated hypotheses. They give a rigidity test for [our proposal](../foundations/ABSOLUTE-CANDIDATE.md). They do not imply that Alpöge uses jets, group maps or this norm. The lower bound comparing this norm with the global height is still missing.

**A metric-free test.** There is also an [exact arithmetic minimum](JET-TRANSFER.md#simultaneous-shifts-give-the-radical-exactly) for lifting the identity after Witt Frobenius shifts. It gives the radical exactly. The [smooth kernel](JET-TRANSFER.md#a-smooth-integral-recurrence) of the operators below underlies that construction.

## The rational classification

Let $S$ be a nonempty finite set of rational primes $p\ge5$. Work over $\mathbf Z[1/6]$ with the ordinary arithmetic jet $J_{\mathbf m}E$ in these primes, with $p$-typical direction of order $m_p$ **also at inert primes**. See [the Witt conventions and references](WITT-COMPARISON.md#established-inputs-and-conventions). Generic ghosts are independent points $P_{\mathbf i}$, $0\le i_p\le m_p$. Set
$$
     N_p^0=\#E(\mathbf F_p),\quad a_p=p+1-N_p^0,\qquad
     C_p(T)=T^2-a_pT+p.
$$
For $h_p\ge1$ let $D(\mathbf h)$ be obtained from $E$ by $h_p$ successive dilatations at the identity over $p$, for each $p\in S$. Only the identity is a center at each step. On flat sources the condition for a point to lift is congruence to the identity modulo $p^{h_p}$ at each prime.

**Theorem.** All group maps $J_{\mathbf m}E\to D(\mathbf h)$ are given on ghosts by $\sum_{\mathbf i}[f_{\mathbf i}]P_{\mathbf i}$ where $f=\sum f_{\mathbf i}T^{\mathbf i}$ has degrees at most $\mathbf m$ and
$$
       f\in G_{\mathbf h}\,\mathbf Z[T_p:p\in S],
       \qquad G_{\mathbf h}=\prod_{p\in S}p^{h_p-1}C_p(T_p).          \tag{1}
$$
Thus a nonzero map needs order at least two in every direction. In fact the group-map hypothesis follows from preserving the origin by rigidity. Even a normalized natural transformation on [the full infinite jet functor](JET-RIGIDITY.md#no-universal-projection-onto-the-fixed-locus) into the curve depends on only finitely many ghosts.

**Proof.** On the generic product of elliptic curves a homomorphism is the sum of its restrictions to the factors. The rational endomorphism ring is $\mathbf Z$, since conjugation fixes only the integers in $\mathbf Z[\zeta_3]$. The ghost maps are actual morphisms over the base, so every such polynomial gives a map into $E$, unique by flatness. It remains to test depth.

At $p$ the other ghost directions give independent copies, since their primes are units there. On each copy the successive ghosts on the special fiber are $P_0,\mathrm{Fr}_p P_0,\ldots$ with $\mathrm{Fr}_p$ the curve Frobenius. The initial projection is smooth and surjective there by étale coordinates. Hence the condition at depth one is vanishing as an endomorphism of the special elliptic curve on every copy. Frobenius satisfies $C_p$, and this is its minimal polynomial over $\mathbf Q$ by Hasse's bound and nonsquareness of $p$. Integer multiplication in characteristic $p$ is faithful as an action by morphisms. Monic division gives precisely divisibility by $C_p$ in the integer polynomial ring.

Now write $f=C_p g$. On a single copy the blocks
$$
       U_i=P_{i+2}-[a_p]P_{i+1}+[p]P_i
$$
are in the formal kernel on completed flat charts. Their divided logarithms are linearly independent modulo $p$ over $\mathbf F_p$. To see this, take the initial point $O$ and an étale parameter $z$ normalized by the invariant differential. In ordinary Witt coordinates of $z$ take $(0,x,0,\ldots)$ over the $p$-adic completion of $\mathbf Z_p[x]$. This lifts uniquely on the identity chart. Then $z(P_j)=p x^{p^{j-1}}$ for $j\ge1$, giving
$$
                \ell_E(U_i)/p\equiv x^{p^{i+1}}-a_p x^{p^i}\pmod p.
$$
The highest powers are distinct. Set all other copies equal to zero to test one slice at a time. Since formal multiplication by $p$ raises depth by one, the exact universal depth is $1+\min_{\mathbf i}v_p(g_{\mathbf i})$ for nonzero $g$. Sufficiency holds on the completed smooth charts by the logarithm, hence modulo every required power. Finally the distinct monic factors and the contents in (1) are pairwise coprime in the sense of unique factorization. Their product is necessary and sufficient.

**Established antecedent.** On the formal neighborhood of the identity, applying $\ell_E$ to $G_{\mathbf 1}$ and dividing by $R_S=\prod_{p\in S}p$ gives
$$
          \prod_{p\in S}(1-a_p\phi_p/p+\phi_p^2/p)\,\ell_E
$$
where $\phi_p$ shifts the ghost index. This is the formal expression for the multi-prime elliptic character of [Buium and Simanca, *Arithmetic Laplacians*, Theorem 3.7](https://arxiv.org/pdf/0805.0256#page=22). They also discuss the CM variant in their introduction. Our test classifies algebraic **elliptic-valued** maps with these integral target conditions. We make no priority claim for the character or a classification of arbitrary analytic characters.

## How the two fields fit together

Set $\mathcal O_K=\mathbf Z[\zeta_3]$. Over $\mathcal O_K[1/6]$ use relative jets at each $\mathfrak p\mid p\in S$ with residue size $b_{\mathfrak p}=N\mathfrak p$. Let $\psi_{\mathfrak p}\in\mathcal O_K$ be the [actual Frobenius lift](FROBENIUS-SHIFT.md#which-frobenius), so $(\psi_{\mathfrak p})=\mathfrak p$. At an inert prime it is $-p$. Write CM elements also for the corresponding endomorphisms.

Allow different positive depths $h_{\mathfrak p}$ at different places. With the same degree restrictions in their respective variables the relative analogue of (1) is
$$
  f\in G^K_{\mathbf h}\,\mathcal O_K[T_{\mathfrak p}],\qquad
  G^K_{\mathbf h}=
      \prod_{\mathfrak p}\psi_{\mathfrak p}^{h_{\mathfrak p}-1}
         (T_{\mathfrak p}-\psi_{\mathfrak p}).                         \tag{2}
$$
Indeed CM endomorphisms extend and specialize faithfully, as can also be seen on prime-to-$p$ torsion. Evaluate the polynomial at $\psi_{\mathfrak p}$ for depth one. For larger depths repeat the test above with $P_{i+1}-\psi_{\mathfrak p} P_i$. Its divided logarithm now reduces to $x^{b_{\mathfrak p}^i}$ since the multiplier of $\psi_{\mathfrak p}$ is divisible by $p$. This proves (2) by the same argument in the Euclidean ring $\mathcal O_K$.

**An integral change of jets.** Assign level $m_p$ to every place over $p$. There is a map from ordinary jets of levels $2m_p$, after base change, into those relative jets. On ghosts at a split prime take $P_{i+j}$ for the two indices $(i,j)$ and at an inert prime take $P_{2i}$ for the one index $i$. Apply these rules independently in the different directions.

To prove integrality, localize at one place and regard all other prime-to-$p$ directions as copies. On completed smooth charts lift the ordinary $p$-power Frobenius to a ring map $\sigma$ acting on the unramified coefficients by their Witt Frobenius. This uses formal smoothness with the twisted coefficient action. The curve is defined over the rational base, so the ordinary ghost congruences give $P_{a+1}\equiv\sigma P_a\bmod p^{a+1}$. For split primes the index $j$ of the other place is held fixed, and $a=i+j$ gives at least the required precision. For inert primes two applications give $P_{2i+2}\equiv\sigma^2 P_{2i}\bmod p^{2i+1}$, sufficient for the $b=p^2$ criterion. This constructs the relative jets on completion by [ghost inversion](WITT-COMPARISON.md#a-splitting-through-all-orders). To see algebraicity locally at a special point, choose affine opens containing each required chain of reductions. All ghosts of a chain lie in the corresponding open after shrinking the source. Extract the Witt components of its affine coordinates by the triangular formulas. Each division by a power of $p$ is regular in the local ring since it holds in the completion modulo that power. Flatness imposes the defining equations and uniqueness glues the result.

For $h_{\mathfrak p}=h_p$ the pullback of the generator in (2) is the generator in (1) up to sign. At split primes identify the two variables with $T_p$ and multiply the conjugate factors. At inert primes substitute $T_p^2$ and use $a_p=0$. In particular the relative generator can be chosen invariant under conjugation and descends. This is an equality for the generators. For example $T_p G_{\mathbf h}$ at an inert prime cannot be obtained by this substitution, which gives only even powers there. The integral jet spaces also differ. Even at a split prime a constant jet of order $2m_p$ goes to a constant jet of order $m_p$, forgetting modification levels.


## The minimum even at unbounded order

Use the complex norm of the differential in the product metric on the independent ghost factors, with the same invariant frame on each copy of $E$ and on the target. Thus $\|f\|^2=\sum |f_{\mathbf i}|^2$. This choice measures a universal operator. Restriction to one input is treated below.

Whenever the generator fits in the prescribed orders, the exact least norm of a nonzero map is
$$
 \boxed{\quad
 \lambda(\mathbf h)=\prod_{p\in S}p^{h_p-1}\sqrt{p^2+a_p^2+1},
 \qquad
 \lambda_K(\mathbf h)=\prod_{\mathfrak p} b_{\mathfrak p}^{(h_{\mathfrak p}-1)/2}
             \sqrt{b_{\mathfrak p}+1}.
 \quad}                                                              \tag{3}
$$
All minimizers are monomial shifts of the respective generator times a unit. Adding ghost directions of higher order cannot reduce either minimum.

**Euclidean argument.** Work one variable at a time. Regard the coefficients in the other variables as vectors in the lattice of their allowed multiples in a fixed finite degree box. Normalize its minimum to one. After a shift let $v_0,\ldots,v_s$ be the coefficients before multiplying by the next factor, with both ends nonzero. For $T-\psi$, the first and last rows alone have squared norms summing to at least $|\psi|^2+1$. Equality with $s>0$ forces $v_0=\psi v_1$ and $\|v_0\|=1$, impossible. Here the coefficient lattice is an $\mathcal O_K$-module.

For $T^2-aT+p$ the case $s=0$ gives the asserted factor directly. If $s>0$ let $j>0$ be the first nonzero index after zero. The rows $0,j,s+2$ are
$$
             p v_0,\quad p v_j+c v_0,\quad v_s,\qquad
             c=-a,\ 1,\ 0\quad\text{for }j=1,\ 2,\ >2 .
$$
The first two together cost at least $p^2+(p-|c|)^2$. Indeed $p^2 x^2+(p-|c|x)_+^2$ is increasing for $x=\|v_0\|\ge1$. The last costs at least one. This is strictly more than $p^2+a^2+1$ when $p>2\max(1,|a|)$, true for $p\ge17$ by Hasse and for $5,7,11$ by direct point counts.

At $13$ we have $a=-7$. Only $j=1$ needs more work. Suppose the total squared cost is at most $219$. Then $\|v_0\|\le\sqrt{219}/13<8/7$ and $\|v_1\|\le(\sqrt{50}+8)/13<7/6$. The first two rows already cost at least $205$. Row two, $13v_2+7v_1+v_0$ (extend by zero), has norm at least $7-8/7$ if $v_2=0$, and at least $13-7\cdot7/6-8/7$ otherwise. Both exceed $\sqrt{13}$. The last row is distinct and costs at least one more, a contradiction. Induct over the factors, including the scalar contents separately. This proves (3) and all equality cases.

## At exact rank

Return to [the fixed orbit](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank) of $P=(-15/4,183/8)$ and let $S$ be **any subset** of its primes of first rank $n$. Assign equal depths above each rational prime. Uniformly in the subset and the depths,
$$
 \log\lambda(\mathbf h),\ \log\lambda_K(\mathbf h)
     = \sum_{p\in S}h_p\log p + O_\epsilon(n^{-1+\epsilon})             \tag{4}
$$
where the error applies to each quantity separately. Indeed the logarithmic errors per split prime are $O(1/p)$ by Hasse, and per inert prime $O(1/p^2)$ since $a_p=0$. Sum using the [bound on $C_n$](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank). Thus changing fields as above changes the optimal norms by a factor tending to one.

For the full rank set let $W_n=\sum_{p\in S}(1+k_p)\log p$ and $E_n=\sum_{p\in S}k_p\log p$. Equation (3) gives
$$
       \log\frac{\lambda(\mathbf1+\mathbf k)}{\lambda(\mathbf1)}
        = E_n
        =\log\frac{\lambda_K(\mathbf1+\mathbf k)}{\lambda_K(\mathbf1)}.
$$
The [height calculation](../ranks/IDEAL-MASS.md) supplies the full weight $W_n$. The open bound is now exactly
$$
                     \log\lambda(\mathbf1)\ \ge\ W_n-o(n^2).
$$
This isolates what a norm argument must prove. Minimality by itself only yields the radical. The same statements for the empty subset use empty products equal to one.

## Restriction to a common mark

On the generic diagonal the primitive map is $[H]$ with $H=\prod_{p\in S}N_p^0$. Higher-depth generators multiply this by $\prod p^{h_p-1}$ up to sign. On the integral constant jets of the rational point $P$ the excess depth of the primitive map at $p$ is
$$
           v_p(\ell_E([H]P))-1=k_p+v_p(H).
$$
Indeed $[H]P$ reduces to zero there and $\ell_E$ is additive. The second term is a genuine contribution from the other factors. At the rank-two subset $11,131$ both contacts are simple but $H=12\cdot132$ gives an extra layer at $11$. At $163,181$ we have $H=189^2$, a unit at both. In either case the correction is known without computing further digits.

Even the size of $H$ admits a uniform comparison. For $n\ge2$,
$$
      |\log(H/R_S)|\ll_E
          \frac{\tau(n^2)}{\sqrt{\log(2n)}}+\frac{\log(2n)}{n}.        \tag{5}
$$
At inert primes sum $1/p$ up to $n^4$ using $3n\mid p+1$, and bound the tail by $W_n/n^4\ll n^{-2}$. At split primes the error is $O(1/\sqrt p)$ by Hasse. Group by an annihilator ideal $I$ of norm $J$. There are $O(X/J)$ candidates up to $X$ by the [lattice count](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank), and the [ideal mass bound](../ranks/IDEAL-MASS.md#the-exact-ideal-and-the-estimate) gives $\sum\log p=O_E(J)$. Thus the contribution up to $X$ is $O(\sqrt X/J)$ by dyadic summation, and the rest is $O_E(J/(\sqrt X\log(2n)))$ since $p\gg n$ by Hasse and $3n\mid N_p^0$. Set $X=J^2/\log(2n)$ and sum over at most $\tau(n^2)$ ideals. This proves (5), in particular an $O_\epsilon(n^\epsilon)$ error. No vanishing error is claimed here for arbitrary $n$.

The diagonal norm alone can even be zero for a nonzero operator, by multiplying (1) by $T_p-1$. With a nonzero diagonal it is at least $H$ at depth one since the remaining factor evaluates to an integer. Neither result bounds the extra divisibility at a **specific point** by the size of the operator. The [translated evaluation test](../heights/TRANSLATED-EVALUATIONS.md) studies that separate issue.

[Exact finite checks](../../scripts/check_jet_operators.py) include Frobenius factorization, ghost congruences under the change of fields, cancellation trials, and the cross-prime example. The unrestricted theorems above are paper arguments.
