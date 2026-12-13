# Iterated variations and the exact prime layers they remove

[The first variation](DERIVATION-BASE.md) · [Why a larger field is needed](CONSECUTIVE-INTEGERS.md) · [Straightening on an elliptic curve](../jets/INVARIANT-CUBE.md)

**Project construction.** Assume the arithmetic realization property for rational sequences at every height scale. It gives compatible higher variations at all finite orders, with a useful local calculation. The variables are separate square-zero directions. We do not assume an inner arithmetic derivation, a commuting system of operators on one field or a Frobenius lift on $\operatorname{Spec}\mathbf Z$.

## A sequence of fields

Start with $F^{(0)}=F(H,\mathcal U)$ as in the [first-order definition](DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules). We use its equivalent [finite criterion](FINITE-CRITERION.md), so we can take ultrafilters on arbitrary index sets with $H\to\infty$ along the filter. In the finite-criterion proof only fixed finite lists, a limit $H\to\infty$ and the ultrafilter lemma are needed.

Suppose $F^{(j-1)}$ has been built. Take a realization there, using the first copy of the differential. Flatten the outer ultrafilter and the previous one by the product rule “for almost every new outer index, for almost every previous index.” Pull $H$ back unchanged. Take the entire rational field of moderate height for that product as $F^{(j)}$. The first variation belongs to it, since for fixed $x\ne0$
$$
             h(\partial_j\log x)\le 2h(x)+o(H),\qquad
             h(\partial_j x)\le3h(x)+o(H).
$$
These bounds concern representatives along the product filter and use the [residue and archimedean rules](DERIVATION-BASE.md#the-field-algebra-and-arithmetic-rules). More precisely every element of the iterated ultrapower has a representative in the flattened ultrapower of $\mathbf Q$, by choosing representatives and using the product filter. We only need the moderate bound for this derivative and the diagonal field inside it. Thus
$$
          F^{(j-1)}\subset F^{(j)},\qquad
          \partial_j:F^{(j-1)}\longrightarrow F^{(j)}
$$
are defined. All previous relations and bounds survive in subsequent fields. The subfield of sublinear-height elements maps to the corresponding subfield. Integer sequences have integral variations since the denominator of each log reading divides the radical of its input. By [separable extension](FIELD-DERIVATIONS.md) the construction also works on the algebraic closures in bounded-degree sequences. Each stage is compatible with conjugation on the old algebraic closure and with passing through intermediate fields. The explicit prime-layer formulas below concern **rational** sequences.

## Universal higher tangent data

For $I=\{i_1<\cdots<i_k\}\subseteq[r]$ put $x_I=\partial_{i_k}\cdots\partial_{i_1}x$ and $x_\varnothing=x$. Let
$$
 R_r(F^{(r)})=F^{(r)}[e_1,\ldots,e_r]/(e_1^2,\ldots,e_r^2),
 \qquad e_I=\prod_{i\in I} e_i,\qquad
                       T_r(x)=\sum_{I\subseteq[r]} x_I e_I .
$$
This is a ring homomorphism on $F^{(0)}$ reducing to the given embedding at the origin. Indeed each step sends every coefficient $y$ to $y+e_j\partial_j y$. Equivalently $(xy)_I=\sum_{J\subseteq I}x_J y_{I\setminus J}$. Setting the last variables to zero recovers every earlier stage. For each fixed $r$ and $x\ne0$,
$$
                     \log^+\max_I|x_I/x|_\infty=o(H).                  \tag{1}
$$
Apply the first-order size rule successively to nonzero arguments. Once a coefficient is identically zero in its field, its subsequent derivatives vanish.

There are **no additional polynomial relations** among the positive-order coordinates of a transcendence basis over the initial field. In fact if $x_1,\ldots,x_d$ are independent over $\mathbf Q$ then the collection of all $(x_a)_I$, including the empty slots, is independent over $\mathbf Q$. At stage $j$, all newly adjoining coordinates are derivatives of the earlier independent collection. They are algebraically independent over $F^{(j-1)}$ by injectivity on one symmetric algebra. This proves both claims by induction. For any other input, its algebraic equations determine its lifts uniquely once the lifts of a transcendence basis and the zeroth coordinates have been specified. To see this, work through the nilpotent ideal one degree at a time. Each correction to a minimal polynomial equation is multiplied by the nonzero ordinary derivative of that polynomial. Thus these are generic iterated tangent coordinates in characteristic zero. This assertion is algebraic. The realizations and their residue tables need not be unique.

## An exact local formula

Fix $x\in F^{(0)\times}$ and $r$. At a representative index write $m=v_p(x)\in\mathbf Z$, with signs for poles, and let $c_{j,p}$ be the table entry used at stage $j$, pulled forward to the common product. The following assertions hold at almost every index **for all primes together**. This follows by applying the first-order conditions to the finite list of all earlier nonzero coefficients. At a given prime
$$
 \boxed{\quad p^{|I|}x_I/x\in\mathbf Z_p,\qquad
       p^{|I|}x_I/x\equiv m(m-1)\cdots(m-|I|+1)
                                     \prod_{j\in I}c_{j,p}\pmod p.\quad} \tag{2}
$$
An empty product is one. For the next derivative of a nonzero coefficient $y$ we have $v_p(\partial_j y)\ge v_p(y)-1$. Equality holds precisely when $v_p(y)c_{j,p}$ is nonzero modulo $p$. If the preceding normalized coefficient has zero residue, the next one therefore still has zero residue. Otherwise $v_p(y)=m-|I|$ and the first-order rule gives the next factor in (2). The zero-coefficient case is immediate.

Equivalently, after replacing each $e_j$ by $p e_j$ and dividing $T_r(x)$ by $x$, reduction modulo $p$ gives
$$
                  \left(1+\sum_{j=1}^r c_{j,p} e_j\right)^m .
$$
This holds for negative $m$ using the inverse of a unit with nilpotent increment. It also holds for $r\ge p$ without division by factorials. It is the mixed derivative of a monomial. This leading expression sees the exponent only modulo $p$.

There is a stronger result for the **ideal of the unscaled coefficients**. Let $\bar m\in\{0,\ldots,p-1\}$ denote the representative of $m\bmod p$, and $t_p=\#\{j\le r:c_{j,p}\ne0\}$. Then
$$
             \boxed{\qquad\min_{I\subseteq[r]}v_p(x_I)
                             =m-\min(\bar m,t_p).\qquad}                 \tag{3}
$$
Use order $+\infty$ at zero. An inactive slot cannot lower valuation at all. No step can cross below $p\lfloor m/p\rfloor$, because at every multiple of $p$ a decrease is forbidden. Conversely take a subset of $\min(\bar m,t_p)$ active slots. They decrease the valuation one unit at each step, proving equality. The proof includes a pole with $m=-1$, where up to $p-1$ layers are available. Use of all subsets matters, since the last derivative alone can rise or vanish.

With the projective sup height (1) and (3) give
$$
              h([x_I]_{I\subseteq[r]})
                  =\sum_p\min(\overline{v_p(x)},t_p)\log p+o(H).        \tag{4}
$$
This follows by dividing every coefficient by $x$. At a unit the minimum remains zero, and the empty coordinate supplies a one. For an integer input the ordinary gcd of the coefficients has exponents given by (3). In particular a prime of exponent exactly $p$ remains to its full depth throughout this construction. Passing to more first-order slots need not recover a missing higher Witt digit.

## Where iteration has a limit

Each successive operator uses a new table. The computation does **not** extend the first operator to all integers of its own target using its first table. Such an extension with the same estimates, even with values in a still larger product field, would be zero. Indeed at consecutive integers of exponential size the CRT and the size bound determine the derivative as the centred representative built from the table. It is then an element of the field already containing that table, even if a larger codomain was allowed. Apply the [interval and doubling argument](CONSECUTIVE-INTEGERS.md). The larger field may carry a fresh operator with a new table, as above. It is crucial not to identify these two assertions.

[Exact local tests](../../scripts/check_cubical_derivatives.py) · [Invariant comparison on elliptic orbits](../jets/INVARIANT-CUBE.md)
