# A curvature test for any rational parameter

**Project construction.** Given $t\in\mathbf Q\setminus\{0,1\}$, we construct one rank-five connection over $\mathbf Q$ with a fixed two-dimensional subspace at a rational point. A rank drop of its $p$-curvature on this plane detects local divisibility of the corresponding elliptic mark at **every** prime $p\ge5$ where $t,1-t$ are units. The same connection works for ordinary and supersingular primes. It is built from a finite list of rational functions specified before choosing $p$.

The reductions commute with residue field extension. The scalar recovered by the test is independent of certain choices in the presentation. We claim neither a global classification of the connections nor an identification with an unpublished definition of absolute shtukas. The curvature alone tests the first layer. The [Taylor coefficients](#higher-comparison-for-every-rational-mark) give higher comparisons and [a rule over rings](../descent/COEFFICIENT-DESCENT.md). The rank-three [odd calculation](ODD-DIGIT.md) for the original mark and its [higher comparison](ODD-DIGIT.md#higher-layers-from-the-two-coefficients-and-cm-frobenius) use additional symmetries.

## The rational mark and its displacement

Write $s=-36t(1-t)$, and take
$$
        E_t:Y^2=X^3+9s^2,\quad R_t=(s,(3-6t)s),\quad
        \eta_t=dX/(2Y),\qquad \tau=(3-Y/s)/6 .
$$
Thus $\tau(R_t)=t$. Write $\ell_t$ for the elliptic logarithm in this frame. At the primes in question the curve has good reduction, rational three-torsion $(0,3s)$, and residue group of order prime to $p$. Indeed Hasse gives order $<2p$ for $p\ge7$ and at 5 bijectivity of cubing gives order six. The isometric formal logarithm then gives
$$
  R_t\in pE_t(\mathbf Q_p)\quad\Longleftrightarrow\quad
                \ell_t(R_t)\equiv0\bmod p^2.
$$
This includes torsion marks, whose logarithm is zero.

Let $F$ be the CM rational function on the quotient in [the original calculation](HYPERGEOMETRIC.md#one-series-for-every-depth), and $p=3h+e$ with $e=1,2$. We have
$$
 \boxed{\displaystyle
 D_p(t):=\frac{F(t)-t}{pt}\bmod p
    =\frac{s}{2t}\,\frac{\ell_t(R_t)}p\bmod p
    =q_p(t)+A_p(t)
 } \tag{1}
$$
where
$$
 q_p(t)=\frac{t^{p-1}-1}p\bmod p,\qquad
 A_p(t)=\sum_{k=1}^h\frac{(e/3)_k}{(2e/3)_k}\frac{t^k-t^{-k}}{k}
      \quad\text{in }\mathbf F_p .
$$
The last equality is the [identity on rational units](HYPERGEOMETRIC.md#shortening-to-the-same-length-in-both-cases). To justify the middle equality, choose a cube root $u$ of $s$ in an unramified extension and scale by $(X,Y)=(u^2 x,u^3 y)$ from $y^2=x^3+9$. This identifies the quotient coordinates. In the special fiber, conjugating the $p$-power or $p^2$-power Frobenius by this scaling introduces only a cube root of unity acting on $x$, since $u^3$ is rational. Composing the transported CM map with the inverse correction, lifted as a cube root of unity, gives an endomorphism reducing to the appropriate Frobenius. Its derivative $\pi'$ still has valuation one, and it has exactly the same quotient $F$.

Subtract $R_t$ from its image. The difference lies in the formal disk and its logarithm is $(\pi'-1)\ell_t(R_t)$. Since $d\tau/\eta_t=-X^2/(2s)$, Taylor expansion gives
$$
           F(t)-t\equiv-(s/2)(\pi'-1)\ell_t(R_t)
                     \equiv(s/2)\ell_t(R_t)\pmod{p^2}.
$$
The factor $s/(2t)$ is a unit. At $t=3/128$ the original point in [the height problem](../orbits/DIVISION-DEPTH.md) becomes $R_t$ by a rational change of scale. In fact $s=(-15/16)^3$ and the rescaled point on $y^2=x^3+9$ is $(-15/16,183/64)$, so the required change uses $u=-15/16$. The prime 5 is excluded in this chart because $1-t$ is a nonunit there. The [odd test](ODD-DIGIT.md) avoids that exclusion.

### Comparing the original mark to its translate

On $y^2=x^3+9$ with $T=(0,3)$ and $H=(3,6)$, the map $Z\mapsto2Z-T$ sends $H-T$ to $2H$ and induces
$$
 g(t)=\frac{t(t-2)^3}{(t-1)(t+1)^3},\quad
 g(3)=3/128,\quad g'(3)=25/512.
$$
Indeed apply $1-1/t$ to the parameter of $2Z$ by the [two symmetries](ODD-DIGIT.md#why-only-odd-indices-survive), then substitute $y(2Z)=-y+9x^3/(2y)-27x^6/(8y^3)$ and $x^3=y^2-9$. Since the CM lift fixes $T$, it commutes with the operation, hence $F\circ g=g\circ F$. The divided difference of $g$ at $3,F(3)$ is a unit for $p\ge7$. This proves equality of displacement valuations at **all depths**, and on the first layer gives
$$
   4D_p(3/128)=25D_p(3),\qquad
   3D_p(3/128)=25\,\Psi^{(3)}_{13}/\Psi^{(3)}_{12}
            \quad\text{in }\mathbf F_p,
$$
where $\Psi^{(3)}$ denotes the [rank-three curvature](ODD-DIGIT.md#proof-of-2).

## Encoding a Fermat quotient with rational functions

Write $t=A/B$ with coprime integers and $B>0$. Formal logarithms below specify primitives at $z=0$. **Only their derivatives** occur in the connection. For an integer $r$ put
$$
 L_r(z)=-\log(1-rz)+r\log(1-z),\qquad
 L_r'(z)=\frac r{1-rz}-\frac r{1-z}.
$$
Define $T(0)=T(1)=0$ and $T(-m)=-T(m)$, and for $m\ge1$ put
$$
 T(2m)=2T(m)-mL_2,\qquad T(2m+1)=T(2m)-L_{2m+1}.
$$
Set $V_t=T(A)/A-T(B)/B$. This recipe takes $O(\log(2|AB|))$ terms by binary expansion. It uses no roots of unity or choices of primes.

The needed coefficient is
$$
             [z^{p-1}]\frac{V_t}{1-z}=q_p(t)\bmod p . \tag{2}
$$
Indeed for $\delta_p(r)=(r^p-r)/p\bmod p$ the binomial expansion gives
$$
 [z^{p-1}]\frac{L_r}{1-z}
    \equiv \sum_{k=1}^{p-1}\frac{r^k}k
    \equiv \frac{1-r^p-(1-r)^p}{p}
    =\delta_p(r-1)-\delta_p(r)\pmod p .
$$
The harmonic sum vanishes by pairing $k$ with $p-k$. Since $\delta_p(2m)=2\delta_p(m)+m\delta_p(2)$ modulo $p$ and $\delta_p$ is odd, $[z^{p-1}]T(m)/(1-z)$ reduces to $\delta_p(m)$ by induction. This works even when an intermediate integer is divisible by $p$. Finally $q_p$ is additive on multiplication of rational units, giving (2). Also $[z^{p-1}]L_r'=r^p-r\equiv0$. Thus $V_t$ has integral coefficients through degree $p$ and its truncated derivative agrees with $V_t'$ through degree $p-1$ modulo $p$.

## The five coordinates

Use $C:y^2=1-4z^3$, $o=(0,1)$ and
$$
   u=\frac{1-y}{1+y},\qquad
   a=\frac{1+2z/(1+y)}{y},\qquad a_0=\frac1{1-z},\qquad
   W_t=\log(1+u/t)-\log(1+t u).
$$
Here $u$ is a local function on $C$, unrelated to the constant cube root used to compare twists. On the common open where these differential coefficients are regular and $z$ is étale, define
$$
 \nabla_t=d-
 \begin{pmatrix}
 0&0&a&0&0\\
 0&0&0&a_0&0\\
 0&0&0&0&W_t'\\
 0&0&0&0&V_t'\\
 0&0&0&0&0
 \end{pmatrix}dz,\qquad
        \mathcal P_o=\langle e_3-e_4,e_5\rangle .
$$
The point $o$ belongs to this open at each allowed prime. In particular $W_t'$ is rational as well. Write $\Psi$ for the $p$-curvature at $o$ evaluated at $\partial=d/dz$. The image of $\Psi$ lies in $\langle e_1,e_2\rangle$, and in the indicated bases
$$
 \boxed{\displaystyle
      \Psi|_{\mathcal P_o}=
       \begin{pmatrix}
        C_p & C_p A_p(t)\\
          -1 & q_p(t)
       \end{pmatrix},
     \qquad C_p=\binom{2h+e-1}{h}.
 } \tag{3}
$$
Consequently the rank drops from two to one exactly when $R_t\in pE_t(\mathbf Q_p)$. In the chosen frame the determinant divided by $C_p$ recovers the full digit $D_p(t)$.

**Proof.** The change of frame in [the three-coordinate proof](ODD-DIGIT.md#proof-of-2) now replaces the last vector by $e_5+W_{t,<} e_3+V_{t,<} e_4$, truncating before degree $p$. For $W_t$ the power $z^p$ is absent since its series uses only powers of $z^3$. The derivative calculation above handles $V_t$. The two entries from this column are therefore $[z^{p-1}]aW_t$ and $[z^{p-1}]a_0 V_t$. The latter is (2). In the former use $z^3=u/(1+u)^2$ to obtain
$$
 [u^h](1+u)^{2h+e-1}
        \sum_{k\ge1}(-1)^k(t^k-t^{-k})u^k/k=C_p A_p(t)\bmod p .
$$
The two factors $(-1)^k$ from the logarithm and binomial ratio cancel. The middle columns give $C_p$ and 1 in their respective rows, proving (3).

## What descends, and why the presentation matters

Changes of frame carrying the marked plane along preserve the rank test. Base extension of the residue field also preserves it, since extending a matrix over a field preserves rank. This holds through any chain of residue fields. For an unramified extension of $\mathbf Q_p$ the local divisibility test for the original rational point is unchanged, by the formal logarithm and the fact that its residue order is prime to $p$. In detail, to divide the point one may first choose a preimage in the cyclic prime-to-$p$ subgroup of its reduction and lift that subgroup by prime-to-$p$ torsion. The remaining difference is formal, and divisibility there is equivalent to its logarithm lying in $p^2\mathcal O$. Extra residue $p$-torsion in a larger field could in general complicate this argument. On these CM curves every geometric $p$-power torsion point in the special fiber lifts to torsion over an unramified extension: at ordinary primes use the iterates of the étale CM factor of $[p]$ over $\mathbf Z_p$, and at supersingular primes there is no nonzero such residue point. Thus a putative division in the larger field has logarithm in $p\mathcal O$, as seen after this further unramified extension. No assertion about the full ramified lattice is needed.

The construction is arithmetic. The rank test would be impossible for a single family whose reduction depended only on $t\bmod p$. For rational $c$ integral at $p$ the binomial expansion gives
$$
           D_p(t+pc)-D_p(t)=-c/t \quad\text{in }\mathbf F_p .
$$
Indeed $A_p(t)$ stays unchanged and the Fermat quotient has precisely that difference. For example, at 181 the coefficients in the last column of (3) are $(162,49)$ at $t=3$ and $(162,109)$ at $t=184$. The determinants divided by $C_p$ are 0 and 60 respectively. The two lifts have the same reduction. The arithmetic presentation of $V_t$ retains information about the lift when its differential is reduced.

One can instead compute $T(m)$ for positive $m$ by $-\sum_{r=2}^m L_r$ using the telescoping identity. Replacing the binary recipe by this one preserves (3) at every allowed prime. Using another fraction representing $t$ likewise preserves the matrix wherever all denominators are units. Identical readings need not give isomorphic connections.

[The direct verifier](../../scripts/check_rational_curvature.py) checks 389 pairs of parameters and primes through 199. It computes the curvature by differentiation and the marked point digit by elliptic addition independently. A rank drop at a given prime gives no bound on the total logarithmic weight of such primes at one [first rank](../orbits/FIXED-ORBIT.md#what-remains-to-bound).

### A counterexample to uniqueness

At $t=4$ the binary recipe gives $V_4=-L_2$. The telescoping recipe gives $\widetilde V_4=-(L_2+L_3+L_4)/4$. At either complex point above $z=1/3$ we have $y^2=23/27$ and $z$ is a parameter up to translation. The binary connection is regular there. Indeed poles of $dW_4$ from $u=-4,-1/4$ lie over $z^3=-4/9$, and the other entries are regular. In the telescoping connection $d\widetilde V_4$ has residue $1/4$. On the quotient by $\langle e_1,e_2,e_3\rangle$ a small positive loop thus adds $(2\pi i/4)e_4$ to $e_5$ under horizontal transport. Its monodromy is nontrivial. The binary connection has trivial monodromy there even after puncturing the disk. They are not isomorphic on any common nonempty Zariski open, even forgetting the marked plane.

In fact such examples exist for **every** fixed $t$. Use the telescoping functions $T_{\rm tel}(m)=-\sum_{r=2}^mL_r$. Add
$$
           T_{\rm tel}(l^2)-2l T_{\rm tel}(l)
$$
to $V_t$ for arbitrarily large integers $l$. Its contribution to (2) is $\delta_p(l^2)-2l\delta_p(l)=0$ even at $p\mid l$, and its derivative still has vanishing coefficient at degree $p-1$ modulo $p$. Hence even the entire curvature matrix at $o$ is unchanged at every allowed prime. The added differential has residue 1 above $1/l^2$. Choose $l$ successively large enough that the original connection and all preceding ones are regular there. The same monodromy comparison gives infinitely many pairwise nonisomorphic examples. This tests uniqueness from these readings alone. Additional structure such as a prescribed polar divisor or Frobenius action can constrain the choices.

### How much ramification can change divisibility?

Write $b=p$ at ordinary primes and $b=p^2$ at supersingular primes. If (3) has rank two, every finite extension $L/\mathbf Q_p$ in which $R_t$ becomes divisible by $p$ satisfies
$$
                       b\mid e(L/\mathbf Q_p).
$$
This minimum is attained by a totally ramified extension of degree $b$. In particular the kernel test for divisibility still works along any tower whose total ramification index is prime to $p$. A residue field alone cannot describe what happens in general.

To prove this, let $N=\#E_t(\mathbf F_p)$ and $A=[N]R_t$. Its formal parameter has valuation one by (1) and the isometric logarithm. A division point of $A$ reduces to geometric $p$-torsion. After a further unramified extension, subtract a torsion lift as above, leaving a formal solution $[p]Z=A$. In the formal parameter the equation has constant coefficient of valuation one, all coefficients below degree $b$ divisible by $p$, and unit coefficient at degree $b$ by the height of the formal group. Weierstrass preparation over $\mathbf Z_p$ gives a degree-$b$ Eisenstein polynomial. Each root has valuation $1/b$ and generates a totally ramified extension of that degree. The extra unramified extension did not change the valuation group. Conversely a root suffices since $uN+vp=1$ gives $[p]([u]Z+[v]R_t)=R_t$. For the fixed orbit the [higher discriminant calculation](../division/DIVISION-DISCRIMINANT.md#the-theorem) also treats iterated division.

### Even the polar divisor can be fixed

In the counterexample take two integers $m>l^2>1$ sufficiently large. Write $K_j=T_{\rm tel}(j^2)-2jT_{\rm tel}(j)$, and use
$$
               V_t+K_m+cK_l,\qquad c\in\mathbf Q .
$$
The differential entries of this entire family have a common polar divisor, up to finitely many exceptional values of $c$. Indeed at each of finitely many candidate poles the leading Laurent coefficients are affine in $c$. The matrices at $o$ still agree for every good prime where the coefficients are defined. We may keep $c$ integral to include all the original primes.

Here is a simultaneous invariant of the monodromy on the common open. Take based loops at $o$ going once positively around a chosen point above $z=1/r$ for $r=1,l^2,m^2$. Write $M_r$ for the transport matrix minus the identity. The single-step entries $13,24,35,45$ are integrals of the corresponding connection coefficients, so are $2\pi i$ times the residues, independent of the approach paths. Only entries $15,25$ can arise from two steps. For $r=l^2,m^2$ only entry $45$ among the single-step entries can be nonzero by the choice of large $l,m$. At $r=1$ entry $24$ is $-2\pi i$. Thus with $E_{25}$ the matrix unit,
$$
 M_1 M_{m^2}=-(2\pi i)^2 E_{25},\qquad
 M_1 M_{l^2}=(1-2m+c)M_1 M_{m^2}.
$$
The residues in the second identity count $L_{l^2}$ in the two telescoping sums. The ratio survives simultaneous conjugation, so distinct $c$ yield nonisomorphic connections, even with unchanged poles and unmarked fibers. Comparing transports away from $o$ supplies information that all of these local curvature tests miss.

## Higher comparison for every rational mark

The first rank drop uses only curvature. In characteristic zero we can reconstruct the CM quotient on the disk and the whole value of $\ell_t(R_t)$ from the rational parameter and Taylor coefficients. Use $B=p^f,h_j,C_j,d_r,J_j,K$ from [the coefficient theorem](RAW-COEFFICIENTS.md#the-test). Here $B$ denotes Frobenius degree. Set
$$
 A_j(t)=\frac{[z^{3h_j}]a W_t}{C_j}=J_j(t)-\log t .
$$
The equality follows from the substitution in (3) over $\mathbf Q$ for the finite sum, since $h_j$ is even. Compute the logarithm at a rational unit as $\log(t^{p-1})/(p-1)$ by the series at 1.

Put $K_t=(1-t)^2/t$ and $\rho_{r,t}=(B C_{r-1}/C_r) K_t^{h_r-h_{r-1}}$. With $\pi'$ the scalar on $E_t$ from (1), the higher comparison is
$$
 \boxed{\begin{aligned}
    \pi' &\equiv \rho_{r,t}\pmod{p^{d_r+1}},\\
 \frac{\ell_t(R_t)}p &\equiv
   \frac{2t B C_{r-1}}{s p(1-\rho_{r,t})K_t^{h_{r-1}}}
       \left((1-1/B)\log t+A_r(t)-A_{r-1}(t)/B\right)
                         \pmod{p^{d_r}} .
 \end{aligned}} \tag{4}
$$
On the disk of $R_t$ let $v=\tau$ and $w=s(1-v)/((1-t)X(v))$. Then $w(t)=1$, $w^3=K(v)/K_t$, and $d\log v=-s w\eta_t/(2t)$. Indeed $X(v)^3=-36s^2v(1-v)$ and $d\tau/\eta_t=-X^2/(2s)$. In the [proof of the full logarithm formula](RAW-COEFFICIENTS.md#the-entire-logarithm-from-the-connection), substitute $v,t,\pi'$ for the variable, base value and CM scalar. The derivative comparison gives the first congruence since $w(F(t))^{B^{r-1}}\equiv1\bmod p^{d_r}$. Integrate $C_{r-1}dJ_{r-1}=-(s/(2t))K_t^{h_{r-1}}w^{B^{r-1}}\eta_t$, using the same error estimate to replace $w^{B^{r-1}}$ by 1. The logarithm of the displacement is $(\pi'-1)\ell_t(R_t)$. Applying the primitive congruence yields the second line of (4).

**Recovering the map.** For any $u\in\mathbf Z_p$ with $u,1-u$ units, $F(u)\bmod p^{d_r+1}$ is the unique residue $v\equiv u^B\bmod p$ solving
$$
            C_r\left(J_r(u)-J_{r-1}(v)/B\right)\equiv0\bmod p^{d_r}.
$$
Existence is the [primitive congruence](RAW-COEFFICIENTS.md#a-congruence-for-primitives). On this disk the derivative of $C_{r-1}J_{r-1}$ is a unit and its expansion integral. Changing $v$ by a nonzero increment in $p\mathbf Z_p$ changes the left side by an element of valuation exactly one less than the valuation of the increment. This proves uniqueness and permits digit-by-digit solution. Values for successive $r$ agree under truncation since the same $F$ solves every congruence. This is a recovery rule for the indicated CM quotient. It still assumes the given cover and its coordinates.

[The PARI/GP verifier](../../scripts/verify_raw_coefficients.gp) performs this inversion for 56 good pairs drawn from seven rational parameters and primes through 31. It checks (4) by direct elliptic logarithms and CM multiplication on the corresponding twists.
