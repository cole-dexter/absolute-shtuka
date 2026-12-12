# Reading the Frobenius lifting depth from a modular polynomial

At $53$, the mark asks for the next coefficient **37** and the curve asks for **47**. We can recover the second answer from a polynomial in the $j$-invariant alone, without computing any auxiliary points over a large residue field.

**Status.** We apply the classical modular polynomial and Serre–Tate theory to the [higher Frobenius lifting test](HIGHER-KS.md). The valuation formula, the comparison of the two digits and the height calculation below are our derivations. None of them identifies an unpublished construction.

## A double zero gives the precision

Fix an ordinary elliptic curve $E/\mathbf Z_p$ with $p\ge5$ and special fiber $E_0/\mathbf F_p$. Assume $\bar j=j(E_0)$ is neither $0$ nor $1728$ in $\mathbf F_p$. Let $j=j(E)$ and $J$ be the $j$-invariant of the canonical lift of $E_0$. Define $d(E)$ as the supremum of the integers $d\ge0$ for which the $p$-power Frobenius of $E_0$ lifts to an endomorphism of $E\bmod p^{d+1}$. Write $\Phi_p(X,Y)$ for the classical symmetric modular polynomial, monic in each variable, and $f_p(X)=\Phi_p(X,X)$. Then
$$
 \boxed{\quad d(E)+1=v_p(j-J)=\tfrac12 v_p\big(f_p(j)\big).\quad}
$$
We take $v_p(0)=+\infty$. In the notation of [the auxiliary point test](HIGHER-KS.md), $d_n=\min(n,d(E))$.

**Why $j-J$ suffices.** By [Katz, *Serre–Tate local moduli*, Theorem 2.1(1,4)](https://web.math.princeton.edu/~nmk/old/serretatelocmod.pdf#page=11), after extension to Witt vectors of the algebraic closure of the residue field, Frobenius lifts at a given precision exactly when the Serre–Tate parameter satisfies $q^u=q^{p/u}$. Here $u$ is the unit root of $X^2-a_pX+p$ and $a_p=p+1-\#E_0(\mathbf F_p)$. Since $u-p/u$ is a unit, this means $q=1$, the [canonical lift](https://web.math.princeton.edu/~nmk/old/serretatelocmod.pdf#page=43). Uniqueness of the lifted endomorphism gives descent. The canonical deformation is defined over $\mathbf Z_p$ since $q=1$ is independent of the Tate module bases and the isomorphisms lifting the fixed special-fiber identifications are unique.

In this residue disk equality of $j$-invariants modulo $p^{d+1}$ gives an isomorphism reducing to the specified identity. Indeed use short Weierstrass equations $y^2=x^3+ax+b$ and $y^2=x^3+a'x+b'$ with the same chosen special equation. All four coefficients are units by the exclusion of $0,1728$. Set $r=a'/a$, $s=b'/b$. Equality of $j$ gives $r^3=s^2$. The square root $v$ of $s/r$ congruent to 1 exists since $p$ is odd. Then $v^4=r$, $v^6=s$, giving the required scaling. This proves the first equality. At the two excluded residues $j$ can be ramified as a deformation coordinate.

**Why the zero is double.** In characteristic zero the polynomial $\Phi_p(j(E'),Y)$ is the product of the factors $Y-j(E'/C)$ over cyclic subgroups $C$ of order $p$, including repetitions of the same quotient invariant. See [Sutherland, Lecture 19, §19.3](https://math.mit.edu/classes/18.783/2023/LectureNotes19.pdf#page=7) and [Lecture 20, §20.1](https://math.mit.edu/classes/18.783/2023/LectureNotes20.pdf#page=2) for the lattice product. It applies over an algebraically closed characteristic-zero field by transport of the finite algebraic data.

On the canonical lift, both Frobenius and its dual Verschiebung lift to endomorphisms of degree $p$. They lift at all finite levels by the same Serre–Tate criterion, compatibly by uniqueness, and algebraize by formal existence for proper schemes. Their kernels are distinct even on the generic fiber. Otherwise their finite flat closures would agree, whereas their reductions are connected and étale respectively. Each quotient therefore contributes a factor $Y-J$ to $\Phi_p(J,Y)$. Symmetry gives both first partial derivatives zero at $(J,J)$, so
$$
 f_p(X)=(X-J)^2 B(X),\qquad B\in\mathbf Z_p[X].
$$

The Kronecker congruence is
$$
 \Phi_p(X,Y)\equiv (X^p-Y)(X-Y^p)\pmod p .
$$
For a quick proof, substitute $X=j(q)$ in the modular product, where $q$ here denotes the Fourier variable. The roots are $j(q^p)$ and $j(\zeta_p^i q^{1/p})$ for $0\le i<p$. Reducing above $p$ sends $\zeta_p$ to 1. The first factor becomes $Y-X^p$, the other $p$ factors together become $Y^p-X$, using integrality of the Fourier coefficients. Substitution is injective on residue polynomials since $j(q)$ has leading term $q^{-1}$. On the diagonal the reduction is $-(X^p-X)^2$, with a zero of order exactly two at $\bar j$. In particular $B(j)\equiv-1\bmod p$ throughout the disk. This proves the second equality and also determines its leading unit.

### The derivative recovers every digit

There is a stronger test that retains the sign. Put
$$
 g_p(X)=(\partial_1\Phi_p)(X,X)=\tfrac12 f_p'(X).
$$
By symmetry this is an integer polynomial. The double zero gives $g_p(J)=0$, and the congruence gives
$$
 g_p(X)\equiv X^p-X,\qquad g'_p(X)\equiv-1\pmod p.
$$
For distinct $x,y$ in the same residue disk, the divided difference $(g_p(x)-g_p(y))/(x-y)$ therefore reduces to $-1$. Hensel's lemma at each step makes $g_p$ a bijective isometry from the disk onto $p\mathbf Z_p$.

In particular, away from the exceptional residues, $g_p(j)/p\bmod p^n$ recovers the curve modulo $p^{n+1}$ with its special fiber identified. To decode it, solve $g_p(x)$ equal to the given value times $p$ starting from the known residue $\bar j$, then use the short Weierstrass comparison above. The number of initial zero digits is $d(E)$. This supplies a second coordinate for the same deformation problem as [the normalized returns](HIGHER-KS.md). It requires the fixed residue disk and the polynomial of level $p$. It does not recover a chosen point.

Ordinarity matters for the interpretation. The derivative has a unique zero in **every** $\mathbf F_p$ residue disk by the same Hensel argument, even at supersingular residues where [no lift of Frobenius modulo $p^2$ exists](ARITHMETIC-KS.md#supersingular-curves-and-the-cubic).

### The two exceptional ordinary disks

The double-zero argument still applies. What changes is the conversion from a $j$-value to deformation precision. For all ordinary reductions one has
$$
 e_{\bar j}(d(E)+1)=v_p(j-J)=\tfrac12v_p(f_p(j)),\qquad
 e_{\bar j}=
 \begin{cases}
 3&\bar j=0,\\
 2&\bar j=1728,\\
 1&\text{otherwise}.
 \end{cases}
$$
Indeed the extra geometric automorphisms lift on the canonical deformation by the same criterion $q=1$. Thus $J$ equals $0$ or $1728$ respectively. In short Weierstrass form an identity-preserving isomorphism is a scaling since $2,3$ are invertible. At $\bar j=0$, $b$ is a unit and the canonical equation has $a=0$. Matching $b$ uses a sixth root of a unit congruent to 1. Thus agreement through precision $p^{d+1}$ requires and suffices that $a=0\bmod p^{d+1}$, while $v_p(j)=3v_p(a)$. At $\bar j=1728$ interchange the roles of $a,b$, use a fourth root to match $a$, and apply $v_p(j-1728)=2v_p(b)$. These valuations follow from $j=1728\cdot4a^3/(4a^3+27b^2)$.

## A coordinate compatible with unramified towers

Fix an ordinary special fiber $E_0/k$ over a finite field of size $q=p^f$, with $\bar j\notin\{0,1728\}$. Put $\mathcal O=W(k)$ and let $\sigma$ be Witt Frobenius. For $x\in\mathcal O$ reducing to $\bar j$ define
$$
 H(x)=
 \begin{cases}
 \Phi_p(x,\sigma x)&\bar j^{p^2}\ne\bar j,\\
 (\partial_1\Phi_p)(x,\sigma x)&\bar j^{p^2}=\bar j.
 \end{cases}
$$
The choice depends on the actual residue of $x$, even if the ambient field is much larger. Over $\mathbf F_p$ the second line recovers $g_p$.

**The center.** For the canonical lift with invariant $J$, the relative Frobenius to the $\sigma$-twist lifts, so $\Phi_p(J,\sigma J)=0$. If $\bar j^{p^2}=\bar j$, the targets of the lifted outgoing Frobenius and Verschiebung have the same $j$-invariant $\sigma J=\sigma^{-1}J$. Indeed the two special targets are geometrically isomorphic, and the isomorphism lifts on their canonical deformations. Their distinct kernels give a double root in the second variable. Applying the same argument at $\sigma J$ gives a double root in the first variable by symmetry. Thus $H(J)=0$ in both cases.

**The digits.** For $m\ge1$, expansion modulo $p^{m+1}$ gives
$$
 H(x+p^m t)-H(x)\equiv p^m c\,\sigma(t)\pmod{p^{m+1}},
 \qquad
 \bar c=
 \begin{cases}
 \bar j^{p^2}-\bar j&\bar j^{p^2}\ne\bar j,\\
 -1&\bar j^{p^2}=\bar j.
 \end{cases}
$$
This follows by differentiating the Kronecker congruence in the two variables before substitution. In the second case $\partial_1\Phi_p\equiv X^p-Y$. The residue map $t\mapsto\bar c\,t^p$ is bijective. Thus $H$ is an isometry onto $p\mathcal O$, and $H(j)/p\bmod p^n$ classifies deformations modulo $p^{n+1}$ **with the special fiber identified**, by the short Weierstrass argument. Every $j$ in the disk occurs, for instance by fixing $b$ and solving for $a$ near the chosen special equation using a unit cube root.

Here $v_p(H(j))=v_p(j-J)$ is one plus the lifting depth for the $q$-power Frobenius. The Serre–Tate proof uses the two exponents $u,q/u$ for its unit root $u$. The depth is also the same for relative Frobenius to the $\sigma$-twist. A relative lift and its successive twists compose to a lift of the $q$-power map. Conversely, agreement with the canonical deformation at that precision supplies the relative lift. The polynomial rule, $\sigma$ and the residue test commute with every embedding of finite unramified extensions, so both coordinates and precisions agree through intermediate fields. This does not choose a Frobenius on ramified coefficient rings or compare unrelated special fibers.

[The SageMath tower check](../../scripts/verify_modular_tower.py) uses $p=5$ and residue degrees $1,2,3,6$. It solves for the center digit by digit on each disk, verifies the modular relation there and tests perturbations at levels 1 through 7. It compares each result with the image computed by going through degree 6 to degree 12 and with direct extension to degree 12, all modulo $5^8$. This tests both branches of the formula.

## Two continuations of the same first-order lift

For
$$
 E_A:\ y^2+y=x^3+Ax,\qquad P=(0,0),\qquad A\equiv-1\bmod53,
 \qquad j_A=\frac{1728\cdot64 A^3}{64 A^3+27},
$$
we have $\bar j=31$, $1728\equiv32$, and $j'_A\equiv12\bmod53$. The unique $A_{\rm can}$ in this disk with $j_{A_{\rm can}}=J$ therefore satisfies
$$
 d(E_A)=v_{53}(A-A_{\rm can})-1.
$$
The derivative is a unit, so the valuation of any difference of two $j$-values in this disk equals the valuation of the difference of their coefficients.

At first order [the obstruction calculation](ARITHMETIC-KS.md) gives $\kappa=27-21i$ for $A=-1+53i$ in its specified coordinate. Thus $A_{\rm can}\equiv1271=-1+53\cdot24\bmod53^2$. There is a direct consistency check even on the nonvanishing classes. Using $B(j_A)\equiv-1$ gives
$$
 \frac{\Phi_{53}(j_A,j_A)}{53^2}
 \equiv -12^2(i-24)^2
 \equiv 4(27-21i)^2 \pmod{53}.
$$
The square loses the sign of the linear obstruction. The derivative gives it back. In fact
$$
 \frac{g_{53}(j_A)}{53}\equiv-12(i-24),\qquad
 \kappa\equiv15\,\frac{g_{53}(j_A)}{53}\pmod{53}.
$$
The factor $15$ belongs to this choice of mark and differential.

For the mark put $k=v_{53}(z([53]P))-1$ with $z=-x/y$. The [division polynomial calculation](../orbits/NON-CM.md#arbitrary-excess-at-fixed-reduction) gives $k=v_{53}(A-A_*)-1$ on the same disk for a second center $A_*$. The tests diverge at the very next digit.

| $A$ | $k$ for the mark | $v_{53}(\Phi_{53}(j_A,j_A))$ | $d(E_A)$ for the curve |
| ---: | ---: | ---: | ---: |
| $-1$ | 0 | 2 | 0 |
| 1271 | 1 | 4 | 1 |
| 105204 | 2 | 4 | 1 |
| 7549054 | 3 | 4 | 1 |
| 133294 | 1 | 6 | 2 |

Of the lifts $1271+53^2 i$ for $0\le i<53$, keeping the mark of order $53$ modulo $53^3$ forces $i=37$, whereas lifting Frobenius modulo $53^3$ forces $i=47$. Thus $v_{53}(A_*-A_{\rm can})=2$. The ultrametric inequality now settles **all higher precisions** on this disk. Outside the class $1271\bmod53^2$ both depths are zero. Inside it their minimum is exactly one. Either depth can grow arbitrarily large on positive integer coefficients by approximating its own center, but the other then stays at one.

## What a global bound from this test costs

If $j=a/b\in\mathbf Q$ in lowest terms and $f_p(j)\ne0$, then $p\nmid b$ at good reduction. The total degree of $\Phi_p$ is at most $2p$ by monicity and bidegree $(p+1,p+1)$. Bounding the absolute value of the nonzero integer $b^{2p}f_p(a/b)$ term by term yields
$$
 2e_{\bar j}(d(E)+1)\log p
 \le 2p\, h(j) + 2\log(p+2)+ h(\Phi_p),
$$
where $h(j)=\log\max(|a|,|b|)$ and $h(\Phi_p)$ is the logarithm of the largest absolute coefficient. [Bröker–Sutherland, Theorem 1](https://arxiv.org/pdf/0909.3442#page=1) give $h(\Phi_p)\le6p\log p+16p+14\sqrt p\log p$. Non-CM suffices for nonvanishing since a self-isogeny of degree $p$ cannot then exist. The bound grows with $p$, and the two centers above show why even perfect control of the curve invariant would leave a separate problem about the mark.

## Reproduce the finite check

Use [Andrew Sutherland's file for $\Phi_{53}$](https://math.mit.edu/~drew/modpolys/jfiles/phi_j_53.txt), computed by the method of [Bröker, Lauter and Sutherland, *Modular polynomials via isogeny volcanoes*](https://arxiv.org/abs/1001.0402). The [coefficient archive](https://math.mit.edu/~drew/ClassicalModPolys.html) stores only one triangle. The [standalone Python test](../../scripts/verify_modular_ks.py) verifies SHA-256 `9d5a467fa49f30070501d606c83030ee7af28b689b182e5f634e7a062471f37a`, restores symmetry, checks the bivariate congruence, then uses integer arithmetic for both the modular and division polynomial evaluations. It tests all 53 choices at each of the first two steps and the examples above. The file is an optional input and the script itself works offline.

The test also checks that the derivative separates all 53 choices at each step, recovers the signed obstruction, and verifies the diagonal valuations $4i$ on the ordinary exceptional disk $y^2=x^3+x+53^i$ for $1\le i\le4$.

```sh
curl -fL https://math.mit.edu/~drew/modpolys/jfiles/phi_j_53.txt -o /tmp/phi_j_53.txt
python3 scripts/verify_modular_ks.py /tmp/phi_j_53.txt
```
