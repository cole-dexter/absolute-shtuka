# Can a comparison recover a supersingular lift?

The [ordinary test](HIGHER-KS.md) uses auxiliary points of order $p^n$ in the reduction. A supersingular elliptic curve has **no nonzero geometric points of order $p$**. There is a second problem. At the cubic example below, the $p$-power Frobenius never lifts modulo $p^2$, while its square lifts on every deformation. Neither yes-or-no answer tells us which curve we have.

Here we test a different choice of special-fiber endomorphism. We obtain three conclusions.

* Two entries computed from **one fixed endomorphism** recover every digit of both the curve and its mark precisely under a pair of unit conditions. Such comparisons exist for every supersingular curve after finite residue extension.
* Requiring a comparison that actually **lifts** is a different test. At $j=0$ the worst minimum degree of a comparison passing both demands modulo $p^{n+1}$ is between $p^{2n}/96$ and $117p^{2n}$, even with the point held at its torsion lift.
* The calculation predicts distances between characteristic-zero CM invariants. We check them against [Hilbert class polynomials](#a-test-with-complex-multiplication).

**Status.** Grothendieck–Messing and Serre–Tate theory, the crystalline comparison for 1-motives and Deuring's quaternion algebra are established inputs. Our reconstruction supplies the test, estimates and examples. This is local mathematics. An auxiliary endomorphism is additional data. Its existence provides no evidence that Alpöge chose it.

## A criterion for retaining every digit

Let $k$ be finite of characteristic $p\ge5$, $R=W(k)$, and fix an elliptic curve $E_0/k$ with $G\in E_0(k)$. Work with deformations of the pair with special fiber identified. On the [crystalline realization](../foundations/RECONSTRUCTION.md#definition) $D$ of $[1\mapsto G]$, choose an integral basis $h_1,h_2,e$ with $h_1,h_2$ spanning the curve part $H$, $e$ above 1, and $h_2,e$ reducing into the special Hodge plane. Write a lifted plane as
$$
 \mathcal P(t,b):\quad x+pt\,y+pb\,z=0 .
$$
The coordinates $t,b\bmod p^n$ classify the framed pointed lifts modulo $p^{n+1}$ for **every** reduction type here. Indeed, as in [the earlier normal form](NORMAL-FORM.md#two-parameters-classify-the-pointed-lift), the line in $H$ classifies the elliptic lift by Grothendieck–Messing and Serre–Tate. For that curve the Frobenius-fixed vector $s$ above 1 is fixed by the special realization. Its projection is the logarithm of the mark in the differential normalizing the image of $h_1$ to 1. Two lifts of $G$ differ by a formal point, and the difference of projections on $s$ equals $p(b'-b)$ since its last coordinate is 1. The formal logarithm identifies the formal kernel with $pR$ and respects all deeper layers. This proves the claim, including when $s$ has denominators. One may calculate on lifts over $R$ and reduce since the plane comparisons commute with reduction.

Take a special endomorphism $u$ fixing $G$, with identity action on the marked quotient. We use the actual covariant action of the map, as for $F^{-1}$ in [the earlier calculation](NORMAL-FORM.md#reading-the-three-answers). Its crystalline matrix has the form
$$
 U=\begin{pmatrix}A&pB&pc\\ C&D_0&d\\ 0&0&1\end{pmatrix}
$$
because it preserves the special Hodge plane. Evaluate the plane equation on the images of $(-pt,1,0)$ and $(-pb,0,1)$, dividing by $p$. The entries are
$$
 L(t)=B+(D_0-A)t-pCt^2,\qquad
 M(t,b)=c+dt+(1-A-pCt)b.
$$

**Digit criterion.** For every $n\ge1$, these two entries modulo $p^n$ distinguish all framed pointed lifts modulo $p^{n+1}$ exactly when
$$
 \boxed{\qquad D_0-A,\quad 1-A\quad\text{are units in }R.\qquad} \tag{1}
$$
In fact $L(t)-L(t')=(t-t')(D_0-A-pC(t+t'))$ gives the first coordinate isometrically, then $M$ determines the second by unit division. Modulo $p$ the linear part is triangular. If singular, adding $p^{n-1}$ times a lift of a nonzero kernel vector leaves both entries unchanged modulo $p^n$. This also proves that the criterion is independent of the particular frames. The two scalars $A,D_0\bmod p$ are the actions on the Lie quotient and the Hodge line respectively.

Under (1), vanishing of the two entries is equivalent to $u$ lifting as a group endomorphism fixing the marked point at that precision. Necessity follows by functoriality. Conversely $L=0$ lifts the map on the curve by the Hodge line criterion. The derivative of $u-1$ is a unit, so it corrects any lift of $G$ by a unique formal point to a fixed lift. Necessity applied there and uniqueness in $b$ finish the argument. In particular one fixed comparison is enough to **read** all deformations, but selects just one on which it **lifts fixing the mark**.

For ordinary $E_0$, the $q$-power Frobenius ($q=\#k$) works for all $G$. It has $A=0\bmod p$ and $D_0$ a unit by the ordinary trace condition. In the supersingular case both diagonal entries vanish modulo $p$, so the same test fails (1). The word *anomalous* in [our earlier experiments](../orbits/NON-CM.md#what-an-anomalous-prime-changes) means $p\mid\#E_0(k)$. This never occurs at supersingular reduction.

### Finding another comparison

By [Deuring's theorem as presented by Voight, Theorem 42.1.9](https://jvoight.github.io/quat-book.pdf#page=790) and [the local structure, Theorem 13.3.11](https://jvoight.github.io/quat-book.pdf#page=220), the geometric endomorphism ring in the supersingular case completes at $p$ to the maximal order in the division quaternion algebra. Its residue division ring is $\mathbf F_{p^2}$. Choose an actual endomorphism $v$ reducing there to $\alpha\notin\mathbf F_p$, possible by density. Its reduced characteristic polynomial has roots $\alpha,\alpha^p\bmod p$ by the local norm and trace formulas. It is also the characteristic polynomial on $H$ since the rational crystalline action splits the quaternion algebra after enlarging the finite residue field to define the endomorphisms. Indeed the resulting unital representation of the scalar-extended central simple algebra in two dimensions is injective and the dimensions agree.

Write $r=\operatorname{ord}(G)$, necessarily prime to $p$. Take $u=1+[r]v$. It fixes $G$ and its two residual eigenvalues are distinct and neither is 0 or 1. Hence (1) applies. Once $u$ and the frames are chosen the readings commute with every subsequent unramified extension by scalar extension, and so do their inverses by uniqueness. If one works over an extension to define $u$, the recovered planes must still descend to recover a pair over the original ring.

## A supersingular family with an explicit cost

Let $p\equiv2\bmod3$, $p\ge5$, $k=\mathbf F_{p^2}$, and
$$
 E_0:y^2=x^3+1,\qquad G=(0,1),\qquad
 \omega(x,y)=(\omega x,y),\qquad \Pi(x,y)=(x^p,y^p).
$$
Here $\omega$ also denotes a chosen primitive cube root of unity in $R$, and we use its residue on the curve. The special maps are base changes of geometric maps, so their matrices on the crystal over $R$ are **linear**. The point has order 3 by its horizontal tangent. Bijectivity of cubing over $\mathbf F_p$ gives trace zero. Thus $\Pi^2=[-p]$ and $\Pi\omega=\bar\omega\Pi$ with $\bar\omega=\omega^2$. The $p$-power map cannot lift modulo $p^2$ since its derivative would square to $-p$ while vanishing modulo $p$. Its square is scalar and always lifts on the curve.

Choose $h_1$ in the $\omega$ eigenline of the order-three action, generating the Lie quotient modulo $p$, and put $h_2=\Pi h_1$. The two eigenspaces split integrally because $\omega-\bar\omega$ is a unit. The map $\Pi$ exchanges them and has determinant $p$. Its reduction has image in the Hodge line by its zero derivative. Hence $\Pi h_1$ generates the other line integrally. Take $e=s$ since $G$ has order 3 prime to $p$. Equivalently the map of 1-motives $[1\mapsto0]\to[1\mapsto G]$ acting by 3 on the lattice and zero on the elliptic part gives this splitting after division by 3. Every $u$ fixing $G$ fixes $e$. The lift of $G$ killed by 3 corresponds to $b=0$ by the logarithm.

Put $O=\mathbf Z[\omega]$ and $K=\mathbf Q(\omega)$. The subalgebra $K+K\Pi$ already has dimension four, hence is the entire rational endomorphism algebra. Every endomorphism is defined over $k$ since it commutes with $\Pi^2$. On $H$ write
$$
 u=a+b_1\Pi,\qquad
 U_H=\begin{pmatrix}a&-p b_1\\\bar b_1&\bar a\end{pmatrix},\qquad
 \deg u=N(a)+pN(b_1)
$$
with $a,b_1\in K$ and $N$ the quadratic norm. The subscript separates the quaternion coefficient from the mark coordinate $b$. Both coefficients are integral at $p$ since the valuations of the two norm terms have opposite parity at this inert prime. The curve test is
$$
 \boxed{\qquad(\bar a-a)t=b_1+p\bar b_1 t^2\pmod{p^n}.\qquad} \tag{2}
$$
Condition (1) is just $\bar a-a$ a unit here. Distinct residual eigenvalues imply $a\not\equiv 1$ as well as $a\not\equiv0$. For a map fixing $G$, the marked entry is $(1-a-p\bar b_1t)b$, so **only** the torsion lift of the mark is fixed on a curve passing (2).

For example take $u_w=\omega+[3]w\Pi$ for $w\in O$. These maps fix $G$. For each fixed $t$, (2) determines one $w\bmod p^n$ since $w\mapsto w+p\bar w t^2$ is $\mathbf Z_p$-linear and is the identity modulo $p$. Conversely each $w$ determines one $t$ by (1). Replacing $w$ by $w+p^n$ is invisible at this precision and changes the selected curve at the next. Every finite curve lift can therefore be selected by adjusting the special map, even though a generic infinite lift admits no such map. There are only countably many special endomorphisms and each passing (1) selects one curve.

### How large a degree is necessary?

Let $M=p^n$. For each framed curve lift modulo $p^{n+1}$ with the torsion mark, minimize the degree over **all** special endomorphisms fixing $G$, satisfying (1) and lifting to the marked curve. Write $D_n$ for the maximum of these minima. Then
$$
 \boxed{\qquad M^2/96\ \le\ D_n\ \le\ 117 M^2 .\qquad} \tag{3}
$$

**Upper bound.** For the desired $t$, solve $w+p\bar w t^2=(\bar\omega-\omega)t\bmod M$. For the $p$ multiples $jw$, $0\le j<p$, take representatives with both Eisenstein coefficients in $[0,M)$. Divide the square into $L^2$ boxes with $L=\lfloor\sqrt{p-1}\rfloor$. Two multiples occupy the same box. Their difference $v$ represents $kw$ with $1\le k<p$ and each coefficient has absolute value at most $M/L$. Thus $N(v)\le3(M/L)^2\le12M^2/p$. The special endomorphism
$$
 u=1+[3]\,(k\omega+v\Pi)
$$
fixes $G$, has distinct residual eigenvalues and satisfies (2). Its degree is at most $9p^2+108M^2\le117M^2$.

**Lower bound.** Put $\lambda=\omega-\bar\omega$. For every actual endomorphism, $\lambda b_1\in O$. Indeed $(\omega u-u\omega)\Pi=-p\lambda b_1$ belongs to the intersection of the endomorphism ring with $K$, which is $O$. Integrality at $p$ removes the remaining denominator.

Choose $t=p^{n-1}v$ for a unit $v$ to be specified. By (2) we have $b_1\equiv p^{n-1}v(\bar a-a)\bmod p^n$. Hence
$$
 \beta=\lambda b_1/p^{n-1}\in O,\qquad
 \beta\bmod p\in\mathbf F_p^\times\bar v_{\rm res},
$$
where $\bar v_{\rm res}$ denotes the residue of $v$ (without conjugation). Indeed $\lambda(\bar a-a)$ is a rational $p$-adic unit. There are $p+1$ residue lines. The nonzero vectors $x+y\omega$ with $N(x+y\omega)<p/32$ number at most $(1+\sqrt p/2)^2-1<p+1$ since $N\ge(x^2+y^2)/2$. Choose the residue line of $v$ outside this list. Then $N(\beta)\ge p/32$ and $\deg u\ge pN(b_1)=p^{2n-1}N(\beta)/3\ge M^2/96$.

This cost concerns a **liftable special endomorphism with an invertible digit test**. It supplies no lower bound on arbitrary isogenies between different lifts or on the global height of an arithmetic tangent.

## A test with complex multiplication

Can the comparison predict something computed by a different method? We now test the **curve** equation alone, so $u$ need no longer fix $G$.

For $u=a+b_1\Pi$ with $\delta=\bar a-a$ a unit, define $z_u=b_1/\delta$. Since $\bar\delta=-\delta$, (2) becomes
$$
 t=z_u-p\bar z_u t^2.
$$
For any $z\in R$ the right side is contracting in $t$. Its unique fixed point $t(z)$ is an isometric function of $z$. Indeed it is well defined at every finite precision, and conversely $t$ determines $z$ to that same precision by inverting $z\mapsto z-p\bar z t^2$. Also $t(\omega z)=\omega t(z)$.

Let $J_u$ be the $j$-invariant of the characteristic-zero lift selected by $u$. The compatible curve lifts give an elliptic curve over $R$ by the explicit models below, and the compatible endomorphisms algebraize by formal GAGA for proper schemes over a complete local ring. This lift has complex multiplication since $u$ is nonscalar on the special fiber. With $v_p(p)=1$ and $v_p(0)=+\infty$ we obtain
$$
 \boxed{\quad v_p(J_u-J_v)=3+\sum_{i=0}^2 v_p(z_u-\omega^i z_v),
 \qquad v_p(J_u)=3(1+v_p(z_u)). \quad} \tag{4}
$$

To see this, each framed lift has a unique short model $y^2=x^3+s x+1$ with $s\in pR$, up to the unique change reducing to the identity. Starting from a short equation in the specified frame, normalize its constant coefficient by the unique sixth root congruent to 1. The same argument works modulo every $p^{n+1}$. Therefore $v_p(s-s')=1+v_p(t-t')$ by the classification of framed lifts. Changing the special identification by $(x,y)\mapsto(\omega x,y)$ sends $s$ to $\omega^2 s$, and on the Hodge line sends $t$ to $\omega^2 t$ by the diagonal action. Now
$$
 j(s)=1728\cdot\frac{4s^3}{4s^3+27}.
$$
The difference $j(s)-j(s')$ is a unit times $s^3-(s')^3$. Factoring into three linear terms gives the first formula. For $v=\omega$ the lift has $s=0$ by its order-three symmetry, giving the second. In particular, forgetting the frame identifies exactly the rotations of $z$ by cube roots of unity.

### Independent arithmetic check at 5

Take an odd negative fundamental discriminant $D<-3$ inert at $p$, and put $N_0=(1-D)/4$. To produce maps of trace $-1$ and degree $N_0$, use integers $m,x,y$ satisfying
$$
 m^2+m+1+p(x^2-xy+y^2)=3N_0,\qquad m-1\equiv x+y\pmod 3 .
$$
Set
$$
 a=(m-\omega)/\lambda,\qquad b_1=(x+y\omega)/\lambda,
 \qquad z_u=-\frac{x+y\omega}{2m+1}.
$$
The denominator $2m+1$ is a unit since $(2m+1)^2\equiv-3D\bmod p$. These are actual endomorphisms. Indeed $\ker\lambda=\{O_{E_0},G,-G\}$ is killed by $\Pi-1$, so $(\Pi-1)\lambda^{-1}=-\lambda^{-1}(1+\Pi)$ is integral by factorization through the separable isogeny $\lambda$. The congruence says $a-b_1\in O$, and $u=(a-b_1)+b_1(1+\Pi)$. The lifted endomorphism generates the maximal quadratic order of discriminant $D$, so $J_u$ is a root of the Hilbert class polynomial $H_D$ by the theory of complex multiplication. For the cases below the number of distinct rotation orbits equals $\deg H_D$. Thus (4) accounts for every root without assuming that the search found every possible endomorphism.

Run `sage -python scripts/verify_ks_recovery.py`. The script predicts the valuations with rational Eisenstein coordinates **before** constructing any class polynomial. It compares the predictions with the Newton polygons over $\mathbf Q_5$ of the polynomials computed by PARI.

| $D$ | Roots with $v_5(j)=3$ | Roots with $v_5(j)=6$ |
|---:|---:|---:|
| $-183$ | 7 | 1 |
| $-543$ | 12 | 0 |
| $-723$ | 3 | 1 |
| $-1263$ | 18 | 2 |
| $-1623$ | 26 | 2 |
| $-3783$ | 46 | 2 |
| $-4503$ | 22 | 2 |

For each unordered pair with repetition among the first four rows the script also computes
$$
 \operatorname{Res}_X(H_D(X),H_{D'}(X+Y)).
$$
Its roots are the differences of the CM invariants. For equal discriminants we divide by $Y^{\deg H_D}$ to remove the diagonal. The predicted and computed multisets agree in each of the ten tests. Across 1,236 differences the counts at valuations $3,4,5,6$ are $1115,108,5,8$ respectively. This checks distributions without pairing individual roots with their crystalline coordinates. The script separately tests bijectivity on all parameters modulo $5^3$ and $11^2$.

The distances check what happens to the **curve** after forgetting its frame. They cannot test the marked entry $M$ or distinguish choices of coordinates that preserve all these distances. In particular a scalar list of CM invariants would lose information needed to recover the marked deformation.
