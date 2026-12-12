# A uniform source of indivisible marks

**Input for the [division test](AFFINE-DIVISION.md).** Consider the varying family
$$
 E_A:\ y^2+y=x^3+Ax,\qquad U=(0,0),\qquad
 \Delta=-64A^3-27,\qquad A\in\mathbf Z,\quad 3\nmid A .
$$
Write $R=\prod_{p^2\mid\Delta}p^{v_p(\Delta)}$ for the entire part carried by repeated primes, including their first factors. Our sufficient condition is
$$
 |A|\ge16,\qquad |A|^9>144^2 R^{16}. \tag{1}
$$
It holds in particular for every such $A$ with squarefree discriminant. It also holds for a set of relative natural density one among integers prime to 3, in either sign. For every $A$ in (1), and separately for $A=-1$, the point $U$ has infinite order and **there is no $V\in E_A(\mathbf Q)$ with $[m]V=U$ for any $m\ge2$**.

This calculation is independent of the Galois image theorem. It supplies a hypothesis that cannot be read off the curve alone. For instance $[5]U$ on exactly the same curve fails it.

## The rational height calculation

For $x(P)=a/b$ in lowest terms with $b>0$ put
$$
 H(P)=\log\max(|a|,\sqrt{|A|}\,b).
$$
Use $H(O)=0$. In projective coordinates the duplication rule is
$$
 (a,b)\longmapsto
 \left(F,G\right)=\left((a^2-Ab^2)^2-2ab^3,\quad
               4a^3b+4Aab^3+b^4\right).
$$
It follows from the chord and tangent formula on $(2y+1)^2=4x^3+4Ax+1$. The following loss bound includes the gcd that must be removed at each step:
$$
 \gcd(F,G)\mid R^2. \tag{2}
$$

If $p\mid b$, then $F$ is a unit there. Otherwise evaluate the Bézout identity for the two affine polynomials at $a/b$. Their resultant is $(64A^3+27)^2$ by the Sylvester determinant. Thus the common valuation is at most $2v_p(\Delta)$. It remains to exclude primes with valuation one. Every bad prime here is at least 5. Write $f(x)=4x^3+4Ax+1$. Modulo $f$ the numerator equals $(3x^2+A)^2$ since their difference is $-2xf$. A common zero would give $f(x)=f'(x)=0\bmod p$. But $f(x)=(2y+1)^2$ and $y$ is integral at this prime, so $f(x)=0\bmod p^2$. The identity
$$
 64A^3+27= (3x^2+A)\big(64A^2-192Ax^2+576x^4\big)
       +27(1-8x^3)(1+8x^3)
$$
can be used with $1-8x^3=f(x)-4x(3x^2+A)$. After substitution the coefficient of $3x^2+A$ vanishes modulo $p$ at the common zero. Thus $p^2\mid\Delta$, a contradiction.

For the real place put $M=\exp H(P)$, $u=a/M$, $v=\sqrt{|A|}b/M$, $\epsilon=\operatorname{sign}(A)$ and $\lambda=|A|^{-3/2}$. Then
$$
 F/M^4=(u^2-\epsilon v^2)^2-2\lambda uv^3,\qquad
 \sqrt{|A|}G/M^4=4uv(u^2+\epsilon v^2)+\lambda v^4.
$$
Their maximum absolute value is at most 9 and at least $1/2$ for $|A|\ge16$. Indeed $\max(|u|,v)=1$. For negative $A$ use the first expression. For positive $A$ use the first if $\min(|u|,v)\le1/3$, otherwise use the second. At $A=-1$ the first expression becomes $u^4+u^2v^2+v^2(u-v)^2$, again at least $1/2$.

Subtract the logarithmic loss in (2), iterate and telescope. The scaled height differs by a bounded amount from the ordinary logarithmic $x$-height on each fixed curve. Therefore $\lim_{k\to\infty}4^{-k}H([2^k]P)=2\hat h(P)$ in the convention for the divisor $[O]$. This proves
$$
 H(P)-\frac{\log 2+2\log R}{3}\le 2\hat h(P)
 \le H(P)+\frac{\log9}{3}. \tag{3}
$$
For $P\ne O$ the height $H(P)$ is at least $\frac12\log|A|$, with equality at $U$. Under (1), four times the resulting lower bound exceeds the upper bound at $U$, as is seen by taking logarithms. This gives positivity and excludes $U=[m]V$ by the quadratic law.

At $A=-1$ we have $R=1$, $x(2U)=1$, $x(4U)=2$. Applying (3) at $4U$ shows $0<2\hat h(U)\le(\log2+(\log9)/3)/16$. If $[m]V=U$ with $m\ge2$, (3) forces $H(V)<\log2$. The only possible $x$ are $0,\pm1$, giving precisely $\pm U,\pm2U,\pm3U$. None works.

## Why this applies to almost every coefficient in the progression

We give the tail argument since a density claim about large square divisors of an arbitrary cubic would require care. Here
$$
 |\Delta|=|(4A+3)(16A^2-12A+9)|.
$$
The factors are coprime when $3\nmid A$. For $p\ge5$ the roots of their product are simple modulo $p$ since the derivative of $64A^3+27$ is $192A^2$. In $|A|\le X$, a prime with square dividing one factor satisfies $p=O(X)$. For any $Y\ge5$ the number of coefficients with some such $p>Y$ is at most
$$
 O\!\left(X\sum_{p>Y}p^{-2}+\pi(O(X))\right)
   =O(X/Y)+o(X).
$$
Indeed at most three classes lift modulo $p^2$. For a fixed finite set of small primes the upper density with any $v_p(\Delta)\ge k$ tends to zero as $k\to\infty$ by the same simple-root argument. First bound the large primes, then these exponents. Outside a set of arbitrarily small upper density, $R$ is bounded by a fixed number. This proves (1) with relative density one. The argument persists on any fixed arithmetic progression of positive density inside $3\nmid A$.

For (1) some $r\ge5$ has $r\parallel\Delta$, since $|\Delta|>R$. Also $r=37$ works for $A=-1$. This simplifies the [large-image argument](../benchmarks/NONCM-IMAGE.md), which also works without a prime of valuation one. The $j$-invariant varies through infinitely many values since $j=1728\cdot64A^3/(64A^3+27)$.

**Scope.** This is a project derivation using classical heights. The criterion is sufficient. Failing (1) says nothing about whether the mark is divisible. It concerns rational divisibility, which is the starting point for the much stronger degree calculation over infinite extensions.

## A counterexample in every disk we tested at 53

Keeping $U=(0,0)$ and $3\nmid A$, a rational half of $U$ exists **exactly** for
$$
 A=4u^4-2u,\qquad u\in\mathbf Z,\qquad u\equiv1\bmod3 .
$$
Indeed the $x$-coordinate of a half satisfies the monic quartic $(x^2-A)^2=2x$, hence is integral and has the form $2u^2$. Choose the sign of $u$ to get $x^2-A=2u$, giving the displayed formula. Modulo 3 the condition $3\nmid A$ is precisely $u\equiv1$. Conversely direct doubling with slope $2u$ gives
$$
 [2]\,(2u^2,4u^3-1)=U.
$$
For example $A=2$ gives $[2]\,(2,3)=U$. All four [restricted Serre conclusions](../benchmarks/NONCM-IMAGE.md) still hold.

This is a stringent test of our earlier [53-adic experiments](../deformation/HIGHER-KS.md). Set $g(u)=4u^4-2u$. We have $g(5)\equiv-1$ and $g'(5)\equiv37\bmod53$. For **every** $m\ge1$ and **any** prescribed $A_0\equiv-1\bmod53$, Hensel lifting gives $g(u)\equiv A_0\bmod53^m$. We can simultaneously require $u\equiv1\bmod3$. Infinitely many resulting coefficients have a rational half. By the density argument above, infinitely many coefficients in the same progression satisfy (1), and for them every half has [degree four even over $B$](AFFINE-DIVISION.md). This works for both branches of the earlier choice between 105204 and 133294.

Thus the whole marked integral equation at 53 can agree through any preassigned finite precision while the global halving behavior differs. The pair of coefficients can depend on the precision. We claim no such equality of the complete 53-adic equations.
