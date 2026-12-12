# An odd sum and one rank-three connection for every good prime

**Project derivation.** The first excess layer on the orbit of $3/128$ is detected by the $p$-curvature at a single rational point of a fixed connection over $\mathbf Q$. This works at split and inert primes, with the same connection and the same choice of vector. We derive the test from symmetries of our [CM Frobenius calculation](HYPERGEOMETRIC.md). It gives a way to read one bit of local divisibility across primes. The higher layers, the total height estimate and an identification with Alpöge's unpublished construction are different questions.

## The short calculation

On $Y^2=X^3+576$ take $P=(-15/4,183/8)$ and write $\ell$ for the elliptic logarithm in the differential $dX/(2Y)$. Fix any prime $p\ge5$. Write $p=3h+e$, $e\in\{1,2\}$ and put
$$
 w_k=\frac{(e/3)_k}{(2e/3)_k},\qquad
 S_p=\sum_{\substack{1\le k\le h\\ k\ {\rm odd}}}
          w_k\frac{2^k-2^{-k}}k \quad\text{in }\mathbf F_p .
$$
Here $(a)_k$ denotes a rising factorial. There are exactly $n$ terms at either $p=6n-1$ or $6n+1$. We get
$$
 \boxed{\quad 9\ell(P)/p\equiv-2S_p\bmod p,\qquad
             k_p>0\quad\Longleftrightarrow\quad S_p=0.\quad} \tag{1}
$$
At 163 the 27 terms give 30, while at 181 the 30 terms give zero. Both primes first reach label 1 at rank 21. The full [depth calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) gives $k_{163}=0$ and $k_{181}=1$.

### Why only odd indices survive

Use $t=(3-y)/6$ on the rescaled $y^2=x^3+9$, and let $F$ be the rational map induced on $t$ by the endomorphism reducing to residue-cardinality Frobenius. It commutes with $t\mapsto1-t$ and $t\mapsto1/t$, induced by $Z\mapsto-Z$ and $Z\mapsto T-Z$ with $T=(0,3)$. It fixes $1/2$ since this point comes from the nonzero two-torsion and the degree of the endomorphism is odd. Inversion then gives $F(2)=2$.

For $z=2,-2,3$ form the integral quotient $D(z)=(F(z)-z)/(pz)$. We have **exactly**
$$
             D(2)=0,\qquad 2D(-2)=3D(3).
$$
Indeed $F(-2)=1-F(3)$. Even at higher powers the two nontrivial quotients have the same valuation. By [(3)–(5) of the original calculation](HYPERGEOMETRIC.md#the-first-digit-before-shortening),
$$
 D(3)\equiv 6\ell(P)/p,\qquad
 D(z)\equiv \frac{z^{p-1}-1}{p}
              +\sum_{k=1}^h w_k\frac{z^k-z^{-k}}k\pmod p .
$$
Subtract $D(2)$ from $D(-2)$. The Fermat quotients agree, and the even terms agree. Each odd term contributes $-2$ times its value at 2. Thus $3D(3)\equiv-4S_p$, proving (1). No separate harmonic correction remains.

## A fixed connection over the rationals

On the smooth curve $C:y^2=1-4z^3$ use $o=(0,1)$ and write
$$
  a=\frac1y\left(1+\frac{2z}{1+y}\right),\qquad
  b\,dz=\frac12\,d\log\frac{2y+3z^3}{2y-3z^3}.
$$
Use the trivial rank-three bundle where the coefficients are regular and $z$ is étale, with standard frame $e_1,e_2,e_3$. Give it the connection
$$
  \nabla=d-
  \begin{pmatrix}
     0&a&0\\0&0&b\\0&0&0
  \end{pmatrix}dz .
$$
Keep the line $\mathbf Q e_3$ in the fiber at $o$. These definitions reduce at every $p\ge5$. The curve is the same cubic cover used for the [orbifold comparison](../foundations/ORBIFOLD.md), via $t=(1-y)/2$, $z^3=t(1-t)$. Its coordinates differ from the rescaled Mordell curve above. Over a field with $c^3=-36$ the change $(x,y_{\rm Mordell})=(cz,3y)$ identifies them. The construction on $C$ requires no choice of $c$.

In characteristic $p$, put $\partial=d/dz$ and take the usual $p$-curvature $\Psi=\nabla_\partial^p-\nabla_{\partial^p}$, evaluated at $o$. Here $\partial^p=0$ since it is a derivation killing $z$ and the extension is separable. With $C_p=\binom{2h+e-1}h$ we claim
$$
 \boxed{\displaystyle
    \Psi(o)=C_p
      \begin{pmatrix}
          0&1&-S_p\\
          0&0&0\\
          0&0&0
      \end{pmatrix},\qquad
   \frac{\Psi_{13}(o)}{\Psi_{12}(o)}
          =\frac92\frac{\ell(P)}p\bmod p .} \tag{2}
$$
In particular $k_p>0$ if and only if the distinguished line lies in the kernel of the $p$-curvature at $o$. Since $2h+e-1<p$, the denominator never vanishes.

### Proof of (2)

Set $X=z^3$, $y=\sqrt{1-4X}$ with constant term one, and take the characteristic-zero primitive
$$
      W=\operatorname{atanh}\!\left(\frac{3X}{2y}\right),\qquad dW=b\,dz.
$$
This notation means the formal odd series $\operatorname{atanh}(v)=\sum_{k\ {\rm odd}}v^k/k$. All terms through $z^{p-1}$ are integral at $p$. The primitive has only powers of $z^3$, so its coefficient of $z^p$ is zero. In characteristic $p$, write $W_<$ for its truncation through $z^{p-1}$. Then $W_<'-b=O(z^p)$, including the term of degree $p-1$. Replace $e_3$ locally by $e_3+W_<e_2$. The frame at $o$ is unchanged. The connection on this new vector is $-aW_< e_1\,dz$ up to order $z^p$, which cannot affect the value after another $p-1$ differentiations. The $p$-curvature is linear over functions, as also follows from the iterated Leibniz rule. Wilson's theorem thus gives the only possibly nonzero entries
$$
            \Psi_{12}=[z^{p-1}]a,\qquad
            \Psi_{13}=[z^{p-1}]aW . \tag{3}
$$
The positive sign in the second formula matters. For instance at 5, $a=1+z+O(z^3)$ and $W=(3/2)z^3+O(z^6)$, giving $\Psi_{13}=4$.

To evaluate both coefficients take $u=(1-y)/(1+y)$. Then
$$
  X=\frac{u}{(1+u)^2},\quad y=\frac{1-u}{1+u},\quad
  \frac{dX}{X}=y\frac{du}{u},\quad
  W=\operatorname{atanh}(2u)-\operatorname{atanh}(u/2).
$$
The last identity follows by subtracting the two formal logarithms. For either $f=1$ or $f=W$, taking the appropriate component modulo 3 in the exponents gives
$$
 [z^{p-1}]af
   =[X^h]\frac{(1+u)^{e-1}}y f
   =[u^h](1+u)^{2h+e-1}f.
$$
The last step is substitution into the formal residue with factor $X^{-h}dX/X$. For $f=1$ we get $C_p$. For each $k\le h$ the binomial ratio in the other coefficient is
$$
 \frac{\binom{2h+e-1}{h-k}}{\binom{2h+e-1}h}
       =(-1)^k\frac{(-h)_k}{(h+e)_k}
       \equiv(-1)^k w_k\bmod p .
$$
Only odd $k$ occur. Thus $\Psi_{13}/C_p=-S_p$, proving (2).

### What depends on the mark?

The curvature is **nonzero at the test point** for every $p\ge5$. Replacing the marked vector by $e_3+c e_2$ adds $c$ to the ratio in (2), so forgetting the line loses the test. A change of local parameter with invertible derivative scales both entries by the same nonzero factor by Frobenius semilinearity of curvature. Extending the residue field keeps the same kernel after scalar extension. The proof concerns this framed connection and this rational mark. We have no general functor producing it for arbitrary marked curves, or proof that it is the prismatic comparison of [the elliptic candidate](../foundations/ABSOLUTE-CANDIDATE.md).

The two parts of $a$ serve different purposes. The holomorphic term $1/y$ alone supplies the entire coefficient at split primes but gives zero at inert primes. The second term $2z/(y(1+y))$ fills exactly the other residue class. The form $b\,dz$ contains the two arguments we compared. Its logarithmic poles lie over $X=2/9$ and $X=-2$, corresponding to $t=1/3,2/3$ and $t=2,-1$. The first pair comes from the mark under inversion and complement. The second comes from torsion.

## Higher layers from the two coefficients and CM Frobenius

**A second route.** [The raw coefficient calculation](RAW-COEFFICIENTS.md) now removes the need to supply the CM scalar and recovers the whole logarithm. The method below is faster in high precision.

There is an all-power test using the Taylor coefficients of the same $a,b$ together with the CM Frobenius scalar $\pi$ of [the series calculation](HYPERGEOMETRIC.md#one-series-for-every-depth). This requires that extra input. Simply lifting a residue of the $p$-curvature would leave the higher digits unspecified.

Write $B=\deg F$, equal to $p$ for split primes and $p^2$ for inert primes. The terms of $a$ of degree divisible by three give $1/y$. Integrate that component and cube the result, obtaining
$$
 G(X)=\sum_{j\ge0}\frac{\binom{2j}j}{3j+1}X^j,\quad
 \Theta(X)=X G(X)^3,\qquad
 \Phi(X)=\Theta^{\langle-1\rangle}(\pi^3\Theta(X)).
$$
Here the inverse is compositional. Since $dz/y$ is proportional to the invariant differential and the map fixes $o$, the formal logarithm in the parameter $z$ is $zG(z^3)$, with linear coefficient one. This proves
$$
     \Phi(t(1-t))=F(t)(1-F(t)).
$$
The map on $X$ is the quotient by the six automorphisms generated by negation and cube roots of unity. Its expansion is integral at the chosen unramified place by the good formal group.

The nonzero points of the kernel of the CM endomorphism have free orbits of size six. Indeed its degree is prime to 6, while each nonidentity automorphism fixes only points killed by 2 or by 3. The function $X$ has a pole of order six at the origin of the elliptic group. The induced map has a simple pole at infinity and poles of order six at the $(B-1)/6$ finite kernel images. As in [the degree argument](HYPERGEOMETRIC.md#why-the-degree-bound-suffices), these points all reduce to the origin upstairs. Hence the map is a polynomial of degree $B$ divided by a sixth power of a polynomial of degree $(B-1)/6$ congruent to 1 modulo $p$. Expanding the denominator shows that modulo $p^m$ it suffices to keep terms through
$$
                L=B+(m-1)(B-1)/6 .
$$
This halves the extra degree per digit in the threefold quotient.

For any integer $q>L$ the following single coefficient detects depth at least $m$:
$$
 \boxed{
 2(2/9)^q [z^{3q-1}](\Phi(z^3)-z^3)yb
     \equiv -\frac{(2F(3)-3)(F(3)-3)}{9F(3)^2}\pmod {p^m}.
 } \tag{4}
$$
Indeed differentiation and partial fractions give
$$
              zyb=4+\frac{1/2}{1-9X/2}-\frac{9/2}{1+X/2}.
$$
For a polynomial $A$ of degree $<q$ and a unit $u$, the coefficient of $X^q$ in $A(X)/(1-X/u)$ is $u^{-q}A(u)$. Apply this to $A=\Phi-X$ modulo $p^m$. The constant term 4 in the partial fractions gives no contribution. At $X=-2$ use $t=2$, so $\Phi(-2)=-2$. At $X=2/9$ use $t=1/3$, so $\Phi(2/9)=(F(3)-1)/F(3)^2$ by inversion. Subtraction yields (4).

The multiplier of $F(3)-3$ is a unit for every $p\ge5$ since $F(3)\equiv3\bmod p$. Thus (4) is zero modulo $p^m$ exactly for $k_p\ge m-1$, including arbitrarily large $m$. At the first nonzero order the right side is congruent to $-2\ell(P)/3$ by the Taylor comparison for $F(3)$. At 181 we need degree 241 for $m=3$. The first nonzero digit after division by $181^2$ is 81, consistent with $-2\cdot150/3\bmod181$.

## Independent checks

* [OddDigit.lean](../../formal/OddDigit.lean) verifies the fixed value at 2 under the two symmetries, the sum cancellation, scaling, and consequences for divisibility. The symmetries, first-digit expansions and Taylor comparison are inputs.
* [The odd-sum verifier](../../scripts/check_odd_digit.py) computes all 5,131 good primes through 50,000 with an accumulating remainder tree. It compares against independent elliptic division polynomials. Only 181 gives zero in that range.
* [Direct differentiation](../../scripts/check_curvature_digit.py) computes the matrix from the connection on formal series, including at 163 and 181. It also tests a change of parameter and a change of marked vector. At 163 the entries in (3) are 138 and 98, giving ratio 133. At 181 they are 174 and zero.
* [The PARI/GP test](../../scripts/verify_curvature_jets.gp) compares three coefficient choices above the degree cutoff against CM multiplication and the elliptic logarithm at 5, 7, 11, 163 and 181. Its deeper tests on deliberately changed marks are separate from the fixed-orbit assertion.
* [Another short sum](MOMENT-TEST.md) uses positive moments on one progression and identifies a limitation of the associated determinant. [A rank-five construction](RATIONAL-CURVATURE.md) handles general rational inputs.

The proof of (2) identifies a single fixed connection with a test for a marked line, and (4) uses a characteristic-zero lift. Neither bounds the total weight of the primes and powers passing those tests. [That is the unresolved fixed-orbit estimate](../orbits/FIXED-ORBIT.md#what-remains-to-bound).
