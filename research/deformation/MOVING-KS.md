# One elliptic family reads the whole first variation

[Parameter calculation](../RESEARCH.md#a-global-comparison-we-can-recover-on-the-legendre-family) · [Proposed arithmetic base](../foundations/DERIVATION-BASE.md) · [An integral bound](../benchmarks/MOVING-SZPIRO.md)

**Project derivation.** Here is one way to make the Kodaira–Spencer suggestion precise for the **asymptotic** problem. Every logarithmic derivative in the proposed base occurs as a Kodaira–Spencer coefficient of one fixed elliptic family. Conversely the coefficients of this family, subject to two explicit compatibility relations, determine the entire ordinary derivation. We also find the short Weierstrass equation normalized by a nonzero variation and identify what it forgets.

The identities use only characteristic-zero algebra and the classical relative Kodaira–Spencer map. Realizing the variations with simultaneous arithmetic estimates is [conditional](../foundations/DERIVATION-BASE.md#a-criterion-for-the-global-inequality). A single fixed algebraic number still has zero ordinary variation. A [Frobenius lift obstruction modulo $p^2$](ARITHMETIC-KS.md) is a different invariant and can be nonzero even on a constant sequence.

## Formula in a moving frame

Let $K$ be a field of characteristic zero, $\partial:K\to L$ a derivation to an extension field, and use
$$
 E:\ y^2=x^3+Ax+B,\qquad \nu=dx/(2y),\quad H=4A^3+27B^2\ne0 .
$$
Put $c_4=-48A$, $c_6=-864B$, $\Delta=-16H$, $j=c_4^3/\Delta$. With the [pairing convention](../foundations/SYMMETRY.md#what-the-symmetry-determines) $\langle\nu,x\nu\rangle=1$, the Kodaira–Spencer coefficient is
$$
     \kappa_\nu=\langle\nu,\nabla_\partial\nu\rangle
       =-\frac{3(2A\partial B-3B\partial A)}{2H}.                        \tag{1}
$$
One can compute on a finitely generated field of definition and then evaluate the resulting one-form on $\partial$. No derivative of an element of $L$ is needed.

Here is a verification. In the short form of $y^2=z(z-1)(z-t)$,
$$
     A=-(t^2-t+1)/3,\qquad B=-(t+1)(2t-1)(t-2)/27.
$$
The numerator $2A\partial B-3B\partial A$ is $t(t-1)\partial t/3$ and $H=-t^2(t-1)^2$. Thus (1) is $-\partial t/(2t(1-t))$ as required by the relative calculation. Under $A\mapsto u^4 A$, $B\mapsto u^6 B$ the numerator acquires $u^{10}$, because both terms in $\partial u$ cancel. The denominator acquires $u^{12}$. The frame becomes $u^{-1}\nu$, and the pairing acquires the same $u^{-2}$, by alternation. Every short equation has the Legendre form after a translation and scaling over a finite separable extension, using the three roots of the cubic and a square root of their spacing. Derivations extend uniquely after passing to a common overfield. This proves (1) also over the original field.

In particular taking $A=u^4 A_0,B=u^6 B_0$ with constant $A_0,B_0$ and varying $u$ can make both coefficients move while $\kappa_\nu=0$. For the [bounded-degree field of sequences](../foundations/FIELD-DERIVATIONS.md), use the first variation in an injective representation. Then $\kappa_\nu=0$ precisely for algebraic-constant $j$. For $j=0,1728$ this follows directly from (1). Otherwise use the next identities and the fact that $dj$ in the universal differentials is nonzero precisely when $j$ is transcendental. A bounded-degree sequence algebraic over $\mathbf Q$ in the ultraproduct is constant along the filter by finiteness of the roots of one fixed polynomial.

## The normalized twist and its inverse

For $j\ne0,1728$ put
$$
                  a=\partial\log j,\qquad b=\partial\log(j-1728).
$$
Differentiating $j$ and $j-1728=c_6^2/\Delta$ gives $a=-27BC/(AH)$, $b=4A^2 C/(BH)$, where $C=2A\partial B-3B\partial A$. Hence
$$
 \boxed{\quad U=c_4\kappa_\nu^2=ab,\quad
              V=c_6\kappa_\nu^3=a^2b,\quad
              \Theta=\Delta\kappa_\nu^6=
              \frac{(\partial j)^6}{j^4(j-1728)^3}.\quad}              \tag{2}
$$
In particular $U^3-V^2=1728\Theta$. On the Legendre line $\Theta=(\partial t)^6/(4t^4(1-t)^4)$. This recovers the exact factor $1/4$ of the [symmetric tensor](../foundations/SYMMETRY.md) without ordering the three roots.

If $\partial j\ne0$, consider the short model
$$
           E_\partial:\quad y^2=x^3-\frac{U}{48}x-\frac{V}{864}.          \tag{3}
$$
It is the quadratic twist by $\kappa_\nu$ in the given short frame. Its coefficients are independent of that frame and even of the original twist. If $\partial$ is extended to the field of these coefficients, the new coefficient (1) is exactly **one**. In fact for a twist by $d$ the new invariants are $d^2c_4,d^3c_6$ and (1) is divided by $d$, including for variable $d$. This also follows from $a=(c_6/c_4)\kappa_\nu$. The normalized equation is the unique short model with this $j$ and coefficient one, because (2) then determines both invariants. The construction of (3) itself requires no extension of the derivation. Conversely from a nonsingular short model with $UV\ne0$ recover
$$
       a=V/U,\quad b=U^2/V,\quad j=1728\,b/(b-a),\quad \partial j=ja .
$$
This is a bijection between the numerical data of a nonzero tangent at $j$ and such short equations in their specified frame. The tangent must separately respect field relations if it is to be the value of a derivation.

**What a mark restores.** If $P=(x,y)$ is a point with $y\ne0$, the abscissa $X=\kappa_\nu x$ lies on the quotient of (3) by sign. Evaluate $d=X^3-UX/48-V/864=\kappa_\nu^3 y^2$. Twisting (3) by $d$ gives a rational point $(dX,d^2)$ over the field of the data. This recovers the original marked pair up to isomorphism there. Indeed $d\kappa_\nu=(\kappa_\nu^2 y)^2$, and scaling the original coordinates by the square and cube of $\kappa_\nu^2 y$ gives exactly that point. The opposite sign is isomorphic via negation. The reconstruction does not apply to $y=0$ or the origin, where extra twist information can survive. Nor does it descend through an arbitrary extension of the field of the mark without descent data.

**Isogenies.** Suppose $f:E\to E'$ has degree $m$ and $f^*\nu'=\alpha\nu$ with both variations induced by the same derivation. Functoriality of Gauss–Manin and the degree formula for the cup pairing give
$$
                  m\kappa_{\nu'}=\alpha^2\kappa_\nu.                    \tag{4}
$$
The term in $\partial\alpha$ pairs to zero. On the two normalized twists the induced map over a splitting field has differential multiplier whose square is $m$. More precisely the twist classes differ by $m$ modulo squares in the common field. Thus the comparison may require $\sqrt m$ and a sign. For our [degree-three correspondence](../RESEARCH.md#a-global-comparison-on-the-cyclic-isogeny-correspondence), $\alpha=3/2$ and the coefficients in the same direction are $-32/15$ and $-8/5$, in ratio $3/4$. Comparing the separately chosen unit directions would miss this factor.

## One family suffices

Let $x\ne0,1$ and $q=x/(x-1)$. Use the family
$$
                 \mathcal E_x:\quad y^2=z^3-\frac q{48}z-\frac q{864}.
$$
It has $c_4=c_6=q$, $\Delta=q^2(q-1)/1728$, $j=1728x$. Thus
$$
                       \boxed{\ \kappa(x)=\partial\log x.\ }             \tag{5}
$$
Put $\kappa(1)=0$ by convention. For a field of characteristic zero, an assignment of such scalars on $K^\times$ with values in $L$ comes from a derivation **if and only if**
$$
     \kappa(xy)=\kappa(x)+\kappa(y),\qquad
     \kappa(1-x)=\frac{x}{x-1}\kappa(x)\quad(x\ne0,1) .                  \tag{6}
$$
Indeed $D(0)=0,D(x)=x\kappa(x)$ has the product rule and $D(1-x)=-D(x)$. For $x+y\ne0$ apply the latter to $x/(x+y)$ and clear denominators to get $D(x+y)=D(x)+D(y)$. The zero-sum case follows from $\kappa(-1)=0$. Zero summands cause no difficulty. Conversely any derivation gives (6).

These compatibilities are additional mathematical content. For example a nonzero prime valuation is additive on products, yet fails reflection on $x=p$. The formula for reflection uses both logarithmic derivatives in (2). It does not follow from a choice of coordinate on the $j$-line alone.

This identifies the [single binary operation](../foundations/ARITHMETIC-CIRCUITS.md) at the level of elliptic deformations. The rule for $D(x(1-y))$ is exactly its linearization. In the other direction the constants and addition argument for that operation work on the entire field as well, giving (6). Thus only one elliptic family is needed to read a compatible assignment. For independence of several directions the [symmetric algebra tests](../foundations/DERIVATION-BASE.md) are still required. Integrality and smallness of a simultaneous assignment are the difficult global constraints. Equations (1)–(6) describe the first variation on a growing sequence, leaving the fixed-height arithmetic geometry undetermined.

[Exact frame and twist checks](../../scripts/check_moving_ks.py) · [Lean identities](../../formal/MovingKS.lean)
