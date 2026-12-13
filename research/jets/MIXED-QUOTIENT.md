# The common line as a quotient of simultaneous jets

[Minimum transfers](JET-TRANSFER.md) · [The differential test](../descent/FRAME-DESCENT.md) · [What finite tests miss](../descent/PROFINITE-FRAMES.md)

**Project derivation for review.** The transfers on the full integral jets determine a single one-dimensional group at order two. Its tangent line is the common line in the [mark substitution test](../descent/FRAME-DESCENT.md). We construct the group as a universal quotient without supplying a differential. Keeping only the separate prime fibres allows a comparison that changes the mark at 7 and fixes it at 113.

## What is intrinsic to the arrows?

Let $B$ be a good open in $\operatorname{Spec}\mathbf Z$ with 2 and 3 inverted and $E/B$ an elliptic scheme. Fix a nonempty finite set $S$ of primes in $B$. Use ordinary [simultaneous arithmetic jets](WITT-COMPARISON.md#established-inputs-and-conventions) of orders $m_p\ge2$ for $p\in S$. Write $X=J_{\mathbf m}E$ and $X^{(p)}$ for the same box with order one in direction $p$. Retain the [least-multiplier transfer](JET-TRANSFER.md#the-canonical-maps)
$$
                         s_p:X^{(p)}\longrightarrow X
$$
in each direction. Its rows act on each fixed choice of the other ghost indices. Near $p$ this is the single-prime construction on independent copies. Away from $p$ the $p$-ghosts split and the integer row operations on the remaining jet groups are morphisms. Generic agreement gives gluing by flatness. The minimum follows by restriction to a single slice at $p$. Uniqueness follows by testing each input and output slice separately, using injectivity of the last-pair operation on the classified maps.


**Quotient theorem.** Among homomorphisms from $X$ to separated commutative group schemes over $B$ annihilating every $s_p$, there is a universal one
$$
              X\xrightarrow{\ b_S\ } Q_{\mathbf m,S}
                   \ \simeq\ J_{\mathbf m-\mathbf 2}D_S .              \tag{1}
$$
Here $\mathbf 2$ is the constant order two and $D_S$ is the dilatation of $E$ at the identity in each of the fibres in $S$, once per prime. It is $E$ away from $S$. Starting with the order-two box gives $Q_{\mathbf 2,S}=D_S$.

The map $b_S$ is smooth and surjective. Its kernel is the sum, as faithfully flat sheaves, of the flat closures $K_p$ of the generic images of the $s_p$. Taking closures matters. On an ordinary special fibre the actual transfer image can miss components of the smooth kernel.

### Construction and proof

Let $a_p=p+1-\#E(\mathbf F_p)$, let $T_p$ shift the ghost index forward by one, and put $C_p(T)=T^2-a_pT+p$. In generic ghosts use the rows
$$
            (b_S P)_{\mathbf i}=
                \left(\prod_{p\in S} C_p(T_p)\right)P_{\mathbf i},
             \qquad 0\le i_p\le m_p-2 .                               \tag{2}
$$
All sums here use the group law. At a prime $p\in S$ split the other directions by their ghosts. The $p$-row is the [smooth integral recurrence](JET-TRANSFER.md#a-smooth-integral-recurrence) on each copy, taking values in $J_{m_p-2}D_p$. Its kernel is the flat closure of the generic transfer image. It is surjective since it is smooth with open subgroup image on each geometric fibre and the target fibres are connected. Indeed the generic target is a product of elliptic curves and the special target is an additive Witt group.

For every $q\ne p$ the $q$-row on copies of any commutative group $G$ is the map
$$
           G^{m_q+1}\longrightarrow G^{m_q-1},\qquad
           (x_i)\longmapsto(x_{i+2}-[a_q]x_{i+1}+[q]x_i)_i .
$$
Adjoining the first two inputs to the output is an integral change of coordinates, inverted by solving the recurrence successively. The row is therefore a split projection in these coordinates. Before applying the $p$-row, its kernel on $G=J_{m_p}E$ is smooth and flat. Generically it is exactly the $q$-transfer image because the first pair of that transfer is an isogeny on the two ghost inputs. This kernel is consequently $K_q$ locally. Outside $S$ all directions have this split description.

These constructions give (2) integrally with smooth surjective output. For the kernel, first perform the split projections in all directions other than $p$. Their coordinate changes commute since they use integer matrices on different indices. The discarded summands are the sum of the corresponding $K_q$. The remaining $p$-row has kernel a product of copies of the single $p$-kernel. The sections of the split projections preserve membership in that kernel since they are integer linear combinations. Hence every member lifts to $K_p$ in the original box. This proves the sum description locally everywhere on $B$ and thus as sheaves. In particular the quotient is independent of the order of elimination.

Any homomorphism to a separated group killing the transfers kills each $K_p$ by closedness of the zero section and schematic density of the generic fibre there. It descends uniquely along $b_S$ by faithfully flat descent. This proves the universal property. The construction uses the [known polynomial for the joint operator](JET-OPERATORS.md#the-rational-classification) to compute a quotient specified by the arrows alone.

## A line without choosing a parameter

Put $L=\operatorname{Lie}(E)$ and $R_S=\prod_{p\in S}p$. At order two we get
$$
 \boxed{\quad
 \operatorname{Lie}(X)\Big/\sum_{p\in S}d s_p\big(\operatorname{Lie}(X^{(p)})\big)
       \ \simeq\ \operatorname{Lie}(D_S)
       \ \xrightarrow{\ d(D_S\to E)\ }\ R_S L .
 \quad}                                                              \tag{3}
$$
The last arrow is an isomorphism onto the indicated image, by the local parameter $z/p$ at each centre. Division by $R_S$ identifies the quotient with $L$ over $B$. In particular the linearized arrows suffice to construct it.

For a direct check, the ghost differential at multi-index $\mathbf i$ is $\prod p^{i_p}$ times the component differential in Witt coordinates at the origin. Intrinsically, inside the generic product of copies of $L$, the image lattice is their direct sum with these factors. It suffices to check after localization at each prime, where only the corresponding direction is noninvertible. After factoring out the ghost weights, the single-direction columns and quotient row are
$$
          A_p=\begin{pmatrix}a_p&-p\\1&0\\0&1\end{pmatrix},
          \qquad b_p=(1,-a_p,p).
$$
Indeed $s_2$ has ghosts $([a_p]P_0-P_1,[p]P_0,[p]P_1)$. The columns of $A_p$ with the first standard basis vector form an integral basis, with $b_p A_p=0$. In the box each directional image uses those two columns in its own factor and every column in the other factors. In the tensor product basis they span every summand except one. The remaining row is $\bigotimes b_p$, exactly the derivative of (2) after division by $R_S$. This proves (3) with actual differentials even when special-fibre images on points are incomplete.

There are canonical transitions. To remove a prime $q$ from $S$, use the row $C_q(T_q)$ on $X$ keeping the other ghosts. For order two in every direction it descends to the blowdown $D_S\to D_{S\setminus\{q\}}$. Indeed the row is an integral combination of truncations and shifts, and the two composites agree generically by (2). Its differential on the normalized lines is multiplication by $q$. Removing several primes commutes. For ordinary base change of this diagram to a ring of integers the image at a place $w\mid p$ has exponent $e(w/p)$, so the construction respects intermediate fields. Replacing the jets by native ramified Witt vectors is a [different comparison](JET-TRANSFER.md#the-comparison-through-intermediate-fields).

## Which comparisons force a common scalar?

**Stronger result.** [Two directions already force the comparison](ABELIAN-QUOTIENT.md#two-directions-force-the-comparison) from commutation with prime removal between nonempty boxes. The [Lean proof](../../formal/TransferQuotient.lean) verifies the additive calculation. The higher-dimensional argument uses two open sets where different ghost projections split.

At $p\in S$ the mixed output group $D_S$ restricts to $D_p$. In the other ghost directions retain only the copy with index two in each of them, setting the other inputs to zero. The coefficient of this copy in the mixed recurrence is one. Thus the single-prime output is literally a restriction of the joint output. The two normalizations of the Lie line by $p$ and $R_S$ differ by an invertible factor there, which cancels on endomorphisms.

For the fixed curve over $B=\operatorname{Spec}\mathbf Z[1/6]$ we obtain the following hierarchy.

1. **Integral tangent comparisons.** An automorphism of the simultaneous tangent diagram preserving the transfer images induces multiplication by a single $u\in\mathbf Z[1/6]^\times$ on (3). If it induces the prescribed local output derivatives modulo $p^{N_p}$, they must be the reductions of this same $u$. Every such $u$ acts on the whole tangent diagram by scalar multiplication. Thus a prescribed list of **output derivatives** extends in this sense exactly under the [common-line condition](../descent/FRAME-DESCENT.md#the-proposed-compatibility). There is no claim that arbitrary specified maps on all inputs extend.

2. **Formal group comparisons.** The same scalars are exactly the automorphisms of the completion of $D_S$ at its identity over $B$. In characteristic zero a one-dimensional commutative formal group logarithm makes every endomorphism linear, so the derivative determines it by torsion-freeness. Conversely integer multiplication by 2 and 3 has invertible linear coefficient over $B$, giving the inverse series integrally. Such scalars act on the formal source groups too. An automorphism of the formal source preserving the formal kernel of (2) descends because (2) admits a formal section. In normalized coordinates its derivative in the all-zero slot is one by (3), so set the other coordinates to zero and invert the resulting series.
3. **Algebraic group comparisons.** An automorphism of the quotient as an algebraic group scheme already acts by $+1$ or $-1$ because its generic fibre is $E/\mathbf Q$, whose rational endomorphisms are the integers. Both signs extend and generic agreement suffices by flatness. Imposing an isomorphism on every original jet compatible with both shifts down to the identity on $E$ is stronger still. It fixes all ghosts, hence is the identity by generic agreement.

There is also a quantifier to keep track of. If the comparisons in (3) commute with removal of directions, then $q u_S=q u_{S\setminus\{q\}}$ on the normalized line. Cancellation forces the **same** unit on all boxes of a compatible system. Existence separately for every finite list permits varying units, and [that difference survives all finite precision tests](../descent/PROFINITE-FRAMES.md).

## A counterexample on the separate fibres

Consider instead the following weaker data at every $p\in S$. Keep the special fibre of every simultaneous box, its truncations, shifts, directional minimum transfers and recurrence outputs. As in the [local test](../descent/WITT-FRAMES.md#the-objects-and-the-equivalence-test), also keep the additive recurrence targets in the $p$-direction with their lifts modulo $p^N$ and shifts, for arbitrary $N$. There is no integral diagram away from these fibres tying the comparisons together.

On the original cubic at 7 use the identity on the base and multiplication by 22 on the vertical Witt groups. At every other prime use the identity everywhere. At 7 the [characters vanish in all orders](../descent/FRAME-DESCENT.md#why-the-substitution-at-7-works-locally), so this is an automorphism of the local extension preserving its recurrence and reduced transfers, with $[22]$ on the lifted targets. It carries the mark $P$ to $[22]P$ since its reduction has order three.

This also works on **every simultaneous box** with the stated weaker data. In each $p$-fibre the other directions are split products indexed by their ghosts. Act on every copy by the same local map. The other shifts are projections and the other transfer and recurrence rows are integer group operations, so all commute. The mixed recurrence is their composite and (2) gives the induced map on its output. Constant marks are diagonal in the other ghosts. The construction commutes with restricting boxes and extending the residue fields.

Yet the [certificate at 113](../descent/FRAME-DESCENT.md#one-more-prime-for-any-desired-precision) shows that the substitution fails the integral tangent test, already at order two and precision three at 7 and order and precision one at 113. In applying the latter local test to (3), we use the length-one recurrence output from the order-two source. The obstruction concerns extension of the local comparisons over the **whole good open**. On a base localized only at the tested primes, arbitrary local unit residues can be interpolated by the Chinese remainder theorem.

Thus the simultaneous transfer arrows give the line, and integral morphisms of the arrows force the unit condition. The list of closed fibres with all these operations does not force its morphisms to be integral on that base. Which category to use is still a choice in our reconstruction.


**Further test.** If a quotient scalar must lift to the formal jet source over the identity on $E$, the [formal calculation](FORMAL-SCALARS.md) gives sharp extra congruences. The [integer checks](../../scripts/check_mixed_quotient.py) recover the quotient rows from the ghost polynomial and the kernel basis independently from the transfer. At $5,7,11,37$ with all orders two, the tangent module has rank 81 and the transfer images span a direct summand of rank 80. The script also checks unequal orders, including the orders $(2,3)$ at $163,181$, and the two scalar thresholds through order twelve at eight primes.
