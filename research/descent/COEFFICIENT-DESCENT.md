# Reconstructing the pointed Frobenius map before choosing a field

**Project result on the cubic cover.** One sequence of finite rational Laurent polynomials recovers the [CM Frobenius comparisons](../foundations/FROBENIUS.md) on the good interior, including the divided differential. The rule works over rings, before specializing to a point or a field. It uses no supplied CM generator, embedding of a cube root of unity or list of prime ideals. The proof that the answers algebraize to the commuting CM system uses the existing CM construction. Our calculation concerns the completed parameter line at each prime. The global arithmetic base sought in [the reconstruction](../foundations/ABSOLUTE-CANDIDATE.md) remains open.

## A local rule with rational input

Fix $p\ge5$. As in [the coefficient theorem](../coefficients/RAW-COEFFICIENTS.md), put $B=p$ at split primes $p\equiv1\bmod3$, $B=p^2$ at inert primes, $h_j=(B^j-1)/3$, $C_j=\binom{2h_j}{h_j}$ and $d=1+v_p(B)(r-1)$ at level $r\ge1$. Use $K(t)=(1-t)^2/t$, $\partial=t\,d/dt$. The only input series needed is the family
$$
      R_j(t)=\sum_{k=1}^{h_j}\frac{(-1)^k}{k}
                \frac{\binom{2h_j}{h_j-k}}{C_j}(t^k-t^{-k}),
 \qquad 1+\partial R_j=K^{h_j}/C_j .
$$
These are the [Taylor coefficients of the parameter-dependent connection](../coefficients/RATIONAL-CURVATURE.md#higher-comparison-for-every-rational-mark), with $R_0=0$. Write
$$
       \mathcal A=\mathbf Z_p\langle t,t^{-1}\rangle,\qquad
       \mathcal U=\mathbf Z_p\langle t,t^{-1},(1-t)^{-1}\rangle
$$
for the $p$-adic completions. Set $v=t^B\exp(pX)$ and form
$$
 T_r(t,X)= C_r\left(R_r(t)-
                     \frac{p X+R_{r-1}(v)}B\right),\qquad
 u_r=\frac{p C_r}{B C_{r-1}} .
$$
Then $T_r\in\mathcal A\langle X\rangle$, and
$$
       T_r(t,X)\equiv T_r(t,0)-u_r K(t^B)^{h_{r-1}}X\bmod p. \tag{1}
$$
The coefficient of $X$ is a unit in $\mathcal U$ modulo $p$. Solve $T_r(t,X)=0\bmod p^d$ in $\mathcal U/p^d$ by first solving this linear equation and then lifting one digit at a time. The answer gives
$$
             \boxed{\quad F(t)\equiv t^B\exp(pX)\bmod p^{d+1}.\quad} \tag{2}
$$
For example the first step at 7 uses $R_1=-(2/3)(t-t^{-1})+(t^2-t^{-2})/12$, $u_1=C_1=6$. Thus $F\equiv t^7(1+7R_1)\bmod49$. This agrees with the [degree-seven map](../foundations/FROBENIUS.md#a-map-one-can-compute-directly) at the root $\beta\equiv-7\bmod49$.

### Why no denominators or choices remain in the solver

The binomial valuation calculation gives $u_r\in\mathbf Z_p^\times$. The nonconstant terms of $T_r$ in $X$ are exactly
$$
   -u_r\sum_{i\ge1}\frac{p^{i-1}X^i}{i!}
          \big(\partial^{i-1} K^{h_{r-1}}\big)(t^B).
$$
This follows by Taylor expansion in the logarithm of the argument. The coefficients are integral and tend to zero since $v_p(i!)\le(i-1)/(p-1)$. For $i\ge2$ they vanish modulo $p$. To check the constant term as well, the known CM lift gives $X_*=\log(F/t^B)/p\in\mathcal A$. The [coefficientwise congruence](../coefficients/RAW-COEFFICIENTS.md#second-proof-by-laurent-coefficients) is precisely $T_r(t,X_*)\in p^d\mathcal A$. Subtract the integral higher terms to obtain integrality of $T_r(t,0)$. It can therefore be computed by combining the rational coefficients at each exponent before reduction.

Since $1-t^B\equiv(1-t)^B\bmod p$, the slope in (1) is invertible on the interior. In fact for any pair of arguments the divided difference in $X$ is the same unit modulo $p$. This gives uniqueness at every precision. Existence follows either by the linear lifting procedure or by $X_*$. Thus $X\equiv X_*\bmod p^d$ and (2) follows. Solutions for different $r$ agree at common precision even though their defining polynomials change. The resulting maps are characterized by the entire sequence of congruences. This is stronger than knowing only their first digit.

### Recovering the boundary values

The slope in (1) can vanish at the boundary. Nevertheless the **universal** answer in (2) uniquely determines a polynomial modulo $p^{d+1}$ on the whole affine line of degree at most
$$
                            B+d(B-1)/3 .
$$
Existence follows from the [denominator expansion](../coefficients/HYPERGEOMETRIC.md#why-the-degree-bound-suffices). Uniqueness holds because multiplication by $t$ or $1-t$ is injective on $(\mathbf Z/p^{d+1})[t]$, so localization is injective. For a finite computation one may clear these two denominators in (2) and divide the resulting polynomial by the known product of powers of $t$ and $1-t$, whose leading coefficient is a unit. No division by a specialized nonunit is involved.

Use $1/F(t)=F(1/t)$ on the other chart. These formulas agree on the overlap, with units there since the reduction is a power. This recovers the endomorphism modulo $p^{d+1}$ of the whole projective line. In particular one can specialize at a contact even when the interior equation has lost its invertible slope. This does not make a bad twist into a good elliptic model, and the bound on the polynomial degree says nothing about the heights of the specialized points.

## Base change and a divided comparison

Take any $p$-adically complete separated $\mathbf Z_p$-algebra $S$ and any $t_0$ with $t_0,1-t_0$ invertible. The integral equations specialize in $S$ and commute with every continuous homomorphism. The universal solution therefore specializes as well, uniquely by the divided difference argument. This includes rings of integers of ramified extensions and quotients with nilpotents. In a ring with $p$-torsion, we mean evaluation of the already integral series. We do not divide ambiguous values by $p$ in that ring. For example $X$ is the integral unknown in (1), even when several $X$ could give the same value of $v$.

The logarithmic derivative estimate in [the coefficient proof](../coefficients/RAW-COEFFICIENTS.md#controlling-the-scalar) gives
$$
  \boxed{\quad
  \frac{F'(t)}p\equiv
        u_r^{-1}\frac{v}{t}\frac{K(t)^{h_r}}{K(v)^{h_{r-1}}}
                                    \pmod {p^d}.\quad} \tag{3}
$$
Indeed $\partial G_r=K(t)^{h_r}-u_r(F'(t)/p)(t/F(t))K(F(t))^{h_{r-1}}$ is in $p^d\mathcal A$. All factors used in solving this equation are units on the interior. Thus the divided derivative is a unit even for $B=p^2$. For $r=1$ its reduction is $u_1^{-1}t^{B-1}K(t)^{h_1}$, reconstructed directly without differentiating a characteristic-$p$ map.

In particular if the coefficient ring carries an endomorphism $\sigma$ lifting the $B$-power map, the difference on the parameter between two Frobenius lifts, sending $t$ to $F(t)$ or $t^B$ and acting by $\sigma$ on coefficients, gives the relative first-order class
$$
          \delta(t)=\frac{F(t)-t^B}{p}\equiv t^B X\bmod p .
$$
Work first in the universal torsion-free ring with $\sigma=1$ on $\mathbf Z_p$, then base change the integral formulas with the given action. The product rule for the difference of two multiplicative maps gives $\delta(ab)=a^B\delta(b)+b^B\delta(a)$ after reduction, and $\delta$ is additive. This describes the difference of two sections of the torsor of local lifts. It need not be invariant under changing the reference lift. In particular this is **not** a proof of a nonzero arithmetic Kodaira–Spencer obstruction on the base. At an inert prime the map under discussion lifts the square of Frobenius.

### Pointed cover and intermediate fields

For a marked parameter $t$ and variable $z$ on the interior, write $a(z)=z(1-z)$ and $g(z)=a(F(z))/a(z)$. Use the universal construction with two variables. The lift on
$a(t)w^3=a(z)$ sends the marked point $(t,1)$ to $(F(t),1)$. Its multiplier on $w$ can be computed entirely by units:
$$
           L(z,t)=\frac{g(z)(F'(t)/p)}{g(t)(F'(z)/p)}.
$$
By the [pointed comparison theorem](../foundations/POINTED.md#a-unique-comparison-once-the-base-map-is-fixed) it satisfies $L^3=g(z)/g(t)$ and $L(t,t)=1$. These are integral identities since they hold after inverting $p$ in the torsion-free universal ring. Equivalently take the unique cube root reducing to $(a(z)/a(t))^{(B-1)/3}$ by Hensel lifting, which also shows agreement with relative Frobenius on the special fiber. The pullback of the pointed differential $dz/w^2$ is $F'(t)$ times the source differential. Formula (3) thus recovers its divided comparison on arbitrary specializations.

Each step takes place on the completed interior because the map reduces to a power and preserves the two unit conditions. For $j$ successive applications the divided derivative is $\prod_{i=0}^{j-1}(F'(F^i(t))/p)$ with denominator $p^j$ already removed. The multipliers $L$ compose by the same chain rule, with both $z$ and $t$ transported. Consider a tower of local fields over the chosen completion of the Eisenstein field with successive residue degrees $a,b$. One step of the residue-cardinality comparison at the intermediate field uses $F^a$. Iterating it $b$ times gives exactly $F^{ab}$ and the same integral multipliers as going directly to the top. Ramification does not change these identities. It can change [local divisibility](../coefficients/RATIONAL-CURVATURE.md#how-much-ramification-can-change-divisibility).

At split primes the local rule always selects the lift reducing to Frobenius. To name the algebraic branch over the Eisenstein integers one still specifies a place. Its conjugate is selected at the conjugate place. The rational Laurent polynomials supply the local rule at both. The [known CM construction](../foundations/FROBENIUS.md#full-frobenius-on-the-untwisted-cover) identifies the answers as the restrictions of the commuting maps on the projective line. We have no single rational degree-$p$ map over $\mathbf Q$ combining both branches. Nor do these maps preserve the affine interior over the entire global base, since extra preimages of the boundary occur away from the chosen place.

## Checks and scope

[The coefficient verifier](../../scripts/check_coefficient_map.py) uses the explicit seventh-degree formula at 7 and the fifth division polynomial at 5. It expands $\log(F/t^B)/p$ from these maps, substitutes into $T_r$ and checks **every Laurent coefficient** at $r=1,2,3$. This includes moduli $5,125,3125$ in the inert case. The [pointwise verifier](../../scripts/verify_raw_coefficients.gp) separately inverts the primitive at 56 good input pairs.

At the boundary the [divided logarithmic differential](../foundations/DIAGONAL-FROBENIUS.md) recovers one count per rational contact without a specified contact budget. Recovering all these local comparisons does not bound the denominators encountered at other primes. The remaining [height problem](../orbits/FIXED-ORBIT.md#what-remains-to-bound) concerns the accumulation of those costs across a single infinite orbit.
