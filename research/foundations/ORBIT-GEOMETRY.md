# From a finite projective orbit to the open group and its boundary

[Ordered tensor](ORDERED-TENSOR.md) · [Prime profiles](../descent/PRIME-PROFILE.md) · [Foundations](README.md)

**Project theorem for review.** Work in characteristic zero. Take a connected algebraic group $G$ of dimension $g\ge1$ with an element $P$ generating a Zariski dense cyclic subgroup. Such a group is commutative. Suppose given a projective equivariant compactification $G\subset X\subset\mathbf P^{d-1}$ of degree $\Delta$ spanning the ambient projective space. This means the action of $G$ on itself extends to an action on $X$. Translations need not act linearly in this embedding. Examples include an embedded abelian variety and the usual compactifications of split tori and the additive group. We assume the compactification in this statement, not a theorem about existence of such a model with a given degree.

The following construction uses no equations of $X$, no boundary and no specified law on the points. It uses a dimension and degree **bound** and an ordered list. Put
$$
 B\ge\max(d,2^g\Delta),\qquad
 L=1+B\sum_{c=1}^g B^c,\qquad Q_i=[i]P .
$$
Then the [single $(d+1)\times(L+1)\times(L+1)$ tensor](ORDERED-TENSOR.md) for $Q_0,\ldots,Q_L$ determines $X$, its open group $G$, the marked element and the group law up to simultaneous projective isomorphism. The same conclusion holds with upper bounds for $g,\Delta$ substituted throughout. The estimate is deliberately coarse. For a plane elliptic curve embedded by $3[O]$ the [five-point argument](ORDERED-TENSOR.md#five-points-on-a-plane-cubic) is far smaller.

The method is an elementary orbit zero estimate in the spirit of algebraic-group multiplicity estimates. We give details because it matters that the argument works for translations which **move the line bundle**.

## A bound on consecutive zeros

Write $H$ for the hyperplane line bundle on $X$. If an effective divisor in the numerical class of $aH$, $a\ge1$, does not contain $X$, then it contains at most
$$
                         \Delta\sum_{c=1}^g a^c                         \tag{1}
$$
consecutive members of the orbit. Use effective Cartier divisors and count the positions in any one run. Translations preserve numerical classes since they are in a connected family.

For the proof restrict to the open group. Denote the zero locus there by $Y$. Set $Y_j=\bigcap_{i=0}^j(Y-iP)$ with the reduced structure. Use degrees of closures in $X$. At each stage,
$$
        \sum_{V\text{ component of }Y_j}
             a^{-\operatorname{codim} V}\deg_H\overline V\ \le\ \Delta .
$$
Start with $X$ before imposing any divisor. If a component is contained in the next translated divisor its contribution is unchanged. Otherwise the intersection has codimension one in the component and the sum of degrees with multiplicities is $a$ times its degree, by numerical equivalence and intersection with the remaining hyperplanes. Forgetting multiplicities, boundary components and redundant subvarieties can only lower the total. This proves the inequality irrespective of the number of translates.

If $Y_j$ is nonempty then $Y_{j+1}=Y_j\cap(Y_j-P)$. As long as maximum dimension stays the same the number of top components drops strictly. Equality would give a permutation of those components by translation by $P$, and hence a proper nonempty component in $G$ invariant by a positive multiple of $P$. Every such multiple generates a dense subgroup by connectedness, so this is impossible. At top codimension $c$ there are at most $\Delta a^c$ components. Sum this bound over the possible codimensions to bound the number of nonempty stages, proving (1). Restricting to the open group matters here, as a boundary component can be periodic.

## Recovering a graph of translation

In the Segre projective space consider the graph $\Gamma$ of $T:x\mapsto x+P$ on $X$. It is an equivariant compactification with the same open group under the diagonal action. Its hyperplane class pulled back to $X$ is $H+T^*H$, numerically $2H$, so the degree is $2^g\Delta\le B$. The $L$ known pairs $(Q_i,Q_{i+1})$ are consecutive points there. For every homogeneous polynomial of degree $a\le B$ their vanishing implies vanishing on the entire graph. By (1) a nonzero restriction could have at most $B\sum_{c=1}^g B^c=L-1$ consecutive zeros. The extra pair in the definition of $L$ matters at equality. In the plane cubic bound the general procedure uses 37 pairs.

For clarity, an irreducible projective variety of degree $\delta$ is set-theoretically cut out by the homogeneous polynomials of degrees at most $\delta$ vanishing on it. Given an exterior point, project generically to dimension one more than that of the variety. Choose the centre disjoint from the variety and the point so the fibre of the point misses the variety. Such a fibre is a general linear subspace of codimension $g+1$ through the point, disjoint from a $g$-dimensional variety by projection from the point. The projection is finite on the variety since its pullback of the hyperplane bundle is ample. Its image is a hypersurface of degree at most $\delta$ by the projection formula. Pull back that equation. In codimension one use the original hypersurface, and when the variety is the whole space there is no exterior point.

Thus linear algebra on the pair samples in degrees through $B$ recovers $\Gamma$ with its reduced structure. Project to the two factors to get $X$ and $T$. The preceding degree argument applies even for a linearly degenerate graph. The original vectors span since (1) on $X$ excludes a hyperplane through the whole sample. Even a projective frame is available. After choosing $d$ independent columns, their $d$ coordinate hyperplanes cannot contain the whole remaining sample in their union by the degree-$d$ test and irreducibility.

## Recovering the open part and the addition law

With $Q_0$ and $T$ recovered, form the closed set
$$
       A=\overline{\{(Q_i,x,T^i x):i\ge0,\ x\in X\}}\subset X^3 .
$$
It is the closure of the graph of the action $G\times X\to X$. Indeed nonnegative multiples are Zariski dense in $G$. For instance the descending chain of closed tails stabilizes, and translation then preserves its limit in both directions. The action graph is closed over $G\times X$ since $X$ is separated. Thus the part of $A$ above $u\in G$ is precisely the graph of translation by $u$.

The converse is intrinsic. At any boundary point $u$, the fibre contains $(v,v+u)$ for every $v\in G$ by extending the translation by $v$ to $X$. All the second coordinates remain on the boundary. No automorphism of $X$ can send the dense open $G$ into this proper closed set. Consequently
$$
              G=\{u\in X: A_u\text{ is the graph of an automorphism of }X\}.
$$
The same graph now gives its law. This also proves uniqueness directly under projective comparison. A conjugacy of the translations preserving the marked origin recovers the whole group.

**Getting equations degree by degree.** The closure just used does not require further input points. For a candidate homogeneous equation of Segre degree $a\ge1$ on $X^3$, test it on
$$
           (Q_i,Q_j,Q_{i+j}),\qquad 0\le i,j\le \Delta\sum_{c=1}^g (2a)^c .
$$
All these points can now be generated by $T$. Fixing $j$, the pulled-back equation on $X$ uses $aH+a(T^j)^* H$, numerically $2aH$. Formula (1) gives vanishing for every first coordinate in $G$. Fix it and use (1) again for the second coordinate. This recovers each graded piece of the ideal of $A$. We do not infer a uniform stopping degree for the ideal of $A$ from the graph estimate. Nevertheless there is a stopping test on the promised inputs. Intersect the equations found through each degree, always imposing $X^3$ as ambient variety. Take the reduced projective zero set over the algebraic closure. **Stop as soon as it is irreducible of dimension $2g$.** It contains $A$, which is irreducible of exactly that dimension, so equality follows. Noetherianity ensures that the test eventually succeeds. In an effective algebraic number field one can in principle use polynomial ideal computations and absolute irreducibility tests. We give no practical complexity estimate.

One can then detect the open subgroup by the simpler condition that the fibre gives a bijection of geometric points. This is a constructible condition by elimination of quantifiers over algebraically closed fields. For a boundary point, the first coordinates in $G$ map to the boundary if the relation is single-valued. Those outside $G$ have dimension less than $g$ and a single-valued algebraic relation on them cannot cover $G$ by the fibre dimension theorem. Thus even set-theoretic bijectivity suffices. Over the detected open domain the graph is the graph of the actual group law by the original action argument.

## Descent, arrows and scope

A configuration fixed up to projectivity by Galois conjugation has a canonical model over the fixed field by choosing the first ordered projective frame lexicographically and normalizing it to the standard one. The resulting coordinates are fixed. All subsequent constructions commute with that descent and extension through intermediate fields. This yields a field-of-moduli statement for this **embedded** object. Different embeddings need not give equal tensors. The natural embedding by $3[O]$ removes this choice for elliptic curves.

If a homomorphism of marked groups is known to have graph closure of degree at most $D$ in the joint Segre embedding, that graph can likewise be recovered from $1+D\sum_{c=1}^g D^c$ paired orbit points. Its open graph is the source group and it has the corresponding equivariance via the homomorphism. A proposed graph must still be tested for being the graph of a marked homomorphism. The [elliptic criterion](../descent/MARKED-MAPS.md) avoids an a priori degree bound over number fields.

A dense mark is essential. For example, on a product with the second mark the identity, the orbit lies entirely in the first factor. The second factor can be changed without changing that orbit. The degree bound is also substantive. Our result concerns inputs of the stated origin. It does not supply arbitrary varieties with a dense group orbit, a canonical integral lattice, or a global contact bound.

[Finite tests of graph recovery](../../scripts/check_orbit_geometry.py)
