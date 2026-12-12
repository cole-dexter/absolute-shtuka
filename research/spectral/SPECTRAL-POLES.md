# A signed spectrum that passes arbitrarily many tests and has infinitely many poles

**Project derivation for review.** A signed sum of completed field spectra can agree with an actual quadratic character on **every inertia group**, match the full decomposition groups at all ramified places and any prescribed finite list of other places, and pass an arbitrarily long initial segment of the [ERH moment test](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement). Yet its moment matrices eventually have arbitrarily many independent negative directions. The obstruction comes from uncancelled poles of the completed quotient. It needs no assumption on simple zeros, common zeros or ERH.

For the [four-term Kummer radical formula](SPECTRAL-CONTACTS.md#start-with-abc) itself, the obstruction is stronger. Over **any number field**, whenever the radical is positive the exact combination of normalized field spectra has infinitely many negative and infinitely many positive orders. A [classification in degree one](#a-classification-for-degree-one) also obstructs an ordinary trace interpretation after adding back the trivial character over the rationals. Signed quotients are outside the ERH assertion for individual fields. These results neither contradict that assertion nor identify the unpublished method.

**After restoring the trivial character.** We can now [prove a negative direction](SPECTRAL-RESTORATION.md) in the moment matrices of the corrected combination for $x=3/128$ at levels 11 and 13. There is also an asymptotic formula for the proportion of negative directions when the two levels grow.

## The degree-zero obstruction

For number fields $F_i$ let $V_i$ be the complex permutation character on embeddings, using a common finite Galois closure over $\mathbf Q$. Use the [completed functions $\Xi_{F_i}$ with poles removed](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement). For rational weights $c_i$ set
$$
     V=\sum_i c_iV_i,\qquad
     m(\rho)=\sum_i c_i\operatorname{ord}_\rho\Xi_{F_i}.
$$
The order is positive at a zero. Suppose $\sum_i c_i [F_i:\mathbf Q]=0$ and $V\ne0$. Then **infinitely many $m(\rho)$ are negative and infinitely many are positive**.

**Proof.** Multiply the weights by a positive common denominator so they are integers. Suppose there are only finitely many negative orders. Write
$$
 \begin{aligned}
 A(s)&=\prod_i\Xi_{F_i}(s)^{c_i}=[s(s-1)]^\beta Q^{s/2}G(s)L(s),\\
 \beta&=\sum_i c_i,\qquad Q=\prod_i|\operatorname{disc} F_i|^{c_i},\\
 G(s)&=\Gamma_{\mathbf R}(s)^a\Gamma_{\mathbf C}(s)^{-a/2},\quad
 a=\sum_i c_i r_1(F_i),\\
 L(s)&=\prod_i\zeta_{F_i}(s)^{c_i}=\sum_{n\ge1}a_n n^{-s}\qquad(\Re s>1).
 \end{aligned}
$$
Here $r_1$ counts real embeddings and $-a/2$ is the signed count of complex pairs by the degree-zero hypothesis. We use $\Gamma_{\mathbf R}(s)=\pi^{-s/2}\Gamma(s/2)$ and $\Gamma_{\mathbf C}(s)=2(2\pi)^{-s}\Gamma(s)$. The series converges absolutely, and $a_p=V(\operatorname{Frob}_p)$ at unramified primes.

The symmetric meromorphic function $A$ has only finitely many poles. Clearing them by a polynomial gives an entire function of order at most one. Indeed in the genus-one Hadamard products cancel the common zeros with multiplicity. The remaining canonical factors come from a submultiset of the numerator zeros. Their product has log absolute value bounded above by $O_\varepsilon(1+|s|^{1+\varepsilon})$ for $0<\varepsilon<1$, by summability of the inverse $(1+\varepsilon)$-powers of their moduli. Clearing the finite denominator leaves at most an additional exponential of a linear polynomial.

For each fixed $B\ge1$, work at heights $t$ above all poles in $-B\le\Re s\le2$. At $s=-B+it$ the symmetry $A(s)=A(1-s)$ gives
$$
      |L(s)|=Q^{1/2+B}\left|\frac{G(1-s)}{G(s)}\right||L(1-s)|
          \le (1+o_B(1))Q^{1/2+B}\sum_{n\ge1}|a_n|n^{-2}
                  \qquad(t\to+\infty).
$$
By Stirling the gamma quotient tends to 1 in absolute value. Indeed the individual ratios for $\Gamma_{\mathbf R},\Gamma_{\mathbf C}$ have absolute values asymptotic to $(t/(2\pi))^{1/2+B}$ and $(t/(2\pi))^{1+2B}$ respectively. Their powers cancel.

Thus $L$ is bounded on both vertical lines at large height and throughout this upper strip. For the last assertion use the growth bound on $A$ and Stirling to bound $L$ by $\exp(O_B(|s|^{3/2}))$. Apply the maximum principle to $L(s)e^{\eta s^2}$ on increasing rectangles with fixed bottom edge above the poles. The top bound tends to zero for each $0<\eta\le1$ and all other edge bounds are uniform in $\eta$ for fixed $B$. Let $\eta$ decrease to zero.

For fixed $n$ use the mean
$$
 a_n=\lim_{T\to\infty}\frac1{iT}
             \int_{2+iT}^{2+2iT} L(s)n^s\,ds
$$
by absolute convergence. Shift to $\Re s=-B$. The horizontal segments cost $O_{B,n}(1/T)$ after normalization. The left edge estimate yields
$$
             |a_n|\le\sqrt Q\left(\frac Qn\right)^B
                          \sum_{j\ge1}|a_j|j^{-2}.
$$
Now let $B\to\infty$. Every coefficient with $n>Q$ vanishes. At primes this contradicts $V\ne0$ by Chebotarev. Applying the same argument to $-V$ proves the other sign.

**Application to truncated contacts.** In [the radical formula (1)](SPECTRAL-CONTACTS.md#start-with-abc), expand each logarithmic root discriminant of a finite étale algebra into the log discriminants of its field factors divided by the total degree of the algebra. Apply exactly those weights to the completed functions. The total degree is zero since the four normalized terms have signs $+,+,-,-$. A positive radical implies $V\ne0$ by the conductor-discriminant formula. The same proof applies to the [alternating formula (5)](SPECTRAL-CONTACTS.md#the-local-calculation) whenever the full conductor combination is nonzero. In particular it applies to the first-rank radical $W_n-E_n$ at every sufficiently large rank. By [the conductor estimate](CONDUCTOR-MOMENTS.md#consequences-on-the-orbit) these last matrices pass through a growing range of sizes. The [interpolation argument below](#negative-directions-after-a-growing-range-of-positive-tests) proves that both positive and negative indices eventually grow without bound for each such rank.

## Two comparisons at the same conductor

For a positive fundamental discriminant $d>1$, let $K_d=\mathbf Q(\sqrt d)$ and write $\chi_d$ for its primitive quadratic character. Use the [completed field functions](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement) with the poles removed. By quadratic factorization,
$$
 \Lambda_d(s)=\frac{\Xi_{K_d}(s)}{\Xi_{\mathbf Q}(s)}
       =d^{s/2}\Gamma_{\mathbf R}(s)L(s,\chi_d),
 \qquad \Gamma_{\mathbf R}(s)=\pi^{-s/2}\Gamma(s/2).
$$
We use classical Dirichlet $L$-function theory, including [analytic continuation and the functional equation](https://dlmf.nist.gov/25.15). The completed function is entire of order at most one with zeros in $0<\Re s<1$, real on the real axis and invariant under $s\mapsto1-s$. The symmetry also follows from the quotient.

Take a positive fundamental discriminant $D>1$ prime to 65. Then $5D$ and $13D$ are fundamental. Put $Q=13D$ and compare
$$
\begin{array}{c|c|c}
 &\text{Galois character}&\text{completed function}\\ \hline
 \text{actual}&\chi_{13D}&B_D=\Lambda_{13D}\\
 \text{signed}&\chi_{5D}+\chi_{13}-\chi_5&
 A_D=\Lambda_{5D}\Lambda_{13}/\Lambda_5 .
\end{array}
$$
Both have degree one, conductor $Q$, gamma factor $\Gamma_{\mathbf R}$ and the same symmetry. The signed row amounts to
$$
 A_D=\frac{\Xi_{K_{5D}}\Xi_{K_{13}}}{\Xi_{K_5}\Xi_{\mathbf Q}}.
$$
In the representation ring the difference of the rows, signed minus actual, is
$$
                     (\chi_D-\mathbf1)(\chi_5-\chi_{13}).                 \tag{1}
$$
On inertia at every finite place at least one factor vanishes, since the two sets of ramified primes are disjoint. In particular restrictions coincide on every higher ramification group and after restriction to inertia over any finite base extension.

Given any finite set $S$ of rational primes, take $D$ prime with
$$
                   D\equiv1\pmod{8\cdot5\cdot13\prod_{p\in S}p}.
$$
There are infinitely many choices by Dirichlet's theorem. At $S\cup\{5,13\}$ the character $\chi_D$ is locally trivial by quadratic reciprocity, including the supplementary law at 2. At $D$ both $\chi_5$ and $\chi_{13}$ are locally trivial. Thus (1) vanishes even on the **full decomposition groups** there, covering all ramified places of the common compositum. The same holds at infinity. For these choices even local root factors agree at all places with the usual unramified normalization elsewhere. The choice of $D$ can depend on $S$.

## A classification for degree one

We prove a more general statement, including the case of rational weights. It applies directly to the [Kummer construction](#the-kummer-comparison-itself). The argument uses classical degree-one converse ideas. Compare [Soundararajan, *Degree 1 elements of the Selberg class*](https://arxiv.org/abs/math/0306300) for the periodicity method. Here the completed product can have fractional orders and a fractional power of a gamma factor. We give the contour argument for these hypotheses. We make no priority claim.

Use the same $V_i,V,m(\rho)$ as in degree zero, now taking $c_i\in\mathbf Q$ with $\sum_i c_i[F_i:\mathbf Q]=1$. These assertions are equivalent.

1. Outside a finite set of $\rho$, every $m(\rho)$ is a nonnegative integer.
2. $V$ is the trivial character or a quadratic character.
3. Every $m(\rho)$ is a nonnegative integer.

In particular a **signed integral** comparison of degree one with neither of these characters has infinitely many poles. With rational weights the alternatives are negative orders or nonintegral orders, possibly both.

For $2\Rightarrow3$ use Artin formalism at every prime, the conductor-discriminant formula and the trace of complex conjugation for the signature. The trivial multiplicity of $V$ is $\sum c_i$ by transitivity. Consequently the completed product agrees with $\Xi_{\mathbf Q}$ or the entire completed quadratic function $\Xi_K/\Xi_{\mathbf Q}$ respectively, after taking a common power to clear denominators. The implication $3\Rightarrow1$ is immediate.

### How the orders force periodicity

Assume 1. On $\Re s>1$ choose powers positive at real $s>1$ and write
$$
 \begin{aligned}
 \mathcal A(s)&=\prod_i\Xi_{F_i}(s)^{c_i}
    =[s(s-1)]^\beta Q^{s/2}G(s)L(s),\\
 G(s)&=\Gamma_{\mathbf R}(s)^a\Gamma_{\mathbf C}(s)^{(1-a)/2},
       \qquad \Gamma_{\mathbf C}(s)=2(2\pi)^{-s}\Gamma(s),\\
 L(s)&=\prod_i\zeta_{F_i}(s)^{c_i}=\sum_{n\ge1}a_n n^{-s}.
 \end{aligned}
$$
Here $\beta=\sum c_i$, $a=\sum c_i r_1(F_i)$ with $r_1$ the number of real embeddings, and $Q=\prod |\operatorname{disc} F_i|^{c_i}>0$. The Dirichlet series converges absolutely by the absolutely convergent log Euler products. Its real coefficients are multiplicative, $a_1=1$, and $a_p=V(\operatorname{Frob}_p)$ at unramified primes. We have yet to prove $Q$ is an integer.

Choose a common denominator $b>0$ of the $c_i$. Then $\mathcal A^b$ is meromorphic on the plane and symmetric under $s\mapsto 1-s$. It has only finitely many poles. By the same Hadamard product argument as in degree zero, clearing them gives an entire function of order at most one.

In a sufficiently high upper half-plane all zeros of $\mathcal A^b$ have order divisible by $b$ and there are no poles, by assumption 1. Thus the chosen $\mathcal A$ extends holomorphically there. Indeed the logarithmic derivative of $\mathcal A^b$ divided by $b$ has integral residues, so its exponential integral is single-valued and extends across the zeros. The other factors in front of $L$ have holomorphic nonzero branches there as well. Take $T>1$ high enough to work on $\Im s\ge T$.

On $\Re s=-1/2$ at these heights, symmetry of the $b$th power gives
$$
 \Gamma(s)(2\pi)^{-s} L(s)
   =C Q^{1/2-s}e^{i\pi s/2}\big(1+O_a(e^{-\pi\Im s})\big)L(1-s)          \tag{2}
$$
with one fixed nonzero complex $C$. To see the phase, the two gamma identities by reflection and duplication are
$$
 \begin{aligned}
  \Gamma(s)(2\pi)^{-s}\frac{\Gamma_{\mathbf R}(1-s)}{\Gamma_{\mathbf R}(s)}
        &=\frac1{2\cos(\pi s/2)},\\
  \big(\Gamma(s)(2\pi)^{-s}\big)^2
         \frac{\Gamma_{\mathbf C}(1-s)}{\Gamma_{\mathbf C}(s)}
        &=\frac1{2\sin(\pi s)}.
 \end{aligned}
$$
Raise the right sides to $ba$ and $b(1-a)/2$ respectively and multiply. The polynomial powers cancel in the functional equation. In the upper half-plane the two right sides are $e^{i\pi s/2}/(1+e^{i\pi s})$ and $-i e^{i\pi s}/(1-e^{2i\pi s})$. Taking a continuous $b$th root gives (2), since $L(1-s)$ is nonzero on this line.

In the strip $-1/2\le\Re s\le2$ above $T$ the continued $L$ has polynomial growth. On the right edge use absolute convergence and on the left edge use (2) and Stirling to obtain $O(1+|s|)$. In the strip the growth bound for $\mathcal A^b$ and Stirling give at most $\exp(O(|s|^{3/2}))$. Apply the maximum principle on increasing rectangles to $L(s)(s+3)^{-2}e^{\eta s^2}$, $0<\eta\le1$. The upper edge bound tends to zero for each $\eta$, other edges are bounded uniformly in $\eta$, and we can let $\eta$ decrease to zero.

For $\Im z>0$ put $F(z)=\sum_{n\ge1}a_n e^{2\pi i n z}$. We claim that for each $x>0$,
$$
 \lim_{y\downarrow0} yF(-x+iy)=\frac{C}{2\pi\sqrt Q}
 \begin{cases}
     a_{Qx},&Qx\in\mathbf Z,\\
     0,&Qx\notin\mathbf Z.
 \end{cases}                                                           \tag{3}
$$
Indeed Mellin inversion on $\Re s=2$ gives $F(-x+iy)$ as the integral of
$\Gamma(s)(2\pi)^{-s}L(s)(y+ix)^{-s}$ with factor $1/(2\pi i)$. The part below height $T$ is bounded as $y\downarrow0$ by Stirling. Shift only the upper part to $\Re s=-1/2$. The horizontal segment at $T$ stays bounded, and at the upper endpoint the exponential decay for each $y>0$ dominates polynomial growth. In (2) the error contributes $O_x(1)$ uniformly near $y=0$. Expanding $L(1-s)$ gives
$$
 F(-x+iy)=O_x(1)+\frac{C\sqrt Q}{2\pi}
    \sum_{n\ge1}\frac{a_n}{n}\int_T^\infty
            \left(\frac{n}{Q(x-iy)}\right)^{-1/2+it}\,dt .
$$
For $y>0$ this interchange is absolutely convergent. With $u=n/(Q(x-iy))$ the integral is $-u^{-1/2+iT}/(i\log u)$ using principal logs. For $n\ne Qx$ the logarithm is bounded away from zero uniformly for small $y$, and $\sum |a_n|n^{-3/2}<\infty$. For $n=Qx$ the integral is asymptotic to $x/y$. This proves (3).

The left side has period one in $x$. Taking $x=1/Q$ and $x+1$ forces $Q$ to be an integer since $a_1=1$. Taking $x=n/Q$ then gives $a_{n+Q}=a_n$ for every $n\ge1$.

On units modulo $Q$ the coefficients now give a group character. Indeed to multiply any two unit classes, choose a positive representative of the first and a representative of the second coprime to it by the Chinese remainder theorem. Apply multiplicativity and periodicity. Since the values are real, this character takes only the values $\pm1$. Inflate it via the action on $Q$th roots of unity. In a common Galois extension its values and those of $V$ agree on every unramified Frobenius outside finitely many primes. Chebotarev gives equality on every conjugacy class, proving 2.

### Application to the quadratic pair

For $A_D$ the signed character takes a value below $-1$. Choose a reduced residue class $r$ modulo $Q$ with $\chi_D(r)=\chi_{13}(r)=-1$, possible by coprimality. Among primes $p$ in this class we can impose either sign of $\chi_5(p)$ by the Chinese remainder theorem and Dirichlet's theorem. Then
$$
             a_p=\chi_D(p)\chi_5(p)+\chi_{13}(p)-\chi_5(p)
                       =-2\chi_5(p)-1
$$
takes the two different values $-3$ and $1$. Since the weights of the four fields are integral, the classification proves **infinitely many poles** of $A_D$ for every allowed $D$.

## The Kummer comparison itself

Take the [four-term radical formula](SPECTRAL-CONTACTS.md#start-with-abc) over $\mathbf Q$. Let $f=x(1-x)$ with nonempty finite support and $\ell,m$ two distinct odd primes outside the support exceeding all absolute orders. More generally any rational $f\ne0$ with the same support hypothesis works. Put $K_j=\mathbf Q(\sqrt[j]{f})$, $j=1,\ell,m,\ell m$, and $d=(1-1/\ell)(1-1/m)$. Each field has degree $j$ since at any support prime the valuation of $f$ is coprime to $j$, forcing ramification index divisible by $j$. Use the [degree-one character $V_*$](SPECTRAL-CONTACTS.md#the-local-calculation), adding one copy of the trivial character to the degree-zero combination in the radical formula. This does not change the conductor. The weights on the **unnormalized** completed field functions are
$$
       c_1=1-1/d,\qquad c_\ell=1/(d\ell),\qquad
       c_m=1/(dm),\qquad c_{\ell m}=-1/(d\ell m).
$$
The total degree is one, $\beta=0$ and $a=0$ since every field has one real embedding. The conductor $Q$ is exactly the product of the primes in the support by the radical formula. At a support prime tame inertia has an element acting as a full cycle on the $\ell m$ roots, hence also on the $\ell$ and $m$ roots separately. Indeed over the maximal unramified extension all roots of unity of these orders and all corresponding roots of units are present, so adjoining a root amounts to extracting an $\ell m$th root of a uniformizer. The character there is $1-1/d$, strictly between $-1$ and $0$. Thus it is neither trivial nor quadratic.

For $x=3/128$, $\ell=11$, $m=13$ one can also see failure of periodicity at $p=25741\equiv1\bmod30$. Here $f=375/16384$ and $p\equiv1\bmod143$. The powers $f^{(p-1)/11}$ and $f^{(p-1)/13}$ modulo $p$ are 8210 and 7075. Thus none of the three nontrivial root sets has a fixed point, and $a_p=1-143/120=-23/120$ while $a_1=1$.

**Consequence.** Infinitely many signed orders in this degree-one comparison are negative or nonintegral. Even after finitely many spectral corrections, the signed moments cannot all be ordinary traces of powers of a positive trace-class contraction. Indeed put $s(t)=1/2+\sqrt{1+t}$ and take the signed sum of the [field moments](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement). The series $\sum_{m\ge1}b_m(-t)^{m-1}$ is the logarithmic derivative in $t$ of $\mathcal A(s(t))$ near zero. It extends meromorphically by the field products. At $t=(\rho-1/2)^2-1$ its residue is $m(\rho)$, except for the halving at the center. For ordinary traces the same series would be $\sum_\nu\nu/(1+\nu t)$ over nonzero eigenvalues with multiplicities. This converges normally away from its poles by trace class and all residues are positive integers. Corrections of the form $\sum_{j=1}^h c'_j\nu_j^m$ change only finitely many residues.

Positive **fractional** masses can pass positivity tests. After the trivial character is added back, it remains open here whether this Kummer combination has infinitely many negative masses, or even whether it fails the matrix test. The degree-zero obstruction applies to the original combination before this addition. For the quadratic pair the integral coefficients remove the ambiguity.

## Negative directions after a growing range of positive tests

For $F=A_D$ or $B_D$ use
$$
 b_m(F)=(-1)^{m-1}m[t^m]\log F(1/2+\sqrt{1+t}),\quad
 H_N(F)=(b_{i+j+1}(F)-b_{i+j+2}(F))_{0\le i,j\le N}.
$$
The expansion is about $s=3/2$ in absolute convergence. For any fixed $0<\delta<1$ and all sufficiently large $D$, **both** rows have $H_N$ positive definite for
$$
                  N\le (1-\delta)\frac{\log\log Q}{\log 9}.               \tag{4}
$$
Indeed the [uniform conductor estimate](CONDUCTOR-MOMENTS.md#a-uniform-bound) has log discriminant combination $\log Q$ for both, with absolute mass $2+2+2+1=7$ and $2+1=3$ respectively. Its fixed constants are absorbed by shrinking $\delta$ in the estimate. Also if $S$ contains all primes through an integer $Y\ge2$ and $D$ is chosen as above, then
$$
           |b_m(A_D)-b_m(B_D)|\le32m(16/7)^mY^{-1/4}.
$$
On $|t|=7/16$ the real part of $s$ is at least $5/4$. The four character log Euler series in the difference cost in total at most $8\sum_{n>Y}n^{-5/4}$ after local cancellation, and the gamma and conductor terms cancel. Apply Cauchy's estimate.

In the other direction, for **each fixed $D$**,
$$
               \boxed{\displaystyle\lim_{N\to\infty}
                    \operatorname{index}_- H_N(A_D)=+\infty .}           \tag{5}
$$
By the [product expansion for fields](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement), for the real polynomial $R(X)=\sum_{j=0}^N q_jX^j$ one has
$$
 q^{\mathsf T}H_N(A_D)q=\sum_\rho w_\rho R(\lambda_\rho)^2,\qquad
 \lambda_\rho=\frac{1}{1-(\rho-1/2)^2},\qquad
 w_\rho=m_\rho\lambda_\rho(1-\lambda_\rho).
$$
Take one term per pair $\rho,1-\rho$ with signed order $m_\rho$ after cancellations, halving the order at the center. Poles have negative order. The weights are absolutely summable and the only possible accumulation point of the nodes is zero.

Only finitely many poles can be real by meromorphicity on a neighborhood of $[0,1]$. Select any $h$ distinct conjugation orbits of nodes from nonreal poles. A real node among these lies strictly between zero and one, so its weight is negative. Assign it value 1. At a nonreal node assign a value $a$ with $w_\rho a^2=-1$ and the conjugate value at its conjugate.

Let $r$ be the smallest selected modulus. On the finite set of all nodes of modulus at least $r$, construct $h$ real polynomials $R_{i,j}=(X/r)^j P_{i,j}$ by interpolation, one per selected orbit. Prescribe the assigned values on that orbit and zero at every other node of this finite set. The $P_{i,j}$ have uniformly bounded degree and coefficients because compensation by $(r/\lambda_\rho)^j$ costs at most 1 at each node. On the tail $|\lambda_\rho|<r$ the $R_{i,j}$ are uniformly bounded and converge pointwise to zero. By absolute summability, the $h$-by-$h$ matrix of pairings converges to a strictly negative diagonal matrix as $j\to\infty$. For large $j$ this gives $h$ independent negative directions, which persist at every higher degree. This proves (5).

The proof uses only infinitely many negative signed orders and the field product expansions. It applies unchanged to rational signed combinations with that property. Negating all weights gives the corresponding statement for positive orders and the positive index. Thus the degree-zero obstruction forces independent directions of **both signs** in unbounded numbers.

### On the fixed orbit

Let $R=\operatorname{rad}M_n$ in the [first-rank notation](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank). At all sufficiently large ranks $R>1$ and each of its primes exceeds $n$, so it is odd and prime to 65. Set $D=R$ for $R\equiv1\bmod4$ and $D=4R$ otherwise. Then
$$
           \log Q=W_n-E_n+\log13+\mathbf1_{R\equiv3\bmod4}\log4 .
$$
The two comparisons have identical inertia and the same dependence on the exact first-rank radical. Both pass (4), while the signed test fails by (5). This uses the radical as input and supplies no bound for $E_n$. The extra congruences for matching a prescribed finite set of decomposition groups were only imposed in the separate prime family.

## A certified simple pole

The [integer certificate](../../scripts/check_spectral_poles.py) takes $D=120121$ prime, $Q=1561573$. The full local comparisons agree through 13 and at every ramified place. The primes 19 and $9369457=19+6Q$ give coefficients $-3$ and $1$. The script also certifies a simple pole of $A_D$ at $1/2+it$ in
$$
                          6.648453344<t<6.648453345.
$$
Thus at least one negative weight can be located on the line without any hypothesis about other zeros.

**Analytic error.** For $q=5,13,600605$ write $f_q(t)=\Lambda_q(1/2+it)$. Mellin inversion, or Poisson summation for the primitive even quadratic theta series, gives
$$
 f_q(t)=\int_{\mathbf R}w_q(u)e^{itu/2}\,du,\qquad
 w_q(u)=e^{u/4}\sum_{n\ge1}\chi_q(n)e^{-\pi n^2e^u/q}.
$$
Indeed Mellin inversion and the functional equation give $w_q(u)=w_q(-u)$ by a pole-free shift, and the integral continues the original Mellin transform. The evenness extends throughout $|\Im u|<\pi/2$. For real $u$ and $|v|\le1$, bounding the Gaussian sum by its integral on the half-line at $|u|+iv$ gives
$$
                     |w_q(u+iv)|\le\sqrt q\,e^{-|u|/4}.
$$
In particular $|f_q'|\le16\sqrt q$, $|f_q''|\le64\sqrt q$ on the real axis. Poisson summation for the integrand at mesh $1/8$ gives a trapezoidal error bounded, for $|t|\le7$, by
$$
                  \frac{16\sqrt q\,e^{7/2}}{e^{16\pi}-1}<10^{-14}.
$$
Indeed the nonzero Fourier frequencies are $8k$. Shift the integral by $\pm i$ to get decay $e^{-16\pi |k|}$ and sum. The functions on the real axis are Schwartz by the strip bound and Cauchy estimates.

Use evenness to sum the real cosine form at $u=j/8$, $0\le j<160$, doubling the terms with $j>0$. At $u=20$ the exponent $\pi e^u/q$ exceeds 200 and $e^{u/4}<243$. For every $n\ge1$ the absolute Gaussian with its prefactor decreases by a factor at most $1/2$ per subsequent mesh step. Thus the omitted mesh tail costs at most $4\cdot243\cdot2^{-200}$, using $\sum_{n\ge1}2^{-200n^2}<2\cdot2^{-200}$. At retained nodes truncate after $n=5000$. Subsequent exponents exceed 120 and increase by more than $0.04$ per step, so the omitted inner sum costs less than $100\cdot2^{-120}$ before the prefactor.

**Integer rounding.** The script uses scale $B=10^{50}$. The following error bounds are in units of $1/B$.

* Machin's arctangent formula with alternating bounds gives $\lfloor B\pi\rfloor$. For $e^{j/8},e^{j/32}$ the degree-220 Taylor sum uses a common denominator before flooring. The error is below 2 by $3^{20}20^{221}B<221!$. Thus the computed exponent $a=\pi e^{j/8}/q$ has error below $10^{10}$.
* For $e^{-a}$ an input at least 140 is replaced by zero. Otherwise use the degree-60 Taylor sum at $-a/256$ and square eight times. The absolute argument is less than $0.55$, so flooring each positive term in the recurrence gives error below 3 per term and the omitted tail costs less than 1. Clipping to $[0,1]$ cannot increase error. Each squaring multiplies error by at most two and adds at most 1. Including the exponent error, the result $r$ has error below $10^{11}$.
* Form successive powers $r^{n^2}$ by multiplying by $r^{2n-1}$, updating the latter by $r^2$. On $[0,1]$ the error of a product is at most the sum of the two input errors plus 1. Each power thus costs at most $10^{12}n^2$, including if the computed power reaches zero and the loop stops. The total inner sum error is at most $10^{12}\cdot5000^3$.
* For $\cos(tj/16)$ divide the argument by 128, use the degree-60 Taylor sum on $[0,1]$ and double the angle seven times. Each term costs at most 2, the omitted tail less than 1 and each doubling multiplies error by at most four and adds at most 1. This gives error below $10^7$.

The final weighted sum is rational. With mesh weights summing to less than 40, prefactors at most 243 and inner sums bounded by 5000, total rounding error is below $10^{-20}$ in absolute units. All errors together are below $10^{-13}$.

Run `python3 scripts/check_spectral_poles.py`. After these allowances the two endpoint values of $f_5$ are respectively above $10^{-11}$ and below $-4\cdot10^{-12}$. The secant slope is below $-0.01$ and the derivative varies by at most $64\cdot800\cdot10^{-9}$ on the interval, proving a unique simple zero there. Both numerator functions have endpoint values below $-0.008$ and vary by at most $16\cdot800\cdot10^{-9}$. Thus neither cancels that zero.
