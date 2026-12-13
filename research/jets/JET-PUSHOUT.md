# Rebuilding each special fibre from one finite group scheme

[The proposed comparison](../foundations/ABSOLUTE-CANDIDATE.md) · [Minimum transfer](JET-TRANSFER.md) · [Two kinds of cubic primes](../heights/CUBIC-TORSOR.md) · [Arithmetic Kodaira–Spencer theory](../deformation/ARITHMETIC-KS.md)

**Project derivation for review.** The comparison already singles out a map on the finite kernel of Verschiebung. From that map we can reconstruct the *entire special fibre* of each elliptic jet as an extension and compute its regular functions. This is a local structure theorem for our candidate. The map is genuine arithmetic input. The special elliptic curve alone usually does not determine it.

We use the [standard theory of Witt vectors and arithmetic jets](WITT-COMPARISON.md#established-inputs-and-conventions), finite flat isogenies and descent of group schemes, together with the [transfer and recurrence calculation](JET-TRANSFER.md#the-canonical-maps). A pushout here means replacing the kernel of a group extension by a different group along a specified homomorphism. We give the quotient explicitly. The finite group scheme matters even when its only geometric point is zero.

## Data and statement

Take any elliptic curve over the rationals with good reduction at $p\ge5$, over $\mathbf Z_{(p)}$ locally. Write $E_0$ for the reduction, $a=p+1-\#E_0(\mathbf F_p)$, $F_E$ for its Frobenius and $V_E=[a]-F_E$ for Verschiebung, so $V_E F_E=[p]$. Choose an integral invariant differential $\eta$ generating the differential line. Work over $\mathbf F_p$ with
$$
 J_m=\overline{J_m E},\qquad \pi_m:J_m\longrightarrow E_0,
 \qquad W[m]=\text{additive group of length }m\text{ Witt vectors}.
$$
Order $m$ on the curve uses $m+1$ slots. The vertical group over the identity has $m$ slots. We write $\rho$ for dropping a last slot and $F_W,V_W$ for the Witt Frobenius and Verschiebung on $W[m]$ in characteristic $p$. Thus $F_W$ raises each component to its $p$th power and $V_W$ shifts the components, inserting zero.

For every $m\ge1$ put
$$
 H_m=\ker V_E^m,\qquad
 L_m=F_W-[a]+V_W:W[m]\longrightarrow W[m].
$$
Both $H_m$ and $\ker L_m$ have rank $p^m$. There is a canonical homomorphism in the chosen frame
$$
              \chi_m:H_m\longrightarrow\ker L_m .
$$
The following is our reconstruction formula, as group schemes with their projection to $E_0$.
$$
 \boxed{\quad
 J_m\simeq(E_0\times W[m])/\{(g,-\chi_m(g)):g\in H_m\},\qquad
                 [x,t]\longmapsto V_E^m x .\quad}                         \tag{1}
$$
Truncation sends $[x,t]$ to $[V_E x,\rho t]$. The reduced recurrence on $J_m$ is $[x,t]\mapsto L_m(t)$. In particular changing the differential merely changes the frame of the vertical group by a unit.

If $d_m$ is the [Frobenius lifting depth](../deformation/HIGHER-KS.md#a-test-without-a-choice-of-differential) capped at $m$, with $d_m=0$ at supersingular primes, then
$$
       \operatorname{rank}\ker\chi_m=p^{d_m},\qquad
       \operatorname{rank}\operatorname{im}\chi_m=p^{m-d_m}.               \tag{2}
$$
At a supersingular prime $\chi_m$ is an isomorphism of finite group schemes. The map on geometric points contains none of this information.

## The vertical group and the last digit

Let $z$ be a formal parameter at the identity normalized by $\eta$. In $W[m+1](A)$ for an $\mathbf F_p$-algebra $A$, the ideal of zero first component is nilpotent. Write the coordinate of a vertical point as $V_W(t)$ with $t\in W[m](A)$, using the length-increasing shift here. Use as additive coordinate
$$
                         x=\ell_\eta(pt)/p\in W[m](A).
$$
This notation means evaluate the integral power series $\ell_\eta(pZ)/p$ **after** division of its coefficients. In degree $n$ the coefficient has valuation at least $n-1-v_p(n)$ by integration. The series is the identity modulo $p$ and has an inverse of the same restricted kind, for instance by iteration. It evaluates polynomially at every fixed Witt length. The identity $V_W(t)V_W(u)=pV_W(tu)$ transports the formal law to the law given by dividing the formal sum of $pt,pu$ by $p$, so this change of coordinate gives the claimed additive group. It commutes with truncation. In particular
$$
                    0\longrightarrow W[m]\xrightarrow{\nu_m}J_m
                      \xrightarrow{\pi_m}E_0\longrightarrow0
$$
is exact, with smooth surjection on the right by smoothness of the elliptic model.

Over $k=\overline{\mathbf F}_p$ put $W=W(k)$ and let $\sigma$ denote Witt Frobenius. For a vertical point represented by $Y$ over $W/p^{m+1}$ our coordinate is
$$
              x=\sigma\big(\ell_\eta(Y)/p\big)\bmod p^m,                     \tag{3}
$$
since $V_W(t)$ corresponds to $p\sigma^{-1}t$ in $W$. The Frobenius here affects all higher comparisons.

Write $\bar s_{m+1}:J_1\to J_{m+1}$ for the reduction of the minimum transfer. Its restriction to the vertical line of $J_1$ is an **isomorphism onto the last-slot kernel of $\rho:J_{m+1}\to J_m$**. Indeed, by the [last-ghost formula](JET-TRANSFER.md#reading-the-deformation-intrinsically), on geometric points it sends $X$ to
$$
                 [p^m]\sigma^{-m}\widetilde X\bmod p^{m+2}.
$$
For a vertical input with first Witt digit $t$ the parameter begins with $p\sigma^{-1}[t]$ modulo $p^2$, where brackets here denote the Teichmüller lift. Thus the output parameter is $p^{m+1}\sigma^{-m-1}[t]$ modulo $p^{m+2}$. This is exactly last digit $t$. Agreement on geometric points suffices here since the source line is reduced. We will not use that reasoning on a nonreduced kernel.

## Descent along Verschiebung

The last-digit calculation gives a unique homomorphism $\iota_m:E_0\to J_m$ satisfying
$$
           \iota_m\pi_1=\rho\bar s_{m+1},\qquad
           \pi_m\iota_m=V_E^m .                                          \tag{4}
$$
The first equality is descent along the smooth quotient $\pi_1$. The second follows from the initial ghost of the transfer. We can also characterize $\iota_m$ just as the unique pointed lift of $V_E^m$ to $J_m$. The difference of two such lifts is a map from a proper connected curve into an affine group, hence constant, and zero at the origin. This uniqueness immediately gives $\rho\iota_{m+1}=\iota_m V_E$.

Define $\nu_m\chi_m$ to be the restriction of $\iota_m$ to $H_m$. The map $(x,t)\mapsto\iota_m(x)+\nu_m(t)$ has kernel the graph in (1). It is surjective as a sheaf for the faithfully flat topology. Indeed, lift the base point along the finite flat cover $V_E^m$ and subtract $\iota_m$ of that lift. What remains is vertical. This proves (1), with
$$
                  \rho\chi_{m+1}(g)=\chi_m(V_Eg)
                  \qquad(g\in H_{m+1}).                                  \tag{5}
$$
In particular all the quotients and maps commute with residue field extension. We keep the original $p$-typical jets and base change their operators. Changing the Witt theory with the residue field size is a separate operation.

Moreover $\pi_1$ induces an isomorphism
$$
                    \ker\bar s_{m+1}\ \simeq\ \ker\chi_m .
$$
For a point in the right kernel lift along $\pi_1$ locally. Its transfer lies in the last slot by (4), so subtract the **unique** vertical correction giving zero transfer. Uniqueness glues the result. This works on all test schemes by the last-slot isomorphism. [Lean verifies the underlying group identities](../../formal/JetPushout.lean) once the relevant lifts and exactness are supplied. The [étaleness and kernel calculation](JET-TRANSFER.md#a-smooth-integral-recurrence) therefore give (2).

## A direct torsion construction without the minimum transfer

We can get the same gluing data directly from the elliptic model modulo $p^{m+1}$. This avoids using the classification of minimum transfers to produce $\chi_m$.

For a smooth commutative group $G$ over $\mathbf F_p$, multiplication by $p$ has zero differential everywhere by translation. It therefore factors uniquely through Frobenius as $V_G F_G$. Indeed on a smooth scheme over the perfect base the kernel of the differential on functions is locally the $p$th powers, as one sees in étale coordinates. Uniqueness of the roots on a reduced scheme gives gluing, and faithful flatness of Frobenius gives the group law. This construction commutes with homomorphisms and with Frobenius. For $G=J_m$ its $m$th Verschiebung kills the vertical group, since $[p^m]$ kills $W[m]$ and Frobenius is faithfully flat there. Thus $V_{J_m}^m$ descends along $\pi_m$ to a pointed lift of $V_E^m$. By uniqueness it equals $\iota_m\pi_m$.

For a test algebra $A$ and $g\in H_m(A)$ this gives the following direct recipe, valid on nilpotents.

1. Faithfully flat locally choose $y$ with $F_E^m y=g$. It satisfies $[p^m]y=0$.
2. Lift $y$ to $\widetilde y\in E(W[m+1](A))$ after the same or a further base change. Smoothness and nilpotence suffice.
3. Take the vertical Witt coordinates of $[p^m]\widetilde y$. They are precisely $\chi_m(g)$ since $[p^m]=\iota_m F_E^m\pi_m$ on $J_m$. This identity proves independence and descent.

The output vanishes exactly when such a local lift is killed by $p^m$. All lifts of a fixed preimage give the same obstruction. Only the reduction and the indicated finite precision of the elliptic model enter this recipe. This does not extract $\chi_m$ from $E_0$ alone.

### Testing the infinitesimal kernel at every order

There is a direct tangent check on the recipe. Use the formal parameter $Z$ with Teichmüller lift $(Z,0,\ldots,0)$, working first over $\mathbf Z_p[[Z]]$. Let $f$ be the formal multiplication series for $[p^m]$, so $f'(0)=p^m$. The output slots $y_j$ satisfy
$$
                 \sum_{i=0}^j p^i y_i^{p^{j-i}}=f(Z^{p^j}).
$$
Inductively $y_j$ starts no earlier than degree $p^j$. Set $c_j=[Z^{p^j}]y_j$. Then
$$
           p^j c_j=p^m-\sum_{i<j}p^i c_i^{p^{j-i}},\qquad
           c_j\equiv p^{m-j}\pmod{p^{m-j+1}}\quad(0\le j\le m).
$$
Indeed for $i<j$ the valuation is at least $i+(m-i)p^{j-i}\ge m+1$. In particular $c_m\equiv1\bmod p$. On reduction the input to $\iota_m$ has parameter $Z^{p^m}$. Thus the last slot of $\iota_m$ has linear coefficient one. This proves that its differential is injective. Its finite kernel is étale even at a supersingular prime where $H_m$ is connected, so there the kernel is trivial. This proves the supersingular part of (2) directly. At ordinary primes one can use (8) below and the [torsion return test](../deformation/HIGHER-KS.md#the-two-readings) on a generator of the cyclic group of geometric $p^m$-torsion points instead.

## Which polynomial kills the finite image?

Take the [integral recurrence](JET-TRANSFER.md#a-smooth-integral-recurrence) $\mathcal B$ on order $m+1$. It lands in order $m-1$ jets of the dilatation at the identity. The completion of that dilatation along $p$ has coordinate $z/p$, and $\ell_\eta(z)/p$ gives an additive coordinate by the same restricted series as above. Its order $m-1$ jet on the special fibre is therefore $W[m]$. Concretely the special-fibre functor uses length $m$ Witt vectors killed by $p^m$, so the completed formula suffices.

On vertical geometric points $Y$ of $J_{m+1}$ the value in $W/p^m$ is
$$
             (\sigma^2-a\sigma+p)\ell_\eta(Y)/p .
$$
Indeed choose ghosts $\sigma^j Y$ for a lift. The recurrence has initial block $\sigma^2Y-[a]\sigma Y+[p]Y$ and subsequent blocks its Frobenius iterates. This computes the displayed Witt value in the additive coordinate of the dilatation. By (3) this is $(\sigma-a+p\sigma^{-1})x$ truncated to length $m$, precisely $L_m(\rho x)$. The entire vertical source is smooth, so this equality of polynomial maps holds schematically.

Thus $\bar{\mathcal B}$ kills the last slot and descends to a homomorphism $q_m:J_m\to W[m]$. It kills $\iota_m(E_0)$ by properness or by the recurrence of the transferred ghosts. On $W[m]$ it is $L_m$. This proves the claimed formula for $q_m$ and the inclusion $\operatorname{im}\chi_m\subseteq\ker L_m$ as group schemes. It also shows that changing the differential by a unit in $\mathbf Z_p$ scales the input and output Witt coordinates compatibly.

In slot $j$ the polynomial for $L_m$ has the form $x_j^p-a x_j$ plus a polynomial in earlier slots. Successive monic division gives a finite free map of degree $p^m$. It is étale when $p\nmid a$. In the supersingular case $a=0$ it is purely inseparable, and its kernel has only the zero geometric point. Now (2) shows $\chi_m:H_m\to\ker L_m$ is an isomorphism in that case.

## All global regular functions

Set $d=d_m$ and $I_m=\operatorname{im}\chi_m$ as a finite subgroup scheme of $W[m]$. Write $\tau_d$ for truncation to length $d$ and $W[0]=0$. In fact
$$
               I_m=\ker L_m\cap\ker\tau_d.                                \tag{6}
$$
For $d>0$, the definition of the depth gives $d_d=d$ and hence $\chi_d=0$ by (2). Repeated truncation using (5) proves the inclusion, which is immediate for $d=0$. After setting the first $d$ slots to zero, the remaining $m-d$ monic equations have degree $p$ each. Thus the right side has rank $p^{m-d}$, the same as the left side.

Pullback of regular functions through (1) identifies the ring with the invariants of translation by $I_m$ on $W[m]$. Indeed $E_0$ contributes no functions even after any affine base change, including by the nonreduced group scheme $H_m$. Faithfully flat descent along (1) now gives exactly the stated invariance. These are scheme-theoretic invariants. At a supersingular prime all geometric points of $I_m$ act trivially.

There is an explicit answer. Put $z=L_m(t)$ in Witt **components**. Over $k=\overline{\mathbf F}_p$ we have
$$
 \boxed{\displaystyle
       \Gamma(J_{m,k},\mathcal O)=
       k[t_0,\ldots,t_{d-1},z_d,\ldots,z_{m-1}].}                         \tag{7}
$$
The displayed generators are algebraically independent and are defined over the prime field. To see this, send $t$ to $(\tau_d t,L_m t)$ in
$$
 W[d]\times_{L_d,\,W[d],\,\tau_d} W[m].
$$
This fibre product is an affine $m$-space with the indicated coordinates since the missing first $d$ output slots are determined by $L_d$. The map is a group homomorphism with kernel (6), finite faithfully flat by the same successive monic equations in the remaining $m-d$ slots. Its target therefore represents $W[m]/I_m$. The projection of this quotient to the recurrence output $W[m]$ is finite of degree $p^d$, étale at ordinary primes and an isomorphism when $d=0$.

Consequently the functions on the special fibre record exactly where the low independent digits give way to the recurrence. They depend on $d$ in this presentation. The **gluing** in (1) retains the homomorphism $\chi_m$ itself, which carries more information than the order of its image.

### The first level

At $m=1$ the entire list has three possibilities. Here $t$ denotes the vertical variable on the covering product and $z=t^p-a t$. The table describes the zero fibre of the indicated generator on $J_1$, mapped to $E_0$.

| Reduction and lifting | Ring generator | Zero fibre over the curve |
| --- | --- | --- |
| Ordinary, Frobenius lifts modulo $p^2$ | $t$ | A section |
| Ordinary, Frobenius fails to lift modulo $p^2$ | $z$ | The degree-$p$ étale map $V_E$ |
| Supersingular | $z=t^p$ | The degree-$p$ purely inseparable map $V_E$ |

Indeed if $d=0$ the finite map $\chi_1$ is an isomorphism onto $\ker L_1$, so every point of the zero fibre is uniquely of the form $[x,0]$, as a sheaf. If $d=1$ then $\chi_1=0$ and (1) splits. In the supersingular case $a=0$ gives $V_E=-F_E$. On the diagonal cubic the [direct Laurent calculation](../heights/CUBIC-TORSOR.md#the-same-rational-operator-reads-both-kinds-of-prime) realizes the first and third rows with a specific differential frame. For the ordinary middle row the [two lifts at 53](../deformation/ARITHMETIC-KS.md#all-53-first-order-lifts-in-one-formula) give a useful contrast. The curve with $A=-1$ is in the middle row, while $A=1271$ is in the first.

## Reading the finite map independently

At a geometric point $G$ of $H_m$, choose any lift $\widetilde G\in E(W)$ reducing to $G$. The last-ghost formula applied to (4) and then (3) gives
$$
 \boxed{\displaystyle
        \chi_m(G)=\sigma^{1-m}
               \left(\ell_\eta([p^m]\widetilde G)/p\right)\bmod p^m.}         \tag{8}
$$
The point in the logarithm reduces to zero since $[p^m]=F_E^m V_E^m$. Different lifts change the numerator by an element of $p^{m+1}W$. At ordinary primes $H_m$ is étale, so (8) specifies the entire map and gives a route to (1) from torsion lifts. At $m=1$ the [earlier descent along multiplication by $p$](../deformation/ARITHMETIC-KS.md#computing-the-obstruction) uses $F_E G$ as input to this character, explaining its additional factor $a$ on the ordinary line.

At supersingular primes the map still requires scheme-level input in this description. For example at order one the derivative of $\iota_1$ into the vertical direction at the origin is one in the chosen parameters. In the transfer the first two output ghosts are $[a]P_0-P_1,[p]P_0$. At zero their differentials are $a\,dx_0-p\,dx_1,p\,dx_0$ for the first two Witt components $x_0,x_1$. Dividing the second differential by $p$ before reducing gives $dx_0$, while the first vanishes modulo $p$ for $a=0$. This detects the isomorphism of order-$p$ infinitesimal groups even though (8) has just the zero point to test.

**Finite test.** On the ordinary reduction $y^2=x^3+x+1$ at 5, take the [same order-25 line over $\mathbf F_{625}$](JET-TRANSFER.md#the-same-object-tests-the-mark). In the unramified basis with $u^4=2$, the [independent check](../../scripts/check_jet_pushout.py) finds $\sigma G=7G$ and $V_EG=15G$. At the three lifts $A=1$, $B=1,16,66$ the raw values of $\ell([25]\widetilde G)/5$ are $19u,5u,0$ modulo 25. The actual values of $\chi_2$ are $17u,15u,0$.

| Order of $\ker\chi_2$ | Order of $\operatorname{im}\chi_2$ | Number of coefficient pairs |
| ---: | ---: | ---: |
| 1 | 25 | 500 |
| 5 | 5 | 100 |
| 25 | 1 | 25 |

The code checks additivity, lift independence for the chosen alternate lifts, Frobenius equivariance, $L_2\chi_2=0$ and (5) at all 25 points for all 625 lifts. Omitting $\sigma^{-1}$ in (8) breaks (5) on **10,000 of the 15,625 inputs**. Counting kernel sizes alone would miss the error.

## A map that a point search cannot see

On $E:Y^2=X^3+576$ at $p=5$, $a=0$ and $V_E=-F_E$. Thus $H_2=\ker F_E^2$ is supported at the origin with local ring $\mathbf F_5[T]/(T^{25})$ in the parameter $T=-X/Y$. In this coordinate we get
$$
          \boxed{\displaystyle
          \chi_2(T)=(-T^5,\ T+4T^7+T^{19}) \quad\bmod T^{25}.}             \tag{9}
$$
This is a calculation on all of the kernel. Substituting ordinary field elements would give only $(0,0)$.

For the torsion recipe take $Z^{25}=T$ and lift the parameter by $[Z]$ in $W[3]$. Write $f(Z)$ for formal multiplication by 25. Compute in $\mathbf Z_5[Z]/(Z^{625})$ before reducing the slots. The Frobenius equation gives $[25]=F_E^4$ on the reduction, so $f(Z)$ is divisible by 5 in this ring. For the short Weierstrass equation we have
$$
 \ell(z)=\sum_{k\ge0}\binom{3k}{k}\frac{576^k z^{6k+1}}{6k+1}.
$$
Indeed $s=-1/Y$ satisfies $s=z^3+576s^3$ and $\eta/dz=ds/d(z^3)$, giving the coefficients by series inversion. Thus $f(Z)\equiv\ell(f(Z))=25\ell(Z)\bmod125$ since the nonlinear terms start in degree seven. For the same reason the vertical change $\ell(5t)/5$ is the identity modulo 25.

The zeroth output slot is zero modulo 5. The first is $f(Z^5)/5\bmod 25$ before final reduction, as the subtracted $f(Z)^5/5$ vanishes at that precision. Modulo 5 it equals $-Z^{125}$. Its fifth power therefore vanishes modulo $(25,Z^{625})$. The second slot is consequently $f(Z^{25})/25\bmod5$. Substitution of the displayed coefficients gives (9). The first slot agrees with (5), since $V_E$ acts by $-T^5$ and $\chi_1$ is the identity in the parameter modulo $T^5$ for this example. The latter follows by the same calculation with $[5]$ and $Z^5=T$.

**Independent check of the homomorphism.** The [infinitesimal test](../../scripts/check_inert_pushout.py) reconstructs the elliptic formal group law by logarithmic inversion over the rationals. It verifies the two components of the homomorphism identity modulo $(X^{25},Y^{25})$ over $\mathbf F_5$, including the nonzero carry in Witt addition. It also verifies $F_W+V_W=0$ on the image. The second component has linear coefficient one, so it generates the truncated parameter algebra. This checks an isomorphism with the rank-25 kernel of $L_2$, invisible on geometric points.

## Scope of the reconstruction

**Follow-up.** At supersingular primes, [a logarithm calculation](../deformation/JET-PRECISION.md) shows how $\chi_m$ recovers one deformation digit every two orders in a scalar frame. The [comparison of frames](../descent/WITT-FRAMES.md) shows that arbitrary additive changes can erase all this information, and determines exactly what returns if the recurrence targets retain Frobenius modulo $p^N$.

The finite data in (1) recover the special fibres with their vertical frames, truncations and recurrence maps. A marked section would require a compatible choice of classes $[x,t]$ as well. For ordinary reductions (8) provides the finite maps from independent logarithmic measurements. The direct torsion recipe also works for nonreduced kernels given the elliptic model at the required finite precision. These statements supply neither the characteristic-zero family from special fibres alone nor a uniform bound on the summed height contributions over different primes. In particular the regular functions (7) are local in $p$. Nothing here excludes [the simultaneous large-degree certificates](../heights/SQUARE-PROBES.md#what-follows-and-what-is-still-missing) by itself.
