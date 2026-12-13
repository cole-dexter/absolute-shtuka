# Global transport, its prime directions and the cost of composition

[Local classification](STRATIFICATIONS.md) · [Intrinsic prime steps](PRIME-STEPS.md) · [Recovering the power relations](FINITE-CRITERION.md) · [First-contact schemes](INTRINSIC-TENSOR.md)

**Project theorem for review.** For the rational base the finite free objects with compatible transport have an elementary description. The underlying module is one ordinary lattice. Its reductions have gradings, allowed to differ at every prime. Requiring all the gradings to be restrictions of a single splitting over the integers would lose objects. We describe a nonsplit example and two different height measurements on the lines.

## One ordinary lattice and many gradings

Use $\mathscr P_{\mathbf Q}=\varprojlim_n\mathscr P_{\mathbf Q}^n$ with its two sections and composition as in [the universal arithmetic diagonal](ARITHMETIC-DIAGONAL.md#the-rational-base-and-its-characters). Define a category $\mathcal C_{\mathbf Z}$ of finite free $\mathbf Z$-modules with an isomorphism from target pullback to source pullback in all orders, compatible with the identity, truncation and composition in total order. Take the usual tensor product, addition of maps, and underlying lattice dual with dual transport.

This category is equivalent as an additive symmetric tensor category to the following data:
* a finite free lattice $M$,
* for every prime $p$, a grading $M/pM=\bigoplus_{\alpha\in\mathbf Z_p}M_{p,\alpha}$, with only finitely many nonzero spaces at each prime,
* for all but finitely many $p$, every occurring weight belongs to $p\mathbf Z_p$.

Morphisms are the integral linear maps preserving every grading. In a tensor product the weights at a given prime add. In particular the same lattice acts everywhere.

**Proof.** At order $n$ the augmentation ideal is the direct sum over primes of $T_p\mathbf F_p[T_p]/(T_p^{n+1})$ and cross products vanish. Transport and the identity condition are therefore precisely local matrices with constant term the identity over $\mathbf F_p[[T_p]]$, with only finitely many nonidentity reductions at each fixed order. The composition law is the formal multiplicative group law independently at every prime. The [projector argument](STRATIFICATIONS.md#first-split-modulo-p) identifies such actions with the gradings in the description. At order one the weights need to vanish modulo $p$ except at finitely many primes. Conversely if they do, then for $p>n$ at those primes all the characters $(1+T_p)^\alpha$ vanish in positive degrees through $n$. This proves the support condition in all orders. The same argument on matrices gives the morphism rule.

An invertible object has rank one. Thus the group of their isomorphism classes is
$$
         \operatorname{Pic}(\mathcal C_{\mathbf Z})
           =\{\alpha=(\alpha_p)\in\prod_p\mathbf Z_p:
                              \alpha_p\in p\mathbf Z_p\text{ almost everywhere}\}.
$$
Write $L_\alpha$ for such a line with underlying lattice $\mathbf Z$. In particular $(p)_p$ is allowed despite its infinite support. For two lines the morphisms are the integers divisible by every prime where the two weights differ. This means only zero if that set is infinite. For finite support of the difference the product of the two opposite morphism groups, under composition into the endomorphisms of either line, is the ideal
$$
                    \left(\prod_{p:\alpha_p\ne\beta_p}p\right)^2
                               \mathbf Z .                             \tag{1}
$$
This statement does not depend on generators of either line.

## Local splitting need not be global

Enumerate all primitive nonzero vectors in $\mathbf Z^2$ up to sign. Assign to each vector $v$ a distinct prime $p$. At that prime, decompose $\mathbf F_p^2$ into two distinct lines, neither of which is the line of $v$. Such a choice exists even at two. Give the first line weight zero and the second weight $p$. Use weight zero at any remaining primes. This is an object by the preceding support criterion. It has no line summand. Indeed a lattice vector generating a direct summand would be primitive, and at its own assigned prime its span would have to be homogeneous, contrary to construction. Every local restriction splits into lines. The entire first-order transport is trivial.

If only finitely many primes have nonscalar gradings, there is always a global splitting. In rank at least two choose ordered homogeneous bases modulo those primes, rescale one vector to make each determinant one, and lift the tuple to $\operatorname{SL}_r(\mathbf Z)$ by elementary matrices and the Chinese remainder theorem. The remaining scalar gradings impose no condition on this basis. Thus infinitely many primes are genuinely needed in the example.

## Tensor powers recover a differential lattice

For rational $x\ne0$ give a line the matrix $\lambda(x)$ and write $L(x)$ for it. Its weights are the finite vector $(v_p(x))_p$. Tensor products multiply the inputs and duals invert them. Both signs give the same underlying line class. The classes arising from positive rationals can be recognized just from morphisms and a small amount of [tame scalar extension](PRIME-STEPS.md), without specifying these weights in advance.

Given lines $L(x_i)$, form $\bigotimes_i L(x_i)^{\otimes z_i}$ with signed tensor powers. Ask for an isomorphism with the unit after restricting to order one. This means exactly
$$
               \sum_i z_i v_p(x_i)=0\bmod p\quad\text{for every }p .
$$
Thus the **lattice of first-order trivial tensor words** is precisely $D(x)$ of the [finite realization criterion](FINITE-CRITERION.md#the-test). Triviality in all orders means $\prod_i x_i^{z_i}=\pm1$. At order $n\ge1$ the condition at $p$ is divisibility by $p^{1+\lfloor\log_p n\rfloor}$, by the [power series digit rule](ARITHMETIC-DIAGONAL.md#what-higher-orders-remember). The entire tower recovers all these relations simultaneously. The primitive unit of the coefficient lattice is needed here, since a nonzero morphism of lines need not be an isomorphism.

## The price of factoring a morphism

For a positive integer $a$ consider the product of the one-step lines $L(p)$, with each factor repeated $v_p(a)$ times. Tensor the morphisms into the unit. This gives a subgroup of all morphisms from their tensor product to the unit. Its index is exactly
$$
       \left[\operatorname{Hom}(L(a),\mathbf1):
                      \bigotimes_{p\mid a}\operatorname{Hom}(L(p),\mathbf1)
                                                  ^{\otimes v_p(a)}\right]
                       =\frac a{\operatorname{rad} a}.                 \tag{2}
$$
Here the denominator in the index means the image. Indeed a direct map need only be divisible by $p$ once, whereas the factored maps multiply $v_p(a)$ copies of $p$. The same image is obtained by composition along a path adding one prime step at a time. All orders of these steps give the same subgroup. The formula includes $a=1$.

This quotient has the same cardinality as the nilradical of $\mathbf Z/a\mathbf Z$. With the displayed generators the quotient itself is $\operatorname{rad}(a)\mathbf Z/a\mathbf Z$, that nilradical. Thus the repeated-contact cost is already present in the **integral composition** on the base. No tensor norm is involved. The square root of the generator in (1) for $L(a)$ and the unit gives the radical. Multiplying by (2) gives $a$ itself.

For a primitive nonzero sum $a+b=c$, the logarithm of the square root of (1) for $L(abc)$ is $\log\operatorname{rad}(|abc|)$. Its first-order version gives $\log R_\theta$ of the [distance formula](FINITE-CRITERION.md#exactly-abc-in-one-special-case). The additive relation on the reconstructed integers is essential to the height question. Formula (2) by itself would allow arbitrarily long powers of a single prime.

[Recognizing positive steps, signs and the nilradical tensor](PRIME-STEPS.md) · [Computational checks](../../scripts/check_stratifications.py)
