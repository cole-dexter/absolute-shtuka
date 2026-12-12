# Does adding back the trivial character restore positivity?

**Project result for review.** For the [Kummer radical comparison](SPECTRAL-CONTACTS.md#start-with-abc) at $x=3/128$ with levels 11 and 13, the answer is **no**. After adding the trivial character, an explicit test has signed zero sum less than $-20$. The [integer certificate](../../scripts/check_spectral_restoration.py) uses only primes and prime powers below nine million. It proves that some matrix in the [full moment test](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement) fails. No assumption on zero locations or multiplicities is used.

There are also two results as the levels grow.

* At **every fixed radicand**, if one auxiliary prime stays fixed and the other goes to infinity, the proportion of negative directions tends to one at the logarithmically growing matrix sizes specified below.
* If both auxiliary primes grow, the corresponding proportion has an explicit limit. For $x=3/128$ it is between **15.0% and 15.1%**. In fact for any fixed radicand with radical at most 44 only finitely many admissible pairs could pass all the tests.

These conclusions sharpen the [obstruction from fractional orders](SPECTRAL-POLES.md#the-kummer-comparison-itself). Positive fractional weights would be compatible with the matrix test. Here the matrix test itself fails. This concerns our signed construction. It does not disprove ERH for any field or determine the unpublished construction.

## The signed comparison

Take $f\in\mathbf Q^\times$ with nonempty support, for example $f=x(1-x)$. Put $Q=\prod_{v_p(f)\ne0}p$. Take distinct odd primes $\ell,m$ outside the support, neither dividing any nonzero order of $f$. Write $K_j=\mathbf Q(\sqrt[j]{f})$ for $j=1,\ell,m,\ell m$. The fields have degree $j$ since the denominator of the root valuation at a support prime is $j$. Let $V_j$ be the permutation representation on the roots. For $a=\ell,m$ put
$$
 T_a=\frac{V_a-\mathbf1}{a-1},\qquad
 V_*=T_\ell+T_m-T_\ell T_m .
$$
The product is the tensor product. The root sets give $V_\ell V_m=V_{\ell m}$ by Bézout. This $V_*$ is the degree-one comparison obtained by adding $\mathbf1$ to the degree-zero radical formula. Its rational coefficients on the **unnormalized** field spectra, in the above order of the four fields, are
$$
 \left(1-\frac1d,\ \frac1{d\ell},\ \frac1{dm},\ -\frac1{d\ell m}\right),
 \qquad d=(1-1/\ell)(1-1/m).
$$
Use these weights $c_j$ on the [completed entire field functions](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement). The signed orders are $M(\rho)=\sum_j c_j\operatorname{ord}_\rho\Xi_{K_j}$. In $\Re s>1$ use the analytic logs real on $s>1$. By the radical formula and the signatures,
$$
 \mathcal A(s)=\prod_j\Xi_{K_j}(s)^{c_j}
    =Q^{s/2}\Gamma_{\mathbf C}(s)^{1/2} L(s),\qquad
 \Gamma_{\mathbf C}(s)=2(2\pi)^{-s}\Gamma(s),\qquad
 \log L(s)=\sum_{p,k\ge1}\frac{\tau(p^k)}{k p^{ks}}.                      \tag{1}
$$
Here $p$ runs over primes and $\tau(p^k)$ is the trace of the $k$th power of arithmetic Frobenius on inertia invariants of $V_*$, extended linearly. The exponent of $s(s-1)$ is zero since $\sum c_j=0$. Only logarithmic derivatives need continuation.

Put $s(t)=1/2+\sqrt{1+t}$ and
$$
 b_j=(-1)^{j-1}j[t^j]\log\mathcal A(s(t)),\qquad
 H_N=(b_{i+j+1}-b_{i+j+2})_{0\le i,j\le N}.
$$
For any real polynomial $R$ of degree at most $N$ with coefficient vector $r$, the [field product expansion](SPECTRAL-POLES.md#negative-directions-after-a-growing-range-of-positive-tests) gives
$$
 r^{\mathsf T}H_N r
     =\sum_\rho M(\rho)\lambda_\rho(1-\lambda_\rho)R(\lambda_\rho)^2,
 \qquad \lambda_\rho=\frac1{1-(\rho-1/2)^2}.                              \tag{2}
$$
In (2) use one member of each pair $\rho,1-\rho$ and half the central order. The weights are absolutely summable.

## An exact test at 3/128

If every $H_N$ is positive semidefinite, every nonzero signed order away from the center must obey the following rules.

* A nonreal zero on the critical line has $M(\rho)>0$.
* A real zero away from $1/2$ has $M(\rho)<0$.
* At a nonreal zero off the line the signed order must vanish.

Indeed in the first case $0<\lambda_\rho<1$, in the second $\lambda_\rho>1$, and in the third $\lambda_\rho$ is nonreal. A negative real weight or a nonreal node with nonzero weight gives a negative direction by [polynomial interpolation in (2)](SPECTRAL-POLES.md#negative-directions-after-a-growing-range-of-positive-tests). At a nonreal node prescribe a value whose square times the weight is $-1$ and use the conjugate prescription at its conjugate. The only possible accumulation point of the nodes is zero.

Thus for any entire odd $F$ real on the real axis, with $h=F^2$ decaying as $O((1+|\Re z|)^{-2})$ in fixed horizontal strips, positivity implies
$$
             Z(h)=\sum_\rho M(\rho) h((\rho-1/2)/i)\ \ge 0.              \tag{3}
$$
Here use **all** zeros with their signed orders. Indeed $h$ is nonnegative on the real axis, nonpositive on the imaginary axis and zero at 0. The last two conditions matter since (2) alone does not exclude a negative order at a real zero.

### The test function

For $j=0,\ldots,7$ let $g$ be constant on $[j,j+1)$ with respective values
$$
                        1,\ 4,\ 6,\ 8,\ 9,\ 10,\ 8,\ 5 .
$$
Extend by oddness to negative arguments, setting $g(0)=0$ and $g=0$ outside $[-8,8]$. Take
$$
 F(z)=\frac1i\int g(u)e^{izu}\,du,\qquad
 C(v)=\int g(u)g(u-v)\,du .
$$
Then $F$ has the required parity and reality. Integrating on the finitely many constant pieces gives the required decay for $h$. With Fourier kernel $e^{-itv}$ one has $\widehat h(v)=2\pi C(v)$. The autocorrelation is even, linear between consecutive integers, and zero for $|v|\ge16$. Its values $C_0,\ldots,C_{16}$ are
$$
   774,\ 715,\ 580,\ 398,\ 210,\ 26,\ -132,\ -258,\ -338,\
   -377,\ -368,\ -324,\ -250,\ -164,\ -80,\ -25,\ 0 .
$$

With $\gamma$ Euler's constant and $a_k=k+1/2$, the formula to check is
$$
\begin{aligned}
 Z(h)={}&C_0\big(\log(Q/(8\pi))-\gamma\big)
   +\sum_{j=0}^{15}(C_j-C_{j+1})(U_j-U_{j+1})\\
 &-2\sum_{p^k\le e^{16}}
        \frac{\log p}{\sqrt{p^k}}\tau(p^k)C(k\log p),\\
 &\hspace{10mm}U_j=\sum_{k\ge0}\frac{e^{-j a_k}}{a_k^2}.
\end{aligned}                                                         \tag{4}
$$
For the proof use the [completed contour formula](CUBIC-SPECTRUM.md#removing-the-bounded-error) on the logarithmic derivative of (1). The same contour bounds apply by taking common heights avoiding the zeros of these four fixed field functions. Each horizontal integral tends to zero by the $O(|\Re z|^{-2})$ decay of $h$ and the logarithmic derivative bound there. The constant and gamma terms give
$$
  \frac1{2\pi}\int_{\mathbf R} h(t)
        \big(\log(Q/(2\pi))+\Re\psi(1/2+it)\big)\,dt,
        \qquad \psi=\Gamma'/\Gamma .
$$
The Euler terms have factor $-\widehat h(k\log p)/\pi$ times $\tau(p^k)\log p/\sqrt{p^k}$. Use $\psi(1/2)=-\gamma-2\log2$ and
$$
 \Re\psi(1/2+it)-\psi(1/2)
         =\sum_{k\ge0}\int_0^\infty e^{-a_k v}(1-\cos(tv))\,dv.
$$
This is the partial fraction expansion of the digamma function. Tonelli applies since $h(t)\ge0$. Integrating $(C_0-C(v))e^{-a_k v}$ by parts on the linear pieces now gives (4).

### The finite factors and certificate

Here $f=375/16384$, $Q=30$, $\ell=11$, $m=13$. At $2,3,5$ inertia acts by the full group of translations on the two root sets jointly. This follows by adjoining roots of a uniformizer over the maximal unramified extension since each order is prime to 143. The two translation factors have coprime orders, so the augmentation representations and their tensor have no invariant vectors there.

At $p=11,13$ respectively, $f^{p-1}$ modulo $p^2$ is 67 and 105. Hence $(X+f)^p-f$ is Eisenstein and the $p$-root augmentation has no inertia invariants. The other augmentation is unramified. At all other primes outside the support both are unramified.

For $a=11,13$ let $u_a$ be the **unnormalized** augmentation trace at $p^k$, $p\ge7$. It is zero if $p^k\not\equiv1\bmod a$, including $p=a$ here. Otherwise it is $a-1$ if any of
$$
       p\not\equiv1\bmod a,\qquad a\mid k,\qquad
       p\equiv1\bmod a\text{ and } f^{(p-1)/a}\equiv1\bmod p
$$
holds, and $-1$ in the remaining case. Indeed Frobenius acts on root labels by $j\mapsto pj+b$ modulo $a$. A nonidentity multiplier fixes exactly one label. For $p\not\equiv1\bmod a$ a power with identity multiplier is the identity. For $p\equiv1\bmod a$ the translation vanishes exactly when $f$ has an $a$th root in the residue field. Therefore
$$
                    120\,\tau(p^k)=12u_{11}+10u_{13}-u_{11}u_{13}.
$$

Run `python3 scripts/check_spectral_restoration.py`. The [script](../../scripts/check_spectral_restoration.py) proves the first line of (4) is below 231 and the signed prime sum lies strictly between $-252$ and $-251$. Hence $Z(h)<-20$, contradicting (3). This proves a failure at some finite matrix size without specifying the smallest one. If ERH holds for all four fields, this also proves an uncancelled negative order on the line away from the center.

**Error bounds for the certificate.** Arithmetic uses integers at scale $S=10^{18}$ or exact fractions.

* For $n\le9{,}000{,}000$ split $\log n=b\log2+\log(n/2^b)$ with $b=\lfloor\log_2 n\rfloor$. Each log is twice the first 22 terms of the arctanh series at a rational argument in $[0,1/3]$, plus a tail below $1/S$. In scaled units each power loses less than 2 by flooring and multiplying by the exact squared argument at most $1/9$. Each division by an odd integer adds less than 1. The total error is below $4000/S$, always from below. The script checks the cutoff $e^{16}$ between consecutive integers. The elementary bound $e<2.719$ suffices for the sieve limit.
* The autocorrelation has absolute value at most 774 and Lipschitz constant at most 200. For $n=p^k$ use $\lfloor S/\sqrt n\rfloor$ by integer square root and the scaled log divided by $k$ for $\log p$. Since $|\tau|\le1$ here, each summand has error below $2(4001\cdot774+17\cdot200\cdot4000+17\cdot774)/S<10^{-10}$. There are 104249 nonzero traces inside the cutoff.
* The script brackets $\gamma$ between $0.577$ and $0.578$ by harmonic sums and the log bounds. With $3.14<\pi<22/7$ the constant multiplying $C_0$ is below $-0.39$. Use $U_0=\pi^2/2$ with an upper bound since $C_0>C_1$. For $j\ge1$ bracket $e^{-1/2}$ by alternating Taylor sums and form successive powers by flooring. Each power loses at most $6/S$ by the geometric recurrence with ratio below $2/3$. Retain $0\le k<40$ in $U_j$. The discarded tail is below $8(2/3)^{81}$. Including all rounding, each $U_j$ for $j\ge1$ costs less than $10^{-10}$ in absolute error.

## When one or both levels grow

Fix $f$. For a polynomial $R$ put
$$
 d\mu(x)=\frac{dx}{\pi\sqrt{x(1-x)}},\qquad
 \|R\|_*^2=\int_0^1 (1-x)R(x)^2\,d\mu(x).
$$
Changing from the monomial basis to an orthonormal basis for this norm preserves the number of negative eigenvalues by congruence. All operator errors below use this norm.

**Euler estimate.** For $a=\ell,m$ and $p\nmid a$ outside the support, the trace of $T_a$ at $p^k$ vanishes unless $p^k\equiv1\bmod a$ by the affine calculation above. At support primes the three invariant spaces vanish as before. At an auxiliary prime the other factor is unramified, so the same trace vanishing for that other factor holds in the tensor term. All normalized individual traces and tensor traces have absolute value at most one by finite group unitarity.

Write $H_N^{(0)}$ for the form keeping just $Q^{s/2}\Gamma_{\mathbf C}(s)^{1/2}$ in (1). If $L_0=\min(\ell,m)\to\infty$, then for every fixed $0<\eta<1$,
$$
     \|H_N-H_N^{(0)}\|_{\mathrm{op}}=o(1)
        \qquad\left(N\le(1-\eta)\frac{\log L_0}{\log9}\right).           \tag{5}
$$
If $m$ stays fixed and $\ell\to\infty$, the same estimate with $L_0=\ell$ holds on keeping also the log Euler series of $T_m$. Indeed the discarded traces in this case come from $T_\ell-T_\ell T_m$.

For details, on the [ellipse used in the conductor estimate](CONDUCTOR-MOMENTS.md#proof) write $z=(2+\xi+\xi^{-1})/4$, $|\xi|=A>3$. Then
$$
            s(-1/z)=1/2+(\xi-1)/(\xi+1),\qquad
            \Re s\ge\sigma_A=1/2+(A-1)/(A+1)>1.
$$
For each discarded level $a$ the absolute log derivative is bounded up to a fixed factor by
$$
    \sum_{k\ge1}\frac{\log a}{a^{k\sigma_A}}+
    \sum_{j\ge1}\frac{\log(1+ja)}{(1+ja)^{\sigma_A}}
                  \ll_A(\log a)a^{-\sigma_A}.
$$
The first sum includes all possible local corrections at $a$. The chain factor $s'(-1/z)$ is bounded. By the same coefficient extraction as in the linked proof, the error on $R$ is the integral of this discarded $t$-derivative at $-1/z$ against $(1-z)R(z)^2\,dz/(2\pi i z)$. The orthogonal basis
$$
 P_j((2+\xi+\xi^{-1})/4)=\sum_{k=-j}^j \xi^k,\qquad \|P_j\|_*^2=1/2
$$
gives $|R(z)|^2\ll_A A^{2N}\|R\|_*^2$ by Cauchy–Schwarz. Choose $A$ just above 3 with $(1-\eta)\log A/\log3<\sigma_A$. This proves both estimates.

### One fixed level

Let $m$ be fixed and $\ell\to\infty$. If $N\to\infty$ in the range of (5) with $L_0=\ell$, then
$$
                  \frac{\operatorname{index}_- H_N}{N+1}\longrightarrow 1 .
                                                                            \tag{6}
$$
In fact the comparison keeping the $T_m$ Euler series is the matrix of $T_m$ minus a strictly positive scalar form. The normalized completed function for $T_m$ is $(\Xi_{K_m}/\Xi_{\mathbf Q})^{1/(m-1)}$. Its gamma factor is the same, and the difference of log conductors is
$$
        \delta_m=\frac{\log|\operatorname{disc}K_m|}{m-1}-\log Q>0 .
$$
Every support prime contributes its full $\log p$ by tame total ramification. At $m$ inertia acts nontrivially on the roots since their ratios contain $\mu_m$ and the cyclotomic extension ramifies. Thus the permutation conductor there is positive. The missing log conductor contributes $-\delta_m\|R\|_*^2/4$ by the binomial moments of $\mu$.

Fix $0<\varepsilon<1$. Take $J=\lceil\varepsilon N\rceil$ and choose $0<r<1$ with $7r^\varepsilon<1$. Require $R$ to be divisible by $X^J$ and to vanish at all nodes of (2) for $T_m$ with $|\lambda_\rho|\ge r$. There are only finitely many such nodes, independent of $\ell,N$. These are real linear conditions after taking real and imaginary parts. On the remaining nodes
$$
                     |R(\lambda_\rho)|\le 2\cdot7^N r^J\|R\|_* .
$$
Indeed $P_0=1$, $P_1=4X-1$, $P_{j+1}=(4X-2)P_j-P_{j-1}$, so the sum of absolute coefficients of $P_j$ is at most $7^j$ by induction. Expanding $R$ in that basis gives the stated bound by Cauchy–Schwarz and divisibility. Absolute summability in (2) makes the $T_m$ form $o(1)\|R\|_*^2$ on this subspace. The missing conductor term and (5) now give strict negativity there. The dimension is at least $N+1-J-O_{m,f,\varepsilon}(1)$. Letting $\varepsilon$ decrease proves (6).

### Two growing levels

Let $\min(\ell,m)\to\infty$ and $N\to\infty$ in (5). Put
$$
 \begin{aligned}
 Q_c&=8\pi e^\gamma,\qquad 44<Q_c<45,\\
 \Phi_Q(x)&=\log(Q/Q_c)+\sum_{k\ge0}
             \frac{1-x}{a_k(1-x+a_k^2x)},\qquad a_k=k+1/2 .
 \end{aligned}
$$
Then
$$
   \boxed{\displaystyle
   \lim\frac{\operatorname{index}_- H_N}{N+1}
       =\mu\{x\in(0,1):\Phi_Q(x)<0\}.}                                   \tag{7}
$$
The function decreases strictly from $+\infty$ to $\log(Q/Q_c)$. Thus the limit is positive for $Q\le44$. For $Q\ge45$ all matrices in the range (5) are eventually positive definite. The [script](../../scripts/check_spectral_restoration.py) verifies the numerical threshold with rational bounds.

At $Q=30$ set $x=1/(1+u^2)$. The unique crossing is at $0.2404<u_0<0.2414$. Indeed the series becomes $\sum_{k\ge0}u^2/(a_k(a_k^2+u^2))$ with tail from $k=100$ bounded by $u^2/(2\cdot99^2)$. The script uses this bound, the harmonic sum bounds for $\gamma$, and $3.141<\pi<3.142$ by Machin's identity to check the two signs. The limiting proportion $2\arctan(u_0)/\pi$ lies strictly between $0.150$ and $0.151$ by the alternating arctangent series.

To prove (7), put $w=\sqrt{1+t}$. Four times the logarithmic derivative in $t$ of the conductor and gamma factors equals
$$
 \frac{\log(Q/(2\pi))+\psi(1/2+w)}{w}
    =\frac{\log(Q/Q_c)}w+\sum_{k\ge0}\frac1{a_k(a_k+w)}
    =\int_0^1\frac{\Phi_Q(x)}{1+tx}\,d\mu(x).                                \tag{8}
$$
For the last equality substitute $x=1/(1+u^2)$. Each summand uses
$$
    \frac{2}{\pi a}\int_0^\infty
       \frac{u^2\,du}{(u^2+a^2)(u^2+w^2)}=\frac1{a(a+w)}.
$$
At $t=0$ the sum of the integrals is finite, so the identity extends analytically near zero by domination. Extracting coefficients gives
$$
              4r^{\mathsf T}H_N^{(0)}r
                 =\int (1-x)\Phi_Q(x) R(x)^2\,d\mu(x).
$$

For completeness, the eigenvalue distributions of the compressed multiplication operators by $\Phi_Q$ on degrees through $N$ converge to the distribution of $\Phi_Q(x)$ under $\mu$. For a polynomial multiplier $P$ of degree $d$ the infinite matrix in the basis $\sqrt2 P_j$ has bandwidth $d$ by orthogonality. The trace of the $k$th power of the compression differs from that of compressed multiplication by $P^k$ only through the last $kd$ diagonal entries, each bounded in absolute value by a constant depending on $P,k$. With $x=(1+\cos\theta)/2$, the latter diagonal entries at index $j$ are
$$
        \int_0^\pi P(x)^k(1-\cos((2j+1)\theta))\,d\theta/\pi.
$$
They equal $\int P^k\,d\mu$ when $2j+1>kd$. This proves convergence of the normalized traces of all powers and hence convergence against continuous functions on the bounded spectral interval. Uniform polynomial approximation and the min-max principle give the same for continuous bounded multipliers on $[0,1]$.

Finally replace $\Phi_Q$ by $\min(\Phi_Q,B)$, extending continuously at 0. The discarded operator is positive and its trace divided by $N+1$ is at most $2\int(\Phi_Q-B)_+\,d\mu$, by the diagonal formula. This tends to zero by integrability, so the ordered eigenvalues differ by a vanishing mean absolute error as $B\to\infty$, uniformly in $N$. This suffices for bounded Lipschitz tests. There is no mass at zero by strict monotonicity. Using (5) proves (7).

For $Q\le44$ any sequence of distinct admissible pairs has a subsequence with one level fixed or with both levels tending to infinity, after interchanging the levels if necessary. Equations (6) and (7) imply that only finitely many pairs can have all matrices positive semidefinite.

**Actual negative orders for small radicals.** When $Q\le11$ and both levels grow there is at least one negative signed order, even without ERH. At each fixed real $s>1$ the log derivative in (1) tends to $\tfrac12(\log(Q/(2\pi))+\psi(s))$ by the same Euler estimate. This is negative for $s$ sufficiently near 1 since $Q<2\pi e^\gamma$ and $\psi(1)=-\gamma$. But by the paired Hadamard products the real log derivative is $\sum_\rho M(\rho)\Re(1/(s-\rho))$ over all zeros, with strictly positive kernels. This proves the claim.

For $Q=30$ the unconditional conclusion here is matrix failure in the tested example and for all but finitely many pairs. Distinguishing negative orders from failures caused by zeros away from the line remains open in this argument. No estimate on the global height excess follows from these sign tests.
