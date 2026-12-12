# Recovering higher layers by an isogeny trace

**Project derivation under review.** We give a trace proof that [differences of two raw coefficients](RAW-COEFFICIENTS.md) of the [rank-three connection](ODD-DIGIT.md#a-fixed-connection-over-the-rationals) detect the normalized depth at every good prime. The coefficients are taken in characteristic zero. The formula works at supersingular primes as well, where it is important to use the square of Frobenius and keep the binomial normalization.

The argument uses a logarithm of a rational function whose norm under an isogeny is explicit. Its Taylor coefficients can have denominators. We control them by repeatedly taking the trace of the factor multiplying the logarithm in a residue. At inert primes the first residue needs an extra cancellation in characteristic $p$.

## The coefficient and primitive formulas

Fix $p\ge5$. Use $f=1$ for $p\equiv1\bmod3$ and $f=2$ for $p\equiv2\bmod3$. Write
$$
 B=p^f,\qquad h_r=(B^r-1)/3,\qquad C_r=\binom{2h_r}{h_r},
 \qquad d_r=1+f(r-1)\quad(r\ge1)
$$
with $h_0=0$ and $C_0=1$. Each $h_r$ is even. Put
$$
 U(h)=\frac{[z^{3h}]aW}{\binom{2h}h}
     =\sum_{\substack{1\le k\le h\\ k\ \mathrm{odd}}}
           \frac{\binom{2h}{h-k}}{\binom{2h}h}\frac{2^k-2^{-k}}k .
$$
Here $y_0=\sqrt{1-4z^3}$ with constant term 1,
$a=(1+2z/(1+y_0))/y_0$ and $W=\operatorname{atanh}(3z^3/(2y_0))$. The equality is the [formal substitution](ODD-DIGIT.md#proof-of-2) $z^3=u/(1+u)^2$ for the component in degrees divisible by three. It is an identity over $\mathbf Q$ for every $h\ge0$.

Use $P=(-15/4,183/8)$ on $Y^2=X^3+576$ with logarithm $\ell$ in $dX/(2Y)$ and $k_p=v_p(\ell(P))-1$. For $r\ge1$ define
$$
 L_r=C_r\left(U(h_r)-\frac{U(h_{r-1})}{B}\right).
$$
The result for the [fixed orbit](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) is
$$
 \boxed{\quad \min(d_r,v_p(L_r))=\min(d_r,k_p).\quad} \tag{1}
$$
In particular $L_r$ is integral at $p$, and $L_r\equiv0\bmod p^{d_r}$ exactly when $P$ is locally divisible by $p^{d_r}$. The test uses no Frobenius eigenvalue as a numerical input. For split primes $C_r$ is a unit. At inert primes $v_p(C_r)=r$ and $d_r=2r-1$.

Let $F$ be the [rational map on the threefold quotient](HYPERGEOMETRIC.md#one-series-for-every-depth) induced by the CM lift of residue-cardinality Frobenius. For $t,1-t\in\mathbf Z_p^\times$, define
$$
 \begin{aligned}
 J_r(t)&=\log t+
      \sum_{k=1}^{h_r}(-1)^k
       \frac{\binom{2h_r}{h_r-k}}{C_r}\frac{t^k-t^{-k}}k,\\
 G_r(t)&=C_r\left(J_r(t)-\frac{J_{r-1}(F(t))}{B}\right).
 \end{aligned}
$$
We use the $p$-adic logarithm zero on roots of unity. We will prove
$$
                 \boxed{\quad G_r(t)\in p^{d_r}\mathbf Z_p .\quad} \tag{2}
$$
This applies in particular at a fixed point $F(t)=t$. It also compares the two distinct arguments needed away from fixed points.

### From (2) to (1)

The odd terms give $J_r(-2)-J_r(2)=2U(h_r)$. The [label symmetries](ODD-DIGIT.md#why-only-odd-indices-survive) give $F(2)=2$ and $F(-2)+2=-(F(3)-3)$. Therefore
$$
 L_r\equiv\frac{C_r}{2B}
       \big(J_{r-1}(F(-2))-J_{r-1}(-2)\big)\pmod{p^{d_r}} . \tag{3}
$$
The Laurent binomial expansion gives
$$
           C_j J_j'(t)=\frac1t\left(\frac{(1-t)^2}{t}\right)^{h_j}.
$$
On $-2+p\mathbf Z_p$ this derivative of $C_jJ_j$ is a unit and its Taylor coefficients at $-2$ are integral. Integrating the series over a displacement of valuation $a\ge1$ leaves the linear term unchanged modulo $p^{a+1}$, since $ka-v_p(k)\ge a+1$ for $k\ge2$. The [comparison on the translated mark](HYPERGEOMETRIC.md#why-the-degree-bound-suffices) gives $F(3)-3\equiv18\ell(P)\bmod p^{k_p+2}$, of valuation $1+k_p$. As $v_p(C_r/C_{r-1})=f-1$ by the calculation below, the right side of (3) has valuation $k_p$. This proves (1). If $k_p<d_r$ we also obtain
$$
 L_r\equiv\frac{9 C_r}{2B C_{r-1}}(-9/2)^{h_{r-1}}\ell(P)
                     \pmod{p^{k_p+1}}.
$$

## A rational function with a prescribed norm

Use the good elliptic curve
$$
 E':y^2=1+4s^3,\qquad o=(0,1),\qquad
 x=1/s,\quad \tau=(y-1)/(y+1),\quad \omega=ds/y .
$$
The elliptic origin is the point at infinity, distinct from $o$. The functions satisfy $s^3=\tau/(1-\tau)^2$ and $\omega=s\,d\tau/(3\tau)$. Let $\phi$ be the CM endomorphism lifting $B$-power Frobenius on this model over the unramified completion containing a primitive cube root of unity $\zeta$. Its degree is $B$ and $\phi^*\omega=\pi\omega$ with $v_p(\pi)=1$. In the inert case $\phi=[-p]$ since cubing is bijective on $\mathbf F_p$ and the $p$-power Frobenius has trace zero.

The induced map on $\tau$ is the same $F$ used above. To see this, identify $E'$ over a cubic extension with $y_M^2=x_M^3+9$ by $(x_M,y_M)=(\sqrt[3]{36}\,s,3y)$. The change of the $B$-power Frobenius under this identification is multiplication by a cube root of unity on $x_M$, which disappears on the quotient. Equivalently the two CM scalars lifting Frobenius generate the same prime ideal, by their degree and vanishing differential modulo $p$, and both fix the point $(0,3)$ of order three. Thus their ratio is a cube root of unity. Here $\tau=t_M/(t_M-1)$ for $t_M=(3-y_M)/6$, and $F$ commutes with this permutation of the labels. In particular $F$ reduces to $B$-power Frobenius on the quotient. The lift fixes $o$ by injectivity of reduction on three-torsion.

For a unit $t$ as in (2) set
$$
     f_t(Q)=\frac{t-\tau(Q)}{1-t\tau(Q)},\qquad D(s)=\log f_t(Q)
$$
on the residue disk of $o$, using the branch $y=\sqrt{1+4s^3}$ there. This function $D$ is analytic on $|s|_p<1$ since $f_t$ has unit constant term $t$ and integral coefficients. Its derivative is integral and $D(0)=\log t\in p\mathbf Z_p$.

On the elliptic curve we have the norm identity
$$
                     \operatorname{Norm}_{\phi} f_t=f_{F(t)} . \tag{4}
$$
For generic $t$, the three zeros above $t$ form one orbit under $s\mapsto\zeta s$. Their images under $\phi$ are the three distinct points above $F(t)$, by equivariance and the fact that this is a nonbranch fiber. The poles above $1/t$ give the fiber above $1/F(t)$ by inversion. Pushing forward the divisor proves the identity up to a constant. At the elliptic origin $f_t$ has value $-1$, and the nonzero kernel points pair under negation with reciprocal values. Thus the constant is 1. The identity of rational functions specializes on the disk for the indicated units, including $t=-1$ where common factors cancel.

### Residues on the whole disk

Write $\mathcal R(A)$ for the sum of the residues of $A\omega$ in the disk of $o$ over a completed algebraic closure. We use functions meromorphic with finitely many poles there. The sum is the coefficient of $s^{-1}ds$ in the Laurent expansion on an annulus near the outside of the disk. Indeed subtract the principal parts at the poles. The remaining differential is analytic on the disk, and the expansion outside each pole contributes its residue at degree $-1$.

Write $\mathcal T=\operatorname{Tr}_\phi/B$ for normalized trace on functions, identifying the source and target curves. All preimages of the disk of $o$ lie in that same disk by reduction of $\phi$ to purely inseparable Frobenius. On the generic fiber the isogeny is étale. Summing over local inverses and using $\phi^*\omega=\pi\omega$ gives
$$
 \mathcal R(A\cdot\phi^*H)=\frac B\pi\,\mathcal R((\mathcal TA)H).
 \tag{5}
$$
The same identity permits analytic factors on the disk, since the local residues are computed at just the finitely many poles. In particular the unnormalized trace of $D$ on this disk is $\log f_{F(t)}$ by (4) and additivity of the logarithm, so $\mathcal T D=B^{-1}\log f_{F(t)}$.

At $o$, the expansion of $1/y$ gives $\mathcal R(x^{B^r})=(-1)^{h_r}C_r=C_r$. More generally,
$$
            \mathcal R(x^{B^r}D)= C_r J_r(t). \tag{6}
$$
Indeed substitute $\tau$ using $x^{B^r}\omega=((1-\tau)^2/\tau)^{h_r}d\tau/(3\tau)$. The ramification index three cancels $1/3$ in the residue. Now take the constant term of the Laurent polynomial times
$$
 \log t+\log(1-\tau/t)-\log(1-t\tau)
     =\log t+\sum_{k\ge1}(t^k-t^{-k})\tau^k/k .
$$
Define for this fixed $r\ge1$
$$
 c=\frac{\pi C_r}{B C_{r-1}},\qquad
 R=x^{B^r}-c\,\phi^*(x^{B^{r-1}}).
$$
Equations (4)–(6) give
$$
             \mathcal R(R)=0,\qquad \mathcal R(RD)=G_r(t). \tag{7}
$$
The second term of $R$ can have poles at the other preimages of $o$. It is important to include those residues in (7).

## The normalization and its precision

The quotient coordinate $x$ identifies opposite points. The isogeny induces a degree-$B$ rational map
$$
                 \phi^*x=N(x)/Q(x),\qquad
      N(x)\equiv x^B,\quad Q(x)\equiv1\pmod p ,
$$
with $N$ monic of degree $B$, $N(0)=0$ and $\deg Q<B$. Indeed the quotient map is defined on the good model since $\phi$ commutes with negation, and reduces to $x^B$. Alternatively take primitive integral homogeneous forms of degree $B$ representing it. Their reduction must give $x^B$ at the generic point of the special fiber, by reducing the identity after pullback to $E'$. Thus no common factor can occur after reduction and we can normalize the leading coefficient of $N$. The map fixes $0$ and $\infty$ as $\phi$ fixes the origin and $o$.

In the outer Laurent expansion, $\phi^*x\equiv x^B\bmod p$ coefficientwise by geometric expansion of $1/Q(x)$. This expansion converges on an annulus near $|s|_p=1$ and has integral coefficients. Its negative tail in $s$ tends to zero at least geometrically in the $p$-adic norm. The same holds for fixed positive powers. Raising to $B^{r-1}$ gives
$$
              \phi^*(x^{B^{r-1}})\equiv x^{B^r}\pmod{p^{d_r}} .
$$
For both reduction types we now show
$$
 v_p(C_r)=r(f-1),\qquad c\equiv1\bmod p^{d_r},
                  \qquad R\equiv0\bmod p^{d_r}. \tag{8}
$$
All congruences on outer Laurent series mean coefficientwise divisibility.

**Split.** The digits of $h_r$ in base $p$ are all $(p-1)/3$, so no carry occurs on doubling. This gives the unit assertion by the factorial valuation formula. Taking $\mathcal R$ in the previous congruence gives $C_r\equiv (B/\pi) C_{r-1}\bmod p^{d_r}$ by (5), and both sides are units.

**Inert.** Here we need more precision than taking residues and dividing by $C_r$ would give. Put $M=p^{2r-1}$, $l=(p-2)/3$, $u=(M-2)/3$, and let $A(n)$ be the product of the positive integers through $n$ prime to $p$. We have
$$
 \begin{aligned}
  h_r&=lM+2u+1=pu+(2p-1)/3,& 2h_r&=(2l+1)M+u,\\
  \lfloor h_r/p\rfloor&=u,& \lfloor 2h_r/p\rfloor&=2u+1,\\
  \lfloor u/p\rfloor&=h_{r-1},&
  \lfloor(2u+1)/p\rfloor&=2h_{r-1}.
 \end{aligned}
$$
Removing the factors of $p$ from the factorials twice therefore gives
$$
 \frac{C_r}{p C_{r-1}}=
 \frac{A(2h_r)}{A(h_r)^2}\frac{A(2u+1)}{A(u)^2}
 \equiv-\frac1{A(2u+1)A(u)}\pmod M .
$$
For the congruence, each full block of length $M$ contributes $-1$ modulo $M$, by pairing the units with their inverses. Now $2u+1+u=M-1$, and $u-\lfloor u/p\rfloor$ is odd since $u$ is odd and $h_{r-1}$ even. Reflect the last $u$ factors in $A(M-1)$ under $i\mapsto M-i$ to get $A(2u+1)A(u)\equiv1\bmod M$. Thus $C_r/(p C_{r-1})\equiv-1\bmod M$. Since $\pi=-p$, this proves (8).

## How the trace contracts the exponents

Write $P_a(x)=\mathcal T(x^a)$ for an integer $a\ge1$. This is a polynomial. Indeed if the target coordinate is $x$, the preimage coordinates are the $B$ roots $X$ of $N(X)-xQ(X)$ over the generic point. Each such coordinate gives one point above the chosen elliptic target, the opposite point lying over its negative. Thus $P_a$ is the power sum divided by $B$. When $a\equiv1\bmod3$, every exponent of $P_a$ is $1\bmod3$ by commutation with $s\mapsto\zeta s$.

**Coefficient estimate.** The generating series for the power sums is
$$
 \sum_{a\ge1}P_a(x)\frac{v^a}a
   =-\frac1B\log\big(v^B(N(1/v)-xQ(1/v))\big)
   =-\frac1B\log(1-xv^B+pL(v,x)).
$$
The polynomial $L$ is integral, of degree at most one in $x$. Every monomial $v^i x^j$ in $L$ satisfies $|j-i/B|<1$, since the coefficient of $v^0$ in the argument is exactly 1 and $N(0)=0$. Expand the logarithm first about $1-xv^B$. The term without $L$ contributes $\mathbf1_{B\mid a}x^{a/B}$ to $P_a$. For $k\ge1$, the term with $L^k$ contributes to $x^b$ only if
$$
     |b-a/B|<k,\qquad
     \text{and its coefficient has valuation at least }
                     v_p(a)+k-f-v_p(k). \tag{9}
$$
Indeed the coefficient comes from $a p^k/(Bk)$ up to sign times a coefficient of $L^k/(1-xv^B)^k$. The latter denominator contributes only shifts of exponents by $(B,1)$.

**Iterating the estimate.** For $1\le j\le r$ write
$$
            R_j=\mathcal T^j R,\qquad n_j=B^{r-j}.
$$
Each $R_j$ is a polynomial in $x$ supported on positive exponents $1\bmod3$, since $\mathcal T\phi^*$ is the identity on functions. We claim that for every $m\in3\mathbf Z$ with $n_j+m\ge1$,
$$
             v_p([x^{n_j+m}]R_j)\ \ge\ fr+j+|m|/3. \tag{10}
$$

First treat $m\ne0$. For $j=1$ the second term of $R$ contributes only at the center $n_1$. For the first term use (9) with $a=B^r$. It requires $k>|m|$. For $k\ge3$ and $p\ge5$ we have
$$
                  k-f-v_p(k)\ge k/3 .
$$
Indeed check $3,4$ directly, then use $v_p(k)\le(k-1)/4$. The left side is integral, so for $k>|m|$ it is at least $1+|m|/3$.

For the induction, suppose (10) holds at step $j$ including the center. Consider a transition from $n_j+m$ to $n_{j+1}+m'$ with $m'\ne0$. If $m=0$, the argument just given with $k>|m'|$ applies. Otherwise, for $k\ge3$ we have $|m'|<k+|m|/B$, hence
$$
                         |m|+k\ge3+|m'|.
$$
Indeed for $|m|=3$ this follows from integrality and $B\ge7$, and for $|m|\ge6$ the difference is greater than $|m|(1-1/B)>3$. Thus (9) supplies the increase required in (10). For $k=1,2$, $|m|>B(|m'|-k)$, and $|m'|\ge3$ gives $|m|/3+k-2\ge1+|m'|/3$. The term without $L$ requires $m=Bm'$, which gives the same gain directly.

**Recovering the center at each step.** By (5) and (7), $\mathcal R(R_j)=0$. The central monomial has residue $C_{r-j}$ of valuation $(f-1)(r-j)$. For the other monomials we have
$$
 v_p(\mathcal R(x^{n_j+m}))
  =v_p\binom{2(h_{r-j}+m/3)}{h_{r-j}+m/3}
             \ \ge\ (f-1)(r-j)-|m|/3 . \tag{11}
$$
For split primes this is immediate. At inert primes put $d=m/3$. By the factorial valuation formula the valuation counts the powers $p^i$ at which the least residue of $h_{r-j}+d$ reaches at least $p^i/2$. At each odd $i\le2(r-j)$ the residue of $h_{r-j}$ is $(2p^i-1)/3$. Such a carry survives adding $d$ whenever $p^i>6|d|+2$, since the shifted residue stays between $p^i/2$ and $p^i$. At most $|d|$ odd indices can fail this inequality, as $5^{2|d|+1}>6|d|+2$. This proves (11). Combining the off-center estimate and (11) bounds the sum of those residues by divisibility by $p^{fr+j+(f-1)(r-j)}$. Dividing by the central residue gives (10) at $m=0$, completing the induction.

## Controlling the logarithm denominators

Set $R_0=R$ and $H=D-\phi^*D/B$. We have the finite identity
$$
 G_r(t)=\sum_{j=0}^{r-1}\pi^{-j}\mathcal R(R_j H)
                         +\pi^{-r}\mathcal R(R_r D) \tag{12}
$$
by (5) and (7). There is no limiting interchange. Since $f_t^B\equiv\phi^* f_t\bmod p$ in integral power series, $H=B^{-1}\log(f_t^B/\phi^*f_t)$ has coefficients of valuation at least $1-f$. Thus (10) proves divisibility by $p^{fr+1-f}=p^{d_r}$ for the terms with $1\le j<r$.

At $j=r$ the center is 1. The coefficient paired with $x^{1+m}$ is $[s^m]D/y$. For $m>0$ its valuation is at least $-\lfloor\log_p m\rfloor\ge-m/3$, since $D'$ is integral and $1/y$ integral. The constant coefficient is integral too. Thus (10) gives valuation at least $fr$ after the factor $\pi^{-r}$. For $j=0$, (8) suffices if $f=1$. The remaining case is $j=0$ at inert primes.

### Recovering the lost factor at supersingular reduction

Work with $f=2$, $B=p^2$, $\pi=-p$. Put
$$
       Z=\frac{x^B-\phi^*x}{p},\qquad
       H_0(s)=D(s)-D(s^p)/p .
$$
The Laurent coefficients of $Z$ and the Taylor coefficients of $H_0$ are integral. For the second assertion use $f_t(s)^p\equiv f_t(s^p)\bmod p$, which uses $t\in\mathbf Z_p$. In the following calculations reduce the integral series modulo $p$ in the Laurent field of the residue disk. Negative tails are finite after reduction. Since $dx=-x^2y\,\omega$,
$$
                    dZ\equiv-(x^2y)^B\omega \pmod p. \tag{13}
$$
In fact the first term in $dZ$ has factor $B/p=p$ and the second uses $\phi^*\omega=-p\omega$.

Write $s'=\phi^*s$. Then $s'-s^B\equiv p s^{2B}Z\bmod p^2$ by inversion of $x$. It follows that
$$
 \begin{aligned}
 pH&=pH_0(s)+H_0(s^p)+\frac{D(s^B)-D(s')}{p}\\
    &\equiv H_0(s)^p-D'(s)^B s^{2B}Z \pmod p.
 \end{aligned} \tag{14}
$$
The Taylor comparison of logarithms is legitimate despite their denominators. In the expansion in $s'-s^B$, the terms of order $k\ge2$ have valuation at least $k-v_p(k)\ge2$ by integrality of $D'$. All series here are defined over $\mathbf Q_p$, since $\phi=[-p]$ and $t\in\mathbf Z_p$.

Finally, by (8) and binomial expansion,
$$
 \frac{R}{p^{d_r}}\equiv x^{B^r-B}Z
                +\frac{1-c}{p^{d_r}}x^{B^r}\pmod p . \tag{15}
$$
Indeed $B^{r-1}=p^{d_r-1}$, and the terms of index $k\ge2$ in $(x^B-pZ)^{B^{r-1}}$ have valuation at least $d_r-1+k-v_p(k)\ge d_r+1$.

The product of (14) and (15) times $\omega$ reduces to a sum of $p$th powers times $Z^i\omega$ with $i=0,1,2$. By (13) each such differential is exact in the Laurent field. Replace $\omega$ by $-(x^2y)^{-B}dZ$ and use the primitive $Z^{i+1}/(i+1)$, since $p\ge5$ and derivatives of $p$th powers vanish. An exact Laurent differential has zero residue. Thus
$$
                  \mathcal R\left((R/p^{d_r})(pH)\right)\equiv0\bmod p .
$$
This proves $v_p(\mathcal R(RH))\ge d_r$ and finishes (12), hence (2) and (1).

## Scope

The raw coefficient calculation can involve denominators divisible by $p$. The difference and the factor $C_r$ in (1) are taken before reduction. The residue proof explains the congruence for full coefficients at arbitrary depth. It does not determine the higher layers from the first $p$-curvature matrix alone. The [global estimate](../orbits/FIXED-ORBIT.md#what-remains-to-bound) still asks how much total weight these layers carry at primes entering the orbit together.
