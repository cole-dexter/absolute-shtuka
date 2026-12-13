# A full tensor embedding of rational mixed Hodge structures

[Simultaneous specialization](COMPLEX-RESIDUES.md) · [Rational transport](INFINITE-TRANSPORT.md) · [A marked elliptic curve](HODGE-MARK.md)

**Project theorem for review.** The rational category obtained from our global stratifications contains a full exact tensor copy of the category of rational mixed Hodge structures. One choice works for the entire category, and the copy is closed under subquotients. Thus the rational tensor group of any of these Hodge structures occurs with the actual rational space and its tensor relations. The embedding uses the Hodge data as input. It is noncanonical and does not give an arithmetic comparison theorem for reductions of varieties, a bound on heights or a flow of Frobenius.

We first give a statement solely about vector spaces. The Hodge input will then be [Deligne, *Théorie de Hodge II*, §§1.2 and 2.3](https://www.numdam.org/item/PMIHES_1971__40__5_0.pdf), in particular the functorial splitting in Lemma 1.2.11 with increasing weight convention as in 1.2.13.

## Complex gradings of rational spaces

Fix $r\ge1$. Take finite-dimensional rational vector spaces $V$ with a finite direct sum decomposition
$$
                    V_{\mathbf C}=\bigoplus_{a\in\mathbf Z^r}V^a .
$$
Use rational linear maps preserving every summand, with tensor labels added. Fix one [embedding of complex scalars into a reduced product](COMPLEX-RESIDUES.md) along an infinite set $S$ of primes. On each space take a full lattice. Apply the embedding to the entries of the projectors onto the summands. For all but finitely many $p\in S$ their representatives are pairwise orthogonal idempotents summing to one, of the correct ranks. Give their respective images the weights
$$
                 w_p(a)=p\sum_{i=1}^r a_i p^{i-1}\quad\in\mathbf Z_p.     \tag{1}
$$
On any fixed finite list of distinct labels these integers are distinct eventually, since the difference is a nonzero polynomial. Give the lattice trivial grading at the exceptions and outside $S$. This is a [global object](GLOBAL-WEIGHTS.md#one-ordinary-lattice-and-many-gradings) with zero first-order transport. All weights here are **ordinary integer** weights at their individual primes. The object typically does not have finite support.

Pass to the [rational category](INFINITE-TRANSPORT.md#the-category-after-inverting-integers). For two objects, a rational matrix $B$ is a morphism precisely if it preserves the reductions at almost all primes. Taking the union of their lists of labels, this is equivalent to
$$
                          B P_a=P'_a B
$$
over $\mathbf C$ for every pair of corresponding projectors, with zeros at missing labels. Indeed (1) eventually separates the labels and every nonzero complex entry has nonzero reduction almost everywhere on $S$. The same construction preserves composition and identity, and choices of lattices and of finitely many exceptions give canonical isomorphisms inducing the identity on the rational space. Tensor compatibility follows from the ordinary product formula for projectors on a tensor product and additivity of (1). The unit and duals correspond, and exactness is detected by the faithful exact underlying vector space functors. This proves a full exact symmetric tensor embedding.

Moreover a rational subspace is graded over $\mathbf C$ if and only if its reductions are stable under all the assigned projectors almost everywhere. Test the projection from the subspace to its ambient quotient after each projector. This identifies all subobjects, and the same reasoning gives the quotient statement.

## Apply it to the Deligne splitting

For a rational mixed Hodge structure take its complex splitting $V_{\mathbf C}=\bigoplus I^{a,b}$ with
$$
         W_n=\bigoplus_{a+b\le n}I^{a,b},\qquad
                         F^j=\bigoplus_{a\ge j}I^{a,b}
$$
after complexification. In the increasing weight convention an explicit formula, writing $n=a+b$, is
$$
     I^{a,b}=F^a\cap W_n\cap
         \left((\bar F^b\cap W_n)+
            \sum_{l\ge1}(\bar F^{b-l}\cap W_{n-l-1})\right).             \tag{2}
$$
Every rational map preserving $F$ and $W$ preserves (2) since it also preserves conjugates. Conversely preservation of all summands implies preservation of both filtrations. The formula gives
$I^{a,b}\otimes I^{c,d}\subseteq I^{a+c,b+d}$ for the tensor filtrations, by multiplying out the two sums in (2). A term in which either factor has a positive index $l$ gains the required extra weight decrease. Equality after summing the corresponding terms follows by directness and total dimension. This gives the tensor assertion using (1) for $r=2$.

If a rational subspace is stable under this bigrading, the induced weight and Hodge filtrations give a mixed Hodge substructure. Indeed on the weight graded pieces the splitting becomes the pure Hodge decomposition, and the rational subspace is stable under conjugation there. The induced filtrations are therefore opposed in each weight. This proves closure of the image under subobjects and quotients. Consequently taking the full tensor category generated by a single Hodge structure gives exactly the original Tannakian group with its rational fibre functor. For a pure structure this is its Mumford–Tate group. No equality of that group with an arithmetic Galois group is presupposed.

## Where integral transport fails

There is a sharper obstruction if one asks for compatibility at **every** prime. Suppose a functor on all torsion-free integral Hodge structures takes their original lattices and maps to those same lattices and maps, with some global integral transport. For any object $M$, prime $p$ and subspace $U\subset M/pM$, the inverse image of $U$ is a finite-index sublattice with the induced rational Hodge structure. The inclusion is a morphism. Its mod-$p$ image must therefore be graded. Since $U$ was arbitrary, **every** subspace is graded. The grading at $p$ has only one weight, since a line joining two distinct weights would violate this property.

Apply the same argument to $M\oplus\mathbf1$ and the two natural inclusions. The only weight must be zero. This holds at every prime, so such a functor has trivial transport everywhere and cannot be full, for example on two different Tate types. The argument applies already in the pure case for the all-subspace conclusion, and in the mixed category for the direct sum with the unit. Thus the finite exceptions in the embedding are mathematically necessary if all integral lattices and their maps are required.

One can retain the lattice separately and use **integral maps preserving the gradings at almost all primes**. With that convention the same construction is fully faithful on torsion-free integral mixed Hodge structures. This different convention remembers torsion distinctions in marked extensions. The [elliptic calculation](HODGE-MARK.md) gives an example.

## Relation to the arithmetic tensor comparison

The projectors in this construction can encode a Hodge filtration by its split pieces. A filtration alone need not specify those pieces. Further, none of the specializations in (1) asserts the estimates at all places used in the [adelic comparison](../heights/ADELIC-RULES.md). One can even choose $S$ so sparse that $\sum_{p\in S}1/p$ converges. The ability to store tensor relations is separate from forcing the simultaneous reductions and height controls of a single arithmetic family.
