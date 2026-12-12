# A test beyond complex multiplication

**Question.** How much of the [marked cubic calculation](DIVISION-DEPTH.md) survives on a curve without complex multiplication? We still get an exact formula for contact depth, asymptotic shares for new contacts and a precise missing global estimate. One simplification fails even at a good prime. The local logarithm can be a unit at an interior point, so dividing it by the residue characteristic can introduce a denominator there.

This is a project calculation using the elliptic formal group, classical heights and Roth's theorem. It tests a choice of geometry. It gives no identification with an unpublished definition.

## Replace the threefold cover by a double cover

Take [37.a1](https://www.lmfdb.org/EllipticCurve/Q/37/a/1) with origin $O$ and point $P$ given by
$$
 E:\ y^2+y=x^3-x,\qquad P=(0,0),\qquad
 Y=2y+1,\qquad Y^2=f(x)=4x^3-4x+1 .
$$
Here $\Delta=37$ and $j=48^3/37$. This is non-CM since CM $j$-invariants are algebraic integers. The group orders at 5 and 7 are 8 and 9. Prime-to-residue-characteristic torsion injects under good reduction, so there is no nontrivial rational torsion and $P$ has infinite order.

The map $x$ is the quotient by negation. Its four branch labels $D$ are $\infty$ and the three roots of $f$. They lift to $E[2]$. The finite labels form one Galois orbit since $f$ has no rational root. The marked extension $[\mathbf Z\to E]$, sending $1$ to $P$, makes sense over $\mathbf Q$ without naming those roots. The [division realization](../deformation/MARKED-EXTENSION.md#three-coordinates-in-arithmetic) still applies.

**Which comparisons survive?** The invariant differential is $\eta=dx/Y$. On a local sheet let $\ell_\eta$ denote the additive elliptic logarithm, defined by taking a multiple in the formal subgroup. The tangent coefficient
$$
 U_p(x(Q))=Y(Q)\ell_\eta(Q)
$$
is independent of the sign of the lift, since both factors change sign. It satisfies $U'_p-(f'/2f)U_p=1$ away from the labels, by $d\ell_\eta=\eta$. For the rational map $S_m$ induced by integer multiplication $[m]$, one has $U_p(S_m(x))=S'_m(x)U_p(x)$ where both coordinates avoid the labels. Indeed $[m]^*\eta=m\eta$. Thus the connection calculation and the integer comparison maps survive.

However, $\operatorname{End}_{\overline{\mathbf Q}}E=\mathbf Z$. An origin-preserving isogeny of this curve to itself in characteristic zero has square degree. It cannot lift a degree-$p$ Frobenius at a rational prime. Allowing translations leaves that degree obstruction unchanged. Results below need no characteristic-zero lifts of Frobenius. In particular, agreement with those results would give no evidence for such lifts.

## An exact depth law

For $n\ge1$ write $x(nP)=a_n/c_n$ with coprime integers and $c_n>0$. Define
$$
 F(a,c)=4a^3-4ac^2+c^3,\quad
 D_n=c_nF(a_n,c_n),\quad
 h_n=\log\max(|a_n|,c_n),\quad L=\hat h_E(P).
$$
$D_n$ is a nonzero square since $D_n=Y(nP)^2c_n^4$. Its two factors apart from signs distinguish $\infty$ from the finite labels. Another way to see its relevance is the duplication formula
$$
 x(2Q)=\frac{x(Q)^4+2x(Q)^2-2x(Q)+1}{4x(Q)^3-4x(Q)+1}.
$$
After homogenization its denominator is $cF(a,c)$. The two forms have no common projective zero modulo $p\ge5$ with $p\ne37$, since a common finite zero would satisfy $f=f'=0$. Thus the combined depth at these primes is the denominator valuation of $x(2nP)$.

Throughout the local and rank sums, take $p\ge5$, $p\ne37$. Write $N_p=\#E(\mathbf F_p)$, $s_p=\operatorname{ord}(\bar P)$ and define
$$
 r_p=\operatorname{ord}(2\bar P)=s_p/\gcd(2,s_p).
$$
Let $T_p$ be the unique point of $E[2]\big(\mathbf Q_p\big)$ reducing to $r_p\bar P$. This exists by étaleness of the 2-torsion. With $v_p(p)=1$ define
$$
 k_p=v_p\big(\ell_\eta([r_p]P-T_p)\big)-1
     =v_p(\ell_\eta(P))+v_p(r_p)-1 .
$$
This nonnegative integer is finite since the argument of the logarithm is a nontorsion point of the reduction kernel. The [formal logarithm](../descent/LOCAL-DIRECTION.md#from-a-point-to-a-tangent) maps that kernel isometrically in an integral parameter onto $p\mathbf Z_p$.

For every $n$,
$$
 \boxed{
 v_p(D_n)=
 \begin{cases}
  0 & r_p\nmid n,\\
  2\big(1+k_p+v_p(n/r_p)\big) & r_p\mid n .
 \end{cases}}
$$
Contact means that $n\bar P$ is 2-torsion, exactly $r_p\mid n$. Put $d=n/r_p$. The point $nP-[d]T_p$ is $d$ times the first difference in the formal group. Its logarithm has valuation $1+k_p+v_p(d)$. At each finite branch the equation $Y^2=f(x)$ has a simple root in $x$ modulo $p$, so $Y$ is a parameter and $F(a_n,c_n)$ has twice the parameter valuation. At $O$ the pole of $x$ has order two, giving the same rule for $c_n$. In this way the depth law includes old contacts that change label.

## What an anomalous prime changes

Write $b_p=\max\{j\ge0:P\in p^j E(\mathbf Q_p)\}$ for the actual local division depth. For this curve $p\mid N_p$ means $N_p=p$, by Hasse for $p\ge7$ and $N_5=8$. Call such a prime anomalous.

* If $p\nmid N_p$, then $b_p=k_p=v_p(\ell_\eta(P))-1$. This follows because multiplication by $p$ is invertible on the residue group. Equivalently the logarithm identifies local points modulo $p^j$ multiples with $p\mathbf Z_p/p^{j+1}\mathbf Z_p$.
* If $N_p=p$, then $\bar P\ne O$ generates the residue group. Now $r_p=p$, $b_p=0$ and $k_p=v_p(\ell_\eta(P))$. Here $k_p>0$ exactly when $E(\mathbf Q_p)$ has a point of order $p$. Indeed $[p]P$ is divisible by $p$ **inside the formal group** if and only if its logarithm belongs to $p^2\mathbf Z_p$. Subtracting such a division point from $P$ gives nonzero $p$-torsion. Conversely any local point of order $p$ has nonzero reduction since the formal group is torsion free, so some multiple has the same reduction as $P$.

In both cases $k_p>0$ is equivalent to $[N_p]P\equiv O\bmod p^2$, since $N_p/r_p$ is a $p$-unit and $N_p\bar P=O$. The three quantities $b_p$, $k_p$ and $v_p(\ell_\eta(P)/p)$ can differ. See the [logarithm lattice calculation](../descent/LOG-LATTICES.md#good-reduction-and-anomalous-primes) for the general relation.

### Examples

| $p$ | $N_p$ | $r_p$ | First label | $v_p(\ell_\eta(P))$ | $k_p$ | First depth |
| ---: | ---: | ---: | --- | ---: | ---: | ---: |
| 5 | 8 | 4 | $x=2$ mod 5 | 1 | 0 | 2 |
| 7 | 9 | 9 | $\infty$ | 1 | 0 | 2 |
| 13 | 16 | 8 | $x=5$ mod 13 | 1 | 0 | 2 |
| 53 | 53 | 53 | $\infty$ | 0 | 0 | 2 |
| 179 | 162 | 81 | $\infty$ | 2 | 1 | 4 |
| 593 | 599 | 599 | $\infty$ | 2 | 1 | 4 |

At 53, $x(P)=0$ is interior since $f(0)=1$. Yet $U_{53}(0)=\ell_\eta(P)\equiv27\bmod53$. Our earlier division by $p$ would therefore fail the interior integrality test. Changing the mark to $P'=[53]P$ gives $r'_{53}=1$, $k'_{53}=0$, but $b'_{53}=1$ since $P$ is a generator modulo reduction and $v_{53}(\ell_\eta(P'))=1$.

The opposite mismatch occurs even with the same reduction. On $y^2+y=x^3+1271x$ take $(0,0)$. Since $1271\equiv-1\bmod53$ this still reduces to the same generator, so $b_{53}=0$. The logarithm now has valuation one and $r_{53}=53$, giving $k_{53}=1$. The [PARI/GP check](../../scripts/verify_non_cm.gp) also scans the 9,589 included primes through 100,000 for the original curve and mark. It finds 14 anomalous primes and only two positive excesses, at 179 and 593. This is a finite check.

### Arbitrary excess at fixed reduction

The mismatch at 53 can be made arbitrarily large. Keep $P=(0,0)$ on
$$
 E_A:\ y^2+y=x^3+Ax,\qquad A\equiv-1\bmod 53.
$$
Write $H(A)=\psi_{53}(P)$ for the division polynomial evaluated at the mark. It is an integer polynomial in $A$. The initial values at $P$ for indices 1 through 4 are $1,1,-A^2,-1-2A^3$ and the even recursion divides by $\psi_2(P)=1$. The [modular recursion](../../scripts/verify_non_cm.gp) gives $H(-1)/53\equiv13$ and $H(52)/53\equiv50$ modulo 53, hence
$$
 H(-1+53u)/53\equiv13+37u\pmod {53}.
$$
Hensel's lemma gives a unique zero $A_*$ in this disk. Since the derivative is a unit, factoring out $A-A_*$ gives $v_{53}(H(A))=v_{53}(A-A_*)$. The two adjacent division values $\psi_{52}(P),\psi_{54}(P)$ are units by the exact order of $\bar P$. Thus for $H(A)\ne0$,
$$
 x([53]P)=-\frac{\psi_{52}(P)\psi_{54}(P)}{H(A)^2},
 \qquad k_{53}=v_{53}(A-A_*)-1,\qquad b_{53}=0 .
$$
Here $[53]P$ is nonzero in the torsion-free formal kernel, so $P$ has infinite order.

For any $k\ge0$ take a positive integer $A$ agreeing with $A_*$ modulo $53^{k+1}$ and differing modulo $53^{k+2}$. All these curves are non-CM since $A\ge52$ and $1728-j(E_A)=46656/(64A^3+27)$ lies strictly between zero and one. The values $1271,105204,7549054$ give $k=1,2,3$. Even the curve and mark modulo any fixed power of 53 agree for all sufficiently deep examples.

The search has a sharp cost in coefficient height. Since $A_*$ is algebraic, [Ridout's theorem](https://doi.org/10.1112/S0025579300001339) at $\infty,53$ with targets $\infty,A_*$ gives
$$
 \log A+(k+1)\log53\le(2+\varepsilon)\log A+O_\varepsilon(1).
$$
Indeed the two projective distances are $1/A$ and $53^{-(k+1)}$ with the sup norm. Conversely the residue condition permits $A<53^{k+2}$. Thus the minimum $\log A$ to attain $k$ is asymptotic to $k\log53$.

### Even one fixed curve suffices

Fix $A=1271$, write $\ell$ for the logarithm at 53 with differential $dx/(2y+1)$, and vary only the rational mark,
$$
 U=(0,0),\qquad V=(2,50),\qquad T=V-[4]U,\qquad Q_n=U+[n]T,\quad n\ge0.
$$
Here $\bar V=[4]\bar U$. In the formal parameter $z=-x/y$ direct multiplication gives
$$
 z(T)/53\equiv49,\qquad z([53]U)/53^2\equiv35\pmod{53}.
$$
The logarithm has the same leading term as $z$, so $\ell(T)/53\equiv49$ and $\ell(U)/53\equiv35$. Define $\xi=-\ell(U)/\ell(T)\in\mathbf Z_{53}^\times$, with $\xi\equiv22\bmod53$. This number is irrational. Otherwise for $\xi=a/b$ in lowest terms, $53\nmid b$ and $[b]U+[a]T$ would have zero logarithm, hence be torsion, yet reduce to a generator of order 53. Good reduction at 5 rules out rational 53-torsion by Hasse's bound.

Consequently all $Q_n$ have infinite order and
$$
 r_{53}(Q_n)=53,\qquad b_{53}(Q_n)=0,\qquad
 \boxed{k_{53}(Q_n)=1+v_{53}(n-\xi)} .
$$
Each $k\ge1$ occurs with natural density $52/53^k$. The indices $0,22,711,56891,4820955,91616246$ give $k=1,\ldots,6$ respectively. Locally the marks approach a point of order 53 as $n$ approaches $\xi$.

**What finite data miss.** Choose any finite set of [division levels](../deformation/MARKED-EXTENSION.md#three-coordinates-in-arithmetic) and let $M$ be a common multiple. Take $n_0\equiv\xi\bmod 53^{v_{53}(M)}$. Along $n=n_0+jM$ the excess is still unbounded, since $n$ can approximate $\xi$ to any 53-adic precision. Yet for each $N\mid M$ the level-$N$ extension of $Q_{n_0}$ is isomorphic to that of $Q_n$ via
$$
 (J,a)\longmapsto (J+[ajM/N]T,a).
$$
This carries the defining relation to the new one, fixes kernel and quotient, commutes with Galois and respects all transitions among these levels. The conclusion persists on restriction to every intermediate field. It concerns a bounded collection of levels.

**What the full tower recovers.** More generally, at any good prime $p\ge5$ let $a=v_p(N_p)$ and $t=v_p(\#E(\mathbf Q_p)[p])$. Then $0\le t\le a\le1$ by good reduction and Hasse. For a nontorsion mark $Q$ define $k_p(Q)$ by the same first contact with $E[2]$. One has
$$
 \boxed{k_p(Q)=b_p([p^t]Q)+v_p(r_p(Q))-a.}
$$
Indeed the [logarithm lattice](../descent/LOG-LATTICES.md#good-reduction-and-anomalous-primes) is $p^{1-a+t}\mathbf Z_p$. The local group modulo its torsion identifies with this lattice, and a generator lifts to split the free $\mathbf Z_p$ factor in the pro-$p$ completion. Multiplication by $p^t$ kills the $p$-primary torsion and all prime-to-$p$ torsion is infinitely $p$-divisible. Thus $b_p([p^t]Q)=t+v_p(\ell(Q))-(1-a+t)$, proving the formula.

Given the reduction data, the full compatible family of local division extensions determines the right side. Its kernels give the local $p$-torsion by Galois invariants. At level $p^j$, multiplying the extra Kummer class by $p^t$ gives zero exactly when $[p^t]Q$ is locally divisible by $p^j$. In particular for the $Q_n$ above, $a=t=v_{53}(r)=1$, so multiplying the class by 53 before testing it recovers $k_{53}(Q_n)$ exactly. Every unscaled class is nonzero. After scaling, the first nonzero class occurs at level $53^{k_{53}(Q_n)+1}$.

**How large can the spikes be?** Here the average and the order of the maximum follow from a published estimate. For integer $X\ge2$,
$$
 \sum_{0\le n<X} k_{53}(Q_n)=\frac{53}{52}X+O(\log X),\qquad
 \max_{0\le n<X} k_{53}(Q_n)\asymp\log X .
$$
Apply [Hirata-Kohno and Takada, Theorem 2.1](https://doi.org/10.2206/kyushujm.64.239) to the two fixed logarithms of $T$ and $-[53]U$, multiplying the first logarithm by $53n$ for $n\ge1$. Both points are in the formal kernel. On the integral short model $X'=4x,\ Y'=8y+4$, with $Y'^2=X'^3+16AX'+16$, the differential $dX'/(2Y')$ is half the original one. Thus the logarithms are in the exponential disk, the points are rational and the linear form is $53\ell(Q_n)/2\ne0$. Only the coefficient height varies in the bound, giving $k_{53}(Q_n)\ll\log(n+2)$. Now $k_{53}(Q_n)\ge j$ picks one residue class modulo $53^{j-1}$ for each $j\ge1$. Summing the counts $X/53^{j-1}+O(1)$ up to the maximum proves the mean, since every modulus at most $X$ occurs and the remaining geometric tail is bounded. The same observation gives the lower bound on the maximum.

This estimate holds at a single fixed prime on a fixed curve. It supplies no uniform control as the prime varies.


## The parity prediction

Return to the original curve and mark. Assign each prime to its first label and give it weight $(1+k_p)\log p$. Let $\mathbf W_n$ be the pair of sums for primes with $r_p=n$, ordered as infinity and all finite labels together. Write $W_n$ for their total and $J_2(n)=n^2\prod_{\ell\mid n}(1-\ell^{-2})$. Then
$$
 W_n=4LJ_2(n)+o(n^2),\qquad
 \frac{\mathbf W_n}{W_n}\longrightarrow
 \begin{cases}
 (1/4,3/4)& n\text{ odd},\\
 (0,1)& n\text{ even}.
 \end{cases}
$$
In fact a prime first reaching $\infty$ has $s_p=r_p$ odd, so the infinity coordinate is identically zero at even ranks. Every sufficiently large rank has a new finite prime, and every sufficiently large odd rank also has a different new prime at infinity. Over the splitting field, summing with normalized local weights assigns precisely one third of the finite mass to each finite root by Galois symmetry. A single rational prime can contribute to all three after base change, so one cannot infer three distinct rational primes this way.

**Proof.** Since $x$ has pole divisor $2[O]$, $h_n=2Ln^2+O(1)$. The [Roth argument for the threefold cover](DIVISION-DEPTH.md#proof-of-the-proportions) applies to the four algebraic labels here. In detail, write $n=mj+r$ for fixed $m\ge2$. The inverse images of each label under $Q\mapsto x([m]Q+[r]P)$ have multiplicity two. Proximity to that label is thus at most twice the maximum log proximity of $jP$ to these finitely many points, plus $O_m(1)$. The Lipschitz map $x$ bounds the latter by proximity of the rational number $x(jP)$ to their algebraic coordinates, up to a constant. Discarding finitely many coincidences, Roth with exponent three bounds this by $3h_j+O_m(1)$. After dividing by $n^2$, taking limsup and sending $m$ to infinity, each label proximity is $o(n^2)$. Factoring $F$ over the roots gives
$$
 \log c_n=2Ln^2+o(n^2),\qquad \log|F(a_n,c_n)|=6Ln^2+o(n^2).
$$
At the excluded primes $2,3,37$ the valuations are $O(1+\log n)$. In sufficiently small neighborhoods of the 2-torsion, translating to the origin gives logarithm $n\ell_\eta(P)$ and each branch coordinate vanishes to order two up to fixed local constants. Off these neighborhoods compactness bounds the valuations. This argument works in characteristic zero even when the integral special fiber is singular.

For all included primes take the total contact valuations weighted by $\log p/2$ in each coordinate. Remove the return terms $v_p(n/r_p)\log p$, whose sum is at most $\log n$. The resulting vector is
$$
 \mathbf A_n=Ln^2(1,3)+o(n^2)=\sum_{r\mid n} M_{n/r}\mathbf W_r,
$$
where $M_d$ is the identity for odd $d$ and $M_d(u,v)=(u+v,0)$ for even $d$. Since $M_dM_e=M_{de}$, Möbius inversion gives $\mathbf W_n=\sum_{d\mid n}\mu(d)M_d\mathbf A_{n/d}$. The errors remain $o(n^2)$ by convergence of $\sum d^{-2}$. For odd $n$ the main term is $LJ_2(n)(1,3)$. For even $n$, separating the factor 2 in the sum replaces $(1,3)$ by $(1,3)-(4,0)/4=(0,3)$ times $Ln^2\prod_{\ell\mid n,\ \ell\ne2}(1-\ell^{-2})$. This proves both claims.

## The four-label inequality and a bridge to abc

Set $R_n=\operatorname{rad}|D_n|$ and $A_n^{\rm exc}=\sum_{r_p=n}k_p\log p$. For these four labels the logarithmic canonical divisor of the sphere has degree two. The corresponding orbit estimate would be
$$
 2h_n\le (1+\varepsilon)\log R_n+O_\varepsilon(1)
 \quad\text{for every }\varepsilon>0.
$$
It is equivalent to $A_n^{\rm exc}=o(n^2)$. Indeed the exact local formula and the total-depth calculation give
$$
 2h_n-\log R_n=\sum_{d\mid n} A_d^{\rm exc}+o(n^2).
$$
Use nonnegativity and $\sum_{d\mid n}d^2\le\zeta(2)n^2$ as in the [integer orbit criterion](DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem).

**An explicit reduction from ordinary rational abc.** Define
$$
 g(x)=\tfrac{27}{64}(1-f(x))^2=\tfrac{27}4 x^2(x^2-1)^2,\qquad
 b(u)=\frac{u^{27}(1-u)^{37}}{(27/64)^{27}(37/64)^{37}},\qquad R=b\circ g.
$$
The critical values of $g$ are $0,1,\infty$ by differentiation, and those of $b$ are also $0,1,\infty$, with $b(27/64)=1$. Thus $R$ has degree 384 and is branched only over $0,1,\infty$. It sends $D$ into those labels. By Riemann–Hurwitz the three fibers contain $384+2$ distinct geometric points, leaving 382 extra points. Their union is Galois stable, so it is cut out by a homogeneous integer form of degree 382. For a rational argument $x=a/c$ away from these three fibers, the radical of the primitive triple for $R(x)$ is bounded by the radical of $cF(a,c)$ times the absolute value of this extra form at $(a,c)$, up to a fixed factor. This follows by factoring the two homogeneous forms for $R$ and their difference and ignoring multiplicities. Consequently
$$
 \log\operatorname{rad}_{0,1,\infty}(R(x))
 \le\log\operatorname{rad}|cF(a,c)|+382h(x)+O(1).
$$
The ordinary rational abc conjecture applied at exponent $1+\delta$ would give
$$
 (2-382\delta)h(x)\le (1+\delta)\log\operatorname{rad}|cF(a,c)|+O_\delta(1)
$$
by $h(R(x))=384h(x)+O(1)$. Taking $\delta$ sufficiently small gives the desired four-label estimate, absorbing any exceptional orbit points in the constant. This is a conditional implication. It does not prove the missing bound or the explicit constants in the [statement archive](https://alpo.ge/statements_only.tar.gz).

### The anomalous correction is small on average

For the original mark, $k_p-b_p$ can be nonzero only at anomalous primes, all of rank $p$ and label $\infty$. There $k_p\log p\le W_p\ll p^2$. It follows unconditionally that
$$
 \frac1X\sum_{n\le X}\frac{1}{n^2}
 \sum_{r_p\mid n}(k_p-b_p)\log p
 \ll\frac1X\sum_{p\le X}\sum_{j\le X/p}j^{-2}
 \ll\frac1{\log X}.
$$
This bounds just the error from replacing excess by local division depth, using the ordinary prime counting upper bound. At each even **first** rank the replacement is exact. At arbitrary ranks the normalized cumulative error tends to zero in density. A uniform bound at all ranks and an estimate on the actual local division depths remain open in this reconstruction.
