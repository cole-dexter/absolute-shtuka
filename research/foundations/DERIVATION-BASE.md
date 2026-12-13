# A universal differential on sequences of growing height

[Why an extension is necessary](CONSECUTIVE-INTEGERS.md) · [Passing to number fields](FIELD-DERIVATIONS.md) · [Height consequence](../heights/DIFFERENTIAL-HEIGHT.md) · [What we still need](ABSOLUTE-CANDIDATE.md)

**Proposed arithmetic base for the asymptotic problem.** This is a project construction, with a conditional existence proof. Its input is a scale of heights and rational arithmetic. Its coordinates are formal differentials. A representation of those coordinates must satisfy two explicit rules on ordinary **numbers**. Once those rules hold there is no need to prescribe a height inequality on each variety separately.

A critical distinction is that the derivatives below act on **sequences**. Each individual algebraic number has zero ordinary derivative over $\mathbf Q$ by separability. The construction does not supply a nonzero ordinary derivative of such a number, an object over $\operatorname{Spec}\mathbf Z$ at finite height, or an identification with Alpöge's unpublished work.

## The field, algebra and arithmetic rules

Choose any positive real scale $H_i\to\infty$ and nonprincipal ultrafilter $\mathcal U$ on the indices. Equality and estimates for a sequence are understood along $\mathcal U$. Write
$$
 F=\{x=[x_i]\in\mathbf Q^{\mathcal U}:h(x_i)=O(H_i)\},\qquad
 F_0=\{x:h(x_i)=o(H_i)\}\subset F.
$$
Here $h(a/b)=\log\max(|a|,|b|)$ in lowest terms. The usual sum and product inequalities make both sets fields. For $F_0$ the ambient field is $F$. The constant field $\mathbf Q$ is relatively algebraically closed in $F$, since a fixed polynomial has a finite set of rational roots. In general $F_0$ is larger. Write $x$ for a sequence as well as its class.

Form the canonical commutative algebra
$$
     \mathcal S(F)=\operatorname{Sym}_F\!\left(
                   \bigoplus_{j\ge1}\Omega^1_{F/\mathbf Q}\right).
                                                                    \tag{1}
$$
Use $d_jx$ for $dx$ in copy $j$. These are universal derivations into (1). The copies allow determinants of any size. They are **separate first variations**, with no rule yet for differentiating a derivative. For an independent tuple $x_1,\ldots,x_n$ over $\mathbf Q$, the $d_jx_b$ are algebraically independent over $F$, by a transcendence basis in characteristic zero. For dependent tuples use additivity, the Leibniz rule and implicit differentiation. In particular $d_j\log x$ means $d_jx/x$.

For one index $i$ take any table $c_{i,p}\in\mathbf F_p$, one entry at each rational prime. Its additive reading on a nonzero rational number is
$$
    \ell_{c_i}(x_i)=
       \sum_{p\mid\mathrm{num}(x_i)\mathrm{den}(x_i)}
          \frac{[c_{i,p}]\,v_p(x_i)}p\pmod{\mathbf Z},                   \tag{2}
$$
where $[c]$ is any integer lift. The reading is independent of the lifts, and multiplication adds readings. Numerator and denominator have opposite signs in $v_p$. This is a map to $\mathbf Q/\mathbf Z$.

A representation of (1) will mean an **injective $F$-algebra map**
$$
                        \iota:\mathcal S(F)\hookrightarrow F^{\mathcal V} \tag{3}
$$
for a further ultrafilter $\mathcal V$ on some set. Embed $F$ diagonally. For each $j$ keep a table of the above kind at each inner index $i$ and each outer index. Write $\partial_j x=\iota(d_j x)$. For every $x\in F^\times$ and $j$, at $\mathcal V$-almost every outer index require the following for the inner sequences $b_i$ representing $\partial_j\log x$ and the same tables for all arguments:
$$
 \boxed{\qquad
        b_i\bmod\mathbf Z=\ell_{c_i}(x_i),\qquad
        \log^+|b_i|=o(H_i).
       \qquad}                                                         \tag{4}
$$
Use $\log^+0=0$. The table has a separate column for each $j$, suppressed in (4). All equalities at the inner level hold on a set in $\mathcal U$. The little-oh means an actual inner limit of zero. The outer index set may depend on the finite list being checked **through membership in the filter**. The map and the tables are fixed once for the whole field. In particular every finite list of arguments, equalities and nonvanishings in (3)–(4) is realized together. Nonvanishing is imposed only for nonzero elements of (1).

The first rule is equivalent to integrality of $p b_i$ at $p$ and
$$
                          p b_i\equiv c_{i,p}v_p(x_i)\pmod p
$$
for **all** primes simultaneously at that inner index. Indeed the other summands in (2) are $p$-integral. These conditions imply that the denominator divides the radical of the numerator times denominator of $x_i$. With the second rule this gives $h(b_i)\le 2 h(x_i)+o(H_i)$. In particular the derivative respects the sublinear subfield in the corresponding outer sense. It need not kill every sublinear element. The table entry at any fixed standard prime is zero almost everywhere by testing the constant number $p$.

## A criterion for the global inequality

The following equivalence is our proposed test for this base.

* **Arithmetic realization.** For every choice of $\mathcal U,H$ as above, (3)–(4) exist.
* **Rational height statement.** The qualitative [truncated height inequality](../heights/LOG-HEIGHT.md) holds for all smooth geometrically integral projective pairs over $\mathbf Q$ with strict normal crossings boundary.

The forward implication and its [extension to algebraic points](../heights/DIFFERENTIAL-HEIGHT.md) are determinant arguments. Only (3) on determinants and (4) will be needed there. In the reverse direction we use [OpenAI's short tangent implication](../heights/SHORT-TANGENTS.md), including its geometric background. Thus our separate [conditional proof of the rational statement](../heights/LOG-HEIGHT.md) would give the representation from the [external tensor geometry](../heights/PLANAR-INPUT.md#what-we-import). This is an equivalence of qualitative statements under the cited geometric background. It is not an independent verification of the preprints.

## Proof of realization on finite tests

Take finitely many elements of $F$ and a finitely generated subfield $E/\mathbf Q$ containing them. We can include all coefficients in any finite number of nonzero polynomial tests in (1). Use the analogous symmetric algebra over $E$. It injects into (1) since a transcendence basis for $E$ extends to one for $F$. We will realize any finite list of instances of (4) and require **each of the specified nonzero tests to stay nonzero**. Work over $F$ itself for this finite problem.

The generators of $E$ give a generic sequence on an irreducible rational locus with function field $E$. The defining ideal is the kernel of evaluation at these elements in $F$. It is finitely generated, so all the relations hold at once along $\mathcal U$. Relative algebraic closedness of $\mathbf Q$ gives geometric integrality in characteristic zero. Take a smooth projective model $Y$ resolving also the union of zeros and poles of the finitely many tested nonzero functions into a strict normal crossings boundary $D$. The lifted points are generic and have height $O(H)$ by fixed rational evaluation on an isomorphism open. In dimension zero the functions are rational constants and the assertion is immediate with zero table.

Apply [the short tangent assertion (1)](../heights/SHORT-TANGENTS.md#what-is-needed-for-a-line). Its independent tangent vectors give an $F$-basis of $\operatorname{Der}_{\mathbf Q}(E,F)$ by evaluating differentials at the generic point. In fact the generic tangent bundle is the dual of $\Omega^1_{E/\mathbf Q}$, and the evaluations of these vectors have height $O(H)$ by the denominator and archimedean bounds below on the chosen generators.

For a function $x$ on the list, $d\log x$ is a global section of $\Omega^1_Y(\log D)$, since locally it is a sum of fixed integral multiples of log parameters and an ordinary differential of a unit divided by that unit. Its norm is bounded at infinity. At good primes its vector pairing is integral after multiplication by $p$ and the residue against $\theta_p$ is $v_p(x_i)\bmod p$. Thus each tangent vector supplies the **same scalar** $c_{i,p}$ for every listed function. At the excluded primes the norms of these fixed sections are bounded, so multiplying the entire basis by one fixed positive integer makes the evaluations integral there. Set those entries to zero and multiply the other entries by that integer. This proves (4) simultaneously. The height bound following (4) applies in particular to a generating list, which we may always include. For any other element of $E$ use the quotient rule at the generic point.

Suppose the tests involve copies $1,\ldots,r$. For each copy take an independent **choice of coefficients** of a linear combination of that basis. The product of all specified polynomial tests is a nonzero polynomial over $F$ in the coefficient variables. Indeed evaluation on a variable derivation in each copy identifies the symmetric algebra, after scalar extension, with polynomial functions on the product of the tangent spaces. A nonzero polynomial of total degree $D_*$ cannot vanish on the full grid $\{0,\ldots,D_*\}$ in every variable by univariate interpolation and induction. Choose integer coefficients on this grid making the product nonzero. They are standard bounded integers, so (4) is preserved by taking the same linear combinations of the tables. This proves the finite assertion. There is no restriction to a universal prescribed nonzero residue at a particular prime.

## One map from all finite tests

Index the outer system by finite sets of tests, including requests for specified arguments and copies. Choose an ultrafilter containing every tail under enlargement. This uses the ultrafilter lemma and the finite intersection property. At each index use the previous construction. Assign arbitrary values, say zero, to arguments and table columns outside that finite construction. Each fixed additivity or product relation is satisfied on a tail, since inside the chosen field the maps are genuine derivations. Thus these families define derivations $F\to F^{\mathcal V}$, and hence the map from (1). Each nonzero polynomial in (1) is kept nonzero on a tail. This proves injectivity. Each instance of (4) holds on a tail with the **same** tables at that index.

The algebra (1) is fixed by a universal property. The realization, its residue choices and the ultrafilters are not canonical. On any countable subfield of $F$, with countably many tests over that subfield, one can do the construction in a single inner sequence by diagonalization. Enumerate the tests, realize the first $m$ at once and choose a decreasing sequence of sets in $\mathcal U$ on which they all hold pointwise with archimedean loss at most $H_i/m$, also requiring $i\ge m$. At $i$ use the largest applicable $m$. Each fixed test holds in the limit. In this version injectivity is for the symmetric algebra **over that countable field**. [Consecutive integers](CONSECUTIVE-INTEGERS.md) show why a simultaneous scalar derivative on the whole inner field with one inner table cannot work, even if injectivity is dropped.

## Reading the construction

One may start with the free differential algebra (1) without assuming any global conclusion. Rule (2) specifies the allowable principal parts of its logarithmic generators. A linear combination can have cancellations at an entire crossing. The second rule in (4) prescribes an archimedean size. The issue is the simultaneous realization of these two rules with no extra polynomial identities. This condition is powerful enough to be equivalent to a major height problem. Postulating it without proof would simply move that problem into the definition.

[Equivalent criterion on ordinary rational inputs](FINITE-CRITERION.md) · [A presentation by trilinear forms](PENCIL-TENSOR.md)
