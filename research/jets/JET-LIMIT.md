# How many Taylor coefficients can detect the radical?

**Result.** In one proposed approach to abc, an additive operator can be chosen separately for each coprime triple. We can calculate the smallest nonzero determinant it can produce. For $3+125=128$, a rule using the first five Taylor coefficients can reach **1,600** if the restriction applies only at evaluation. If the entire output polynomial must use those same five coefficients, the minimum is **16,000**. For sufficiently small fixed $\varepsilon$, infinitely many triples require access to the coefficient of degree $c-1$, even under the weaker restriction.

**Scope.** This is our derivation for an independent [December 9 proposal in the Lean project by chrisjlui27](https://github.com/chrisjlui27/absolute-shtuka-lean/blob/d4c56c8c7ca16f3889adf93574dc9371fd18a322/README.md). The proposal gives a conditional implication to abc. We test the hypotheses, with the extra Taylor restrictions specified below. This construction has no established identification with Alpöge's. The proof here is on paper with [exact computational checks](../../scripts/check_jet_limit.py). It is separate from the [elliptic comparison](../foundations/RECONSTRUCTION.md) and its [height problem](../orbits/DIVISION-DEPTH.md).

## The proposed test

In $R=\mathbf Z[q]$ put
$$
 [n]=1+q+\cdots+q^{n-1},\quad
 T_n=\prod_{p\mid n}\Phi_p(q),\quad U_n=[n]/T_n,\quad
 u_n=U_n(1)=n/\operatorname{rad}(n).
$$
Here $p$ ranges over primes and $\Phi_p=[p]$. Cyclotomic factorization gives $U_n\in R$, monic, including factors such as $\Phi_6$ even though $\Phi_6(1)=1$. Let $a,b>0$ be coprime and set
$$
 A=[a],\quad B=q^a[b],\quad C=[c]=A+B,\qquad c=a+b,\quad N=abc.
$$

The [conditional theorem in the source](https://github.com/chrisjlui27/absolute-shtuka-lean/blob/d4c56c8c7ca16f3889adf93574dc9371fd18a322/QSandbox/QInteger.lean#L244-L259) uses an additive $D:R\to R$. Write $X=D(A)$, $Y=D(B)$, $Z=D(C)=X+Y$. After cancelling the common factors, including $q^a$ on the middle term, its conditions are
$$
 U_a\mid X,\qquad U_b\mid Y,\qquad U_c\mid Z, \tag{1}
$$
$$
 0< |W|\le K a b c^\varepsilon,\qquad W=aY(1)-bX(1). \tag{2}
$$
For a family, $K$ can depend on $\varepsilon$ but must be uniform in the triple. We assume no product rule. Our minimization allows a different map on every triple.

## Exact minima

An integral jet of order $r$ consists of the coefficients of $1,t,\ldots,t^r$ in $f(1+t)$. Put $M=r+1$. There are two distinct requirements one can impose.

* **Polynomial output.** $D(f)$ depends only on this jet.
* **Evaluated output.** Only $D(f)(1)$ must depend on this jet. The divisibilities (1) still hold in $R$.

For $r=0$ both force $W=0$. For $r\ge1$ the attainable values of $W$ subject to (1) are precisely the multiples of the following positive integers
$$
 \boxed{
 H_{\rm pol}=\frac{N}{\displaystyle\prod_{p^e\parallel N,\ p^e\le M}p},
 \qquad
 H_{\rm ev}=\frac{N}{\displaystyle\prod_{p\mid N,\ p\le M}p}.
 } \tag{3}
$$
In the first product $p^e$ is the **full power** dividing $N$. Each eligible prime is counted once.

At $M=c$ both minima equal $N/\operatorname{rad}(N)$. This also gives the unrestricted minimum, since the inputs have degree at most $c-1$ and precomposing any map with Taylor truncation preserves all three outputs. Thus allowing arbitrary triple-dependent additive maps makes (1)–(2) **equivalent** to
$$
 c^{1-\varepsilon}\le K\operatorname{rad}(abc).
$$
This is an exact cost for such a choice of $D$. It supplies no new upper bound.

### Step 1. Which outputs can a jet prescribe?

Put $L=\operatorname{lcm}(1,\ldots,M)$ and $d_n=n/\gcd(n,L)$. For $S=\mathbf Z$ or $R$, the possible pairs $(F(A),F(B))=(x,y)$ for an additive map $F:R\to S$ factoring through the jet are exactly
$$
 d_a\mid x,\qquad d_b\mid y,\qquad d_c\mid x+y. \tag{4}
$$
Indeed the jet coordinates can be assigned arbitrary images in $S$. Their columns, numbered $1\le j\le M$, are
$$
 v_j=\left(\binom a j,\binom c j-\binom a j\right),\qquad v_1=(a,b).
$$
This follows by expanding $[n]\,(1+t)=((1+t)^n-1)/t$. The identity $j\binom n j=n\binom{n-1}{j-1}$ gives $d_n\mid\binom n j$. For the shifted term use
$$
 (v_j)_2=\sum_{i=1}^j\binom a{j-i}\binom b i.
$$
Thus all columns satisfy (4).

The determinant against $v_1$ is
$$
 w_j=a\binom c j-c\binom a j,\qquad w_2=N/2.
$$
By pairwise coprimality, (4) says exactly $d_a d_b d_c\mid ay-bx$. We show $\gcd_j w_j=d_a d_b d_c$. Only primes dividing $N$ need checking by $w_2$. For $p^e\parallel n$ with $n$ one of $a,b,c$, set $s=\min(e,\lfloor\log_p M\rfloor)$. If $s=0$ then $p>M\ge2$ and $w_2$ has valuation $e$. Otherwise take $j=p^s$. Now
$$
 v_p\binom n j=e-s,
$$
since $(n-i)/i$ is a $p$-adic unit for $1\le i<j$. For $n=a$ or $c$, the other summand in $w_j$ has valuation at least $e$. For $n=b$, the $i=j$ term of the shifted formula has valuation $e-s$, and all earlier terms have valuation at least $e-s+1$. Apply $w_j=a(v_j)_2-b(v_j)_1$. This includes $p=2$, for which $s\ge1$.

Bézout now produces any required determinant. Subtract a combination of the columns giving that determinant. The remainder is a multiple of $v_1$ in $S^2$ since $(a,b)$ is primitive. This proves (4).

### Step 2. Integer values and polynomial divisibility

Write $x=X(1)$, $y=Y(1)$, $z=x+y$. In either case the exact restrictions on these integers are
$$
 m_a\mid x,\qquad m_b\mid y,\qquad m_c\mid z,
 \qquad
 m_n=
 \begin{cases}
 d_n u_n &\text{for polynomial output},\\
 \operatorname{lcm}(d_n,u_n)&\text{for evaluated output}.
 \end{cases} \tag{5}
$$
For polynomial output, (4) and (1) force $d_a U_a\mid X$, and likewise for $Y,Z$. Indeed dividing $X/d_a$ by the monic $U_a$ has integral quotient and remainder, and the remainder vanishes over $\mathbf Q$. For evaluated output only the two integer divisibilities are immediate. This explains the difference in (5).

**Lifting the prescribed integers.** Take $P_n=d_n U_n$ for polynomial output and $P_n=U_n$ for evaluated output. The three polynomials $P_a,P_b,P_c$ together generate the unit ideal in $R$. To see this, any two $U_i,U_j$ are comaximal. Choose $h\ge1$ and $k\ge0$ with $ih=1+jk$. Then
$$
 [i]\sum_{v=0}^{h-1} q^{iv}-q[j]\sum_{v=0}^{k-1}q^{jv}=1.
$$
The three integers $d_a d_b,d_b d_c,d_c d_a$ have gcd 1. Multiply each pair's polynomial identity by its corresponding integer product and combine by integer Bézout. This works even when some individual pairs $P_i,P_j$ fail to generate the unit ideal.

Start with $X_0=P_a x/P_a(1)$ and the analogous $Y_0,Z_0$, integral by (5). The defect $X_0+Y_0-Z_0$ equals $(q-1)G$. Write $G=P_a H_a+P_b H_b+P_c H_c$ by the unit ideal identity. Subtract $(q-1)P_aH_a$ and $(q-1)P_bH_b$ from the first two outputs and add $(q-1)P_cH_c$ to the third. This preserves their values at 1 and gives $X+Y=Z$ with all required polynomial factors.

For polynomial output, (4) with $S=R$ now gives $D$. For evaluated output, first apply (4) with $S=\mathbf Z$ to obtain $F$ giving $(x,y)$. Then use
$$
 D(f)=F(f)+([q^0]f)(X-x)+([q^a]f)(Y-y)
$$
where $[q^i]f$ extracts a coefficient in the original variable. The disjoint supports of $A,B$ give exactly $X,Y$. The corrections vanish at 1. This proves sufficiency in (5).

### Step 3. The determinant ideal

By (5), $W=ay-bx=az-cx$ is divisible by $\gcd(n,m_n)$ for each $n=a,b,c$. These factors are pairwise coprime. To prove sharpness consider three allowed pairs
$$
 (m_a m_c,0),\quad (0,m_b m_c),\quad (m_a m_b,-m_a m_b).
$$
Their determinants are $-b m_a m_c$, $a m_b m_c$, $-c m_a m_b$. Each $m_n$ is supported on primes dividing $n$. Hence at every $p\mid n$ the minimum of these three valuations is $\min(v_p(n),v_p(m_n))$, and no other primes divide their gcd. Bézout gives the desired generator $\prod_n\gcd(n,m_n)$.

For $p^e\parallel n$ and $s$ as above, the valuation of $m_n$ is $2e-1-s$ for polynomial output and $\max(e-s,e-1)$ for evaluated output. Taking the minimum with $e$ saves one factor $p$ exactly when $s=e$ in the first case or $s\ge1$ in the second. This proves (3).

## Triples that require the highest coefficient

Fix $0<\varepsilon<1/5.2$. For $k\ge1$ let $c$ be the least prime congruent to 1 modulo $2^k$, and take $a=1$, $b=c-1$. We use the established least-prime bound $c\ll 2^{5.2k}$ from [Xylouris, Theorem 1.1](https://arxiv.org/pdf/0906.2749#page=9). These $c$ tend to infinity. If $M<c$, both products in (3) omit the prime $c$. Either product is therefore at most
$$
 \operatorname{rad}(b)\le 2b/2^k\ll c^{1-1/5.2}.
$$
Yet (2) and (3) require a product at least $c^{1-\varepsilon}/K$. For any fixed $K$ this is impossible for large $k$. With $M=c$ the same triples satisfy (2) with $K=1$ since the radical contains $c$.

This obstruction concerns **Taylor order**. It gives no lower bound on the cost of computing an operator by some other means. The triples used here already satisfy the desired abc bound easily.

## What if we change the ring?

The [source's derivation test](https://github.com/chrisjlui27/absolute-shtuka-lean/blob/d4c56c8c7ca16f3889adf93574dc9371fd18a322/QSandbox/NoGo.lean) raises a question about the integral Habiro ring $\widehat{\mathbf Z[q]}$. An element divisible by $\Phi_{p^2}$ for infinitely many primes must vanish. Indeed its evaluations vanish at primitive roots of those orders, and [Habiro, Theorem 6.3](https://arxiv.org/pdf/math/0209324#page=13) makes this evaluation injective.

There is a direct consequence for any **single** operator on polynomial inputs of the form
$$
 D(f)=\sum_{i=0}^r g_i(q) f^{(i)}(q),\qquad g_i\in\widehat{\mathbf Z[q]}.
$$
Suppose $U_n\mid D([n])$ in the completion for all $n\ge2$, as required by (1) on triples $1+(n-1)=n$. For each prime $p$ fix a primitive $p^2$-th root $\zeta$. At every positive multiple $n$ of $p^2$, $D([n])(\zeta)=0$. Differentiating $(q^n-1)/(q-1)$ and using $\zeta^n=1$ gives a polynomial in $n$. For $r\ge1$ its degree-$r$ coefficient is $g_r(\zeta)\zeta^{-r}/(\zeta-1)$. This coefficient vanishes because there are infinitely many such $n$. Habiro's theorem forces $g_r=0$. Descending in $r$ leaves multiplication by $g_0$, which always gives $W=0$.

This excludes that particular finite differential construction even without the upper bound in (2). Other operators, other coefficient rings and the actual unpublished comparison remain open.

## Worked checks

For $1+3=4$ at $r=1$, $U_4=q^2+1$ and (3) gives $H_{\rm pol}=12$, $H_{\rm ev}=6$. The maps
$$
 D_{\rm pol}(f)=(q^2+1) f'(1),\qquad
 D_{\rm ev}(f)=f'(1)+3(q^2-1)([q]f)
$$
attain these values. Both send 1 to zero. Their values on $q+q^2+q^3$ are respectively $6(q^2+1)$ and $3(q^2+1)$.

For $3+125=128$ the full prime powers are $3,125,128$.

| Coefficients $M$ | Polynomial minimum | Evaluated minimum |
| ---: | ---: | ---: |
| 2 | 48,000 | 24,000 |
| 3 | 16,000 | 8,000 |
| 5 | 16,000 | 1,600 |
| 125 | 3,200 | 1,600 |
| 128 | 1,600 | 1,600 |

Run `python3 scripts/check_jet_limit.py`. It expands the input monomials and checks 52,807 jet lattices over all ordered coprime pairs with $c\le64$ and $2\le M\le c$. It also constructs 28 integral lifts, including both minima in every row of the table. The lift tests use polynomial Euclidean subtraction to obtain the Bézout identities and verify the polynomial equalities and exact divisibilities over $\mathbf Z$.
