# One bit at each prime determines all marked maps

[Earlier parity experiment](../marks/ORDER-BITS.md) · [The lattice of quotients](../foundations/QUOTIENT-LATTICE.md) · [Elliptic tensors](ORBIT-DESCENT.md)

**Status.** This is a project deduction from established support-problem results. The main arithmetic input is [Antonella Perucca, *Prescribing valuations of the order of a point in the reductions of abelian varieties and tori*, Theorem 3.1](https://arxiv.org/pdf/0712.2812#page=5). Compare in particular her [*Two variants of the support problem*, Corollary 8 and Proposition 9](https://arxiv.org/pdf/0712.2815#page=6) on existence of a homomorphism with a controlled multiplier, and the work of Corrales-Rodrigáñez–Schoof and Larsen cited there. We give the kernel calculation, a way to distribute the tests across primes, and the descent consequences together. No novelty claim for the support theorem is intended.

## The observation

Take a connected semiabelian variety $G$ over a number field $K$ that is **geometrically isogenous to a product** of an abelian variety and a torus. Let $P\in G(K)$ have Zariski dense integer multiples over $\overline K$. Include the trivial group. A map of marked groups is a homomorphism sending the source point to the target point. These hypotheses include elliptic curves with a point of infinite order. They exclude arbitrary extensions of abelian varieties by tori and arbitrary marks.

For a good finite place $v$ write $r_v(P)$ for the order of the reduction. We omit finitely many places where the models, maps or points under consideration are not integral with good reduction. At a rational prime $p$ with binary length $k$, let
$$
 j(p)=1+v_2(k),\qquad L(p)=\text{the }j(p)\text{th prime},\qquad
 D_K(G,P)=\{v\mid L(p_v)\ \text{divides }r_v(P)\},
$$
where $p_v$ is the rational prime below $v$. Here the vertical bar after $v$ in the set notation means “such that.” At lengths $1,2,3,4,5,6,7,8$ the labels are $2,3,2,5,2,3,2,7$. We keep just membership of $v$ with its name, modulo sets of upper Dirichlet density zero. Equivalently the bit is a test for whether the mark belongs to the stable image of repeated multiplication by $L(p_v)$ on $G(k_v)$, with membership in that image giving bit zero. The schedule is our explicit choice. The reduction order itself is intrinsic.

**Recognition and maps.** For two such marked groups,
$$
 \boxed{\ D_K(G',Q)\ \subseteq\ D_K(G,P)
   \quad\Longleftrightarrow\quad
   \exists!\, f:G\longrightarrow G'\text{ over }K,\quad f(P)=Q .\ }       \tag{1}
$$
The inclusion is taken modulo density zero. It can even be tested using only the primes above rational primes splitting completely in any fixed finite Galois extension of $\mathbf Q$ containing $K$. In particular equality recovers the marked group up to unique isomorphism. These are statements about a whole infinite sequence. For any finite set of tests on an elliptic curve, use $[1+a]P$ with $a>0$ divisible by the observed orders. Every reduction is unchanged, although its canonical height is multiplied by $(1+a)^2$.

The proof gives a refinement. For a rational prime $\ell$ consider the band of places where $L(p_v)=\ell$. Inclusion of the target bits in the source bits **on that band alone** is equivalent to a homomorphism $f$ satisfying $f(P)=[c]Q$ for some positive $c$ prime to $\ell$. The maps for different $\ell$ glue without making independent choices of coordinates.

## Measuring the exact multiplier

We first allow all places and full orders. Form $C$, the Zariski closure of the integer multiples of $R=(P,Q)$ in $G\times G'$. It is a possibly disconnected algebraic group over $K$. Write $C^0$ for its identity component and $J=\ker(C\to G)$. The map $C^0\to G$ is surjective since the image is closed and finitely many translates cover the connected group $G$. Thus the component $R+C^0$ meets $J$. Projection to the second factor embeds $J$ in $G'$.

For every $\ell$ let $a_\ell$ be the exponent valuation $v_\ell(\exp J)$ if $J$ is finite and $+\infty$ otherwise. We claim
$$
 \boxed{\quad
 a_\ell=\mathop{\rm ess\,sup}_{v:\ \ell\nmid r_v(P)}
                          v_\ell r_v(Q),\qquad
 \{c\in\mathbf Z:\exists f,\ f(P)=[c]Q\}
       =\{c:[c]J=0\} .\quad}                                             \tag{2}
$$
The essential supremum ignores sets of upper Dirichlet density zero. It remains the same on the scheduled band and split primes described in (1). For positive-dimensional $J$ the right ideal of integers is zero. The notation $[c]J=0$ means that multiplication by $c$ kills the subgroup.

**Descent of the multiple.** If $f(P)=[c]Q$, then $f\circ\operatorname{pr}_1=[c]\operatorname{pr}_2$ on $C$ by density. This kills $J$. Conversely if $[c]J=0$, the second projection times $c$ factors through the faithfully flat quotient $C/J=G$ over $K$. The homomorphism is unique by density of the multiples of $P$. This proves the second equality and the upper bound on the first by reduction. The construction is valid for the whole disconnected group $C$.

**Finding the worst torsion in the right component.** Put $J_0=J\cap C^0$. The set $J\cap(R+C^0)$ is a coset of $J_0$. If $J$ is finite, that coset generates all of $J$ since $C/C^0$ is cyclic generated by $R$ and the differences of the coset give $J_0$. For each $\ell$ one member therefore has $\ell$-order exactly $\ell^{a_\ell}$. This does not require one member to work for every $\ell$ simultaneously.

If $J$ has positive dimension, the same coset contains a torsion point. Indeed multiply any point in it by an integer taking it into $J^0$, then divide the result there by the same integer and subtract. In characteristic zero the positive-dimensional semiabelian group $J^0$ contains points of arbitrarily large $\ell$-power order. Adding them gives torsion points in the coset with unbounded $\ell$-order.

Choose such a torsion point $T=(0,T_2)$ over a finite extension. Then $R-T$ has dense multiples in $C^0$. A multiple killing $T$ and the component group of $C$ already generates a dense subgroup of $C^0$, since multiplication on that connected group is surjective.

**Where the arithmetic enters.** A connected subgroup of a group geometrically isogenous to a product as above is again geometrically isogenous to a product. To see it, take the identity component of its preimage under a product isogeny. A connected subgroup of an abelian variety times a torus splits into those two kinds of factors, by [Perucca, Proposition 2.5](https://arxiv.org/pdf/0712.2812#page=3). Over a further finite field extension lift $R-T$ under the resulting isogeny onto $C^0$. Its lift has dense multiples too, since a proper closed subgroup has smaller dimension. Apply [Perucca's Theorem 3.1](https://arxiv.org/pdf/0712.2812#page=5) over that extension with $m=\ell$. It gives a positive Dirichlet density of places where the reduction of the lift has order prime to $\ell$. For $C^0=0$ the same conclusion is immediate.

At such places the $\ell$-primary component of the reduction of $R$ is exactly the $\ell$-primary component of $T$. Torsion of order prime to the residue characteristic survives after removing finitely many places. In particular $\ell\nmid r_v(P)$ and $v_\ell r_v(Q)=v_\ell\operatorname{ord}T_2$. Reduction orders of points already defined over $K$ are unchanged under residue extension, since the map on points is injective. This gives good witnesses downstairs. A single good witness suffices for the density and scheduling step below.

## Why the sampling rule works

Here are the two details needed when the bit is changed from prime to prime.

**A good witness persists on a Chebotarev set.** For any fixed $\ell$ and a good witness of residue characteristic different from $\ell$, take the Tate modules of the groups and compatible $\ell$-power division points of the two marks. These give continuous affine Galois actions. For a Frobenius element at the witness let $A$ denote a linear part and $b$ its translation. The number $v_\ell r_v(P)$ is the order valuation of the class of $b$ in
$$
                        T_\ell G/(A-1)T_\ell G .                          \tag{3}
$$
Indeed modulo $\ell^n$ this is the finite-field Kummer class, injective on $G(k_v)/\ell^n G(k_v)$ by the Kummer sequence. Cohomology of the procyclic finite-field Galois group in a finite module is the quotient by Frobenius minus one. Passing to the limit gives (3). Good reduction identifies the prime-to-characteristic torsion and division fibres with their reductions. The determinant of $A-1$ is nonzero, since its kernel on the Tate module would give unbounded rational torsion over the finite field. The same reasoning applies to $Q$.

Consequently (3) is locally constant at this element. For example, if $e=v_\ell\det(A-1)$, the quotient is killed by $\ell^e$ and the determinant valuation and class order can be read modulo $\ell^{e+1}$. Conjugation of the affine action preserves the order. Take simultaneous reductions to a large enough finite level. The conjugacy class of the witness in that finite extension gives a Chebotarev set on which the two order valuations are unchanged. To impose the split condition in (1), do the whole witness construction over a number field containing the prescribed Galois extension. The Chebotarev set there has positive prime-counting density. Places of absolute residue degree greater than one contribute $O(\sqrt x)$ up to norm $x$. All the remaining places lie over completely split rational primes in the prescribed extension. Pushing down has bounded fibres.

**The schedule meets every such set.** If a Chebotarev set over a number field has prime-counting density $\delta>0$, its sum of $1/Nv$ in $[2^{k-1},2^k)$ is $(\delta+o(1))/k$ as $k$ tends to infinity, by partial summation of the prime ideal theorem for that set. The degree-one restriction does not change this asymptotic. For the $j$th prime the schedule retains $k\equiv 2^{j-1}\pmod{2^j}$, giving reciprocal sum $(\delta 2^{-j}+o(1))\log\log x$ up to norm $x$. By partial summation this gives Dirichlet density $\delta 2^{-j}$. In passing to the lower field the lower Dirichlet density remains positive by bounded multiplicity. No uniform estimate as $\ell$ tends to infinity is needed. At a place of degree greater than one the schedule is still defined by the rational prime so that the bit commutes with extension.

This proves the essential supremum in (2) even under the stated restrictions. The $\ell$-band inclusion says exactly $a_\ell=0$. All bands together give $J=0$, proving (1). Equivalently the integers in (2) form an ideal of $\mathbf Z$ whose localizations are now determined. If they contain a unit at every prime, they contain one. The actual $a_\ell$ for $a_\ell>0$ in (2) use full orders of $Q$ or additional tests of its multiples. A lone comparison of two binary sets only tests whether they vanish.

## Least field and intermediate fields

For an extension $F/K$ the inverse image of a profile on the primes of $K$ gives the profile over $F$ up to finitely many places. Inverse image preserves density-zero errors by bounded multiplicity and the norm inequality. Restriction to profiles which actually arise is faithful by (1) and uniqueness of the marked maps. In particular pullback cannot conceal a disagreement between two such profiles, although it can conceal a difference between arbitrary subsets of primes.

Take $F/\mathbf Q$ finite Galois containing a field of definition. The subgroup of $\operatorname{Gal}(F/\mathbf Q)$ stabilizing the profile of $(G,P)$ modulo density zero is exactly the subgroup preserving its marked isomorphism class. For each stabilizer element (1) supplies a unique marked isomorphism from the conjugate. These satisfy the cocycle equation automatically, so ordinary effective finite Galois descent of quasi-projective groups with their marks gives a model over the fixed field. Any field of definition inside $F$ contains that fixed field. Enlarging $F$ replaces the stabilizer by its inverse image since a marked isomorphism over a further field descends by uniqueness. Taking a common Galois closure proves the least-field assertion for number fields in a fixed algebraic closure. The same uniqueness gives compatibility for maps in every tower.

**Limits.** This encodes all marked arrows in this category as reverse inclusions. It does not characterize which subsets arise, give a finite reconstruction algorithm from an oracle for the bits, or reconstruct the base primes from an unlabelled sequence. The bit function need not be preserved by general dilations of the point. Neither a height inequality nor agreement with an unpublished definition follows from uniqueness.

[Finite tests of the cosets and prime schedule](../../scripts/check_prime_profile.py) · [What the order relation recovers](../foundations/QUOTIENT-LATTICE.md)
