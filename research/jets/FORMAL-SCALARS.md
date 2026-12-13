# Which scalars can the formal source realize while fixing the curve?

[The simultaneous quotient](MIXED-QUOTIENT.md) · [Minimum transfers](JET-TRANSFER.md) · [Changes of mark](../descent/FRAME-DESCENT.md)

**Project derivation for review.** The order-two quotient of the transfer arrows gives a common tangent line. Every unit of the good base acts on the formal quotient. What if the action must also lift to the formal source **over the identity of the original elliptic curve**? At an ordinary prime this requirement detects an obstruction invisible to the tangent diagram, even with the initial projection fixed in both tests.

## The fixed-projection test

Let $R=\mathbf Z[1/N]$ with $N$ a positive multiple of 6, let $E/R$ be an elliptic scheme, and take $p\nmid N$. Write $a=p+1-\#E(\mathbf F_p)$ and let $D_p$ be the dilatation at the identity in the fibre over $p$. For ordinary $p$-typical jets write
$$
 X_m=\widehat{J_m E},\qquad Y_j=\widehat{J_j D_p}.
$$
Throughout this note the hat means **completion along the identity section over $R$**. The coefficients of the formal maps must belong to $R$. Completion along the entire fibre at $p$, or changing the coefficient ring to $\mathbf Z_p$, would pose a different problem. In particular our generic formal logarithms have rational coefficients.

Let $\pi:X_m\to\widehat E$ be the initial projection. For $m\ge2$ use the [integral quotient](JET-TRANSFER.md#a-smooth-integral-recurrence)
$$
 b_m:X_m\longrightarrow Y_{m-2},\qquad
 B_i=P_{i+2}-[a]P_{i+1}+[p]P_i,\qquad 0\le i\le m-2 .
$$
Here $P_i$ are elliptic ghosts and $B_i$ are the quotient ghosts viewed in $E$ by blowdown. Sums of points and maps use the group law. For $c\in R$, $[c]$ on a formal group is integral because multiplication by any denominator invertible in $R$ has a formal inverse, by its linear term.

**Theorem.** For $u\in R^\times$, a formal group automorphism $A:X_m\to X_m$ satisfying
$$
              \pi A=\pi,\qquad b_m A=[u]b_m
$$
exists exactly when
$$
 \boxed{\quad u\equiv1\bmod p^{e_m}R,\qquad
 e_m=
 \begin{cases}
 m-1 &\text{ordinary},\\
 \lfloor m/2\rfloor &\text{supersingular}.
 \end{cases}\quad}                                                     \tag{1}
$$
Necessity needs no compatibility with truncation on the source. Sufficiency holds even with all source truncations down to order zero, and with the identity on the order-one source. At a fixed $m$ one can take $A$ to fix the whole formal kernel of $b_m$ pointwise.

To see the extra constraint, take the global unit $8\in\mathbf Z[1/6]^\times$. On the [ordinary curve at 7](../descent/FRAME-DESCENT.md#why-the-substitution-at-7-works-locally) the formal lift of $8$ exists at order two and fails at order three. At the supersingular prime 5 the unit $6$ works through order three and fails at order four. These are tests of the unmarked formal groups.

### When the scalar hypothesis follows from the shifts

Suppose the quotient maps are given as formal group automorphisms of $Y_j$ through $j=m-2$, commuting with truncation and the length-decreasing Witt Frobenius $\Phi$. On $Y_0=\widehat D_p$ the differential is multiplication by one unit $u\in R^\times$. The logarithm over $\mathbf Q$ identifies this automorphism with $[u]$. Indeed a homomorphism of additive formal groups in characteristic zero is linear by differentiating the addition identity, and the integral series are determined by their rational images.

On every $Y_j$ each ghost into $Y_0$ is obtained by composing $\Phi$ and truncation. Thus the action on every ghost is $[u]$. The ghost coordinates give a formal product over $\mathbf Q$, and equality there implies equality over $R$ by torsion-freeness. This proves the scalar hypothesis. At order two the argument needs only the automorphism of $Y_0$. If both shifts are also required on the **source** through its original order zero, fixing $\pi$ immediately fixes every source ghost.

## Necessity at a single order

Choose a parameter $z$ at the origin of $E$ and normalize its formal logarithm $\ell$ to have linear coefficient one. We can work in formal Witt coordinates $x_0,\ldots,x_m$ of $z$, so
$$
                  z(P_i)=\sum_{j=0}^i p^j x_j^{p^{i-j}} .
$$
Indeed the conormal line is free over the localization of $\mathbf Z$. A generator lifts to a parameter on the formal neighbourhood by smoothness on the affine base. On a nilpotent test ideal $I$, Witt vectors with all slots in $I$ form a nilpotent ideal, since each product monomial involves every factor. Thus the parameter identifies jets reducing to the identity over the test quotient with tuples in $I$. Over $\mathbf Q$ the ghost transformation is invertible by triangularity.

### The first correction must be a sum of recurrence rows

Put $A'=A-[u]$, $\delta=1-u$, and denote the ghosts of $A'$ by $D_i$. They satisfy
$$
       D_0=[\delta]P_0,\qquad D_{i+2}=[a]D_{i+1}-[p]D_i .
$$
The homomorphism $D_1-[\delta]P_1$ is the change of the first positive ghost under $A$. It vanishes modulo $p$ as a formal map since $\pi$ is fixed and that ghost reduces to Frobenius of the initial point.

Over $\mathbf Q$ the logarithms of the independent ghosts identify any formal homomorphism into $\widehat E$ with a rational row. After clearing denominators by an integer, the row for this change is $\sum_i [h_i]P_i$ with $h_i\in\mathbf Z$. The equality with the cleared integral map holds over $R$. On reduction, $\sum_i[h_i]\operatorname{Fr}_p^i$ therefore vanishes on the formal germ of the special elliptic curve. Here the initial variable $x_0$ is free. An endomorphism of that curve zero on the germ is zero everywhere, since a nonzero elliptic endomorphism is finite and cannot kill every infinitesimal neighbourhood.

The special Frobenius has minimal polynomial $T^2-aT+p$ over $\mathbf Q$ by the Frobenius equation and $a^2<4p$. This polynomial divides the cleared row. Dividing and undoing the denominator gives, over $\mathbf Q$,
$$
              D_1=[\delta]P_1+\sum_{j=0}^{m-2}[r_j]B_j,
              \qquad r_j\in\mathbf Q .                                  \tag{2}
$$
Here rational multiplication uses the formal logarithm. This step uses the global coefficient ring. A linear combination with arbitrary $p$-adic coefficients would not give an integer polynomial on clearing denominators.

### A vertical series prevents cancellation

Test the Witt parameter tuple $(0,X,0,\ldots,0)$ over $\mathbf Z_p[[X]]$. Then $P_0=O$ and $z(P_i)=pX^{p^{i-1}}$ for $i\ge1$. All $D_i$ reduce to the origin, since $D_0=O$ and the ghosts are related by Frobenius modulo $p$. Put
$$
                     H(X)=\ell(D_1)/p\in\mathbf Z_p[[X]] .
$$
For $t\in p\mathbf Z_p[[X]]$ with zero constant term, $\ell(t)/p\equiv t/p\bmod p$. This follows by integrating the invariant differential, which gives coefficients of degree $n$ with denominator dividing $n$ locally. On the same disk the logarithm preserves congruences modulo $p^j$ for every $j\ge1$, since $n-1\ge v_p(n)$.

Consequently the divided logarithms of the rows $P_1,B_0,\ldots,B_{m-2}$ reduce to
$$
              X,\qquad X^{p^{j+1}}-a X^{p^j}
                          \quad(0\le j\le m-2).
$$
They are independent over $\mathbf F_p$ by their distinct leading degrees. Unless all coefficients in (2) are zero, set
$$
                    d=\min\{v_p(\delta),v_p(r_0),\ldots,v_p(r_{m-2})\}
$$
with $v_p(0)=+\infty$. Applying the logarithm in (2) and dividing by $p^{d+1}$ shows that $H/p^d$ has nonzero reduction, a polynomial with zero constant term. In particular $d\ge0$ by integrality of $H$. If all coefficients vanish then $u=1$ already.

### The final two ghosts give the exponent

Define integers
$$
       U_0=0,\qquad U_1=1,\qquad U_{i+2}=aU_{i+1}-pU_i .
$$
On our test $D_i=[U_i]D_1$. For $\sigma$ fixing $\mathbf Z_p$ and sending $X$ to $X^p$, the Witt ghosts of any integral tuple satisfy
$$
                z(D_{i+1})\equiv\sigma z(D_i)\bmod p^{i+1}.
$$
Indeed a $p$th power agrees with $\sigma$ modulo $p$, and each further simultaneous $p$th power gains one power of $p$ in the congruence. Apply this termwise to the ghost polynomial. Taking logarithms and dividing by $p$ therefore gives
$$
                  U_{i+1}H(X)-U_i H(X^p)\equiv0\bmod p^i .
$$
The reductions of $H(X)/p^d$ and $H(X^p)/p^d$ are independent over $\mathbf F_p$ by their different positive degrees. At $i=m-1$ this forces
$$
           d+\min\{v_p(U_{m-1}),v_p(U_m)\}\ge m-1 .                      \tag{3}
$$
Otherwise division by the left-side power of $p$ and reduction would give a nontrivial dependence.

In the ordinary case $U_i\equiv a^{i-1}\ne0\bmod p$ for $i\ge1$. In the supersingular case $a=0$ by Hasse's bound and $p\ge5$, so $U_{2k}=0$, $U_{2k+1}=(-p)^k$. The resulting lower bound on $d$ from (3) is therefore $m-1$ or $\lfloor m/2\rfloor$, respectively. Since $v_p(1-u)\ge d$, this proves necessity.

## Constructing the automorphism

In generic ghosts let $R_m$ be the linear projection keeping the first two points and completing them by the recurrence. We use $R_m$ only as a rational formal map. Its multiple $[p^{e_m}]R_m$ is integral by the [initial-pair calculation](JET-TRANSFER.md#the-canonical-maps). Here are the details.

Put $t=p^{e_m}$. For $i\ge1$ the rows of this multiple are
$$
                     [tU_i]P_1-[tpU_{i-1}]P_0 ,
$$
and the initial row is $[t]P_0$. The rows $i,i+1$ have coefficients divisible by $p^i$ for $0\le i<m$. This is immediate in the ordinary case. In the supersingular case the unscaled row $j$ already has a factor $p^{\lfloor j/2\rfloor}$, and $e_m\ge\lceil i/2\rceil$ for $i\le m-1$.

After division of an adjacent pair by $p^i$, the second row reduces to Frobenius of the first. Indeed the coefficient update for a row $(c,d)$ in the basis $P_0,P_1$ is $(-pd,c+ad)$, exactly multiplication by Frobenius modulo its polynomial. On the input power-series ring let $\sigma$ send all parameters to their $p$th powers and fix the coefficients. The divided pair thus differs, after applying $\sigma$ to the first, by a point of depth at least one. Multiplication by $p^i$ raises the depth to at least $i+1$ since the linear term of multiplication by $p$ is $p$ and all other terms have degree at least two. These are precisely the required ghost congruences. To see sufficiency, recover the components successively by subtracting the ghost terms already determined. At index $j$ their sum agrees with $\sigma$ of the previous ghost modulo $p^j$ by the same power calculation, so the new numerator is divisible by $p^j$. This proves integrality over $\mathbf Z_p$. Away from $p$ ghost inversion is integral already, hence the coefficients lie in $R$. The group law holds by generic equality.

Now take
$$
                   A_m(u)=[u]+[1-u]R_m .                                \tag{4}
$$
The second term is integral since $(1-u)/t\in R$. As $R_m^2=R_m$, composition multiplies the scalars, and $u^{-1}$ also satisfies (1). This gives an automorphism fixing the initial pair, with the required quotient action since the recurrence kills $R_m$. It fixes the formal kernel pointwise by generic equality there, valid because the kernel is [smooth before completion](JET-TRANSFER.md#a-smooth-integral-recurrence). Truncations commute with (4) since the completed sequence depends only on the initial pair. At orders zero and one take the identity.

In fact compatibility with source truncation **to order one** gives uniqueness. Under this hypothesis the first positive ghost correction $D_1-[\delta]P_1$ depends only on $P_0,P_1$. The argument giving (2) would now have a polynomial of degree at most one divisible by $T^2-aT+p$, so the correction is zero. The recurrence determines every later $D_i$, giving exactly (4). In particular an infinite compatible tower over the original curve with both quotient shifts has $u=1$ by (1) at unbounded orders and acts identically. This conclusion uses the same tower at every order. Individual finite levels allow nonidentity units, for instance $2^k$ with $k$ the order of $2$ modulo $p^{e_m}$.

## The tangent test with the same initial projection

At a single order ask only for an automorphism of the integral tangent module fixing the initial projection and inducing the scalar $u$ on the quotient. The differential of the recurrence in Witt parameters, with target parameter $z/p$, has rows
$$
             x_i-a x_{i+1}+p x_{i+2}\qquad (0\le i\le m-2).
$$
This follows by differentiating the ghosts at zero. The image of its kernel under the initial projection is the ideal
$$
                    I=(U_m,pU_{m-1})\subset R,
$$
since solving backwards from the free final pair gives $x_0=U_m x_{m-1}-pU_{m-1}x_m$. At primes other than $p$ the recursion is invertible, so this ideal is the unit ideal there.

The exact tangent condition is $1-u\in I$. Necessity follows by subtracting scalar multiplication and evaluating at the first basis vector. Conversely choose a kernel vector $v$ with initial entry $1-u$ and take $x\mapsto ux+x_0v$. This realizes the two prescribed actions and has determinant $u^m$. Thus for this fixed-projection problem the single-order answers are

| Comparison on the source | Ordinary | Supersingular |
| --- | --- | --- |
| Integral tangent automorphism | All $u\in R^\times$ | $u\equiv1\bmod p^{\lfloor m/2\rfloor}$ |
| Formal group automorphism | $u\equiv1\bmod p^{m-1}$ | $u\equiv1\bmod p^{\lfloor m/2\rfloor}$ |

Without fixing the initial projection, scalar multiplication works in both categories, as in the [simultaneous quotient test](MIXED-QUOTIENT.md#which-comparisons-force-a-common-scalar). The extra ordinary congruences in the table come from the Frobenius relation on the full formal germ. The [integer check](../../scripts/check_mixed_quotient.py) compares the recurrence, the tangent ideal and the initial-pair thresholds through order twelve at eight primes.

## Several directions

There is an exact version for a **family of boxes**. Fix a finite set $S$ of primes outside $N$ and maximal orders $m_p\ge2$. Include every smaller box, allowing orders zero and one in any direction. Require source automorphisms over the identity on $\widehat E$ compatible with all truncations. On boxes with at least one active direction and every active order at least two, require the [mixed quotient](MIXED-QUOTIENT.md#what-is-intrinsic-to-the-arrows) to act by the same $u$ on every row. Here an active direction is one of positive order. In particular the requirement includes all single-prime boxes.

The uniform scalar condition follows if the quotient automorphisms commute with the two shifts in each direction and with removal of directions down to singletons. For a fixed nonempty support, extract every ghost into the order-two quotient by these shifts, as above. At order two, removing $q$ from a support of size at least two induces a map on the [normalized lines](MIXED-QUOTIENT.md#a-line-without-choosing-a-parameter) with differential multiplication by $q$. Commutation gives $q u_S=q u_{S\setminus\{q\}}$, forcing equality since $R$ is torsion-free.

The exact condition for existence is
$$
           1-u\in \left(\prod_{p\in S}p^{e_{m_p}}\right)R,
$$
using (1) separately at each prime. Necessity follows from the single-prime boxes. For sufficiency, on each generic box take the product $R_{\rm box}$ of the commuting recurrence projections in the different indices, using the identity for orders below two. Its multiple by the displayed product is integral. Indeed at each $p$ the other directions split by their ghosts. The $p$-projection multiplied by $p^{e_{m_p}}$ is integral by the preceding construction, and the other projections are integer row operations on the independent copies. Away from $S$ every direction splits. Coefficientwise integrality therefore holds over $R$.

Formula (4) with $R_{\rm box}$ now gives the desired automorphisms, since the product projection is idempotent and has image in every active recurrence kernel of order at least two. They commute with all truncations. They even intertwine the directional minimum transfers. In the transferred direction the input has order one, and the output sequence already satisfies that recurrence. Every other projection commutes with the transfer by the integer row formulas in disjoint indices. These identities hold over $R$ by generic equality.

This result uses the lower boxes explicitly. It gives no necessity assertion for one isolated mixed quotient with the smaller supports omitted. It concerns formal groups at the identity and does not upgrade a comparison of the [separate special fibres](MIXED-QUOTIENT.md#a-counterexample-on-the-separate-fibres) to an integral morphism or evaluate the resulting series at arbitrary marks.
