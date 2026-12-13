# All finite free stratifications on the local arithmetic diagonal

[Two-map reconstruction](TAME-RECONSTRUCTION.md) · [Root stack overlap](../descent/ROOT-OVERLAP.md) · [Global weights](GLOBAL-WEIGHTS.md)

**Project theorem for review.** At any finite extension of $\mathbf Q_p$, every finite free module with compatible linear transport along our completed arrows is a direct sum of lines. Each line is labelled by a $p$-adic number. The result is integral through arbitrary wild ramification. We also describe all maps between the lines. This is a classification of transport on a specific base. It is not a classification of prismatic crystals, arbitrary connections or motives.

## The linear objects

Use the [local arithmetic diagonal](ARITHMETIC-DIAGONAL.md#the-universal-ring-at-a-finite-place) $P_R$ of a local integer ring $R$ with uniformizer $\pi$. Use $s,t'$ for the sections and $Y=\lambda(\pi)=1+T$. A stratification on a finite free $R$-module $M$ is an isomorphism
$$
                          t'^*M\longrightarrow s^*M
$$
over $P_R$, equal to the identity at the augmentation and satisfying the composition law on two successive arrows. Equivalently require the law on tests in every nilpotent order, taking both increments in a common nilpotent ideal. Morphisms commute with transport.

For $\alpha\in\mathbf Z_p$ define $L_\alpha$ on a free line by the matrix $Y^\alpha=\sum_{j\ge0}\binom\alpha j T^j$. The coefficients are $p$-adic integers. The product law for integer powers extends coefficientwise to $\mathbf Z_p$, so this is a stratification. Tensor products add weights and duals negate them.

**Theorem.** There is an isomorphism
$$
                      M\simeq\bigoplus_{i=1}^{\operatorname{rank}M}
                                     L_{\alpha_i}.
$$
The multiset of weights is unique. An extension $S/R$ of ramification index $a$ takes each weight $\alpha$ to $a\alpha$. In particular the weights divided by the absolute ramification index are intrinsic in $\mathbf Q_p$, independently of the uniformizer or intermediate fields.

## First split modulo $p$

Write $e=tw$ with $p\nmid t$ and $w$ a power of $p$, $k$ for the residue field and $W=W(k)$. Use [the two pieces of the ring](../descent/ROOT-OVERLAP.md#the-overlap-at-one-field). On $V_R=P_R/p$ we have
$$
                     R/pR=k[\pi]/(\pi^e),\qquad t'(\pi)=\pi Y .
$$
The arrows are the formal multiplicative group acting by scaling $\pi$. Restriction modulo $T^{p^j}$ gives the action of $\mu_{p^j}$, since $Y^{p^j}-1=T^{p^j}$ in characteristic $p$. Equivariant modules are modules graded by $\mathbf Z/p^j$, with $\pi$ of degree one. Explicitly expand the coaction in the basis $1,Y,\ldots,Y^{p^j-1}$. Comparing the two coactions in the composition law shows the coefficients are mutually orthogonal idempotent projectors on the underlying $k$-space, summing to one. No diagonalizability of a pointwise matrix is required.

These decompositions refine each other. The $k$-space $M/pM$ has finite dimension, so after finitely many increases of the number of nonzero summands they stabilize as subspaces. The labels on each surviving subspace determine an element of $\mathbf Z_p$. A homogeneous basis of $M/\pi M$ lifts to homogeneous vectors of $M/pM$ by taking the corresponding weight parts, since $\pi M/pM$ is graded. The lifted vectors form a basis over $R/pR$ by Nakayama's lemma and freeness. Thus on $V_R$ we have a specified isomorphism from a sum of $L_{\alpha_i}$, unique in its multiset of weights already by reduction to $M/\pi M$.

## Lift this very isomorphism through the horizontal part

On $H_R=P_R/(\lambda(p)-1)$ a stratification is descent data along the [finite faithfully flat cover of a root stack](../descent/ROOT-OVERLAP.md#the-overlap-at-one-field). Indeed the ring represents its twofold overlap and the ratios on the triple overlap multiply. The formal composition identity can be evaluated there, since both increments are nilpotent modulo the source uniformizer in a finite algebra, hence topologically nilpotent. One can first evaluate modulo every power of the source uniformizer and then use separation. The same description reduced modulo $p$ holds for $D_R=H_R/pH_R$.

We need the following lifting fact for this cover. If $M_1,M_2$ carry horizontal descent, then
$$
            \operatorname{Hom}_{H_R}(M_1,M_2)\longrightarrow
              \operatorname{Hom}_{D_R}(M_1/p,M_2/p)
                         \quad\text{is surjective}.                     \tag{1}
$$
The subscripts mean morphisms of descent data. By faithfully flat descent use the chart $B=A[z]/(z^w-\varpi)$ of the root stack over the maximal tame $A$. Such bundles are finite projective $B$-modules graded by $\mathbf Z/w$, $z$ of degree one. This is the same basis argument for $\mu_w$, valid over $A$ as well. Reduction uses exactly $B/pB$ with the same grading. Lift an underlying map by projectivity, then take its degree-zero part by projecting the image of each homogeneous input to its own degree. This is $B$-linear because multiplication by a homogeneous scalar shifts both degrees equally. It still lifts the specified graded map. This proves (1).

Apply (1) to the sum of the chosen $L_{\alpha_i}$ and to $M$, using on $D_R$ the isomorphism already obtained on $V_R$. The lift is an invertible matrix over $R$ because its reduction is invertible. It intertwines the transport on $H_R$ by construction and on $V_R$ because it has the prescribed reduction modulo $p$. The injection $P_R\hookrightarrow H_R\times V_R$ proves it intertwines the full transport. This proves the decomposition. It is important here that we lift a **specified** map on the overlap. Separate existence of bases on the two pieces would not suffice.

For a tower write $\pi=\tau^a v$ with $\tau$ a new uniformizer. After removing a Teichmüller unit from $v$ its ratio is unchanged and $v$ has residue one. The extra factor $(t'(v)/s(v))^\alpha$ in the transport is the change of basis by $v^\alpha$. On $V_S$ this follows in the ring with nilpotent uniformizer, and on $H_S$ by convergence in the uniformizer topology, in both cases by integer approximation to $\alpha$. The injection into the two pieces gives the identity on $P_S$. This proves the base change assertion, including independence of uniformizer when $a=1$.

## Every matrix entry

Take two weights $\alpha,\beta$, put $d=\alpha-\beta\in\mathbf Z_p$ and let $0\le k_0<w$ represent $d\bmod w$. With $\varpi=\pi^w u$ and $u\in1+\pi R$ as in the [overlap calculation](../descent/ROOT-OVERLAP.md), set
$$
              r_d=\pi^{k_0}u^{(k_0-d)/w}.
$$
A map from $L_\alpha$ to $L_\beta$ is multiplication by $b\in R$ such that $t'(b)=s(b)Y^d$. Its exact module of possibilities is
$$
 \boxed{\quad \operatorname{Hom}(L_\alpha,L_\beta)
     =p\,r_d A+
       \begin{cases}
             W\pi^d&d\in\{0,1,\ldots,e-1\},\\
             0&\text{otherwise}.
       \end{cases} \quad}                                               \tag{2}
$$
For the horizontal condition $r_d$ itself satisfies the equation by $t'(u)/s(u)=Y^{-w}$. After inverting $p$ its multiples satisfying the equation are exactly multiples over $\operatorname{Frac}(A)$, since the ordinary overlap then gives the same algebra and its equalizer is the smaller field. As $v_R(r_d)=k_0<w$, the integral ones are $r_d A$. Those that vanish modulo $p$ are exactly $p r_d A$ by the same order calculation. Vertically the only allowed monomial modulo $p$ is $\pi^d$ when its exponent is an ordinary integer between zero and $e-1$. In that case $\pi^d=r_d\varpi^{(d-k_0)/w}$ already satisfies the horizontal equation. Lifting the coefficient in $k$ to $W$ proves (2). In particular the endomorphism ring of a line is $W+pA$.

Over $\mathbf Z_p$, two distinct weights have nonzero morphisms, precisely the multiples of $p$. After inverting $p$ these transport maps in the localized category can become isomorphisms despite the distinct integral weights. Discarding the integral category loses the classification.

## A direct contact test

For $x\ne0$ take the line with matrix $\lambda(x)$. Its weight is $v_R(x)$ by the unit change of basis above. Its first derivative on the reduced fibre reads only this integer modulo $p$. Higher terms recover the entire integer by the [digit rule](ARITHMETIC-DIAGONAL.md#what-higher-orders-remember). Thus a pullback of a boundary parameter gives a line whose normalized weight records the contact **including the repeated layers**. The next step is to identify which extra structure relates these independent local weights to a single point and to a real size.

[Global weights and tests for a common rational tensor](GLOBAL-WEIGHTS.md) · [Finite checks](../../scripts/check_stratifications.py)
