# A moment test for the first excess layer

**Project derivation.** For primes $p=6n\pm1$ we give two rational sums of length $n$ that test for an extra layer on the [orbit of $3/128$](../orbits/DIVISION-DEPTH.md). The two signs share one of the sums. At $p=12s+5$ the test reduces to asking if $p$ divides the numerator of the $s$th moment of one **positive measure on $[0,9]$**.

This gives nonzero Padé determinants in characteristic zero. There is also a limitation. We can compute the exact $p$-valuation and leading unit of the natural determinant of size $s+1$. Neither calculation needs to know whether that particular moment vanishes modulo $p$. The [global height inequality](../orbits/FIXED-ORBIT.md#what-remains-to-bound) remains open.

## Two short sums

Use $P=(-15/4,183/8)$ on $Y^2=X^3+576$ with logarithm $\ell_{\rm old}$ in $dX/(2Y)$. For $p\ge5$ define
$$
 \delta_p=6\ell_{\rm old}(P)/p\bmod p.
$$
The [first-layer calculation](HYPERGEOMETRIC.md#the-test) gives $\delta_p=B_e(h)$ there, with $p=3h+e$. The event $k_p>0$ is exactly $\delta_p=0$. We start from that calculation at $t=3$. For another choice of parameter see [the odd-index test](ODD-DIGIT.md).

Write $(a)_j=a(a+1)\cdots(a+j-1)$ with $(a)_0=1$. Put
$$
 C_j=\frac{(-12)^j}{(2j+1)\binom{2j}j},\qquad
 D_j=(-3)^j\frac{(5/6)_j}{(4/3)_j},\qquad
 M_n=(-1)^{n+1}\sum_{j=0}^{n-1}
 \left(2C_j-\frac{(-1)^j}{6j+1}+\frac{(-1)^j}{6j+5}\right).
$$
Then
$$
 \boxed{\begin{aligned}
  p=6n+1:\quad \delta_p&\equiv-2M_n,\\
  p=6n-1:\quad \delta_p&\equiv-2\left(M_n-\frac1{6n-1}\right)
                                      +6\sum_{j=0}^{n-1}D_j
 \end{aligned}\pmod p.} \tag{1}
$$
In the second line **cancel the last pole over $\mathbf Q$ before reducing**. Its coefficient in $M_n$ is $+1$. All other denominators are units. In particular the factors $6i+8$ of the denominator product in $D_j$ stop at $6n-4$. At $p=5$ we have $M_1=6/5$, $D_0=1$ and the second line gives $4\bmod5$.

## A binomial recurrence

For $N\ge0$ set
$$
 \begin{aligned}
 w_{N,k}&=(-1)^k\binom{2N}{N+k}\Big/\binom{2N}N,\qquad
 a_N=(-4/3)^N\Big/\binom{2N}N,\\
 R_N&=\sum_{k=1}^N w_{N,k}\frac{3^k-3^{-k}}k,\qquad
 V_N=\sum_{k=1}^N w_{N,k}(3^k-3^{-k}).
 \end{aligned}
$$
We extend $w_{N,k}$ by zero for $|k|>N$. Over the rationals,
$$
       R_N=2\sum_{i=1}^N\frac{a_i}{i},\qquad
       V_N=2a_N\sum_{i=0}^{N-1}\frac1{a_i}. \tag{2}
$$
Indeed the symmetric Laurent polynomial
$$
 W_N(z)=\sum_{k=-N}^N w_{N,k}z^k
        =\frac{(-1)^N(1-z)^{2N}}{z^N\binom{2N}N}
$$
satisfies $W_N(3)=a_N$ and $3W_N'(3)=2Na_N$. Since $w_{N-1,k}=(1-k^2/N^2)w_{N,k}$ for $N\ge1$, we get $R_N-R_{N-1}=3W_N'(3)/N^2$. For the second identity,
$$
 W_N(z)=\frac{N}{2(2N-1)}(2-z-z^{-1})W_{N-1}(z).
$$
Take the difference of the positive and negative powers evaluated at 3. The constant term 1 of $W_{N-1}$ contributes $-(3-3^{-1})$ inside the prefactor. The other powers contribute $(2-3-3^{-1})V_{N-1}$ by symmetry. Hence $V_N=(a_N/a_{N-1})(V_{N-1}+2)$. Both sums begin at zero.

Now fix $p=6n\pm1$ and take $N=2n$, $m=(p-1)/2$. In both cases $N\le m$. With $q_p(3)=(3^{p-1}-1)/p$ the [hypergeometric formula](HYPERGEOMETRIC.md#shortening-to-the-same-length-in-both-cases) gives
$$
 \delta_p\equiv q_p(3)+R_N-
       \begin{cases}0 & p=6n+1,\\ V_N/N & p=6n-1.\end{cases} \tag{3}
$$
Indeed $w_{N,k}=(-N)_k/(N+1)_k$ for $k\ge0$. In the split case this reduces to $(1/3)_k/(2/3)_k$. In the inert case $(1-k/N)w_{N,k}=(1-N)_k/(N+1)_k$ reduces to $(2/3)_k/(4/3)_k$, vanishing at $k=N$. This gives the shorter upper endpoint $h=2n-1$ there.

## The endpoint at half the prime

Put $\epsilon=(-1)^n$. Define the periodic function $\chi$ to be $1$ on $\pm1\bmod12$, $-1$ on $\pm5\bmod12$ and zero otherwise. We claim
$$
 q_p(3)+R_m\equiv -2\epsilon U,\qquad
 U=\sum_{k=1}^{p-1}\frac{\chi(k)}{k}\pmod p. \tag{4}
$$
This also identifies the endpoint with a Pell quotient. Work in $\mathbf Z_{(p)}[\omega]$ with $\omega$ a primitive twelfth root of unity, $u=\omega+\omega^{-1}$, $u^2=3$, and $\alpha=2+u$. Then $\omega^p+\omega^{-p}=\epsilon u$, so $\alpha^p\equiv\alpha^\epsilon\bmod p$. Write
$$
                 \alpha^{p-\epsilon}\equiv1+p U_0 u\pmod{p^2}.
$$
Here $U_0\in\mathbf F_p$ exists because $\alpha$ has norm one in $\mathbf Q(u)$, so the coefficient of 1 in $(\alpha^{p-\epsilon}-1)/p$ vanishes modulo $p$.

Use the polynomial
$$
 L(z)=\sum_{k=1}^{p-1}\frac{z^k}k
       \equiv\frac{1-z^p-(1-z)^p}{p}\pmod p
$$
by the binomial theorem. The expressions $\alpha=(1+\omega)^2/\omega$ and $\alpha^{-1}=-(1-\omega)^2/\omega$ give
$$
 L(-\omega)\equiv-(1+\omega^p)U_0u/2,\qquad
 L(\omega)\equiv(1-\omega^p)U_0u/2 .
$$
For example, $(1+\omega)^{2p}/(1+\omega^p)^2=\alpha^{p-\epsilon}$ and the quotient of the two unsquared factors is $1-p L(-\omega)/(1+\omega^p)$ modulo $p^2$. Their denominators are units since $(1\pm\omega^p)(1\pm\omega^{-p})=2\pm\epsilon u$ has norm one. Subtract the two formulas for $L$ and average under $\omega\mapsto\omega^{-1}$. At odd $k$, $\omega^k+\omega^{-k}=\chi(k)u$, and the even powers cancel. Thus $U_0=U$.

For the other side of (4), $w_{m,k}\equiv1\bmod p$. Put $v=u^p$. Separating the even and odd powers in $L$ gives
$$
       R_m\equiv(1+1/v)L(u)+(1-1/v)L(-u)\pmod p .
$$
Indeed $2u^{2j+1-p}/(2j+1)\equiv-3^{-k}/k$ for $k=m-j$, $0\le j<m$. With $\lambda(x)=(1+x)/(1-x)$, the binomial identity yields
$$
 \begin{aligned}
 pR_m
 &\equiv\frac{(1-v)(1+u)^p-(1+v)(1-u)^p}{v}\\
 &\equiv\frac{1-v^2}{v}
          \left(\frac{\lambda(u)^p}{\lambda(v)}-1\right)\pmod {p^2}.
 \end{aligned}
$$
In the second line the expression in parentheses vanishes modulo $p$, allowing $(1-u)^p$ in the prefactor to be replaced by $1-v$. Now $v\equiv\epsilon u(1+p q_p(3)/2)\bmod p^2$ by squaring and using its reduction. Since $\lambda(u)=-\alpha$,
$$
 \lambda(v)\equiv\lambda(u)^\epsilon
           \left(1+\frac{\epsilon u\,p q_p(3)}{1-3}\right)\pmod{p^2}.
$$
Substitution gives $R_m\equiv-2\epsilon U-q_p(3)$, proving (4).

## Folding back to $n$ terms

For $0\le i\le m$,
$$
  1/a_i\equiv 3^i\binom mi,\qquad
  \sum_{i=0}^m1/a_i\equiv4^m\equiv1\pmod p .
$$
This follows from $m\equiv-1/2\bmod p$. Since $3^m\equiv\epsilon$, we have for $0\le j<m$
$$
 a_{m-j}\equiv\epsilon\frac{(-12)^j}{\binom{2j}j},\qquad
 \frac{a_{m-j}}{m-j}\equiv-2\epsilon C_j.
$$
At split primes $m-N=n$, so (2)–(4) give $\delta_p\equiv -2\epsilon U+4\epsilon\sum_{j<n} C_j$. At inert primes $m-N=n-1$. Using the second identity of (2), we get
$$
 \delta_p\equiv-2\epsilon U+4\epsilon\sum_{j=0}^{n-1} C_j
            -4 C_{n-1}\sum_{j=0}^{n-1}\frac{\binom{2j}j}{(-12)^j}.
$$
Here the last $C_{n-1}$ inside the first sum comes from the constant 1 in $\sum_{i<N}1/a_i\equiv1-\sum_{i=N}^m1/a_i$. The remaining product shortens again. Set $j=n-1-k$ and cancel factorials to obtain
$$
 C_{n-1}\frac{\binom{2j}j}{(-12)^j}
     =\frac{(-3)^k}{2n-1}\frac{(1-n)_k}{(3/2-n)_k}
     \equiv-\frac32 D_k\pmod p
$$
because $n\equiv1/6\bmod p$. Finally $\chi(6j+1)=(-1)^j$ and $\chi(6j+5)=-(-1)^j$. For $p=6n-1$ the term at $6n-1$ is absent from $U$. These identities give (1).

## A positive moment sequence

Restrict now to $p=12s+5$, so $n=2s+1$ is odd. Define the following rational sequence for **all** $s\ge0$, without a primality condition,
$$
 d_s=-M_{2s+1}+\frac1{12s+5}+3\sum_{j=0}^{2s}D_j .
$$
Thus $d_0=2,\ d_1=309021/80080$, and for prime $12s+5$ we have $\delta_p\equiv2d_s$. We prove that $d_s=\int_0^9 y^s\,d\mu(y)$ for one positive measure with infinite support.

Consider three densities on the positive real line, zero outside the indicated intervals,
$$
 \begin{aligned}
 a(x)&=\frac1{3\sqrt{1-x/3}} &&(0<x<3),\\
 b(x)&=\frac{x^{-5/6}-x^{-1/6}}6 &&(0<x<1),\\
 c(x)&=\frac{x^{-1/6}}{3^{5/6}\mathrm B(5/6,1/2)\sqrt{1-x/3}} &&(0<x<3).
 \end{aligned}
$$
Here $\mathrm B(r,t)=\int_0^1 u^{r-1}(1-u)^{t-1}du$. The moments of order $j$ of these three densities are respectively
$$
 2(-1)^j C_j,\qquad \frac1{6j+1}-\frac1{6j+5},\qquad (-1)^jD_j .
$$
For $a$ and $c$ use $x=3u$ and $\mathrm B(r+j,t)/\mathrm B(r,t)=(r)_j/(r+t)_j$. In particular $a$ uses $3^j\mathrm B(1+j,1/2)=2\cdot12^j/((2j+1)\binom{2j}j)$.

The two constants from summing the geometric series cancel exactly,
$$
 \int\frac{a(x)}{1+x}\,dx=\int\frac{b(x)}{1+x}\,dx
                        =\frac{\log(2+\sqrt3)}{\sqrt3}.
$$
In the first integral, $x=3(1-t^2)$ gives $\int_0^1 2\,dt/(4-3t^2)$. In the second, $x=t^6$ gives
$$
 \int_0^1\frac{1-t^2}{1-t^2+t^4}\,dt
  =\left[\frac1{2\sqrt3}\log\frac{1+\sqrt3\,t+t^2}{1-\sqrt3\,t+t^2}\right]_0^1.
$$
Consequently the definition of $M_n$ gives
$$
 M_n=\int x^n\frac{a(x)-b(x)}{1+x}\,dx .
$$
For odd $n=2s+1$, $\sum_{j<n}D_j=\int(1+x^n)c(x)/(1+x)\,dx$. Also $1/(6n-1)=\int_0^1 x^n x^{-7/6}\,dx/6$. Therefore $\mu$ is the pushforward by $x\mapsto x^2$ of
$$
 x\left[\frac{3c(x)-a(x)+b(x)}{1+x}
             +\frac{\mathbf1_{(0,1)}(x)x^{-7/6}}6\right]dx
       +\left(3\int\frac{c(x)}{1+x}\,dx\right)\delta_1 ,
$$
where $\delta_1$ is the unit point mass at 1. All terms are integrable. For $0<x<3$ we have $3c(x)/a(x)=3(3/x)^{1/6}/\mathrm B(5/6,1/2)>1$, since
$$
 \mathrm B(5/6,1/2)=2\int_0^1(1-t^2)^{-1/6}dt
                \le 2\int_0^1(1-t)^{-1/6}dt=12/5 .
$$
This proves the positivity claim.

It follows that every matrix $(d_{r+i+j})_{0\le i,j<L}$, $r\ge0,\ L\ge1$, is positive definite. Its quadratic form is the integral of $y^r$ times the square of a real polynomial, positive for every nonzero polynomial of degree below $L$. In particular the Hankel determinant never vanishes. These are precisely the matrices, with columns reversed, for the denominator coefficients of the $[L-1/L]$ Padé problem for $\sum_{i\ge0}d_{r+i}z^i$. Indeed after setting the denominator's constant term to 1, one sets the coefficients in degrees $L$ through $2L-1$ of the product to zero.

## What the Padé determinant sees at $p$

If $p=12s+5$ is prime, let $H_s=(d_{i+j})_{0\le i,j\le s}$. We have
$$
 \boxed{\quad v_p(\det H_s)=-s,\qquad
        p^s\det H_s\equiv2(-1)^{s(s+1)/2}\pmod p.\quad} \tag{5}
$$
The crucial range for this size is
$$
 p d_i\equiv
 \begin{cases}
  0 &0\le i\le s,\\
 -1 &s<i\le 2s
 \end{cases}\pmod p.
$$
Indeed all the sums used here have $0\le j\le4s$. The denominators of $C_j$ involve only primes up to $2j+1\le8s+1<p$. In $D_j$ the denominator factors $6r+8$ have $0\le r<j$, so they are even and at most $24s+2<2p$. The harmonic denominators $6j+1,6j+5$ are at most $24s+5<2p$, with exactly one candidate $6j+5=p$ at $j=2s$. It has coefficient $-1$ in $-M_{2i+1}$ whenever $i\ge s$. At $i=s$ the explicit correction cancels it. For $s<i\le2s$ the correction $1/(12i+5)$ is integral at $p$.

Thus $pH_s$ has first row and first column zero modulo $p$. The remaining $s$ by $s$ block has zeros before its antidiagonal and $-1$ on it, giving determinant $(-1)^{s(s+1)/2}$ modulo $p$. Expand $\det(pH_s)$ modulo $p^2$. Any term missing the upper left corner contains two factors divisible by $p$. The corner itself is $pd_0=2p$, proving (5). At $p=5$ the block is empty, with determinant 1, and $H_0=(2)$.

For $s>0$, (5) uses only integrality of $d_s$ at $p$. Neither the valuation nor this leading unit distinguishes the case $d_s\equiv0\bmod p$. Other minors, further digits and different choices of kernel remain possible. This calculation gives no estimate on the number of nonzero first digits.

### Moving the starting index

There is a family of shifted determinants with an equally explicit answer. For $0\le r\le s$ put $L=s-r$ and $G_r=(d_{r+i+j})_{0\le i,j\le L}$. The same block argument gives
$$
          p^L\det G_r\equiv(-1)^{L(L+1)/2}d_r\bmod p. \tag{6}
$$
Indeed the antidiagonal of the lower block of $pG_r$ now has $i+j=L+1$ and the corner equals $pd_r$. Only at the final size one does the right hand side use $d_s$ itself.

**Uniform consequence.** For large $X$ and $0\le R\le(X-5)/12$, at most $O((R+1)^2/\log X)$ primes $X<p\le2X$ of this form can have $v_p(\det G_r)>-(s-r)$ at **any** integer shift $0\le r\le R$. In particular for $R=o(\sqrt X)$ this occurs at a vanishing fraction of the primes in this progression, by the prime number theorem for modulus 12. For every sufficiently large such prime and every $r\le c\log p$ with sufficiently small absolute $c>0$ equality holds.

To see this let $\mathcal L(k)=\operatorname{lcm}(1,\dots,k)$. In lowest terms the denominator of $d_r$ divides
$$
                        2^{4r}\mathcal L(12r+5).
$$
The harmonic terms are immediate, and $C_j=(-12)^j\int_0^1(t(1-t))^j\,dt$ has denominator dividing $\mathcal L(2j+1)$ by expansion. For $D_j$ with $j\le2r$, at each prime power $\ell^a$ with $\ell\ge5$ the counts of factors divisible by it in $6i+5$ and $6i+8$ for $0\le i<j$ differ by at most one. Each is the count of one residue class. Only powers up to $6j+2$ matter. No denominator factor contains 3. At 2, extract a 2 from each $6i+8$ and count multiples of $2^a$ among $3i+4$ by $j/2^a+1$ for $2^a\le3j+1$. This costs at most $2j+\lfloor\log_2(3j+1)\rfloor$ in total valuation.

By positivity and support, $0<d_r\le2\cdot9^r$. Chebyshev's estimate $\log\mathcal L(k)=O(k)$ now gives $\log\operatorname{numerator}(d_r)=O(r+1)$. Every exceptional prime in (6) divides one of these nonzero numerators. Summing their logarithms proves the count, and comparing a single numerator with $p$ gives the last assertion. This controls a family of determinants close to the original size. It leaves the critical shift $r=s$ outside the useful range.

## Independent checks

Run [the Python check](../../scripts/check_moment_test.py) with `python3 scripts/check_moment_test.py`. It computes the sequences over $\mathbf Q$ and checks the Pell quotient by powering $2+\sqrt3$ modulo $p^2$. It compares (1) at all 301 primes from 5 through 2000 with elliptic addition at $H+T=(-2,-1)$ on the rescaled curve $y^2=x^3+9$, where $H=(3,6)$ and $T=(0,3)$. The logarithm of this point equals $\ell_{\rm old}(P)$. If its reduction has order $r$, the walk stops at the negative point modulo $p$, at step $r-1$. Since $dy/\eta=12$ there for $\eta=dx/(2y)$, the ordinate $y_{r-1}$ gives $\delta_p=(y_{r-1}-1)/(2rp)\bmod p$. The only zero in this range is 181.

For all 77 primes $12s+5$ in the same window the script checks the full pole range through $2s$. It computes (5) and (6) by rational elimination for $s\le10$ in this sample, checks the denominator bound and checks positive leading minors through size eight at shifts zero through three. These finite checks complement the proofs above.
