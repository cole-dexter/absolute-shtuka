# Recovering the logarithmic comparison from two ordinary maps

[The arithmetic diagonal](ARITHMETIC-DIAGONAL.md) · [Wild base change](../descent/WILD-PRECISION.md) · [What survives all fields](PERFECTED-DISC.md)

**Project theorem for review.** We can remove the ratios from the input to the local construction. It suffices to ask for a particular change of scalars in a tower of ordinary rings. The assumption is substantive. It can fail even for the usual diagonal of a ramified integer ring. We do not claim that every collection of arithmetic jets has this property.

## A category specified without logarithms

Fix $p$ and just one prime $\ell\ne p$, for example two at odd $p$ and three at two. Use all finite extensions of $\mathbf Q_p$ and all embeddings over $\mathbf Q_p$. Write $R$ for an integer ring, $K$ for its field. Consider functorial commutative rings $B_R$ with augmentation to $R$ and two natural $\mathbf Z_p$-algebra sections $s_R,t_R$. Write $J_R$ for the augmentation kernel and require $B_R$ to be separated and complete for its powers. Always use $s$ for the scalar action. Impose two conditions.

1. The map $B_R\to B_{R'}$ is injective for unramified $R'/R$.
2. For each uniformizer $\pi$ and each $S=R[\tau]$ with $\tau^\ell=\pi$, the natural map
   $$
                        S\otimes_R B_R\ \longrightarrow\ B_S
   $$
   is an isomorphism.

Morphisms preserve the sections and augmentations and are natural in embeddings. Neither torsion freeness nor a divisibility relation between the two maps is assumed. In particular, there is no hypothesis at all on the maps for wild extensions beyond functoriality.

**Theorem.** Every such system admits a unique natural family of homomorphisms
$$
       \lambda_R:K^\times\to 1+J_R,\qquad
       t_R(a)=s_R(a)\lambda_R(a)\quad(0\ne a\in R).                     \tag{1}
$$
Every morphism preserves it. The initial system is the [completed arithmetic diagonal](ARITHMETIC-DIAGONAL.md#the-universal-ring-at-a-finite-place)
$$
       P_R=R[[T]]/\big(f_R(\pi(1+T))\big),\qquad
       s_R(\pi)=\pi,\quad t_R(\pi)=\pi(1+T),
$$
where $f_R$ is the minimal polynomial of $\pi$ over the maximal unramified subfield. The same theorem holds if one asks for the scalar extension isomorphism at all tame steps.

## Extract a coefficient instead of dividing

For any $N=\ell^j>1$, iteration of condition 2 gives an exact basis $1,\tau,\ldots,\tau^{N-1}$ over $B_R$ for $B_{R[\tau]}$, where $\tau^N=\pi$. Here and below scalars written without $s$ use the source. We claim
$$
                       t_{R[\tau]}(\tau)=\tau b_{N,\pi}
                    \qquad b_{N,\pi}\in 1+J_R .                       \tag{2}
$$
Expand in the basis and pass to a finite unramified $R'$ containing a primitive $N$th root of unity $\zeta$. In $R'[\tau]$ the automorphism $\tau\mapsto\zeta\tau$ acts on the left side of (2) by $\zeta$ because both sections agree on the unramified integers by formal étaleness, first modulo each power of $J$ and then in the limit. The $i$th basis vector transforms by $\zeta^i$. For $i\ne1$ the difference $\zeta^i-\zeta$ is a unit. The corresponding coefficients vanish over $B_{R'}$ and hence over $B_R$ by condition 1. Augmentation gives the coefficient one in $R$. Embeddings between root choices show the coefficient in (2) is independent of the choice.

Set $\lambda_R(\pi)=b_{N,\pi}^N$. Raising (2) to $N$ gives (1) for $\pi$ by injectivity on the constant coefficient. For $N\mid M$ in this family, compare (2) for an $N$th root with the $(M/N)$th power of (2) for a compatible $M$th root. The coefficient of the basis vector of degree $M/N<M$ gives
$$
                       b_{N,\pi}=b_{M,\pi}^{M/N}.
$$
Thus $\lambda_R(\pi)$ is independent of $N$. Units have forced ratio $t(u)/u$. In a finite unramified extension choose $h^N=u$ for any unit $u$, possible by Hensel's lemma since $p\nmid N$. Use $h\tau$ as root of $u\pi$ and compare degree one in (2). Raising to $N$ and descending by condition 1 gives
$$
                   \lambda_R(u\pi)=\frac{t_R(u)}u\lambda_R(\pi).
$$
Consequently the extension by $\lambda_R(\pi^m u)=\lambda_R(\pi)^m t_R(u)/u$ for $m\in\mathbf Z$ is well defined, multiplicative and satisfies (1).

## The same extraction works through wild embeddings

For any $S/R$, write $\pi=u\sigma^e$ with $\sigma$ a uniformizer of $S$. Choose $N=\ell^j>e$ and an unramified $S'/S$ with $h^N=u$. Take $v^N=\sigma$ and embed $R[\tau]$ into $S'[v]$ via $\tau\mapsto h v^e$. Naturality of $t$ and (2) give, with coefficients transported to $B_{S'}$,
$$
                      h v^e b_{N,\pi}=t(h)v^e b_{N,\sigma}^e .
$$
The degree $e$ basis vector still occurs since $e<N$. Comparing this coefficient, taking $N$th powers and descending to $B_S$ gives
$$
              \lambda_R(\pi)\longmapsto
                      \frac{t_S(u)}u\,\lambda_S(\sigma)^e.
$$
This is the required compatibility for every embedding, including every intermediate field. No cancellation of a uniformizer in an arbitrary ring with torsion has been used.

For uniqueness take a natural solution $\lambda'$ of (1). In $B_{R[\tau]}$, multiplication by $\tau$ kills $\lambda'_{R[\tau]}(\tau)-b_{N,\pi}$. It therefore also kills the difference of their $N$th powers. This difference is the image of $\lambda'_R(\pi)-b_{N,\pi}^N$ from $B_R$. Multiplication by $\tau$ on this **coefficient copy** of $B_R$ is injective by the basis, proving uniqueness. The coefficient prescription commutes with every morphism.

A map from $P_R$ now sends $T$ to $\lambda_R(\pi)-1$. The Eisenstein equation holds by (1) and the maps are continuous and natural. Conversely any morphism out of the system $P$ transports its ratios to a solution of (1). The [finite free comparison](../descent/WILD-PRECISION.md#the-map-is-finite-free-before-truncation) puts $P$ itself in the category, proving initiality.

## Two sharp distinctions

* At $R=\mathbf Z_p$ alone, both sections coincide and the changes $1+T\mapsto(1+T)^a$ for $a\in\mathbf Z_p^\times$ give automorphisms of $\mathbf Z_p[[T]]/(pT)$ preserving the ordinary data. Only the identity can occur in a natural endomorphism of the initial system. In particular the tower selects a scale for a direction that the two maps at one field cannot even see.
* Requiring **only injectivity** of the scalar extension maps is insufficient. Take $B_R=R\otimes_{W_R}R$, $W_R$ the unramified integer subring, with the ordinary two maps and multiplication as augmentation. This system is functorial. The augmentation ideal is nilpotent modulo the source uniformizer, and the ring is finite free over $R$. Hence it is separated and complete for that ideal, since its powers are closed for the uniformizer topology. The scalar extension map to $S\otimes_{W_S}S$ is injective. Indeed $W_S\otimes_{W_R}R$ embeds into $S$ by unramified base change of the Eisenstein presentation, and tensoring with the flat source $S$ over $W_S$ preserves this. At absolute ramification index $>1$, the second copy of $\pi$ is a basis vector over the first $R$. It is not divisible by the source $\pi$, so (1) is impossible.

Initiality singles out the universal system of comparisons. It does not identify an arbitrary example with that system. The constant choice $B_R=R$ with $s=t$ also satisfies the conditions and kills all the increments.

[Tests of the basis and the precision thresholds](../../scripts/check_arithmetic_diagonal.py)
