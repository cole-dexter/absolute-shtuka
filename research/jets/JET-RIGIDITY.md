# When is the Frobenius orbit forced?

**Our reconstruction within arithmetic jet spaces.** There are two distinguished ways to put a point in the same space of jets. One can be characterized by a fixed locus. The other is the unique lift of the whole curve preserving the origin, whenever such a lift exists. There is a precise asymmetry between the two. The fixed locus cannot be the image of a natural retraction, even if one allows jets at every prime and of every order.

These statements concern the specified geometric category. The choice of that category is our hypothesis. The arguments below do not identify Alpöge's definition.

**What if no pointed section exists?** The [ordinary two-ghost comparison](JET-TRANSFER.md) applies to every elliptic curve over the rationals at good primes at least five. It replaces the missing lift by an integral map with an exactly determined multiplier. This is the more general part of our candidate.

## One diagram

For the cubic over $\mathcal O_K[1/6]$, $K=\mathbf Q(\zeta_3)$, take the relative arithmetic jets of [the Witt comparison](WITT-COMPARISON.md). For a finite level $\mathfrak n$ let $C_{\mathfrak n}$ be the simultaneous equalizer of truncation and Frobenius in each direction. The diagram is
$$
 C_{\mathfrak n}\ \lhook\joinrel\longrightarrow\ J_{\mathfrak n}E
       \ \xleftarrow{\ s_{\mathfrak n}\ }\ E,\qquad
                  \pi_0:J_{\mathfrak n}E\longrightarrow E .
$$
Here $\pi_0$ selects the initial ghost. The right arrow is specified by **only**
$$
              \pi_0 s_{\mathfrak n}=\mathrm{id},\qquad
              s_{\mathfrak n}(O)=O.
$$
It is a scheme morphism over the base. We need not postulate a group law for the arrow, compatibility between levels or even a choice of CM generators. All follow. On the left, [the equalizer theorem](WITT-COMPARISON.md#a-characterization-of-the-integral-model) identifies $C_{\mathfrak n}$ with the modified model for marks. Thus there are two arrows out of $C_{\mathfrak n}$ into $J_{\mathfrak n}E$, the inclusion and $s_{\mathfrak n}\pi_0$. Their difference gives the [additive displacement](WITT-COMPARISON.md#a-splitting-through-all-orders) at each completion. In the slice with all other indices zero its initial point is zero and its additive coordinate on a mark $A$ has ghosts $(1-\alpha)\ell_E(A)/p$. More generally, at a place $v$ the slice with other indices $\mathbf j$ starts at $A-(\prod_{w\ne v}\psi_w^{j_w})A$. Its additive ghosts are unchanged because the Frobenius orbit has zero additive component in every slice.

### A criterion for any abelian scheme

Let $A$ be an abelian scheme over a localization of the integers of a number field. Use relative jets at finitely many **unramified** places with positive levels, residue cardinalities $b_v$, and local uniformizers $p_v$ the rational residue characteristics. The following conditions are equivalent.

1. At the indicated multi-level the initial projection has an origin-preserving section.
2. For each place $v$ in the level the $b_v$-power Frobenius of the special fiber lifts to an endomorphism $\psi_v$ of the abelian scheme, defined over the base.

When they hold, the section is unique. Its ghost at the divisor with exponents $\mathbf i$ is $\prod_v\psi_v^{i_v}$. All the lifts commute, and sections then exist compatibly at **all** orders in these places.

**Proof.** Each ghost of a pointed section is a morphism $A\to A$ taking zero to zero. Rigidity of abelian varieties on the generic fiber and flatness make it a homomorphism. Consecutive ghosts in direction $v$ specialize to maps related by composition with $b_v$-power Frobenius, as follows by decomposing the other directions into copies at $v$. Thus the first such ghost lifts Frobenius. Specialization of endomorphisms is injective. Indeed an endomorphism specializing to zero kills every prime-to-$p_v$ torsion group by finite étaleness over the local ring, hence is zero by density on the geometric generic fiber. This also proves uniqueness of every higher ghost by induction. Each $\psi_v$ commutes with every base endomorphism because $b_v$-power Frobenius does so after specialization. In particular the displayed product makes sense.

Conversely suppose these lifts exist. At $v$ work on completed affine charts in the source and lift $b_v$-power Frobenius on a chart to $\sigma$ by smoothness. For the proposed ghost $P_i$ in any one slice, $P_{i+1}=\psi_v P_i$ and $P_1\equiv\sigma P_0\bmod p_v$. If two points agree modulo $p_v^a$, $a\ge1$, then their difference lies in the formal kernel at depth $a$. Its image under $\psi_v$ lies at depth at least $a+1$, because the linear term vanishes modulo $p_v$ and $2a\ge a+1$. Since $\psi_v$ is defined over the coefficient ring, induction gives
$$
                  P_{i+1}\equiv\sigma P_i\bmod p_v^{i+1}.
$$
The [ghost criterion](WITT-COMPARISON.md#a-splitting-through-all-orders) applies coordinatewise. As in the [integral change of jets](JET-OPERATORS.md#how-the-two-fields-fit-together), all required divisions hold in the local rings by reduction modulo the indicated powers, so these are algebraic maps. Away from the level all ghost factors are independent. Generic agreement and flatness give gluing, uniqueness, the group law and compatibility. This proves the criterion.

The ingredients are classical rigidity, the Frobenius lift description of Witt geometry and specialization. See [Borger, part I](https://arxiv.org/abs/0801.1691) and [part II](https://arxiv.org/abs/1006.0092). Our point is the consequence for the two arrows in this particular candidate.

### What does field independence mean here?

The [CM calculation](FROBENIUS-SHIFT.md#which-frobenius) gives condition 2 over $K$ for our curve at every good place. For conjugation-stable levels the diagram therefore descends by uniqueness to $\mathbf Z[1/6]$. Conjugation permutes split directions and fixes the inert directions. The construction uses descent of the **relative** jet scheme, with both split directions retained.

Over $\mathbf Z[1/6]$ the **ordinary** jets have no pointed section as soon as one prime occurs. A rational endomorphism is integer multiplication, whose degree is a square, whereas the required Frobenius has degree $p$. Equivalently the [integral map between the two jet theories](JET-OPERATORS.md#how-the-two-fields-fit-together) cannot lift the descended section to an ordinary one. The comparison operator itself does pull back.

The fixed loci also distinguish the conventions. At split primes the map on them is the projection from modification level $2m$ to $m$. At inert primes first project from $2m$ to $m$, then include the components of the $b=p^2$ model whose labels come from the $p$ model. This follows by [unramified comparison of centers](ARITHMETIC-MODIFICATION.md#the-local-operation) and generic agreement. At infinite level over the unramified quadratic completion $W$ the ordinary fixed locus retains only $E(\mathbf Z_p)$ among $E(W)$ by the digit criterion. Already at 5 the point $(1,\sqrt{577})$ outside $E(\mathbf F_5)$ on reduction distinguishes them. Thus requiring ordinary jets and changing residue degrees after extending fields are mathematically distinguishable hypotheses.

## Recovering the field and comparing every intermediate step

**Minimal field in this category.** Among number fields $L$, the least one by inclusion over which this cubic admits the pointed section for every good unramified place, with the native residue sizes of $L$, is exactly $K$. In fact the fields with the property are precisely the fields containing $K$. The section here is a morphism over the integer base of $L$ away from 2 and 3, for each finite level. For $L\supset K$ at $w\mid v$ use $\psi_v^{f(w/v)}$ where $f$ denotes residue degree. Its reduction is the required power of Frobenius. Conversely if $K\not\subset L$ the endomorphism ring over $L$ is $\mathbf Z$ since the nontrivial CM conjugation acts. Infinitely many good rational primes split completely in the normal closure of $L$ by Chebotarev. At a place above any one of these, degree $p$ is impossible. This even rules out deleting any fixed finite list of places to repair the problem. The field is therefore recoverable from the demand for pointed sections. It need not be guessed from a particular mark.

**Integral change of jets in a tower.** Let $V\subset V'$ be finite extensions of complete local integer rings with uniformizers $\pi,\pi'$, ramification index $e$ and residue degree $f$, and let $X/V$ be smooth separated of finite type. Use the respective local relative Witt jets, whose ghosts use $(\pi,b)$ and $(\pi',b^f)$. In particular the local arguments for the criterion above work at a ramified place using the uniformizer and divisibility by it, since $b$ is divisible by $\pi$. For $m\ge0$ there is a canonical morphism
$$
       (J^V_{fm} X)_{V'}\longrightarrow J^{V'}_m(X_{V'}),
       \qquad (P_i)_{i=0}^{fm}\longmapsto(P_{fi})_{i=0}^m
       \quad\text{on ghosts}.                                       \tag{1}
$$
This does not require the residue automorphism of the smaller degree to lift on the ramified extension. On a completed smooth source chart **before** base change choose a $V$-linear lift $\sigma$ of $b$-power Frobenius. Its $f$-th iterate extends by the identity on $V'$ and then lifts $b^f$-power Frobenius. Iterating the original ghost congruences gives
$$
            P_{f(i+1)}\equiv \sigma^f P_{fi}
                \pmod{\pi^{fi+1}} .
$$
After base change the precision is $e(fi+1)\ge i+1$ in powers of $\pi'$. The triangular extraction and algebraization argument above proves (1). On the fixed loci this is exactly the [map of modifications](ARITHMETIC-MODIFICATION.md#the-local-operation) from level $fm$ to level $efm$ followed by truncation to $m$, by generic agreement. On pointed sections it replaces $\psi$ by $\psi^f$. Both statements and (1) commute through every intermediate field because residue degrees and ramification indices multiply and generic agreement determines the maps. In a global extension use the old index $i_v=\sum_{w\mid v}f(w/v)i_w$ in the ghost formula, with the old level taken large enough for these sums. At any one $w$ the other indices over $v$ just add a nonnegative starting shift, which can only improve the congruence. This rule also composes by multiplicativity of residue degree.

**The displacement in the same square.** Start over a completion of $K$ at a good prime with $\pi=p$. For a jet with additive ghosts $y_i=\ell_E(P_{i+1}-\psi P_i)/p$ as in the [local splitting](WITT-COMPARISON.md#a-splitting-through-all-orders), its image has divided logarithmic differences
$$
  y'_i=\frac{\ell_E(P_{f(i+1)}-\psi^f P_{fi})}{\pi'}
        =\frac{p}{\pi'}\sum_{j=0}^{f-1}\alpha^{f-1-j} y_{fi+j}.
                                                                    \tag{2}
$$
This is telescoping in the group law. On the completed source of (1) all these differences are already congruent to $O$ modulo $p$. No logarithm isometry on the entire $\pi'$-kernel is assumed. The pulled-back expressions are genuine relative additive Witt ghosts on that completed source. No extension of these divided logarithms to arbitrary ramified target jets is claimed. For a lift $\sigma$ as above, the old scalar congruences for the summand indexed $fi+j$ gain at least $fi+j+1$ powers of $p$ on passing to index $fi+j+f$ and comparing with $\sigma^f$. Multiplication by the displayed integral factors preserves the required precision. The same triangular argument applies on completed charts.

For constant ghosts the multiplier is $(p/\pi')(1+\alpha+\cdots+\alpha^{f-1})$, with the sum a unit. A depth $k$ of the original divided difference becomes **exactly** $ek+e-1$ in the new normalized valuation. On torsion-free inputs dividing by the known scalar recovers the original reading. The scalars compose because the geometric sums for successive residue degrees multiply with the second ratio $\alpha^f$. More generally grouping the blocks in (2) gives the same weighted sum in a tower. The comparison explains both the extra $e-1$ from a single native modification and the unchanged depth after matching the scales. It makes no claim of effective descent for arbitrary ramified jets.


The [Lean proofs](../../formal/WittComparison.lean) verify block congruences, telescoping and the composition of the weighted sums. The [tower checks](../../scripts/check_jet_operators.py) use scalar ghosts, a ramified quadratic uniformizer and residue degrees 2, 3, 4 and 6. They compare both intermediate paths and test 80 depth readings. The geometric argument is independent of those samples.

## No universal projection onto the fixed locus

There is a second rigidity result. Let $\mathcal J$ be the **functor** of compatible jets through all finite levels in an infinite set of good primes. Work either with ordinary jets over $\mathbf Z[1/6]$ or relative jets over $\mathcal O_K[1/6]$. The test category is all algebras over that base. Normalize transformations by requiring the origin to map to the origin.

* Every natural transformation $\mathcal J\to E$ with this normalization is a finite sum of endomorphisms applied to individual ghosts.
* If it takes values reducing to the identity at infinitely many of the specified primes on every test ring, it is zero.
* Every normalized natural transformation to the simultaneous fixed locus in $\mathcal J$ is zero. In particular there is no natural retraction to that locus.

These restrictions concern a single algebraic output on all test rings. They allow a family of local outputs indexed by primes, with each output subject to its own depth test.

**Proof of finite dependence.** Over the fraction field the functor is the full product of copies of $E$ indexed by finite-support multi-indices. Choose an affine open $U$ containing $O$. Its infinite product is affine, the spectrum of the filtered colimit of finite tensor products. The target $E$ is of finite presentation, so on this product the map factors through finitely many coordinates by [the limit property](https://stacks.math.columbia.edu/tag/01ZC). Set all other coordinates to $O$ to obtain a morphism on the corresponding finite product of whole curves. It is a homomorphism by rigidity and hence a sum of endomorphisms.

On any product of nonempty affine opens this formula agrees with the original map. Indeed the intersection with the first product is dense. Finite products of these opens are geometrically integral and their coordinate rings inject into the corresponding rings on the intersections, so the same holds in the filtered colimit. Use separatedness of the target. Every tuple over a local algebra lands in such a product by choosing opens containing the respective closed images. Localization therefore proves agreement on all generic test rings.

All these particular endomorphisms extend integrally (integer or Eisenstein multiplication). To see that no extra transformation can be supported at the bad fibers of the jet projection, test again on a local algebra, this time with residue characteristic $p$ in the specified set. Localize the base at the underlying prime. All other directions become independent copies of the $p$-direction. In each copy choose an affine open of $E$ containing the closed image of the initial point. Every finite Witt point of this copy lands there. The corresponding Witt ring of a local algebra with $p$ in its maximal ideal is local, with units detected by the initial coordinate, as follows by triangular inversion of Witt multiplication. Thus the whole tuple factors through a product of inverse limits of jets of affine opens. This product is represented by an affine flat scheme, since the finite jet charts are affine smooth over the localized base and filtered colimits of flat algebras are flat. On this scheme generic agreement forces equality by separatedness. When there is no specified direction at the residue place the same argument uses ordinary affine opens. This proves finite dependence integrally.

Now take a place outside the finite set of variables in the formula. The initial points in all its relevant copies are independent on the special fiber. Each can be extended to all jet orders locally, for instance over the residue field's algebraic closure by smooth lifting through the truncated Witt rings. If the output always reduces to zero, varying these points separately forces every coefficient to specialize to zero. Specialization is injective. This proves the second assertion.

For the third assertion compose with the initial projection. In the special fiber of every specified place that projection on the fixed locus factors through the finite reduced rational centers. The sum of endomorphisms from the preceding paragraph now has image in a finite set on a connected product of curves, hence is zero since it preserves zero. This suffices at just one place outside its finite support. All remaining ghosts of the putative transformation agree with this zero initial point. On the flat affine test charts above that implies the transformation is zero, by generic injectivity and separatedness at every finite level. A retraction would have to fix the origin and the generic diagonal, a contradiction.

**Limit of the conclusion.** There is no contradiction between this result and comparing the two lifts of an already integral mark. In the diagram the source of both comparisons is the fixed locus, and the output can retain an entire sequence of local data. A single natural elliptic output on unrestricted jets would discard too much. We still lack an argument comparing the archimedean height to the aggregate of these local data.
