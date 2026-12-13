# Reconstructing the comparison from tensor isomorphisms

[Ordinary maps in a field tower](TAME-RECONSTRUCTION.md) · [Linear classification](STRATIFICATIONS.md) · [What forgetting the fibre loses](../descent/WILD-FORGETTING.md) · [Extra comparisons at infinity](INFINITE-TRANSPORT.md)

**Project theorem for review.** There are two ways to recover the same finite arithmetic comparison. The first uses just multiplication and inclusions of integral ideals with their ordinary modules. The second uses all finite free stratifications over a local integer ring with the functor forgetting the transport. We give explicit proofs, so no neutral Tannakian hypothesis on these integral categories is needed. Keeping a fibre functor is essential. In particular the [unframed local tensor category](../descent/WILD-FORGETTING.md) can forget wild ramification.

## The tensor operation on ideals

Let $A$ be a number ring $\mathcal O_K$ or a finite local integer ring with fraction field $K$ of characteristic zero. Consider the partially ordered set of nonzero integral ideals with inclusion arrows and product. It has the symmetric monoidal functor
$$
           \omega:I\longmapsto I\quad\text{as an }A\text{-module},
           \qquad I\otimes_A J\simeq IJ
$$
by multiplication, taking the unit ideal to $A$. All ideals here are invertible. For a test ring $C$ with a nilpotent ideal $N$ take the two maps $s,t:A\to C$ equal modulo $N$, over $\mathbf Z_p$ in the local version. Ask for an isomorphism of tensor functors
$$
                     \eta:t^*\omega\longrightarrow s^*\omega
                              \quad\text{equal to identity modulo }N.
$$
**Claim.** This is exactly the datum of [an arithmetic log arrow](ARITHMETIC-DIAGONAL.md#what-is-a-test-arrow). Composition gives its groupoid law.

Indeed use the generator $a$ of $(a)$ to write the matrix of $\eta_{(a)}$ as a scalar $\lambda(a)\in1+N$. Tensor compatibility makes it multiplicative, so it extends uniquely to $K^\times$. Naturality for $(a)\hookrightarrow A$ reads $t(a)=s(a)\lambda(a)$. With a new generator $ua$ the matrix necessarily changes by $t(u)/s(u)$, as does the ratio. Conversely on any ideal use a local generator. The two maps have the same inverse images of opens since they agree modulo nilpotents. The unit formula glues the matrices. Inclusions of ideals are multiplication by a local integral coefficient in these frames, and the ratio equation is exactly their compatibility. Tensor products and composition are now immediate. More explicitly a local generator may be chosen from the ideal itself after shrinking the open, so the matrices on principal ideals also force the one on every ideal. The principal subdiagram alone already suffices.

This gives a definition of all orders without supplying any ratios or exponents. It is compatible with extension of ideals and their module maps through every intermediate field. It uses the actual integral fibre functor. Merely counting ideals or retaining a poset of supports loses the inclusions on the modules.

## A converse with the full local tensor category

Let $\mathcal C_R$ be the category of finite free [stratified modules](STRATIFICATIONS.md#the-linear-objects), and now let $\omega_R$ forget the stratification. For $s,t$ and $N$ as above, again take all tensor isomorphisms $t^*\omega_R\to s^*\omega_R$ reducing to the identity. Evaluation of the universal stratifications on any arrow gives such a tensor isomorphism.

**Theorem.** Evaluation is a bijection, natural in every test. Equivalently $P_R$ with its sections represents this functor in the formal sense. No continuity condition on the action of an isomorphism on the set of line classes is imposed.

Fix a uniformizer $\pi$ and write $Y_\alpha\in1+N$ for the matrix on $L_\alpha$ using the standard frame. Tensor products make this a homomorphism from $\mathbf Z_p$. Naturality for the map $L_1\to\mathbf1$ given by $\pi$ gives
$$
                        t(\pi)=s(\pi)Y_1 .
$$
Both maps agree on $W=W(k)$ by formal étaleness. Since $R=W[\pi]$, the displayed equation and the Eisenstein relation already give an arrow with $Y=Y_1$. Write $Z_\alpha=Y_\alpha/Y^\alpha$. We show all $Z_\alpha$ are one, a point where treating the additive group $\mathbf Z_p$ as cyclic would be incorrect.

Use the notation $r_d,k(d),w$ of [the Hom formula](STRATIFICATIONS.md#every-matrix-entry). For each $\alpha$ the element $p r_\alpha$ defines a map $L_\alpha\to\mathbf1$. Both $\eta$ and evaluation satisfy naturality for it, hence
$$
               s(p r_\alpha)(Z_\alpha-1)=0,\qquad
                              p^2(Z_\alpha-1)=0 .
$$
The second equality uses $v_R(r_\alpha)=k(\alpha)<w\le v_R(p)$, so $p^2$ is a multiple of $p r_\alpha$ in $R$. The subgroup of $1+N$ consisting of $1+v$ with $p^2v=0$ has bounded $p$-power exponent. Indeed for $N^{n+1}=0$, choose $q=p^j>n$ with $j\ge2+\lfloor\log_p n\rfloor$ for $n\ge1$. The binomial coefficients $\binom{q}{i}$ for $1\le i\le n$ are divisible by $p^2$, by $i\binom qi=q\binom{q-1}{i-1}$. Thus $Z_\alpha$ factors through the cyclic group $\mathbf Z_p/q\mathbf Z_p$. It is trivial there because $Z_1=1$. The case $N=0$ is immediate.

The [splitting theorem](STRATIFICATIONS.md#lift-this-very-isomorphism-through-the-horizontal-part) and naturality for inclusions, projections and isomorphisms now determine $\eta$ on every object. They give exactly evaluation on the recovered arrow. The products on isomorphisms also agree, as one sees on $L_1$.

In fact just the unit, one framed line with its map $\pi$ and their tensor powers detect the answer for the specified local field. The theorem proves that enlarging to all finite free stratifications gives no additional infinitesimal arrows there.

## Over the rational integers

On the full subcategory of [global objects](GLOBAL-WEIGHTS.md) having trivial transport at all but finitely many primes, the same tensor reconstruction holds over $\mathbf Z$. By the finite splitting argument all objects there are sums of lines with finitely supported $\mathbf Z_p$-weights. Restrict to lines supported at a single $p$. For weight one the arrow $p$ to the unit forces $p(Y_1-1)=0$. The test ring need not be a $\mathbf Z_p$-algebra. Evaluate $Y_1^\alpha$ by using coefficients modulo $p$ in each positive degree, since the increments are killed by $p$. The same bounded exponent argument with the maps $p$ recovers every weight at $p$. For distinct primes the increments multiply to zero by coprimality. Thus one obtains precisely a family of values of $T_p$ in $N$ killed by $p$, with no support restriction on the family, exactly a map from the [finite-order direct sum](ARITHMETIC-DIAGONAL.md#the-rational-base-and-its-characters). Each individual line uses only finitely many of them.

The full global category allows nontrivial transport at infinitely many primes, provided each order has finite support. That larger category has [extra infinitesimal tensor automorphisms](INFINITE-TRANSPORT.md). Thus the local theorem, even at **every** prime, does not imply the corresponding theorem for every global object.
