# One cyclic defect, all exterior degrees and tensor tests

[The two rules](../foundations/DERIVATION-BASE.md) · [Field extension](../foundations/FIELD-DERIVATIONS.md) · [The Euler length](../deformation/EULER-LENGTH.md) · [Rational height argument](LOG-HEIGHT.md)

**Conditional project derivation for review.** This proves the forward implication of the [arithmetic realization criterion](../foundations/DERIVATION-BASE.md#a-criterion-for-the-global-inequality). It also extends the implications to bounded-degree points and certain tensor constructions. Compare [OpenAI, *Vojta's conjecture and strong Bombieri–Lang*, Theorem 11.2 and §11.3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5816-L6107). The determinant and coefficient-one phenomenon are in that paper. We use the scalar differential representation and its kernel lattice. We assume the realization property for every height scale and ultrafilter. The [reverse implication](../heights/SHORT-TANGENTS.md) uses additional geometric theorems.

## Statement

Let $(X,D)$ be a smooth geometrically integral projective pair with reduced strict normal crossings boundary over a fixed number field $K$, and $A$ very ample. Write $B=\Omega_X^1(\log D)$, $n=\dim X>0$. Fix a degree bound $b$ and $\eta>0$. Use good models outside a fixed finite set including the primes ramified in $K$ and all $p\le b[K:\mathbf Q]$. At $x\in X\setminus D$, $F_x=K(x)$ with $[F_x:K]\le b$, use the local lattices over $R=\mathcal O_{F_{x,w}}$
$$
       C_w=x^*B^0,\qquad
       K_w=\ker(C_w\xrightarrow{j_w} L_R),
       \qquad \lambda_w=\operatorname{length}_R C_w/K_w,
                                                                    \tag{1}
$$
where $j_w$ evaluates logarithmic differentials on the trait with the trivial log structure on the arithmetic base, as in [the local module calculation](../deformation/EULER-LENGTH.md#the-arithmetic-target). In (1) $K_w$ denotes a lattice, not a completion of the ground field. Good places of $F_x$ are tame and $L_R$ is cyclic, isomorphic to $R/pR$ via $d\log p\mapsto1$. The quotient in (1) is cyclic even if many boundary components meet at $w$.

Let $\mathcal P$ be the identity, a fixed tensor, symmetric or exterior power, or a finite composition or direct sum of these functors. Use their ordinary integral lattices. For any positive-dimensional plane $W\subset\mathcal P(B_x)$ defined over a finite extension $L/F_x$, write
$$
  \begin{split}
  W_u^0&=W_{L_u}\cap\mathcal P(C_w\otimes_R R_u),\\
  W_u^-&=W_{L_u}\cap\mathcal P(K_w\otimes_R R_u),\\
  \mathcal E_{\mathcal P}(x,W)&=\frac1{[L:\mathbf Q]}
     \sum_{u\mid w,\ w\ \mathrm{good}}
         \operatorname{length}_{R_u}(W_u^0/W_u^-)\log Nu .
  \end{split}                                                        \tag{2}
$$
Here $R_u$ is the local integer ring and $Nu$ the residue cardinality. These intersections commute with finite extension by flatness, or by taking the kernel of projection to the quotient vector space. Lengths scale by the ramification index. The local degree formula proves independence of the defining field. By [injectivity of the local comparison in a tower](../deformation/EULER-LENGTH.md#exact-compatibility-through-intermediate-fields), for a fixed mark (1) itself base changes in arbitrary towers even after wild ramification.

We obtain a proper closed subset of $X$ outside which, **uniformly in the plane and its defining extension**,
$$
             h_{\det W}(x,W)\le
                         \mathcal E_{\mathcal P}(x,W)+\eta h_A(x)+O(1).
                                                                    \tag{3}
$$
The height is that of the determinant of the tautological subbundle on the corresponding Grassmannian, with its indicated sign. We take a fixed functor before choosing the exceptional set.

## From scalar readings to a basis

It suffices to prove the estimate with $o(H_i)$ for generic sequences of bounded-degree $x_i$ with $H_i=h_A(x_i)\to\infty$. Indeed the planes at bounded base heights have a common upper bound for their tautological height by relative ampleness of the dual determinant, or by the height formula over the finitely many base points. If (3) fails, enumerate fixed proper closed subsets and choose points avoiding the increasing unions with excess tending to infinity. Take any nonprincipal ultrafilter. There are only finitely many possible ranks for $W$.

In the [field of bounded-degree sequences](../foundations/FIELD-DERIVATIONS.md#which-field-is-the-algebraic-closure), $x=[x_i]$ induces an embedding of $K(X)$ by genericity. Choose a separating transcendence basis $t_1,\ldots,t_n$ over $K$. These values are algebraically independent over $\mathbf Q$. The determinant
$$
                          \det(d_j t_a)_{1\le a,j\le n}
$$
is nonzero in the symmetric algebra after extension to $\bar F$. Injectivity preserves this nonvanishing. The first $n$ realized variations give tangent vectors $v_1,\ldots,v_n$ at $x_i$, over $F_{x_i}$, forming a basis on a set in the inner ultrafilter. Indeed the algebraic derivatives extend by the rational minimal equations, so their representatives lie in $F_{x_i}$.

Only finitely many functions are needed, namely coordinate generators on a finite log atlas, log parameters and the indicated independent functions. All equality, independence and size tests for them hold together at some common outer index. Fix it. The [archimedean and finite estimates](../foundations/FIELD-DERIVATIONS.md#the-same-table-at-all-places-above-a-prime) give, exactly as with ordinary coordinates there,
$$
     \max_{\sigma,j}\|v_j\|_\sigma\le\exp(o(H_i)),\qquad
              v_j\in K_w^\vee \quad(w\ \mathrm{good}).                  \tag{4}
$$
For the second assertion, $p v_j$ evaluated on $C_w$ reduces modulo $p$ to a scalar times $j_w$. Its evaluation on $K_w$ therefore lies in $pR$. This uses the **same scalar on all coordinates**. At any further fixed exceptional primes arising in the construction, the [fixed-prime divisibility](../foundations/FIELD-DERIVATIONS.md#fixed-primes) gives even integrality for the original metric lattices. The archimedean estimate uses compact chart portions at every embedding. All local assertions about good primes at one index are simultaneous. A test separately for each fixed standard prime would be insufficient.

## Evaluating the plane

Let $r=\operatorname{rank} \mathcal P(B)$. The duals $v_j$ define an isomorphism from $B_{x_i}$ to the coordinate vector space by evaluation. Apply $\mathcal P$ to this map and take its coordinate functionals. They are a basis of the dual of $\mathcal P(B_{x_i})$. They are integral on $\mathcal P(K_w)$ and bounded at omitted primes in the fixed metrics. At infinity all norms are $\le\exp(o(H_i))$ by fixed polynomial degree. This uses the integral monomial coordinates on symmetric powers, avoiding a division by factorials.

Let $l=\dim W$. Of the $\binom rl$ minors of size $l$ on $W$, at least one is nonzero. At this index choose one such minor and apply it to any generator $q$ of $\det W$ over the defining field. The nonzero value is an algebraic number. At $u\mid w$ the norm of this evaluation on a primitive generator of $\det W_u^0$ is at most
$$
                 |\pi_u|_u^{-\operatorname{length}(W_u^0/W_u^-)}
$$
by integrality on $\det W_u^-$ and the elementary divisors of the inclusion. At omitted primes it is bounded, at infinity bounded by $\exp(o(H_i))$. All constants are uniform in the extension defining $W$, since the fixed bundle metrics and polynomial evaluations have these bounds after scalar extension.

Use the product formula on the nonzero evaluation, with the usual extensions of rational absolute values and local degree weights. Since
$$
                h_{\det W}=-\sum_u n_u\log\|q\|_u+O(1),\qquad
                -n_u\log|\pi_u|_u=\log Nu/[L:\mathbf Q]
$$
at finite $u$, (2) gives the promised upper bound with $o(H_i)$. This proves (3). We did not need the planes themselves to have bounded degree or a coherent choice of them across the sequence.

## The coefficient of the different

For the identity functor, the quotient of $W_u^0$ in (2) is its image under $j_w$ after extension. Its length is at most the extended length $\lambda_w$. On the full plane $B_x$ equality holds. Off the boundary only ordinary differentials occur and they have length the different exponent $\delta_w$. At a contact the target has length $\delta_w+1$. Thus
$$
        \frac{\sum_{w\ \mathrm{good}}\lambda_w\log Nw}{[F_x:\mathbf Q]}
                 \le N^{(1)}(D,x)+
                           \frac{\log|\operatorname{disc} F_x|}{[F_x:\mathbf Q]} .
$$
Taking $\det B=K_X+D$ in (3) gives the qualitative truncated inequality for bounded-degree points with **coefficient one** on the normalized log discriminant. Taking $F_x=K=\mathbf Q$ proves the rational implication in the criterion. For the rational line the proper exceptional set is finite, so can be absorbed in the constant. Neither the last exceptional height nor the exceptional locus is computed by this argument.

For a full tensor power of degree $m\ge1$ the local length is $m n^{m-1}\lambda_w$. For the full exterior power it is $\binom{n-1}{m-1}\lambda_w$. Indeed choose an elementary-divisor basis in which a single basis vector is multiplied by $\pi^{\lambda_w}$ in $K_w$. Count occurrences in the tensor words or the exterior basis. For a proper subspace the intersections in (2) can be distinctly cheaper. For example at a crossing with residue $(1,2)$, $2\,d\log x-d\log y$ costs zero. Every tensor power of that line still costs zero. The ambient bound would miss all these cancellations.

The arithmetic content of (3) lies in realizing (4) globally. The determinant argument alone gives no proof that such vectors exist. The [geometric inputs](PLANAR-INPUT.md#what-we-import), the [conditional rational argument](LOG-HEIGHT.md), and the [short tangent implication](SHORT-TANGENTS.md) specify our current route to that assertion.

[Image and minor checks for tensor subspaces](../../scripts/check_differential_height.py)
