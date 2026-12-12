# A height test with varying non-CM curves

**Result in this project.** In the usual mathematical interpretation of the [released file](https://alpo.ge/statements_only.tar.gz) `LangSilvermanConjecture.lean`, we obtain all three clauses on the family below, including the comparisons on forms and models. The abelian variety has dimension one. Both the ground field and the geometric isomorphism class can vary. The proof uses the Baker–Petsche discrepancy inequality, Tate uniformization and Néron models. It gives a control experiment for the reconstruction, since these conclusions on this family can be reached without the proposed absolute comparison.

Consider
$$
 E_A:y^2+y=x^3+Ax,\quad A\in\mathbf Z,\quad 3\nmid A,\qquad
 \Delta=-64A^3-27,\quad H=\log|\Delta|,\qquad
 \log\operatorname{rad}|\Delta|\ge H/8. \tag{1}
$$
Let $F$ be **any** number field of degree $d$, and $E/F$ **any** twist of $(E_A)_F$. The conclusions are as follows.

* Every nontorsion $P\in E(F)$ has absolute canonical height for the origin
  $$
  \boxed{\quad\hat h(P)\ge 2^{-63}d^{-10} H .\quad} \tag{2}
  $$
* For every embedding in the file, write $h_c$ for its `canon`. With $B=(2d)^{80}$ we obtain `HeightGap`, `LangSilverman` and `OverGround` of lines 352–376, including the rank count, relative degree, bad primes, and regulator tests. The file uses a much larger exponent $\operatorname{ack}(32,1)$. The proof below is mathematical. The released scheme definitions and these conclusions have not been verified in Lean here.

The condition (1) holds for a relative density-one set of the allowed integers $A$. It includes $-1,221,1271,7549054,133294$. They have squarefree absolute discriminants. The density is on the coefficient line, with no claim about density in all elliptic curves ordered by height. This extends the [earlier height test](../orbits/HEIGHT-GAP.md) in scope. The [large-image test](NONCM-IMAGE.md) works for every integer $A$ with $3\nmid A$, without a radical hypothesis.

## Why the family is large

We have $c_4=-48A$ and $\gcd(c_4,\Delta)=1$. Hence the model is semistable and minimal, including after every base extension, with multiplicative reduction precisely at primes dividing $\Delta$. Its rational $j$ has denominator $|\Delta|\ge37|A|^3$, so it is nonintegral, excluding CM. The absolute height satisfies $h(j)=\log(48^3|A|^3)\le4H$ and $H\ge\log37>3$.

Factor $-\Delta=(4A+3)(16A^2-12A+9)$. For $|A|\ge3$ one has $|\Delta|\le|4A+3|^4$, so it suffices that $\operatorname{rad}|4A+3|\ge|4A+3|^{1/2}$. The average of $\log(m/\operatorname{rad}m)$ for $1\le m\le X$ is bounded by
$$
 \sum_{p}\sum_{a\ge2}\frac{\log p}{p^a}<\infty
$$
for integral $X$, by counting multiples. The same bounded-average statement follows on the linear progression by comparison with all integers up to $4X+3$ and bounded multiplicity. Discarding $|A|\le\sqrt X$ and using Markov's inequality proves the density claim, also on any fixed admissible progression. In all directions the implication used is from (1) to a height estimate. We have no uniform lower bound on the radical ratio for arbitrary $A$.

## A local obstruction to many small points

Pass to $L=F(\sqrt\xi)$ of degree $D\le2d$ where $E$ becomes $E_A$. Such a quadratic twist presentation exists since $j\ne0,1728$. For a set $Z$ of $N$ distinct points in $E_A(L)$ write $\bar h$ for their average canonical height. By [Baker–Petsche, Theorem 8, equation (32)](https://arxiv.org/pdf/math/0507228#page=13),
$$
 \mathcal D(Z)\le4\bar h+
 \frac{\tfrac12\log N+\tfrac1{12}h(j)+16/5}{N}.
$$
All local discrepancies are nonnegative. At a place $w$ above a prime $p\mid\Delta$, put $m_p=v_p(\Delta)$ and $e_w=e(w/p)$. Use the normalization $v_p(p)=1$. After at most an unramified quadratic extension to split the multiplicative reduction, Tate uniformization gives representatives $z_i$ for the points and a period of valuation $m_p$. Thus the retractions $r_i=v_p(z_i)/m_p\bmod1$ are in $(e_w m_p)^{-1}\mathbf Z/\mathbf Z$. See [Baker–Petsche, §3.1](https://arxiv.org/pdf/math/0507228#page=8) and Silverman, *Advanced Topics in the Arithmetic of Elliptic Curves*, Chapter V, for the Tate curve over a local field.

Keep only frequencies divisible by $e_w m_p$ in the [nonnegative Fourier expansion of the retraction discrepancy, Proposition 5](https://arxiv.org/pdf/math/0507228#page=11). Each corresponding normalized exponential sum is exactly 1. Consequently
$$
 \mathcal D_w(Z)\ge m_p\log p
 \sum_{k\in e_wm_p\mathbf Z\setminus\{0\}}\frac{1}{(2\pi k)^2}
 =\frac{\log p}{12e_w^2m_p}.
$$
The local weights above each $p$ sum to one. Cauchy–Schwarz and (1) give
$$
 \mathcal D(Z)\ge\frac{1}{12D^2}\sum_{p\mid\Delta}\frac{\log p}{m_p}
 \ge\frac{(\log\operatorname{rad}|\Delta|)^2}{12D^2 H}
 \ge\frac{H}{768D^2}.
$$
This argument works even if every point retracts to a different component.

Take $N=2^{20}D^4$. The numerator of the error above is at most $5D^2 H$, by $H>3$, $h(j)\le4H$ and $\log D\le D^2$. Thus $4\bar h\ge H/(1536D^2)$. In particular **fewer than $N$ torsion points** can exist over $L$. For $Z=\{P,2P,\ldots,NP\}$ with $P$ nontorsion, $\bar h\le N^2\hat h(P)$, whence
$$
 \hat h(P)\ge\frac{H}{6144D^2N^2}\ge2^{-53}D^{-10}H.
$$
Heights are unchanged by our pointed isomorphism over $L$, so this proves (2) and bounds $\#E(F)_{\rm tors}<2^{24}d^4$.

## Paying for a twist with a marked point

Write $Y=y+1/2$, $f(x)=x^3+Ax+1/4$. Use the twist
$$
 E^\xi: V^2=U^3+\xi^2 A U+\xi^3/4,
 \qquad U=\xi x,\quad V=\xi^{3/2}Y.
$$
For a nontorsion $P$, $x=U(P)/\xi\in F$ and $f(x)\ne0$. Since $V(P)^2=\xi^3 f(x)$, we can choose $\xi=f(x)$ in its square class, changing coordinates accordingly. This step controls the field of definition of the untwisting by the actual point.

Here are explicit comparisons using absolute logarithmic heights. The duplication map on the $x$-line is given by the forms
$$
 X^4-2AX^2 Z^2-2XZ^3+A^2 Z^4,\qquad
 4X^3Z+4AXZ^3+Z^4 .
$$
They have no common projective zero. At a finite pole $f(x)=0$ the first equals $f'(x)^2$ in the affine chart. Apply the adjugate of the degree-seven Sylvester matrix, whose columns are these forms times the four degree-three monomials. It writes the nonzero resultant times each degree-seven monomial as an integral combination of the eight products with coefficients bounded by $7!(4|A|^2)^7$. Taking projective heights gives
$$
 4h(x)\le h(x(2P))+\log\big(8!(4|A|^2)^7\big)\le h(x(2P))+7H.
$$
Indeed the integral matrix costs nothing at finite places and its maximum row sum bounds the archimedean cost. Iterate and use $4^{-n}h(x(2^n P))\to2\hat h(P)$ to obtain
$$
 h(x)\le2\hat h(P)+3H,\qquad
 h(\xi)\le3h(x)+\log(4|A|+5)\le6\hat h(P)+10H. \tag{3}
$$
For the second inequality use $[4X^3+4AXZ^2+Z^3:4Z^3]$.

Only places above $2\Delta$ or with $v_w(\xi)\ne0$ need to be put into the exceptional set of `Below`. Elsewhere the integral equation is smooth and prime-to-residue-characteristic torsion is unramified by finite étaleness. This supplies the inertia condition of lines 169–180. The sum of log norms in that set is at most
$$
 d(H+\log2+2h(\xi)) . \tag{4}
$$

## Checking the metrics in the file

We detail this step because a bound on a conventional Faltings height by itself would leave the test on models unchecked. Write $\eta=dx/(2Y)$, $\eta_\xi=dU/(2V)$. The latter pulls back to $\xi^{-1/2}\eta$.

### Archimedean and logarithmic norms

In dimension one the form of lines 17–35 is a rational differential $\omega=a\,dt$. At a complex embedding the affine chart given by the finitely generated ring agrees with the smooth projective curve off finitely many points, since they are birational. Away from finitely many values of the nonconstant coordinate $t$, the sheet sum in `archSqNorm` is exactly the change of variables for $\int (i/2)\omega\wedge\overline\omega$. The missing fibers do not affect the integral. A pole of order at least one would give divergent mass in a local parameter. Thus `Regular` implies $\omega=\lambda\eta_\xi$ for some $\lambda\in F^\times$, by the one-dimensionality of holomorphic differentials on a genus-one curve. For the untwisted norm,
$$
 M=\|\eta\|^2=\int_{\mathbf C}\frac{dA_x}{2|f(x)|}
 \ge \frac{\pi}{2(|A|+5/4)},\qquad -\tfrac12\log M\le H .
$$
The inequality restricts the integral to the unit disk. At embedding $s$ the squared norm of $\omega$ is $|s\lambda|^2 |s\xi|^{-1} M$.

For the specific infimum and supremum of lines 39–92 we obtain exactly
$$
 \mathrm{finLogNorm}_w(\omega)
 =-\big(v_w(\lambda)-\tfrac12 v_w(\xi)\big)\log Nw. \tag{5}
$$
The displayed normalization in the file divides an extended valuation by its ramification index over $w$. The field and tensor conditions identify each permitted function field extension with the field of the base-changed curve. Geometric integrality ensures these composita exist.

* **Lower bound for every choice of extended field.** Extend the constants further to contain $\sqrt\xi$ and choose a place above the given one. On the untwisted integral model take the DVR of the generic point of the special fiber, smooth there with uniformizer from the constants. Its restriction to the given function field is an allowed valuation ring, including the condition that powers of $Nw$ clear denominators. Every $d\log u$ is integral in this DVR since one may divide $u$ by a power of the constant uniformizer to obtain a unit. The differential $\eta$ is a generator there. Thus expressing $\omega/c$ in the logarithmic lattice requires $v(c)\le v(\lambda/\sqrt\xi)$ at this further place. After normalization this bounds the infimum for that ring below by the right hand side of (5).
* **Matching upper bound.** Take a single extension containing $\sqrt\xi$ and the three roots $e_i$ of $f$. Use $c=\lambda/\sqrt\xi$. Every allowed valuation ring has a center on the proper integral Weierstrass model. At smooth points $\eta$ is regular, hence belongs to the logarithmic lattice by $du=u\,d\log u$ for nonzero integral $u$. At a singular point the residue characteristic is at least five and exactly two factors, say $x-e_1,x-e_2$, are nonunits. The third is a unit. Choose the one of larger valuation among the first two, with either choice in case of equality. Then $(x-e_i)/Y$ is integral since $Y^2=\prod_j(x-e_j)$, and
  $$
  \eta=\frac{x-e_i}{2Y}\,d\log(x-e_i).
  $$
  This works in arbitrary valuation rings in the supremum. It gives the reverse inequality.

Only finitely many terms of (5) are nonzero. The product formula cancels $\lambda$ and $\xi$ against the archimedean terms and gives $\mathrm{relFaltingsHeight}(\omega)=-d\log M/2\le dH$.

### Which smooth models are being measured?

Work over the integer ring of any finite extension $K/F$. Let $\mathcal N$ be the Néron model of $E_K$ and let $I$ consist of the $c\in K$ such that $c\omega$ extends as a regular relative differential on $\mathcal N$. We use the standard existence and mapping property for elliptic Néron models, for example Bosch–Lütkebohmert–Raynaud, *Néron Models*, Chapter 1. This is a nonzero fractional ideal. Indeed invariant differentials on the smooth group scheme are the pullbacks of the invertible module at the identity. Conversely an extension of a generic invariant differential is invariant by density, and its restriction at the identity is integral. The file's `RegularOn` tests ordinary relative regularity on a smooth model since the relative differential module there is locally free and injects into generic differentials. The local rings described in lines 238–244 are the actual local rings inside the function field by density of the generic fiber. The generic fiber of a smooth model here is dense by flatness and the total space is integral by smoothness and generic integrality.

We claim that $I$ gives precisely the multiplier sets requested on lines 206–215, 234–254, 270–288 and 335–344.

1. **All smooth places.** The local rings at generic points of vertical components of $\mathcal N$ are valuation rings of the indicated kind. Testing them forces regularity on $\mathcal N$ since $\omega$ is regular on the generic fiber, $\mathcal N$ is regular and the differential sheaf is invertible. Conversely each essentially finite type, formally smooth valuation ring in the definition occurs as a local ring of a smooth scheme with the same function field. Indeed it is a localization at a prime of a finite type subalgebra. A smooth neighborhood follows by the [formal smoothness criterion](https://stacks.math.columbia.edu/tag/00TH). Explicitly, present the subalgebra as $R[\mathbf x]/J$ over the integer ring $R$. Lift the identity of the localization through the localized quotient modulo $J^2$. Restrict the lift to the finitely presented subalgebra and clear its finitely many denominators and relations on a neighborhood. This gives a section of the square-zero quotient there, hence smoothness. The rational map of its generic fiber to the proper curve extends on the smooth generic curve by the valuative criterion. Now the Néron mapping property pulls every regular differential on $\mathcal N$ back to the valuation ring. This proves equality for `smoothMultipliers`.
2. **Néron or proper models.** Néron models are identified by the mapping property. Every smooth model $\mathcal M$ in the file maps to $\mathcal N$ via the generic identity, so its multiplier set contains $I$. If $\mathcal M$ is proper, this map is proper and surjective by generic density. Above any generic point of a vertical component of $\mathcal N$ there is a generic point of a component of $\mathcal M$ by dimension. At such a pair the local DVRs are equal, since one dominates the other in the same function field. Regularity there suffices to test the integral multiple of the invariant generator over that base prime.
3. **The file's semistable predicate.** It suffices at each prime that some component of the smooth fiber maps dominantly onto a component of the Néron fiber. Suppose instead all components map to closed points, which have finite order over their finite residue fields. There are finitely many components and at least one by quasi-compactness and surjectivity. Choose $m$ killing all these images. On $\mathcal M$ the extensions of multiplication by $mp^j$ from the predicate send a generic point of a component to a generic point of a component by local quasi-finiteness. Composing with the map to $\mathcal N$ agrees with first mapping to $\mathcal N$ and then multiplying by $mp^j$, by separatedness. On the latter side, after multiplication by $m$ we have reduction to the identity. At the DVR of the starting component, each further $[p]$ increases formal depth by at least one since its linear term is $pZ$. On the former side the depth is bounded. Indeed evaluate a nonzero local parameter along the identity section of $\mathcal N$. Its pullback at every possible image generic point lies in the maximal ideal and has finite valuation by generic dominance. Pulling back further by the multiplication map preserves this valuation, since the uniformizer is from the base and units remain units. The finite list of valuations cannot grow with $j$. This contradiction proves the needed dominance, and the same DVR argument gives equality.

### A uniform bound on the degrees

In `DegreeBelow` scaling the form by $\lambda$ multiplies the ideal by $\lambda^{-1}$, cancelling the archimedean change by the product formula. Take $\omega=\eta_\xi$. At a place $w$ of $K$, put $m_w=\max(0,-v_w(\xi))+v_w(2)$. Using a local uniformizer $\pi$, replace $U,V$ by $\pi^{2m_w}U,\pi^{3m_w}V$ to get an integral Weierstrass equation. Its smooth open around infinity maps to the Néron model. This use of the mapping property over a localization follows by spreading the equation and its smooth open to a neighborhood of the prime. At infinity the integral Weierstrass differential $\pi^{-m_w}\eta_\xi$ is a generator. Therefore every $c\in I$ satisfies $v_w(c)\ge-m_w$. We get
$$
 -\frac{\log N I}{[K:\mathbf Q]}\le h(\xi)+\log2.
$$
The remaining term of `DegreeBelow` is at most $H+h(\xi)/2$ by the mass formula, also when the archimedean sum uses only the embeddings of $F$. Thus the degree in the file is at most
$$
 2H+\tfrac32h(\xi). \tag{6}
$$
This works for every $K/F$, so the existential preliminary field of `Eventually` can be $F$ itself. The `IsCompositum` hypotheses give exactly the needed extended curve function field.

## Comparison with the three quantified conclusions

For the charts of lines 306–333, the [height comparison in the earlier test](../orbits/HEIGHT-GAP.md#the-released-gap-and-count-restricted-to-one-geometric-class) gives a positive multiple of $\hat h$ and in particular $h_c\ge\hat h/d$. It uses the degree of the pullback of $\mathcal O(1)$ by the nonconstant projective map and allows an extra factor of $d$ for the height normalization. Put $\delta=2^{-63}d^{-11}H$. Then $h_c(P)\ge\delta$ off torsion.

* **HeightGap.** The torsion bound is below $B$, and $B\ge9\max(1,\delta^{-1})$. The Euclidean packing argument for the [released count](../orbits/HEIGHT-GAP.md#the-released-gap-and-count-restricted-to-one-geometric-class) gives at most $B(1+2\sqrt{T/\delta})^r$ points of $h_c\le T$ in a subgroup of rank at most $r$. For integral $T\ge1$, $1+2\sqrt{T/\delta}\le3\sqrt{T\max(1,\delta^{-1})}\le\sqrt{BT}\le\lfloor\sqrt{BT}\rfloor+1$. At $T=0$ use torsion alone.
* **LangSilverman.** A set satisfying `Generates` must contain a nontorsion point. A torsion-only set generates a finite subgroup even under all endomorphisms. Its inverse image under any fixed nonzero multiplication is finite and misses a nonempty open. For every nontorsion $P$, all the upper bounds required in `Below`, including the normalized version of (5) and the constant 1, are dominated by
  $$
  d(22H+12\hat h(P))\le B h_c(P)
  $$
  by (2)–(6) and $h_c\ge\hat h/d$. Hence the singleton test follows.
* **OverGround.** Equation (6) works on the ground field, giving the first test. For a generating set of points below a threshold $t$ choose a nontorsion point among them. Monotonicity gives the second test. For the regulator test let $\mu$ be the minimum positive squared norm $h_c$ in the group spanned by the independent list, of length $r\ge1$. Existence follows by positive definiteness on the Mordell–Weil lattice. The rank-zero list cannot generate. The Gram determinant in the file is the squared covolume of this lattice. Open cubes of side $\sqrt{\mu/r}$ centered at its points in orthonormal coordinates have disjoint interiors. Hence $\mathrm{reg}_c\ge(\mu/r)^r$. Now $(Br)^r\mathrm{reg}_c\ge(B\mu)^r\ge B\mu$ since $B\mu\ge1$. Apply the point bound to a shortest vector.

## A finite arithmetic check

The following check runs under SageMath 10.7. It verifies the five discriminants, conductors and denominators, then the duplication comparison in twelve twist examples. These checks do not test all smooth models or establish the discrepancy theorem.

```python
from sage.all import EllipticCurve, QQ, ZZ

for a in (-1, 221, 1271, 7549054, 133294):
    E = EllipticCurve(QQ, [0, 0, 1, a, 0])
    D = ZZ(abs(E.discriminant()))
    assert D.is_squarefree() and D == abs(64*a**3 + 27)
    assert E.conductor() == E.j_invariant().denominator() == D
for a in (-1, 221):
    for x in range(6):
        t = QQ(x**3 + a*x) + QQ(1)/4
        W = EllipticCurve(QQ, [a*t**2, t**3/4])
        P = W(t*x, t**2)
        assert (P+P)[0]/t == (x**4 - 2*a*x**2 - 2*x + a*a)/(4*t)
```

## What this experiment discriminates

The factor controlling the proof is $\sum_{p\mid\Delta}\log p/v_p(\Delta)$. Our lower bound for it uses the radical hypothesis in (1). The proof cannot establish that hypothesis for every coefficient, nor does it estimate the radical of a varying multiple of a point on a fixed curve. On the positive side, all the comparisons survive arbitrary ground extensions and quadratic twists on this subfamily, despite the absence of CM lifts. The marked point pays for the twist via (3). Neither that payment nor the Fourier estimate requires the new three-dimensional comparison. Success on these instances therefore cannot distinguish our proposed definition from classical height theory.
