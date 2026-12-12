# Which local planes come from marks?

**Project calculation.** Fix the curve and its integral comparison over an unramified field. We classify **every** extension by one filtered Frobenius column, up to integral change of the lift of 1. All the resulting classes come from local marks. The calculation identifies the projection to the residue group, the contribution from the formal kernel, and the exact prime-to-$p$ information still missing. This is a local essential-image statement for [our model](../foundations/RECONSTRUCTION.md#definition).

Let $K/\mathbf Q_p$ be finite unramified, $p\ge5$, $R=W(k)$ its integers, $q=p^f$ the size of $k$. Take an elliptic scheme $A/R$. Let $H$ be its rank-two integral homological de Rham lattice, $V=\mathrm{Fil}^0H$ the Hodge line, and $F$ the Witt-semilinear homological Frobenius. Put
$$
        H_0=V+pH=\{h\in H:Fh\in H\},\qquad L=H/V=\operatorname{Lie}A .
$$
Here $F:H_0\to H$ is bijective by the [plane modification](../foundations/RECONSTRUCTION.md#why-1-is-an-isomorphism). The linear iterate $C=F^f$ has characteristic polynomial $X^2-(a/q)X+1/q$ with $a=q+1-\#A(k)$.

## The column calculation

An extension is a free lattice above $R$ with submodule $H$, a plane restricting to $V$ and mapping onto $R$, and a modified Frobenius extending $F$ and inducing Witt Frobenius on the quotient. Fix the identifications of the two ends. Choose $e$ in the plane above 1. The only new datum is
$$
                         c=F_D e-e\in H .
$$
Conversely every such column works. The source of the semilinear modification is $H_0\oplus Re$, so the triangular map is invertible there. Replacing $e$ by $e+v$ for $v\in V$ subtracts $(1-F)v$ from $c$. These changes exhaust the isomorphisms. Thus the class group under addition of columns is
$$
        \mathcal X=H/(1-F)V,\qquad
        \mathcal Y=H/(1-F)H_0 .
$$
These are additive $\mathbf Z_p$-modules. In general $1-F$ is not $R$-linear. Inverting $p$, $1-F$ is bijective by the eigenvalue condition on $C$. The fixed vector of the extension above 1 is
$$
               e+w,\qquad w=(1-F)^{-1}c .
$$
It is integral precisely for classes mapping to zero in $\mathcal Y$, since $w\in H$ and $c\in H$ together imply $Fw\in H$. More generally its denominator exponent is the order exponent of the image of $c$ in $\mathcal Y$. Projection to $L[1/p]$ sends the class to $w\bmod V[1/p]$.

The cokernel sequence is
$$
       0\longrightarrow pL\xrightarrow{\ 1-F\ }\mathcal X
             \longrightarrow\mathcal Y\longrightarrow0. \tag{1}
$$
The first arrow uses $pL=H_0/V$ and applies $1-F$ to a lift. The final group has order $p^{v_p(\#A(k))}$. To see this, $\det_{\mathbf Q_p}(1-F)=\det_K(1-C)$ since after splitting $K$ over an algebraic closure the semilinear map cycles the $f$ factors. Elimination of the other $f-1$ blocks gives the determinant of one minus the full cycle. The valuation is $v_p(\#A(k))-f$ since $\det(1-C)=\#A(k)/q$. Restricting the source from $H$ to $H_0$ adds $f$ to that valuation.

## Every class is realized

The marked 1-motive construction identifies (1) with
$$
 0\longrightarrow A_1(R)
 \longrightarrow A(R)^{\wedge p}
 \longrightarrow A(k)[p^\infty]\longrightarrow0,
 \qquad A(R)^{\wedge p}=\varprojlim_j A(R)/p^j A(R). \tag{2}
$$
Here $A_1$ is the reduction kernel. Indeed reduction is onto by smoothness and $A_1(R)\simeq pL$ by the formal logarithm. The inverse image of the $p$-part is pro-$p$. The prime-to-$p$ part lifts uniquely to prime-to-$p$ torsion by invertibility of the corresponding integer on $A_1(R)$. This proves (2).

A mark $Q$ gives a column class. We orient the de Rham quotient as in the fixed lift calculation below. When using the opposite cone convention for the finite groups, apply the [sign on the lattice coordinate](../foundations/PRISMATIC-BASE.md#the-marked-crystal) as well. Negating the quotient generator negates the column and its projection and leaves all divisibility tests unchanged. The assignment is additive by functoriality under addition of points and the diagonal on lattice generators, or by adding the Kummer extensions. It kills prime-to-$p$ torsion, so it factors through the indicated completion. We use two facts from the [fixed lift calculation](../foundations/RECONSTRUCTION.md#the-fixed-lift).

* The projection of the fixed vector is $\log_A Q$. The argument of [Andreatta–Barbieri-Viale–Bertapelle, Remark 2.3.2 and Lemma 3.3.1](https://arxiv.org/pdf/1610.04341#page=15) is local. It uses the universal extension over $R$, the logarithm after multiplying into its formal kernel and compatible maps lifting Verschiebung over $R/p^j$. These are available for the 1-motive over this Witt ring.
* Its denominator exponent is $v_p(\operatorname{ord}(\bar Q))$. By integral Dieudonné theory over $k$ the fixed lift times $p^i$ is integral precisely when the special $p$-divisible extension admits a lift of $p^i$ on its quotient. A lift is a compatible family of divisions of $[p^i]\bar Q$ in the finite group $A(k)$. This is equivalent to the vanishing of its $p$-component, as in [the denominator argument](../foundations/RECONSTRUCTION.md#two-measurements).

Consequently a formal mark lands in the first term of (1), where projecting $w$ recovers the element of $pL$ itself. This is an isomorphism on the kernels. The residual map $A(k)[p^\infty]\to\mathcal Y$ is injective by the denominator test and bijective by the order computation. Therefore
$$
                   \boxed{\quad\mathcal X\simeq A(R)^{\wedge p}.\quad} \tag{3}
$$
An integral Frobenius column modulo the filtered shear retains even local $p$-power torsion, which the projected logarithm alone forgets. The extra data needed to specify a unique mark are exactly the prime-to-$p$ part of its reduction. These are the other factors of the [local extension classification](../foundations/ABSOLUTE-CANDIDATE.md#why-the-local-test-cannot-suffice).

### Reading the orbit obstruction

When $p\nmid\#A(k)$ the inverse of the first arrow in (1) is all that is needed. For $A=E$ or its degree-three quotient on the rational orbit at $p\ge5$, this applies by the [order calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Thus
$$
      k_p=\max\{j\ge0:[c_p]\in p^j\mathcal X_p\}.
$$
The first-contact rank comes from the prime-to-$p$ residue of the quotient mark. At $181$ the two readings are 1 and 21, respectively. At anomalous places $\mathcal Y$ can be nonzero. A residue generator can prevent any local $p$-division even at very high logarithmic valuation.

### Two checks at 53

Use the basis of [the normal form](NORMAL-FORM.md#a-basis-chosen-once-on-the-special-fiber), so $Fh_1=(h_1+h_2)/p$, $Fh_2=-h_1$ and $V=R(h_2-pt h_1)$. Then
$$
                 (1-F)(h_2-pt h_1)=(1+t-pt)h_1+(1+t)h_2 .
$$
The gcd of these entries is a unit except when $t\equiv-1\bmod p$, in which case it has valuation exactly one by subtraction. Accordingly $\mathcal X$ is $\mathbf Z_p$ in the first case and $\mathbf Z_p\oplus\mathbf Z/p$ in the second. This detects the distinction between $A=-1$ and $A=1271$ on $y^2+y=x^3+Ax$ at 53, independently of any choice of coordinates on the completion. In the second case the torsion summand survives even though the projected logarithm kills it.

Under an unramified extension the map on columns is inclusion on representatives, compatible with the extended semilinear operator. It agrees with extending points by functoriality. Summing conjugates gives the trace in the other direction. For ramified extensions and at 2 retain [the full crystal](../foundations/PRISMATIC-BASE.md#compatibility-through-intermediate-fields). Separate choices at distinct primes cannot enforce [the global condition](../foundations/ABSOLUTE-CANDIDATE.md#the-real-condition).

### A check outside the Witt calculation

At 2 consider $y^2+xy=x^3+4x+1$ with discriminant $-4225$. The point $T=(-1/4,1/8)=[-2:1:8]$ is fixed by negation. It reduces to $O$ and has zero logarithm. Yet $T\ne O$ modulo 4. There are four points modulo 2 and eight modulo 4 by smoothness. Consequently every multiple by 8 reduces to $O$ modulo 4, so $T\notin8A(\mathbf Q_2)$. Already the level-eight division extensions distinguish $T$ from $O$. This uses the integral torsors directly and makes no comparison claim about the plane at 2.

The [standard-library check](../../scripts/check_local_extensions.py) enumerates the two small groups. At 53 it compares the distribution of Smith factors from the column with the groups computed by chord addition for all 53 first digits, then tests both types modulo $53^3$. This comparison does not assume that the Weierstrass coefficient is the parameter $t$.
