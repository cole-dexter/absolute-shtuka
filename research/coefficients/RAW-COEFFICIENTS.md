# Reading every depth from one Taylor series

**Project derivation for independent review.** For the mark of $3/128$ we can remove the extra CM scalar from the [higher test](ODD-DIGIT.md#higher-layers-from-the-two-coefficients-and-cm-frobenius). Two coefficients of the fixed characteristic-zero connection suffice for each desired precision. We use CM in the **proof**, including at supersingular primes. The computation needs only the prime and the fixed series. A [consequence over rings](../descent/COEFFICIENT-DESCENT.md) reconstructs the pointed comparison before specializing the parameter. This gives no estimate yet on the simultaneous weight of the vanishing coefficients.

## The test

On $y^2=1-4z^3$ at $(0,1)$ take the entry $a$ and zero-constant primitive $W$ of the entry $b$ in [the rank-three connection](ODD-DIGIT.md#proof-of-2),
$$
 a=\frac{1+2z/(1+y)}{y},\qquad
 W=\operatorname{atanh}\!\left(\frac{3z^3}{2y}\right).
$$
Define **one** sequence over the rationals, for $h\ge0$,
$$
 U(h)=\frac{[z^{3h}]aW}{\binom{2h}h}
     =\sum_{\substack{1\le k\le h\\k\ {\rm odd}}}
      \frac{\binom{2h}{h-k}}{\binom{2h}h}\frac{2^k-2^{-k}}{k}.
$$
The equality follows by the formal substitution $z^3=u/(1+u)^2$ as in the rank-three proof, in characteristic zero. In particular $U(0)=0$.

Fix any $p\ge5$. Set $f=1$ for $p\equiv1\bmod3$ and $f=2$ for $p\equiv2\bmod3$. Put
$$
 B=p^f,\qquad h_r=(B^r-1)/3,\qquad C_r=\binom{2h_r}{h_r},\qquad d_r=1+f(r-1).
$$
At every $r\ge1$, with $v_p(0)=+\infty$, we obtain
$$
 \boxed{\displaystyle
 \min\left(d_r,\ v_p\!\left(C_r\left(U(h_r)-\frac{U(h_{r-1})}{B}\right)\right)\right)
       =\min(d_r,k_p).
 } \tag{1}
$$
Here $k_p=v_p(\ell(P))-1$ for $P=(-15/4,183/8)$ and the differential $dX/(2Y)$ on $Y^2=X^3+576$. The expression inside the valuation is $p$-integral. The two terms separately may have denominators at $p$. For a test through $m$ extra layers take $r=m$ at split primes or $r=\lceil(m+1)/2\rceil$ at inert primes. For the first layer the [odd sum](ODD-DIGIT.md#the-short-calculation) is much shorter in the inert case. For high precision the [series inverse](HYPERGEOMETRIC.md#one-series-for-every-depth) uses much lower degrees in both cases.

## A congruence for primitives

Use a variable $t$ on the punctured line. Put $K=(1-t)^2/t$ and
$$
 J_r(t)=\log t+
     \sum_{k=1}^{h_r}(-1)^k\frac{\binom{2h_r}{h_r-k}}{C_r}
                         \frac{t^k-t^{-k}}{k}.
$$
Write $\partial=t\,d/dt$. Since $h_r$ is even, the binomial theorem gives $\partial J_r=K^{h_r}/C_r$. Let $F$ be the [CM quotient](HYPERGEOMETRIC.md#one-series-for-every-depth) lifting the $B$-power map. The key congruence is
$$
            G_r(t)=C_r\left(J_r(t)-J_{r-1}(F(t))/B\right)
                     \equiv0\bmod p^{d_r},\qquad t,1-t\in\mathbf Z_p^\times .
 \tag{2}
$$
We use the usual $p$-adic logarithm killing roots of unity. [The trace proof](TRACE-PRIMITIVES.md) gives this precision. Below we give an independent proof by differentiating and comparing Laurent and Taylor expansions. This proves (2) coefficientwise and allows all units $t$, including the disk of 1.

**Why (2) gives (1).** At $2$ and $-2$ the logarithms agree and the even summands agree, so $J_r(-2)-J_r(2)=2U(h_r)$. Also $F(2)=2$ and $F(-2)=1-F(3)$. Subtract the two instances of (2). We get
$$
   2 C_r\left(U(h_r)-U(h_{r-1})/B\right)
    \equiv \frac{C_r}{B}
          \left(J_{r-1}(F(-2))-J_{r-1}(-2)\right)
                                  \pmod{p^{d_r}}.
$$
On the disk $-2+p\mathbf Z_p$ the derivative of $C_{r-1}J_{r-1}$ is $K^{h_{r-1}}/t$, integral with unit value at $-2$. Integration there preserves the valuation of a displacement, since every term of degree $i\ge2$ loses at most $v_p(i)<i-1$ in valuation. The displacement has valuation $1+k_p$ by [the logarithm comparison](HYPERGEOMETRIC.md#why-the-degree-bound-suffices). We prove below that $v_p(C_r/C_{r-1})=f-1$. Thus the right side has valuation $(f-1)-f+1+k_p=k_p$.

## Second proof by Laurent coefficients

Use the ring $\mathcal A=\mathbf Z_p\langle t,t^{-1}\rangle$ of Laurent series with coefficients tending to zero at both ends. We prove $G_r\in p^{d_r}\mathcal A$. The two logarithms together mean $-B^{-1}\log(F/t^B)$ before multiplication by $C_r$. It converges in $\mathcal A[1/p]$ since $F/t^B\equiv1\bmod p$. By inversion symmetry $G_r(1/t)=-G_r(t)$, so its constant coefficient is zero. Write $E_r=\partial G_r$.

Let $h=h_1$. By [the pole count](HYPERGEOMETRIC.md#why-the-degree-bound-suffices) and inversion we have
$$
                  F=t^B\left(D(1/t)/D(t)\right)^3,
       \qquad D\equiv1\bmod p,\quad\deg D=h .
$$
Indeed the poles specify the zeros by inversion, and the scalar is fixed by $F(1)=1$. On additionally inverting $1-t$ and completing $p$-adically, the element
$$
                V=\left(K(F)/K^B\right)^{1/3}\equiv1\bmod p
$$
is well defined. A congruence in this larger ring between elements of $\mathcal A$ holds already in $\mathcal A$, since $1-t$ is a nonzero divisor modulo $p$.

Cubing the transformation of the invariant differential proportional to $dt/(t(1-t))^{2/3}$ gives
$$
       (\partial F/F)^3=\pi^3 K(F)/K.
$$
Thus $\partial F/F=\pi_* K^h V$ with $\pi_*^3=\pi^3$. The ratio is constant since this ring is a domain (its reduction is a domain) and one may extend coefficients by unramified cube roots of unity. At inert primes it is rational over $\mathbf Q_p$, so $\pi_*=-p$. It follows that
$$
 E_r=K^{h_r}(1-\gamma_r V^{B^{r-1}}),\qquad
 \gamma_r=\frac{\pi_* C_r}{B C_{r-1}}. \tag{3}
$$

### Controlling the scalar

At split primes $C_r$ is a unit since every base-$p$ digit of $h_r$ is $h=(p-1)/3$, so doubling has no carry. Then $\gamma_r$ is a unit. As $V^{B^{r-1}}\equiv1\bmod p^r$, (3) gives $E_r\equiv(1-\gamma_r)K^{h_r}\bmod p^r$ in $\mathcal A$. Its constant coefficient is zero and that of $K^{h_r}$ is $C_r$. Thus $\gamma_r\equiv1\bmod p^r$.

At inert primes we use the stronger elementary congruence
$$
                  -\frac{C_r}{pC_{r-1}}\equiv1\bmod p^{4r-2}.
                  \tag{4}
$$
Here are details. Write $A(m)=\prod_{1\le i\le m,\ p\nmid i}i$, $M=p^{2r-1}$ and $u=(M-2)/3$. Removing the multiples of $p$ twice in the factorials gives
$$
 \frac{C_r}{pC_{r-1}}=
      \frac{A(2h_r)A(2u+1)}{A(h_r)^2 A(u)^2}.
$$
Indeed $\lfloor h_r/p\rfloor=u$, $\lfloor2h_r/p\rfloor=2u+1$, and the next two floors are $h_{r-1}$ and $2h_{r-1}$.

For completeness let $\Gamma(n)=(-1)^n A(n-1)$ for positive integers and extend continuously to $\mathbf Z_p$. On any step of length $p^k$, $k\ge1$, the quotient is 1 modulo $p^k$ by pairing units with their inverses in a complete residue system. This proves continuity. Also for $a\in\mathbf Z_p$ and $x\in p^k\mathbf Z_p$,
$$
 \Gamma(a+2x)\Gamma(a)\equiv\Gamma(a+x)^2\bmod p^{2k}.
$$
For positive integers $a,x$ compare the two consecutive blocks of length $x$. Their product ratio is congruent to $1+x\sum_{a\le i<a+x,\ p\nmid i}1/i$ modulo $p^{2k}$, which is 1 by summing complete blocks modulo $p^k$. Continuity gives the result. Finally
$\Gamma(a)\Gamma(1-a)=(-1)^{a_0}$ with $1\le a_0\le p$ the residue of $a$. Indeed $\Gamma(0)=1$ by continuity and the product at $a=1$ is $-1$. Its sign changes on stepping from $a$ to $a+1$ exactly when $p\nmid a$, by the defining recursion. This proves the reflection identity first on integers, then by continuity.

Set $a=1/3,\ b=2/3,\ x=pM/3,\ y=M/3$. The signed ratio $-C_r/(pC_{r-1})$ is
$$
        \frac{\Gamma(a+2x)\Gamma(b+2y)}
             {\Gamma(b+x)^2\Gamma(a+y)^2}.
$$
Here the sign comes from $2h_r+1$ being odd and $2u+2$ even. Reflection gives $\Gamma(a)\Gamma(b)=1$ since $(p+1)/3$ is even. Modulo $M^2$ the block congruence and reflection give
$\Gamma(a+2x)/\Gamma(b+x)^2\equiv\Gamma(a)^3$:
indeed $\Gamma(b+x)^{-1}=\Gamma(a-x)$ and $\Gamma(a+x)\Gamma(a-x)\equiv\Gamma(a)^2$. Interchange $a,b$ and replace $x$ by $y$ for the other pair. Their product proves (4). In particular $v_p(C_r)=r$ and $\gamma_r$ in (3) satisfies (4).

### Controlling division by the exponent

These estimates imply $E_r\in p^{d_r}\mathcal A$ by (3). More importantly, for $r\ge2$ they give
$$
 E_r\equiv B K^{h_r-h_{r-1}} E_{r-1}
   \pmod {p^{q_r}},\qquad
 q_r=\begin{cases}
        2r-1 & f=1,\\
        4r-4 & f=2.
      \end{cases} \tag{5}
$$
Indeed put $v=V^{B^{r-2}}=1+O(p^{d_{r-1}})$. Subtract the two expressions in (3), factoring out $K^{h_r}$. In the expansion of $v^B$ all terms of order $i\ge2$ have valuation at least $f+2d_{r-1}=q_r$ since $v_p(\binom Bi)\ge f-v_p(i)$ and $p\ge5$. The linear term in the difference is $B(\gamma_{r-1}-\gamma_r)(v-1)$, also zero modulo $p^{q_r}$. The constant $1-\gamma_r-B(1-\gamma_{r-1})$ is zero to this precision at inert primes by (4).

At split primes this last constant is controlled inductively. Assume $G_{r-1}\in p^{r-1}\mathcal A$. The constant coefficient of $E_r$ vanishes. Integration by parts on Laurent coefficients shows that the constant coefficient of $p K^{h_r-h_{r-1}} E_{r-1}$ is divisible by $p^{2r-1}$, since $\partial K^{h_r-h_{r-1}}$ is divisible by $p^{r-1}$. Thus the remaining scalar times $C_r$ vanishes modulo $p^{2r-1}$, and $C_r$ is a unit. This gives (5) in the induction step.

### The remaining powers of the variable

Let $N=B^{r-1}$, $H=h_{r-1}$, $d=d_r$, so $h_r=Nh+H=BH+h$. Suppose inductively $G_{r-1}\in p^{d-f}\mathcal A$ if $r\ge2$. For any exponent $i$ with $e=v_p(i)<f(r-1)$ we have $d+e\le q_r$. Use (5) and write
$$
       K^a E_{r-1}=\partial(K^a G_{r-1})-(\partial K^a)G_{r-1},
             \qquad a=h_r-h_{r-1}=Nh .
$$
The first term at exponent $i$ gains $e$ and the second gains $f(r-1)$ over the known precision $d-f$. Including the factor $B$ gives at least $d+e$. Thus $[t^i]G_r$ is divisible by $p^d$. Only exponents divisible by $N$ remain. This last conclusion holds also at $r=1$ since then $N=1$.

We will use two bounds at the same precision:
$$
 \begin{aligned}
       [t^i]G_r&\equiv0\quad (|i|\ge N(h+1)),\\
       [x^i]G_r(1-x)&\equiv0\quad(0\le i\le 2Nh).
 \end{aligned} \tag{6}
$$
Together they suffice. Indeed multiplying by $t^{Nh}$ leaves a polynomial modulo $p^d$ of degree at most $2Nh$, vanishing to order at least $2Nh+1$ at $t=1$. This forces every coefficient to vanish over $\mathbf Z_p/p^d$ by translation. Even if we initially work in $\mathcal A[1/p]$, the same conclusion follows by discarding the tails in $p^d\mathcal A$ before translating the finite part. Translation here is defined coefficientwise by the integral binomial series for each $t^i$, continuous on $\mathcal A$.

**Laurent bound.** Set $A=D(1/t)-D(t)$, supported between $-h$ and $h$ with coefficients in $p\mathbf Z_p$. For any nonzero integer $j$,
$$
       \frac{F^j}{j}=\frac{t^{Bj}}j
                  (1+A/D(t))^{3j}.
$$
A term with $k\ge1$ factors of $A$ has scalar $\binom{3j}k/j=(3/k)\binom{3j-1}{k-1}$. Expanding $D(t)^{-k}$ in powers of $D(t)-1$, terms with $n$ total factors of $A$ and $D-1$ shift the exponent $Bj$ by at most $nh$ and have valuation at least $n-v_p(k)$. The same bounds hold for $\log(F/t^B)=3\log(1+A/D(t))$, starting at exponent zero. The prefactors $C_r/(B C_{r-1})$ and $C_r/B$ cost at most one further power of $p$.

The direct summands from $J_r$ end at $h_r<N(h+1)$. From the substituted summands with $|j|\le H$, reaching the indicated range requires
$$
        nh\ge N(h+1)-BH=(2N+B)/3,\qquad
        n\ge\left\lceil(2N+B)/(B-1)\right\rceil .
$$
This implies $n-v_p(k)\ge d+1$. At $r=1$ we have $n\ge2$, and at $r=2$ we have $n\ge4$. Use $v_p(k)\le(n-1)/4$ and round up $n-(n-1)/4$. For $r\ge3$ use $n\ge2B^{r-2}+2$ and the same bound, since $B\ge7$ and $d+1\le2r$. This proves the first half of (6).

**Taylor bound.** The logarithms defining $G_r$ may be separated near $t=1$ since $F(1)=1$. Reflection gives $F(1-x)=1-F(x)$. For any $j\ge0$,
$$
        \frac{d}{dx}\big(C_j J_j(1-x)\big)
           =-x^{2h_j}(1-x)^{-h_j-1},\qquad J_j(1)=0 .
$$
The term $C_r J_r(1-x)$ starts beyond degree $2Nh$. The other term uses $C_{r-1}J_{r-1}(1-F(x))$, a sum of integral multiples of $F(x)^j/j$ for $j\ge2H+1$. Its prefactor again costs one power of $p$. For positive $j$ the expansion above has $k\le3j$ and the smallest possible degree is $Bj-3jh=j$, so each Taylor coefficient uses only finitely many $j$. To reach degree $\le2Nh$ requires a shift by at least $B(2H+1)-2Nh=(2N+B)/3$. Exactly the preceding valuation bound applies. This proves (6) and closes the induction, including its base case.

## The entire logarithm from the connection

The connection recovers the **value** in the original frame, beyond its valuation. Put $K_0=K(-2)=-9/2$ and
$$
             \rho_r=\frac{B C_{r-1}}{C_r} K_0^{h_r-h_{r-1}} .
$$
The $C_r$ here are themselves $[z^{3h_r}]a$. With the same precision $d_r$ as in (1), we obtain
$$
 \boxed{\displaystyle
 \rho_r\equiv\pi\bmod p^{d_r+1},\qquad
 \frac{\ell(P)}p\equiv
 \frac{2B C_{r-1}}{9p(1-\rho_r) K_0^{h_{r-1}}}
 \left(U(h_r)-\frac{U(h_{r-1})}{B}\right)\pmod {p^{d_r}} .
 } \tag{7}
$$
All the inputs on the right are rational numbers.

**Proof.** On $y^2=x^3+9$ take $t=(3-y)/6$, $\eta=dx/(2y)$ and $Q=(6,15)$ with $t(Q)=-2$. This is the negative of the translate used in [the local calculation](HYPERGEOMETRIC.md#one-series-for-every-depth), so $\ell_\eta(Q)=-\ell(P)$. Since $dt/\eta=-x^2/2$ is a unit there, $t$ is a parameter on the residue disk. Put
$$
      w(t)=\frac{2(1-t)}{x(t)},\qquad
      w(-2)=1,\qquad w^3=K/K_0,\qquad
                 d\log t=9w\eta .
$$
These identities follow from $x^3=-36t(1-t)$ and $dt/\eta=-x^2/2$. The Frobenius lift sends the disk to itself and $\partial F/F=\pi w(F)/w$ on it. From $E_r(-2)\equiv0\bmod p^{d_r}$ in (3) we obtain
$$
        1\equiv\frac{\pi}{\rho_r} w(F(-2))^{B^{r-1}}
                    \equiv\frac{\pi}{\rho_r}\bmod p^{d_r}
$$
since $w(F(-2))\in1+p\mathbf Z_p$. This proves the scalar assertion as $v_p(\rho_r)=1$.

Moreover $C_{r-1}\,dJ_{r-1}=9K_0^{h_{r-1}}w^{B^{r-1}}\eta$. Integrate from $Q$ to $[\pi]Q$. Replacing $w^{B^{r-1}}$ by 1 costs a multiple of $p^{d_r+1}$ in the integral. Indeed write $w=1+u$ with $u\in(t+2)\mathbf Z_p[[t+2]]$. For $j\ge1$ the term $u^j$ has binomial coefficient divisible by $p^{d_r-1-v_p(j)}$. On integrating $u^j\eta$, each term of degree $i\ge j+1$ contributes at least $i-v_p(i)$ powers of $p$ on this disk. We have $i-v_p(i)-v_p(j)\ge2$ for $p\ge5$ (for $i=2$ directly, and for $i\ge3$ use $v_p(a)\le(a-1)/4$). Thus
$$
 C_{r-1}\big(J_{r-1}(F(-2))-J_{r-1}(-2)\big)
       \equiv 9 K_0^{h_{r-1}}(1-\pi)\ell(P)\bmod p^{d_r+1}.
$$
Substitute this in the subtraction after (2), using $v_p(C_r/(B C_{r-1}))=-1$, to get (7).

**Checks.** [The PARI/GP script](../../scripts/verify_raw_coefficients.gp) compares the sum with direct series expansion for the tested $h\le200$, checks the congruences through five digits at 5 and 7 and checks the original logarithm independently by elliptic multiplication and `ellpadiclog`. It also tests 11, 13, 17, 163 and 181, and multiples with deliberately increased depth. At $181$ the coefficient difference after multiplication by $C_2$ is $162\cdot181\bmod181^2$. Formula (7) gives $\ell(P)/181\equiv150\cdot181\bmod181^2$, detecting **exactly one** extra layer.

This is a calculation in the specified local parameter and frame. Recovering a scalar and an elliptic logarithm at every good prime gives a precise comparison with [the elliptic candidate](../foundations/ABSOLUTE-CANDIDATE.md). It supplies neither an intrinsic characterization of the connection nor a bound on the [aggregate excess](../orbits/FIXED-ORBIT.md#what-remains-to-bound).

## Which object does this recover?

Fix the original curve over $\mathbf Q$ and the chosen frame. At $p\ge5$ its residue group has order prime to $p$. Thus the [local extension calculation](../deformation/LOCAL-EXTENSIONS.md) has no residue $p$-part here. The $p$-adic completion of $E(\mathbf Q_p)$ is its formal group, identified by the logarithm with $p\mathbf Z_p$. Formula (7) determines exactly the class of the local marked $p$-extension, at every level. Geometrically one subtracts the unique prime-to-$p$ torsion lift of the reduction and takes the formal logarithm. The reduction itself is lost.

For this example even the global ambiguity is explicit.

* Among **rational marks** one full logarithm at a single good prime gives exactly one coset modulo $E(\mathbf Q)_{\mathrm{tors}}$. The kernel consists of torsion since multiplying by the residue group order lands in the injective formal disk. The [generator calculation](../marks/RANK-CERTIFICATES.md) gives the three possibilities $P,P+T,P-T$, where $T=(0,24)$. A single reduction at 5 distinguishes them, giving $-T,O,T$ respectively. In particular the condition that the reduction is $(0,1)$ at 5 singles out $P$. With this extra datum and the global-mark hypothesis, [Kummer theory](../foundations/ABSOLUTE-CANDIDATE.md) determines the integral towers and their base changes.
* Among **profinite marks** even every logarithm (7) together with that reduction at 5 leaves infinitely many possibilities. Indeed in the completion $\widehat{\mathbf Z}H\oplus\langle T\rangle$, with $H=(12,48)$, the equations fix precisely the scalar $2$ at each $p\ge5$ since $\ell_p(H)\ne0$. They do not constrain the scalar at 2 or 3, or the torsion summand. Add to $P$ the multiple of $H$ with scalar $6a$ at 2 and zero at every other prime, for any $a\in\mathbf Z_2$. The reduction at 5 is unchanged because the group there has order six. For $a\ne0$ this cannot be a rational mark since its scalar at 7 already forces the ordinary integer 2.

This explains the role of a separate [global recognition condition](../marks/REDUCTION-HEIGHT.md). Also, all three rational marks have the same first ranks modulo the boundary subgroup and identical $k_p$ at every good prime. Thus even exact agreement on the target height problem could not by itself distinguish the three marks. For other inputs see the [rational parameter formula and inversion](RATIONAL-CURVATURE.md#higher-comparison-for-every-rational-mark).
