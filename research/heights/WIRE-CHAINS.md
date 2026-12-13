# A height lemma is enough for the simultaneous comparison

[Two-slot theorem](TWO-SLOT-BOUND.md) · [The decoded equations](DECODED-COMPARISON.md) · [The route through A.1](ADELIC-RULES.md)

**Project derivation for review.** We can use a weaker external input than the full adelic theorem. It suffices to have the geometric functional on rational tensors and the height estimate in [OpenAI, *Adelic comparison for tensors and Hodge filtrations*, §§A.2–A.6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L504-L1502). The finite-place construction below uses the regularization by short decompositions from [§A.7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L1503-L1578). Our simplification is to stabilize **only by two-point wires** and to join them into long chains at the level of the geometric height inequality. We only need subadditivity on other products. This avoids the selection of additive functionals, distributions over places, the parity argument for general shared labels and the construction of local functionals at infinity. We allow a larger constant in an ordinary sum.

The [rational height argument](RATIONAL-HEIGHT.md) derives a sufficient variant from the earlier results on spectral geometry. The only [changes of norm](RATIONAL-HEIGHT.md#the-application-to-nilradicals) in using that variant occur at infinity.

## Hypothesis on rational tensors

Use $H$ with the geometric rules in [the first bullet here](ADELIC-RULES.md#input), translation invariant and homogeneous of degree one in the positions. It is enough to assume the following estimate.

**Height hypothesis.** For a fixed nonzero rational tensor $X$, take a finite set $S$ of rational places containing $2,\infty$ outside which $X$ is integral. For $\delta>0$ and $\sum_{v\in S}a_v<0$, the following is impossible for arbitrarily large $k$ at all $v\in S$ simultaneously,
$$
 X^{\otimes k}=E_v+Z_v,\quad
 H(Z_v)\le k(H(X)-\delta),\qquad \log F_v(E_v)\le k a_v.                 \tag{1}
$$
The pieces are rational but can vary with the place. Use $-\infty$ at zero. This is a restriction of the cited height estimate over a totally imaginary field, by using the same decomposition at each place over a rational one. The normalized weights above a rational place sum to one.

The [placewise choice estimate](ADELIC-RULES.md#different-choices-at-different-places) follows already from (1). In its proof, if the claimed bound fails, stop at the decomposition into $U_v,Z_v$. The two bounds there are exactly (1). Enlarge the finite set to include 2 as needed. In particular this supplies the upper bound on the two rational stacks $X_m,X_{m-1}$.

## A finite-place quantity on rational tensors

Fix $\lambda>0$ and a finite set $B$ of positions of positive width $w_B$. For a finite prime $p$ write
$$
 c_p(T)=H(T)+\lambda\log F_p(T),\qquad
 r_p(T)=\inf_{T=\sum T_i} w_B\log\sum_i\exp(c_p(T_i)/w_B),\qquad
 u_p(T)=\lim_{k\to\infty}\frac{r_p(T^{\otimes k})}{k}.
$$
All decompositions use the same format and rational entries. The zero tensor has value $-\infty$. On nonzero tensors the maximum norm and the one-term decomposition give
$\lambda\log F_p\le r_p\le c_p$. Products of decompositions prove subadditivity on tensor products and hence existence of the limit as an infimum. Both $r_p$ and $u_p$ are monotone under separate maps integral at $p$ and transform by adding $\lambda\log|a|_p$ on scaling by $a\ne0$. The limit is exact on powers.

There are decompositions of $T^{\otimes k}$ into $\exp(o(k))$ pieces each with $c_p\le k u_p(T)+o(k)$. Indeed take many copies of a fixed near-optimal decomposition for one power. Group words of equal multiplicities. Within each group all words have the same $H$ and $F_p$. Summing $M$ words costs at most $w_B\log M$ on $H$ and nothing on the maximum norm. This extra cost is already included in the soft sum of the original decomposition raised to the corresponding power. The number of types is polynomial for the fixed decomposition, and a remainder of bounded length has bounded cost. Improve the initial choice by diagonalization. Conversely such short decompositions give the upper bound on $u_p$, even on a subsequence. This characterization proves independence of $B$ on adding trivial legs, as well as translation invariance.

The ordinary sum bound at width $w_B$ holds for $u_p$. For two arguments expand the $k$th power of their sum. Terms with $j$ copies of $X$ cost at most $r_p(X^{\otimes j})+r_p(Y^{\otimes(k-j)})$ each by product subadditivity and local permutations. For every $\eta>0$ one has $r_p(X^{\otimes j})\le j(u_p(X)+\eta)+O_\eta(1)$, likewise for $Y$. Apply the soft sum bound for $r_p$ (concatenate decompositions) and the binomial formula. Divide by $k$, take the limit and send $\eta$ to zero. Zero arguments can be dropped.

For any finite prime set $S_f$ containing 2 and the denominator primes of a nonzero $T$, (1) gives
$$
          \sum_{p\in S_f} (H(T)-u_p(T))\le\lambda\log F_\infty(T).         \tag{2}
$$
Indeed choose short decompositions at these primes. Put terms of $H<k(H(T)-2\delta)$ into $Z_p$, the rest into $E_p$. For large $k$, the first sum has $H\le k(H(T)-\delta)$, while
$\lambda\log F_p(E_p)\le k(u_p(T)-H(T)+2\delta)+o(k)$. At infinity take $E_\infty=T^{\otimes k}$. A strict failure of (2) would violate (1) for sufficiently small $\delta$.

## How to make a wire free to cancel

For a product $Y$ of arbitrary wires we claim the stronger inequality
$$
       \sum_{p\in S_f}\big(H(T)+H(Y)-u_p(T\otimes Y)\big)
                         \le\lambda\log F_\infty(T).                    \tag{3}
$$
In particular the right side is independent of the wire sizes. A wire between coincident positions can be inserted and removed integrally at finite places, so omit those wires. Index the others by $i=1,\ldots,h$, with displacement vector $v_i$ and dimension $d_i$. Place $R^h$ copies of $T\otimes Y$ translated by $\sum_i n_i v_i$ with $0\le n_i<R$. The integer tuples label the copies even if placements overlap. At adjacent copies in direction $i$ contract the meeting ends of the $i$th wires by the standard pairing. Each straight string of $R$ wires becomes one wire of dimension $d_i$ and length $R|v_i|$. Matrix multiplication of identities contributes no scalar.

Call the result $L_R$. Its value is $R^h(H(T)+H(Y))$, since the long wires preserve total length and the copies of $T$ are untouched. By integral contraction, translation invariance and subadditivity,
$u_p(L_R)\le R^h u_p(T\otimes Y)$. Its archimedean log norm is
$$
                    R^h\log F_\infty(T)
                         +\tfrac12 R^{h-1}\sum_i\log d_i.
$$
Apply (2) to $L_R$, divide by $R^h$ and let $R$ increase. This proves (3) for each fixed $Y$ and hence for every such product, without requiring a uniform starting power in (1).

Define
$$
       J_{p,B}(T)=\inf_{Y}\big(u_p(T\otimes Y)-H(Y)\big),                  \tag{4}
$$
using products of wires with both endpoints in $B$, including the empty product. Inserting another wire can only decrease the expression by subadditivity of $u_p$ and its upper bound on integral wires. Therefore any finite number of terms in such infima can use **one common product** by concatenating all their wires. Applying (3) gives
$$
        \sum_{p\in S_f}\big(H(T)-J_{p,B}(T)\big)
                      \le\lambda\log F_\infty(T).                         \tag{5}
$$
Every summand has a finite lower bound $-\lambda\log F_p(T)$ and only the denominator primes can contribute negatively. Thus $J_{p,B}$ is finite on nonzero tensors, $J_{p,B}(1)=0$, and
$$
        J_{p,B}(T)=H(T)+o(1)\quad\text{as }p\to\infty
$$
for every fixed rational tensor. This holds simultaneously on fixed finite lists. No probabilistic choice is needed.

Here are the exact operations on $J=J_{p,B}$.

* Scaling and monotonicity at $p$ pass to the infimum. Products are subadditive by using one wire product per factor. Tensor powers have exact value $J(T^{\otimes k})=kJ(T)$. Indeed for the infimum at the left any $Y$ can be enlarged to $Y^{\otimes k}$ without increasing the expression, and $u_p$ is exact on powers.
* For any wire product $A$, $J(T\otimes A)=J(T)+H(A)$. The upper bound follows by subadditivity. The other bound follows by taking the infimum in (4) only over products containing $A$, and subtracting its cost. In particular inserting or cancelling a wire costs exactly distance times log dimension.
* For ordinary sums the upper bound uses $w_B$. Take one common $Y$ approximating the infima of the summands. Use the sum bound for $u_p$ on their products with $Y$ and subtract $H(Y)$. We do not assert an exact direct sum rule for $J$.

## Why this suffices for the rectangle and the target

Use the four sites in [the decoded inequality](DECODED-COMPARISON.md#a-numerical-inequality). Include in $B$ the corners of $[0,\ell]\times[0,t]$ and the two doubled segments used for the midpoint comparison, meaning just their endpoints. For $G\ge\ell$ the width satisfies
$$
                   w\le w_B\le s+2t
$$
by the bounding rectangle. Keep $B$ fixed, even if only a subset is used in a particular tensor. For $J$ the [exterior-algebra proof of joint convexity](ADELIC-RULES.md#convexity-of-joint-motion) works for the endpoints and midpoints in $B$. Indeed its only equalities involving products are powers and the insertion and cancellation of a single wire. The ordinary sum there costs at most $w_B\log2$ before division by the power. The induction only uses the same endpoints and midpoints and stationary legs at those points. This proves the rectangle upper bound.

Choose $\lambda>w_B D_0'+1$ where $p^{D_0'}$ bounds the number of entries in every residue format in the fixed calculation. A unit entry gives $J\ge0$ by extraction. A difference of two lifts of the same residue array has $J\le(-\lambda+w_BD_0')\log p$ by the coordinate expansion. Thus [$p$-integral lifts](ADELIC-RULES.md#using-a-common-residue-comparison) define a residue value up to $o(1)$, with the ordinary sum bound now at $w_B$, exact wire cost up to $o(1)$, the matrix rank rule, and subadditivity on products. As in the previous proof joint convexity is applied **before** the comparison of lifts. The exponent bound is needed only on the finite calculation after the exterior powers have been eliminated.

The [three estimates for $Y,Y_*,Y-Y_*$](DECODED-COMPARISON.md#from-one-target-to-the-whole-list) now follow, with a minor change. The actual term and error need only product upper bounds. For the lower bound, the ideal $Y_*$ is the reduction of a **fixed** rational tensor times a single $AT$ wire of dimension $b$, after fixed reorderings of the legs. The actual decoder maps have disappeared in this term. Apply (5) on the fixed factor and (4) for the wire. Use the copying rule and direct sum equality only on the rational geometric $H$. This proves the same lower bound even for $b$ growing polynomially in $p$. The sum of the $2m$ error terms now costs $w_B\log(2m)$, and the final ordinary sum uses $w_B$.

Explicitly replace $\Gamma$ in [the numerical inequality](DECODED-COMPARISON.md#a-numerical-inequality) by
$$
 (e-\omega)\log m-D_0-L_c
 -w_B\log\!\left(
 e^{(D_1+s\log C)/w_B}
       +2 e^{((w_B-s)\log m-Q)/w_B}
 \right).
$$
The geometric saving still uses $e=w-s$ and $L_c$ still uses $w$. In the [two-slot constants](TWO-SLOT-BOUND.md#the-contradiction) take $t$ smaller if necessary so that $Q\ge 500t n B_*$. This is possible since the positive coefficient $\ell\lambda_0\beta/4$ is independent of $t$, the vertical loss is $O(t)$ and the remaining relative losses tend to zero as $B_*$ grows. Now $(w_B-s)\log m\le2t(100nB_*+\log2)$. The new logarithmic term is still $O(1+n)$ for these fixed constants. Thus the same contradiction follows.

**What remains external.** We have reduced the comparison for this orbit to (1) and a geometric functional with the stated rules. The existence of such a functional with the height property is a substantial theorem in the cited manuscript. There is no derivation of (1) from ordinary scalar product formulas in this note. The construction does not supply all the conclusions of A.1.

[Tests of chaining and the modified numerical margin](../../scripts/check_wire_chains.py)
