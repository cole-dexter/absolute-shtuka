# Identifying a positive prime step without labelling the weights

[Integral transport](STRATIFICATIONS.md) · [Global lattice and prime factors](GLOBAL-WEIGHTS.md) · [The contact tensor](INTRINSIC-TENSOR.md#the-tensor-of-first-contacts)

**Project reconstruction theorem.** Suppose the categories of finite free transport have been given as additive symmetric tensor categories. Forget their matrices, coordinates, underlying modules, valuations and orders of truncation. Keep the local restriction at each prime and **one** further scalar extension functor there to a totally tamely ramified field of degree $e\ge3$. One may use $e=3$ for $p\ne3$ and $e=4$ at 3. This much data determines the weight of every line, including its scale and sign, and recovers the first-order tensor relation lattice. The restriction to these particular categories is essential.

## The sign and the unit of weight

At the tame field let $R$ be its integer ring. By [the morphism calculation](STRATIFICATIONS.md#every-matrix-entry), the endomorphisms of the unit form the local ring $B=\mathbf Z_p+pR$, with maximal ideal $\mathfrak n=pR$ and residue field $\mathbf F_p$. Thus the prime and $e=\dim_{\mathbf F_p}\mathfrak n/\mathfrak n^2$ are determined by the category. In the following test just use $B$ and $\mathfrak n$ intrinsically.

For each invertible object $L$ form the $B$-module $N=\operatorname{Hom}(L,\mathbf1)$ by composition. If its weight in the construction is $d\in\mathbf Z_p$, then
$$
       \dim_{\mathbf F_p}N/\mathfrak nN
             =\begin{cases}
                  d+1 & d\in\{0,1,\ldots,e-1\},\\
                  e &\text{otherwise}.
               \end{cases}                                             \tag{1}
$$
Indeed in the first case $N=pR+\mathbf Z_p\pi^d$, $\mathfrak nN=p\pi^d R$, giving one dimension from the distinguished value and $d$ from $pR/p\pi^dR$. In the second case $N=pR$. Thus there is a **unique isomorphism class** for which the answer is two. It is the weight $+1$ line $U$.

The Picard group here is additively $\mathbf Z_p$, by the splitting theorem. Having recovered $U$, the weight of any $L$ is determined modulo $p^j$ for every $j$ by the unique $a\in[0,p^j-1]$ such that
$$
             L\otimes U^{-a}\quad\text{admits a }p^j\text{th tensor root}.
$$
No extra filtration on the group is needed. For the field below, scalar extension multiplies weights by $e$. Consequently its positive step is the unique line whose image is isomorphic to $U^{\otimes e}$. Each global line now has an intrinsic labelled tuple of weights by taking its restrictions. The same argument works with unramified residue degree greater than one, using dimensions over the residue field of $B$.

For example in degree three the dimensions at weights $-1,0,1,2,3$ are $3,1,2,3,3$. At two, using degree three still distinguishes $+1$ from $-1$ although their first-order readings coincide. The argument uses the **integral morphisms**, including the size of a module of maps, without choosing any one nonzero map.

At the unramified field alone, multiplication of every label by any fixed $p$-adic unit is a symmetric tensor automorphism of the description by graded reductions. It preserves all ordinary lattices and even the equalities of weights at each truncation. Thus the scalar extension used in the theorem kills a real ambiguity.

## Recovering the whole local lattice

At the unramified base $\mathbf Z_p$, put
$$
       F(M)=\operatorname{Hom}(\mathbf1,M)[1/p].
$$
Evaluation on the original unit vector identifies this functor with the generic vector space, since the Hom contains $pM$. The tensor product maps are therefore isomorphisms after inverting $p$. For a line $L$ define an intrinsic lattice inside $F(L)$ by
$$
        D(L)=
          \begin{cases}
               \operatorname{Hom}(\mathbf1,L)& L\simeq\mathbf1,\\
               p^{-1}\operatorname{Hom}(\mathbf1,L)&\text{otherwise}.
          \end{cases}
$$
This is the original line lattice by (2) of [the local calculation](STRATIFICATIONS.md#every-matrix-entry). For every $M$ set
$$
     D(M)=\sum_{L,\ f:L\to M}F(f)D(L)\ \subseteq F(M).
$$
Take a set of representatives of invertible classes in the sum. All terms are in the original lattice, and a local splitting proves equality. Restricting the sum to the unique class of weight $\alpha$ and taking the image in $D(M)/pD(M)$ gives exactly the $\alpha$-summand of the grading. Indeed every map must respect the grading there and the summand inclusions in a splitting attain it. This reconstructs the lattice, gradings and morphisms functorially. One recovers order $n$ by grouping weights modulo $p^{1+\lfloor\log_p n\rfloor}$, with the constant action at order zero.

For a global object having only finitely many nontrivial local actions, $\operatorname{Hom}(\mathbf1,M)\otimes\mathbf Q$ is likewise its rational space. Intersecting the local lattices in this space recovers the whole global lattice. For arbitrary global objects that Hom group may vanish. In that case this intersection argument needs a generic fibre with its identifications, and we make no such recovery claim for all objects.

## Arithmetic consequence

The global lines of finite support and ordinary integer weights now form a recognizable subgroup. It is freely generated by the classes $U_p$ with weight $+1$ at $p$ and zero elsewhere, since the [global description](GLOBAL-WEIGHTS.md#one-ordinary-lattice-and-many-gradings) gives existence and uniqueness. These are exactly the line classes of positive rationals. Nonnegative sums of the generators give the positive integers. Opposite signs of a rational **input** remain indistinguishable on a line, despite the distinction between a zero and a pole.

One can now recover intrinsically the factorization subgroup in [the composition index](GLOBAL-WEIGHTS.md#the-price-of-factoring-a-morphism). There is even a canonical version of the quotient ring calculation that removes choices of generators for morphisms. For an effective line $L$ let
$$
       I(L)=\sqrt{\operatorname{im}\big(
        \operatorname{Hom}(\mathbf1,L)\otimes\operatorname{Hom}(L,\mathbf1)
                                   \to\operatorname{End}(\mathbf1)\big)},\qquad
       J(L)=\prod_p I(U_p)^{m_p}
$$
where $m_p$ are its recovered multiplicities. The endomorphism ring is canonically the ordinary integers. Thus $J(L)$ is the integer ideal of the full product, $I(L)=\sqrt{J(L)}$ and $I(L)/J(L)$ is the nilradical of $\operatorname{End}(\mathbf1)/J(L)$ with its multiplication. This construction is invariant under tensor equivalences preserving the indicated scalar extensions. It recovers the integral inclusions and the pairing
$$
                 I(L)\otimes\mathbf Z\otimes J(L)^\vee\to\mathbf Q,
                 \qquad x\otimes a\otimes h\mapsto h_{\mathbf Q}(a x).
$$
In bases of these rank-one lattices its denominator is the composition index. Clearing this denominator or recording only a rational tensor orbit loses the relative lattice information.

Applied to an orbit of effective contact lines this is a construction of **the whole indexed family** of first-contact nilradicals. Form the $J$-ideals and apply the [saturation by proper divisors](INTRINSIC-TENSOR.md#the-tensor-of-first-contacts), or retain only prime steps first appearing at the current index. For a line of a rational tuple, first-order triviality reconstructs the lattice $D(x)$ of the [height criterion](FINITE-CRITERION.md#the-test). These are algebraic operations. Neither an orbit nor a uniform real estimate on it follows just from knowing the tensor categories.

[Examples and tests](../../scripts/check_stratifications.py)
