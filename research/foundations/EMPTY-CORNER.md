# Recovering the missing corner from two arrows

[Proposed object](ABSOLUTE-CANDIDATE.md) · [Scalar transfer theorem](../jets/ABELIAN-QUOTIENT.md) · [Obstruction on sections](../descent/QUOTIENT-DESCENT.md)

**Project derivation for review.** In the semiabelian model, delete the empty box, all its incident arrows, and the output quotients. Keep just a pair of prime directions with the two maps dropping one of them. The empty corner is forced by the universal property of a pushout. On the tangent groups, even after forgetting the module structure and prime labels, a torsion-free pushout recovers the good open of the rational integers, the dimension, both primes, both shortest block lengths and both one-shift multipliers.

This is a recognition theorem *within* the proposed class. We start from the two removal maps, which encode arithmetic information. We do not construct a canonical arithmetic base from unrelated local fibres.

## The group square

Use $G/B$ as in the [general transfer calculation](../jets/ABELIAN-QUOTIENT.md), with $B=\operatorname{Spec}R$, $R=\mathbf Z[1/N]$. For distinct good primes $p,q$, use the shortest boxes, $X_i=J_{d_i}G$ and $X_{pq}=J_{d_p,d_q}G$. Here $d_i$ is the shortest **input length**. Put $R_i=C_i(T_i)$, the monic recurrence read from the one-shift transfer, with values in the ordinary remaining box. Consider
$$
\begin{array}{ccc}
 X_{pq}&\xrightarrow{R_q}&X_p\\
 {\scriptstyle R_p}\downarrow&&\downarrow{\scriptstyle R_p}\\
 X_q&\xrightarrow{R_q}&G .
\end{array}                                                             \tag{1}
$$

**Claim.** This is a pushout in separated $B$-schemes, and also in separated commutative group schemes over $B$.

Take maps $f_p:X_p\to Y$, $f_q:X_q\to Y$ to a separated target agreeing on the upper left. Over the rationals, insert the $p$-box at the last $q$-index and put zero at every other index. Applying $R_q$ returns the $p$-box by monicity. Applying $R_p$ inserts its output into the last $q$-slot. Writing $e_i$ for insertion in a single box gives
$$
                 f_p=f_q e_q R_p,\qquad f_q=f_p e_p R_q .
$$
Thus $f_p e_p=f_q e_q$ is the unique generic factor. Over $B\setminus\{i\}$ the insertion $e_i$ is integral since the $i$-ghosts split. The two extensions agree on the overlap by flatness of $G$ and separatedness. They glue to $G\to Y$ since the two omitted fibres are disjoint. Its compositions agree with $f_p,f_q$ everywhere by the same argument on the smooth boxes. If the maps are homomorphisms then so is the factor. This proves the claim. It makes no claim about pushouts in all sheaves or nonseparated targets.

In particular, the maps to the empty box and the group there are recoverable up to unique compatible isomorphism. The same argument for more directions gives the colimit of the nonempty removal diagram with at least two primes. Any compatible comparison between diagrams induces a map of their recovered groups. This is the mechanism behind [automatic descent of comparisons](../jets/ABELIAN-QUOTIENT.md#two-directions-force-the-comparison).

## Forgetting the labels and the base ring

Now retain just the diagram of abstract **additive groups** of global Lie sections
$$
                M_p\xleftarrow{\ \alpha\ } M_{pq}
                           \xrightarrow{\ \beta\ } M_q .
$$
The subscripts are for the proof. In the reconstruction call the endpoints left and right. Compute
$$
 P=(M_p\oplus M_q)/\{(\alpha x,-\beta x)\},\qquad L'=P/P_{\rm tors}.
$$
Let $I_p,I_q$ be the two images in $L'$. With $L=\operatorname{Lie}(G)(B)$ and $h_i=v_i(C_i(0))$, the result is
$$
  \boxed{\quad L'\simeq L,\qquad I_p=p^{h_p}L,\qquad I_q=q^{h_q}L.\quad}     \tag{2}
$$
This is an integral statement. Tensoring with the rationals at the outset would discard the indices.

**Computation.** In weighted tangent coordinates write $E_i=R^{d_i+1}$. The derivative of removal on an axis has row $(i^j c_{i,j})_{j=0}^{d_i}=i^{h_i}b_i$, where $b_i$ has initial entry $\pm1$ by [the content calculation](../jets/ABELIAN-QUOTIENT.md#the-prime-hidden-in-the-tangent-lattice). Here removal is followed all the way down to the original group. The derivative into the dilatation alone has one fewer factor of $i$.

The single boxes have modules $E_i\otimes_R L$ and the double box has $E_p\otimes_R E_q\otimes_R L$. Indeed the generic ghost differential at $(j,k)$ has weight $p^j q^k$, which gives the integral lattice by checking at each prime, where at most one set of these weights is noninvertible. Split $E_i=R e_i'\oplus K_i$ by $b_i(e_i')=1$, $K_i=\ker b_i$.

* On the two chosen summands the relation is $(q^{h_q}x,-p^{h_p}x)$ for $x\in L$. Its cokernel is $L$ via $(y,z)\mapsto p^{h_p}y+q^{h_q}z$ by coprimality.
* The summands with just one kernel factor contribute $(K_p\otimes L)/q^{h_q}$ and $(K_q\otimes L)/p^{h_p}$. Both are torsion. The double kernel maps to zero.

Thus the intrinsic map $P\to L$ given by the sum of the two final removals has kernel exactly the torsion, proving (2). In particular
$$
 P_{\rm tors}\simeq
 (\mathbf Z/q^{h_q})^{g d_p}\oplus(\mathbf Z/p^{h_p})^{g d_q}.
$$
The torsion-free quotient is the pushout in torsion-free abelian groups. The ordinary additive pushout can have quite different size.

## What one can read without the labels

1. The dimension $g$ is the rational rank of $L'$. The inverted primes are exactly the primes $\ell$ with $\ell L'=L'$, since $L$ is free of positive rank over the localization $R$. This recovers $R$ inside $\mathbf Q$, including the primes omitted from the experiment but still present on the good open.
2. The **exponent** of $L'/I_p$ is $p^{h_p}$, which gives the left prime and the least one-shift multiplier. Its order is $p^{g h_p}$. Similarly on the right. The shortest input length on the left is $\operatorname{rank}_{\mathbf Q}M_p/g-1$, taking rank after tensoring with $\mathbf Q$.
3. The image of the tangent of the left dilatation under blowdown is recovered inside $L'$ as $pL'$, equivalently $I_p:p^{h_p-1}$. The simultaneous image for the pair is the intersection $pL'\cap qL'=pqL'$. Thus even when the singleton maps are singular on reduction, the diagram specifies the two lattices that count each prime once.

**Example.** For the [genus-two Jacobian](../jets/ABELIAN-QUOTIENT.md#a-surface-with-no-hidden-endomorphisms) at 5 and 11, the two endpoint ranks are 10 and 10. The double rank is 50. The free pushout has rank two, and its image quotients have exponents 25 and 121. The torsion discarded from $P$ is $(\mathbf Z/25)^8\oplus(\mathbf Z/121)^8$. The normalized joint lattice is $55L'$. The [integer test](../../scripts/check_abelian_quotient.py) presents the two arrows in the original bases and checks the relations with an explicit integral basis change. The [SageMath verification](../../scripts/verify_empty_corner.py) instead constructs the $20\times50$ relation matrix, computes its integral left kernel to obtain the missing arrows and takes Smith forms on both restrictions. It recovers elementary divisors $25,25$ and $121,121$, respectively, without putting either output map into the calculation.

**Further result.** The [algebraic constants on the schemes](INTRINSIC-TENSOR.md#which-information-restores-multiplication) supply information lost on passing to the underlying additive groups.

## Why this still leaves a field problem

For ordinary base change to a number field $K$, the same pushout proof gives $L\otimes_R\mathcal O_K[1/N]$. The calculation commutes with further base change, but as abstract additive groups one sees $g[K:\mathbf Q]$ in place of $g$. For two different quadratic fields, choosing an integral basis in each makes both additive diagrams copies of the rational diagram doubled. Even a fixed field degree does not recover multiplication in the integer ring. Thus (2) recovers the rational base in its specified class and detects exactly where forgetting scalars loses information in extensions.

With labelled scalar action retained, the [section obstruction descends through intermediate fields](../descent/QUOTIENT-DESCENT.md#exact-descent-across-a-tower). Recovering that action purely from some larger geometry and accounting for native ramified jets remain separate questions.
