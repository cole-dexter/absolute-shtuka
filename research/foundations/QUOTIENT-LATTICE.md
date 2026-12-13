# Recovering subgroups, isogeny degrees and addition of maps

[One bit at each prime](../descent/PRIME-PROFILE.md) · [A candidate comparison](ABSOLUTE-CANDIDATE.md) · [Foundations](README.md)

**Project deduction using the support theorem.** The input here is the **ordered collection of all realizable profiles** of [the prime test](../descent/PRIME-PROFILE.md), including their prime bands and their pullbacks through number fields. We do not give an intrinsic criterion for realizability. This is a reconstruction theorem on the image and a test for a possible definition, not a definition for all arithmetic spaces.

Use connected semiabelian groups geometrically isogenous to products of abelian varieties and tori, with marks having Zariski dense integer multiples. As in the prime test, arrows preserve the mark and inclusion means inclusion modulo sets of upper Dirichlet density zero. Write $D_X$ for the profile of an object $X=(G,P)$. Work over an algebraic closure of $\mathbf Q$ by defining a finite collection of groups, subgroups and marks over a common number field, comparing there and allowing further finite extensions. The prime test makes these comparisons independent of the choice. We will indicate when the passage to the algebraic closure is needed.

## From the order relation to actual kernels

The profiles contained in $D_X$ correspond in **reverse** order to the closed algebraic subgroups of $G$. Indeed the unique map from $X$ to any such marked target is surjective by density in the target. Its kernel determines it up to unique marked isomorphism. Conversely every closed subgroup $H$ gives the object $(G/H,\bar P)$, with a dense mark. This quotient belongs to the class. Over a splitting field pull $H$ back to a product isogenous to $G$. The identity component of this preimage splits as a product, by [Perucca, Proposition 2.5](https://arxiv.org/pdf/0712.2812#page=3). The quotient by the identity component is therefore a product, and the remaining quotient is an isogeny. The argument also applies to the trivial target. In a fixed field the correspondence uses just subgroups defined over that field.

For instance write $D_i$ for the profiles of quotients by $H_i$. Then
$$
 D_{G/(H_1\cap H_2)}=D_1\cup D_2,\qquad
 D_{G/(H_1+H_2)}=\text{largest realizable profile contained in }D_1\cap D_2 .
$$
The first identity follows because the diagonal map into the two quotients has kernel $H_1\cap H_2$, so the order of the joint reduction is the least common multiple outside finitely many primes. The second identity follows from the order correspondence. We do not replace the largest realizable profile by the set intersection without proof. In particular these operations canonically give the whole subgroup lattice, including finite intersections and sums.

## What the immediate inclusions count

Pass to the algebraic closure. An immediate step down from $D_X$ corresponds to a subgroup of prime order. A positive-dimensional subgroup contains nonzero torsion, and in characteristic zero every finite subgroup is étale. A step with kernel of order $\ell$ can lose bits only in the band $L(p)=\ell$, by the order formula for a homomorphism. It loses a positive-density set there by the prime test, since the quotient is proper. Here and below a positive-density difference means at least positive lower Dirichlet density. Each step is thus labelled by its unique prime just from the measured differences.

There are
$$
                          \frac{\ell^{2g+t}-1}{\ell-1}                   \tag{1}
$$
such immediate steps of label $\ell$ from the given profile, where $g$ is the dimension of the abelian quotient and $t$ the torus rank. Indeed they are exactly the lines in $G[\ell](\overline{\mathbf Q})$. The dimension $2g+t$ follows by multiplication by $\ell$ on the torus and on the abelian quotient. In particular there are three immediate 2-steps for an elliptic curve and one for a one-dimensional torus. Over the original field a prime-order subgroup need not be defined, and a minimal nonzero rational subgroup can have larger order. This is why we use all finite extensions in (1).

The interval from $D_X$ down to a specified $D_Y$ is finite if and only if its corresponding kernel is finite. Otherwise that kernel contains infinitely many torsion subgroups. In a finite interval, multiply the prime labels down any saturated chain. This gives the **degree of the actual isogeny**, since the kernel orders multiply. In particular for elliptic curves this gives the ratio of canonical heights of the marked points, when both heights use the origin divisor. This is relative information. It gives no absolute height normalization.

One can even read $g$ and $t$ separately. In the subgroup lattice, recognize a connected $H$ by the absence of a proper $J\subset H$ with a finite interval $[J,H]$. Indeed that interval is the lattice of subgroups of $H/J$, finite just for a finite quotient. Take a longest chain of connected subgroups from zero to $G$. Adjacent quotients are simple, either a one-dimensional torus or a simple abelian variety, by the product isogeny assumption. Read $2g+t$ at each **quotient by a member** of the chain using (1). Successive drops are one for a torus or twice the dimension for a simple abelian variety. Summing the two kinds of contributions gives $t$ and $g$.

## Recognizing a common product

The following criterion avoids postulating that markings on different groups are independent. For a finite list $X_i=(G_i,P_i)$ write $M=\prod G_i$, $R=(P_i)$, and let $C$ be the algebraic closure of the cyclic subgroup generated by $R$ inside $M$ in the Zariski topology. Set $U=\bigcup_i D_{X_i}$. Then

1. $U$ is a realizable profile of a connected group with a dense mark precisely when $C$ is connected.
2. The tuple is dense in the product precisely when $U$ is realizable and the integer read from (1) at $U$ is the sum of those integers at $D_{X_i}$.

To see the first assertion, if $C$ is connected use $(C,R)$ and the least common multiple of reduction orders. It is in our class by the subgroup argument. If $C$ is disconnected, choose a prime $\ell$ dividing $|C/C^0|$. The image of $R$ generates that finite group. Outside finitely many primes the order of the reduction of $R$ is a multiple of $\ell$ by reduction in the component group. Thus $U$ fills the entire $\ell$-band up to a finite set. A dense point on a connected group has a positive-density set of $\ell$-free orders on that band by [the torsion-shift argument with zero shift](../descent/PRIME-PROFILE.md#measuring-the-exact-multiplier). This contradiction persists over any finite extension. For the second assertion, a proper connected subgroup leaves a positive-dimensional quotient and hence strictly lowers $2g+t$.

## Recovering maps that need not preserve marks

So far all the marked maps have been unique when they exist. Ordinary group homomorphisms can be numerous. A product with a dense tuple lets us recover them as elements of the same lattice. We specify the operations to make the distinction precise.

Write $X,Y,Z$ for three underlying factors in such a product, now omitting the marks. The coordinate subgroups are known. For example, the kernel of the projection onto $Y\times Z$ is the element for the subprofile $D_Y\cup D_Z$. Use $+$ for the subgroup sum in the lattice and $\cap$ for its meet. In $X+Y$ the graphs of the homomorphisms $X\to Y$ are exactly the subgroups $B$ with
$$
                       B\cap Y=0,\qquad B+Y=X+Y .
$$
These conditions make projection onto $X$ an isomorphism, including the finite kernel test. In characteristic zero there is no hidden infinitesimal kernel. Complementarity to $X$ as well recognizes isomorphisms.

For graphs $B_f$ of $f:X\to Y$ and $B_g$ of $g:Y\to Z$, composition is
$$
 B_{gf}=\big(((B_f+Z)\cap(X+B_g))+Y\big)\cap(X+Z).
$$
Intersecting the first two terms makes the $Y$ coordinate agree, and the last two operations project away that coordinate. The same method computes subtraction. Use an independent copy $Y'$ of $Y$ as third factor and choose an isomorphism graph $D$ of $i:Y\to Y'$ by complementarity. For $f,h:X\to Y$ form
$$
 A=(B_f+Y')\cap(B_{ih}+Y),\qquad
 B_{f-h}=(A+D)\cap(X+Y).
$$
Indeed a point of $A$ is $(x,f(x),i h(x))$. To clear its last coordinate add $(0,-h(x),-i h(x))$. Thus the subtraction operation is independent of the chosen identification. The subgroup $X$ gives zero. This also recovers addition. Extra copies handle repeated indices by composition with the chosen isomorphisms. Over a common field of definition, the subgroups fixed by its Galois action give precisely the graphs of maps over that field.

## Existence of independent copies

The needed independent copies can be taken over finite extensions. Here is a justification to avoid an assumption on the ranks over the original number field. Work up to isogeny with simple factors over the algebraic closure. Given an existing dense tuple in $M$, adjoin a simple factor $S$. Enlarge the field so that the data and all homomorphisms $M\to S$ and $S\to S$ are defined there. For split tori this follows from integral matrices, for abelian varieties from finite generation of the Hom groups, and one can clear the finite isogenies to reach the product case.

Choose an algebraic point $Q$ of $S$ of infinite order with $-Q$ a conjugate over that field. Indeed compose the quotient by inversion with a generically finite map to projective space of the same dimension, using a transcendence basis. On a suitable open the composite is finite étale and inversion acts on the fibres. Hilbert irreducibility gives infinitely many rational base points with irreducible fibre. Every point of that fibre has bounded degree and its inverse is a conjugate. Only finitely many torsion points have that bounded degree. For a torus use roots of unity, and for an abelian variety use canonical height and Northcott.

If the tuple extended by $Q$ were not dense, its connected closure would project onto $M$ with finite kernel, by simplicity of $S$. An inverse up to isogeny would give a relation $[a]Q=f(R)$ with $a\ne0$ and $f:M\to S$, after also clearing the component group. Conjugating yields $[2a]Q=0$, impossible. Induct and map the resulting simple products by an isogeny onto each desired new group. Surjectivity preserves density. This supplies arbitrarily many independent presentations up to ordinary group isomorphism. The choices distinguish copies for the graph operations. They are not canonical new markings on the original objects.

## Limits of this reconstruction

We can recover the category of the underlying groups up to equivalence using independent copies and the graph operations. The proof starts with all **realizable** prime profiles and their field comparisons. Knowing that a single profile determines a group up to unique marked isomorphism is weaker than an algorithm for producing its equations. We also have a [finite tensor reconstruction](ORBIT-BOX.md) for elliptic curves. Neither implication proves that a candidate list of bits is realizable. Neither determines heights or proves a general theory of arithmetic jets on arbitrary varieties.

[Finite lattice and graph checks](../../scripts/check_quotient_lattice.py) · [Tangent lines and transfer](../jets/MIXED-QUOTIENT.md)
