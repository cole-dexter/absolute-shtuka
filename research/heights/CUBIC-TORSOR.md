# A first displacement without a global zero

[Two-slot construction](CUBIC-JETS.md) · [Every target](CUBIC-WRONSKIAN.md) · [Integral probes](SQUARE-PROBES.md) · [Arithmetic Kodaira–Spencer theory](../deformation/README.md)

**Project derivation for review.** The cubic comparison extends to both residue classes of auxiliary primes modulo 3. At an inert prime there is a concrete obstruction to measuring every displacement from one global zero. We compute the obstruction and construct the three polynomial representatives anyway. This gives a local geometric reason to keep the whole space of lifts in the proposed definition.

**Result.** In the [original lemma](CUBIC-JETS.md#statement) take an even $M\ge2$ and any prime $p>1000M^2$ away from the three coefficients. Keep all three conclusions, with **every** point satisfying the equation and $u_1u_2u_3\ne0$ eligible as a target. There is no distinctness condition. The [modified extraction](CUBIC-WRONSKIAN.md#the-original-prime-threshold-with-a-modified-extraction) also gives full degree $MN$ in the affine coordinate at that threshold. The proof combines the calculations below with the [Wronskian on the curve](CUBIC-WRONSKIAN.md). Neither needs a global height inequality. The argument against large square factors [still uses an external input](SQUARE-PROBES.md#what-follows-and-what-is-still-missing).

## The space of lifts

Work first at any $p>3$ over $k=\overline{\mathbf F}_p$, with $p\nmid c_1c_2c_3$. Write $U_i=(u_i,v_i)$ and use the equations of the [Witt cubic](CUBIC-JETS.md#a-scalar-coordinate-along-the-cubic)
$$
 F=\sum c_i u_i^3=0,\qquad d_i=3c_i u_i^{2p},\qquad
 \sum d_i v_i=-B,\qquad
 B=\frac{\sum c_i u_i^{3p}-F^p}{p}\pmod p .
$$
In the last formula divide the integral polynomial before reduction. Write $C$ for the projective cubic. Over each base point take all solutions in the second slots modulo the common radial change $v\mapsto v+s'u^p$. Rescaling $u$ by $s$ rescales $v$ by $s^p$. This is exactly the quotient by Witt units, also obtained by setting one invertible $U_i$ to $(1,0)$ on its chart.

For cyclic $(i,j,l)$ put $N_i=u_j^p v_l-u_l^p v_j$ and $T_i=N_i/d_i$. On $u_i\ne0$, $T_i$ is an affine coordinate along the fibre. Indeed $d\cdot u^p=0$. The linear functionals $d\cdot v$ and $N_i$ are independent since $d_i\ne0$ and at least one other $u$ is nonzero. Their common kernel is precisely the radial line. The vector identity $(u^p\times v)\times d=B u^p$ gives
$$
                 T_j-T_l=\frac{B u_i^p}{d_j d_l}.                         \tag{1}
$$
A difference of two lifts is thus a well-defined scalar in the chosen differential frame. A single lift takes values in an affine line varying over $C$. The local differences (1) define its translation class in $H^1(C,\mathcal O_C)$. Such a space, with a free and transitive translation action on each fibre, is called an additive torsor.

## One Laurent coefficient detects a global zero

The opens $u_1\ne0$ and $u_3\ne0$ cover $C$. Reduce powers of $u_2$ using the monic relation for $u_2^3$. On their intersection the homogeneous Laurent monomials
$$
              u_1^a u_2^j u_3^c,\qquad 0\le j\le2,\quad a,c\in\mathbf Z
$$
form a basis in each total degree, by freeness over $k[u_1^{\pm1},u_3^{\pm1}]$. A term with $c\ge0$ extends over the first chart, and one with $a\ge0$ over the third. The only term of degree zero with both exponents negative is $u_2^2/(u_1u_3)$. Thus the coefficient $\Gamma$ of that term in $T_3-T_1$ is the entire obstruction to gluing the two local zeros. Its value depends on the chosen ordered frame. Its vanishing is intrinsic.

For $p\equiv1\bmod3$ we get $\Gamma=0$ since $u_2$ has residual exponent one in (1). For $p=3b+2$ the calculation gives
$$
 \boxed{\displaystyle
  \Gamma=-\frac{c_1^{2b}c_3^{2b}}{9c_2^b}\frac{(b!)^2}{(2b+1)!}\ne0 .}       \tag{2}
$$
To check it, set $A=c_1u_1^3$, $Z=c_3u_3^3$. Apart from pure $p$th powers the carry on $C$ is the reduction of $(A^p+Z^p-(A+Z)^p)/p$. This follows by separating the three integer coefficient carries first, then setting $c_2u_2^3=-A-Z$ in the integral addition polynomial. Its mixed coefficients at $A^lZ^{p-l}$ are $(-1)^l/l$.
Multiply by $u_2^p=u_2^2(-A-Z)^b/c_2^b$. We need the coefficient with exponents $(2b+1,2b+1)$, since $3(2b+1)=2p-1$. The pure powers cannot contribute. Before the coefficient scalings that coefficient is
$$
 (-1)^{b+1}\sum_{j=0}^b\frac{(-1)^j\binom bj}{2b+1-j}
 =-\frac{(b!)^2}{(2b+1)!}.
$$
For example, reverse the sum and integrate $x^b(1-x)^b$ from 0 to 1 over the rationals, then reduce. All denominators are units. Dividing by $d_1d_3$ gives (2).

This strengthens the [polynomial splitting test](CUBIC-JETS.md#why-restrict-the-auxiliary-prime). Even a regular choice of origin on the projective curve is impossible at an inert prime, including after extending the residue field. This is the first-jet lifting obstruction in the frame of the cubic's invariant differential. At split primes we recover the [displacement from the CM lift](CUBIC-JETS.md#return-to-the-original-elliptic-curve) after choosing its zero.

## The first global function changes degree

Write $J$ for this torsor. At split primes $H^0(J,\mathcal O_J)=k[D]$, with $D$ of fibre degree one, by triviality and properness of $C$. At inert primes we get
$$
                   H^0(J,\mathcal O_J)=k[S],\qquad
                   S|_{u_i\ne0}=T_i^p-b_i .                               \tag{3}
$$
Here $b_i$ is regular on chart $i$. Indeed $(T_3-T_1)^p$ has residual $u_2$ exponent $2p\bmod3=1$ after reduction, so its class vanishes by the same Laurent test. Write it as $b_3-b_1$ and glue. The other chart expression follows by translation. The $b_i$ are unique up to a common constant.

Every global regular function is polynomial along the fibres, of bounded degree by the two affine charts. Its leading coefficient is a global regular function on $C$, hence constant. If this coefficient is $\alpha\ne0$ and the degree is $m>0$, comparing the next coefficient forces $m\alpha\Gamma=0$. Thus $p\mid m$. Subtract $\alpha S^{m/p}$ and induct to prove (3). Even the first global nonconstant function is inseparable on each fibre.

### An exact differential

In the frame $\omega=(u_j\,du_l-u_l\,du_j)/(3c_i u_i^2)$ of the [original calculation](CUBIC-JETS.md#return-to-the-original-elliptic-curve), the generator with leading coefficient one satisfies
$$
                               dS=\pi^*\omega ,                            \tag{4}
$$
where $\pi:J\to C$. Indeed $-db_i$ glue to a global regular differential on $C$, so we need only compute the multiplier at one point. Shift $T_3,T_1$ by local regular functions until their difference equals $\Gamma u_2^2/(u_1u_3)$. Such a change alters $b_i$ by $p$th powers, preserving their differentials. On $u_1=1$ write $x=u_2$, $w=u_3$ and $a=2b+1$. Then
$$
 b_3-b_1=\Gamma^p x(-1/c_2)^a(c_1+c_3w^3)^a w^{-p} .
$$
The terms in nonnegative powers of $w$ give $-b_1$ up to a constant, by the two-chart test. The first exponent is $3(b+1)-p=1$. At $w=0$ we have $\omega=-dw/(3c_2x^2)$ and $x^3=-c_1/c_2$, so
$$
 \frac{-db_1}{\omega}
 =3c_1\Gamma^p(-1/c_2)^a\binom{a}{b+1}c_1^b c_3^{b+1}
 =\frac{1}{3(b+1)}=1\quad\text{in }k .
$$
Here (2), $3b+1=p-1$ and the prime-field coefficients give the second equality.

In particular **each level $S=s$ is a smooth curve mapping to $C$ by a purely inseparable cover of degree $p$**. Locally it has the single equation $T_i^p=s+b_i$, monic and with nonvanishing base differential. This also shows that the right side is not a $p$th power in $k(C)$. The cover is finite and its function field is $k(C)^{1/p}$, since that extension has degree $p$ for a smooth curve over a perfect field. Hence it is the inverse Frobenius twist of $C$ mapping down by relative Frobenius. At a split prime a level of $D$ projects isomorphically. A display that treated both cases as scalar dials of the same degree would miss this distinction.

## Constructing the section without choosing a zero

Let $\mathcal P_m(d)$ consist locally of polynomials of degree at most $m$ in $T_i$ with coefficients in $\mathcal O_C(d)$. We glue by (1). The leading coefficient of a degree at most $m$ expression is well defined globally because translations preserve the coefficient of degree $m$. The kernel of taking this coefficient is $\mathcal P_{m-1}(d)$, with $\mathcal P_{-1}=0$.

For $d>0$ every section of $\mathcal O_C(d)$ occurs as that coefficient. Start with the same leading coefficient in the two charts and subtract the two expressions on the overlap in a common coordinate. Cancel the highest remaining power by adjustments on the two charts. Its coefficient is a Laurent polynomial of degree $d$, so every term extends to at least one chart by the preceding monomial test. No adjustment changes a higher coefficient. Descend to degree zero. This is an explicit form of the vanishing of $H^1(C,\mathcal O_C(d))$. Global coefficients of degree $d$ are homogeneous polynomials modulo $F$, as the same two-chart test shows. Their dimension is $3d$ for $d\ge1$. Consequently
$$
 \dim H^0(C,\mathcal P_M(d))=3d(M+1).
$$
Take $h=(p-1)/2$ and $d=\lfloor h/(M+1)\rfloor+1$. At the three points of $u_2=0$ use the slices $U_1=(1,0)$, $U_2=(x,0)$ as in the original argument. Vanishing modulo $x^h$ imposes at most $3h$ conditions. Since $3d(M+1)>3h$, a nonzero global $f$ exists. In these slices $T_3=0$, even when no global origin exists.

## Clearing denominators in three different ways

Fix $i$ and let $j,l$ be the remaining indices. We want an ambient polynomial representing $(u_j u_l)^{Mp}f$, of weight $2Mp+d$, using only $u,N_j,N_l$. This leaves the entire factor $u_i^{Mp}$ in reserve.

First let $A_M$ be the leading coefficient of $f$ in degree $M$, represented by a homogeneous polynomial. Subtract
$$
             (u_j u_l)^{Mp} A_M T_j^{M/2}T_l^{M/2}
$$
from $(u_j u_l)^{Mp}f$. This is a polynomial in the indicated generators since $M$ is even, and it cancels the leading term on the torsor. A polynomial in these generators of the stated weight gives a regular global section, since each $N_j$ is invariant under radial changes and scales with degree $2p$.

Proceed down through $m=M-1,\ldots,0$. At each stage the residual leading coefficient is a section of $\mathcal O_C(2Mp+d)$. Eliminate $u_i^3$ to represent it by terms with exponent at most two in $u_i$. If $s,t$ are the exponents of $u_j,u_l$ in one term, then
$$
 s+t\ge2Mp+d-2\ge 2Mp-1,\qquad
 \left\lfloor\frac{s}{2p}\right\rfloor+
 \left\lfloor\frac{t}{2p}\right\rfloor\ge M-1 .
$$
Indeed two remainders sum to at most $4p-2$. Choose $a+b=m$ so $2pa\le s$ and $2pb\le t$. Multiply this term by $T_j^aT_l^b$. Again it is polynomial and has that same leading coefficient in degree $m$. Subtract all these products and continue. The [Lean checks](../../formal/CubicTorsor.lean) cover this exponent count and the Laurent monomial test.

Call the resulting sum $Q_i$. For $i=2$ both $N_1,N_3$ belong to $(u_2^h,v_2)$. Thus modulo this ideal $Q_2$ reduces to an ordinary homogeneous polynomial in $u$. Its restriction to the three slices vanishes through order $h-1$. As in the [original slice argument](CUBIC-JETS.md#vanishing-on-the-chosen-slice), freeness over $k[u_1]$ and splitting into the three branches after dehomogenization give $Q_2\in(F,u_2^h,v_2)$. Remove a homogeneous multiple of $F$ to achieve $Q_2\in(u_2^h,v_2)$ in the ambient ring. Therefore $P_i=u_i^{Mp}Q_i$ have all the required divisibilities and common restriction $(u_1u_2u_3)^{Mp}f$.

The [intrinsic zero count and extraction](CUBIC-WRONSKIAN.md) apply to this $f$ and these $P_i$. This proves the result at the top of the page. The distinction between (3) and these twisted sections matters. A positive base degree allows a polynomial of small fibre degree to glue even when every untwisted global function of that fibre degree is constant.

## The same rational operator reads both kinds of prime

There is a more intrinsic way to find $S$ and fix its constant. Take $c_1c_2c_3=\pm6$, $\kappa=c_1c_2c_3/4$ and the [étale map $\phi:C\to E$](CUBIC-JETS.md#return-to-the-original-elliptic-curve) with $\phi^*\eta=\kappa\omega$. Its formulas and differential calculation apply at every $p\ge5$. Let $a_p=p+1-\#E(\mathbf F_p)$. The [rational elliptic operator](../jets/JET-OPERATORS.md#the-rational-classification) gives, on the three ghosts of an order-two jet,
$$
 \mathcal L_p=\frac1p\ell_\eta(P_2-[a_p]P_1+[p]P_0)\pmod p .
$$
The point in parentheses reduces to the origin by the Frobenius equation. This is the reduction of the usual arithmetic Laplacian in one prime. Here it is enough to take the linear parameter of the formal group modulo $p^2$, divide by $p$ and reduce. Its reduction is a regular additive function on **order one** jets. We compute it on the cubic, using ordinary $p$-typical jets also at the inert primes.

Indeed the reductions of the ghosts modulo $p^2$ in a coordinate with slots $z_0,z_1,z_2$ are
$$
             z_0,\qquad z_0^p+p z_1,\qquad z_0^{p^2}+p z_1^p .
$$
Thus the last slot drops out. These computations can be made on smooth flat charts before reducing. Changing the lift of the base coordinate by a multiple of $p$ has no effect on the last two ghosts, and multiplication by $p$ removes its effect on the first term $[p]P_0$ modulo $p^2$. Two lifts of one reduced point therefore give the same result if the first two slots agree. Since the truncation in étale coordinates just forgets the last slot, the function descends as a regular function.

Changing the first lift by $t$ in the frame $\omega$ changes the divided displacements of the last two ghosts of $\phi$ by $\kappa t$ and $(\kappa t)^p$ respectively. This follows from the ghost formulas and the first and second Frobenius twists of $\phi^*\eta=\kappa\omega$, since $\kappa$ is in the prime field after reduction. Hence $\kappa^{-1}\phi^*\mathcal L_p$ changes by $t^p-a_p t$.

At an inert prime $a_p=0$ because cubing permutes $\mathbf F_p$ in the equation $Y^2=X^3+576$. Normalize $S$ by setting it to zero at the Witt lift with $U_3=0$ over the unique rational point of $u_3=0$. For unambiguous notation, lift the ratio of the other two coordinates using the unique solution of the cubic with its given reduction. At split primes use the normalized $D$ from the CM section. We obtain the polynomial identity on the entire first jet
$$
 \boxed{\displaystyle\kappa^{-1}\phi^*\mathcal L_p =
 \begin{cases}
 D^p-a_pD & p\equiv1\pmod 3,\\
 S & p\equiv2\pmod 3 .
 \end{cases}}                                                           \tag{5}
$$
Each difference of the two sides is independent of the fibre by the translation rule, hence descends to a constant on $C$. At a lift with $U_3=0$, all ghosts can be chosen to map to the origin of $E$ by lifting the ratio through the next slot. This fixes the constant in either case. In the split case the chosen section also has $D=0$ there. In the inert case the Laurent splitting used for (4) with no added constants already has this normalization. Each regular term absorbed into $T_1$ has positive $w$ exponent since the exponents are $-2p$ modulo 3, and the regular part in (4) also vanishes at $w=0$.

On a constant jet from $\mathbf Z_p$ all ghosts are the same point $Q$ of $E$. Thus $\mathcal L_p=\#E(\mathbf F_p)\ell_\eta(Q)/p\bmod p$, using the logarithm extended by multiplication into the formal group. The order of $E(\mathbf F_p)$ is prime to $p$ here. At inert primes it is $p+1$, and at split primes the rational point of order three and Hasse's bound exclude order $p$ for $p\ge7$. In particular on the original rational orbit
$$
 \ell_\eta(Q)/p\bmod p =
 \begin{cases}
 \kappa D & p\equiv1\pmod3,\\
 \kappa S & p\equiv2\pmod3 .
 \end{cases}
$$
The inert generator reads the same logarithm digit on rational points despite having zero derivative **in the fibre direction**. Formula (4) measures its derivative along the base. The distinction is lost by checking point values alone, since $t^p=t$ on $\mathbf F_p$.

[Exact checks](../../scripts/check_cubic_torsor.py) use the integral Witt carry to test the class on 440 coefficient and prime pairs below 200. They differentiate the inert Laurent formula symbolically and compare both charts with the independent elliptic chord law at 483 pairs of inert primes and multiples $1,\ldots,21$. The [earlier check](../../scripts/check_cubic_jets.py) covers the other 441 pairs at split primes. These tests check local formulas, without assuming the global obstruction or establishing an identification with Alpöge's proposal.
