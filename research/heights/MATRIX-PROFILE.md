# Reading rank and contact depth from one matrix

At 163 and 181, reduction loses one row in the same evaluation matrix. Its two local measurements approach the same limit. Their slopes at zero distinguish the two contacts. We show that a **single positive parameter per orbit point** retains enough of this distinction to test the full excess in the [fixed-orbit height problem](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem). Every fixed positive parameter passes a weaker test automatically.

**Source and scope.** OpenAI’s [December 12 release](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026) includes [*Adelic comparison for tensors and Hodge filtrations*, §A1, pp. 5–7](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf). The example $\operatorname{diag}(1,p^a)$ on p. 7 motivates the calculation below. [*The abc conjecture*, §9, Theorem 9.1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) uses the general tensor comparison. Here we derive the matrix case directly and apply it to our elliptic evaluation system. The argument requires neither manuscript’s main theorem. All logarithms are natural.

## An elementary comparison with a sharp height term

Represent a rational matrix of full row rank by a primitive integral matrix $M$ of size $m\times b$, $1\le m\le b$, clearing denominators and dividing by the gcd of its entries. Let $\Delta$ be the positive gcd of its maximal minors, $F$ its Frobenius norm and $\sigma_1,\dots,\sigma_m$ its positive singular values. Write $V$ for the Euclidean norm of the vector of maximal minors. Then $h_\wedge=\log(V/\Delta)$ is the logarithmic height of the row space in Plücker coordinates, with the Euclidean norm at infinity.

For each prime $p$, let $a_{p,j}$ be the valuations of the Smith factors of $M$. Their minimum is zero, and their sum is $v_p(\Delta)$. For $t>0$ put
$$
\begin{aligned}
 G_p(t)&=-\log\left(\frac1m\sum_{j=1}^m p^{-t a_{p,j}}\right),\\
 q&=\frac{t}{1+t/2},\\
 G_\infty(t)&=t\log(F/\sqrt m)
   -(1+t/2)\log\left(\frac1m\sum_{j=1}^m\sigma_j^q\right).
\end{aligned}
$$
These are the local gaps for a tensor with two factors placed one unit apart in the auxiliary plane of §A1. Indeed, the diagonal entries are scalar summands. The direct sum rule uses scale $1$ at finite places and $1+t/2$ at infinity. The reduction to diagonal form uses integral invertible basis changes locally at $p$ and orthogonal changes at infinity. Both preserve the corresponding norms. Adding or discarding zero columns uses mutually inverse maps on the support, each of norm one.

For a rational matrix the same formulas apply after scalar extension to a number field, including a totally imaginary one as in §A1. Use $|p|_v=1/p$ at every $v\mid p$. Smith exponents measured with a uniformizer multiply by the ramification index, which cancels in the absolute value. The weights $[K_v:\mathbf Q_p]/[K:\mathbf Q]$ above $p$ sum to one, as do the corresponding archimedean weights. The result is unchanged through intermediate fields. This checks extension of the same matrix with the same lattices and metrics.

**Project calculation.** For every $t>0$,
$$
 0\le G_\infty(t)+\sum_p G_p(t)
 \le t\left(\log(F/\sqrt m)-\frac{h_\wedge}{m}\right). \tag{1}
$$
The coefficient of $t$ on the right is exact in the limit $t\downarrow0$.

**Proof.** Each finite gap is nonnegative since all entries in its average are at most one. The real gap is $t$ times the log ratio of the quadratic mean to the power mean of order $q<2$, so it too is nonnegative. By the arithmetic–geometric mean inequality,
$$
 \sum_p G_p(t)\le \frac{t}{m}\log\Delta,\qquad
 G_\infty(t)\le t\log(F/\sqrt m)-\frac{t}{m}\log\prod_j\sigma_j.
$$
Only primes dividing $\Delta$ contribute. Cauchy–Binet gives $V^2=\det(MM^{\mathsf T})=\prod_j\sigma_j^2$, proving (1). Each displayed bound has equality of right derivatives at zero by differentiating the finite sums and using $q'(0)=1$.

More precisely, for $J_p=v_p(\Delta)$ and $\rho_p=\operatorname{rank}_{\mathbf F_p}(M\bmod p)$ the two ends of the finite profile satisfy
$$
 mG'_p(0)=J_p\log p,\qquad m\exp(-G_p(\infty))=\rho_p. \tag{2}
$$
Indeed only the zero Smith exponents survive as $t\to\infty$. The determinant and rank are readings of the same function, with no choice of a local basis left in either one.

## The matrix from consecutive evaluations

Take $P=(-15/4,183/8)$ on $E:Y^2=X^3+576$. On $E'=E/\{O,(0,\pm24)\}$ write $Q$ for its image. Set $m=n+1$ and choose $b>m$. Evaluate the complete linear system of $b[O]$ on $E'$ at
$$
 O,\ Q,\ [2]Q,\ \ldots,\ [n]Q .
$$
Use bases of the sections and the individual fibers over $\mathbf Z[1/6]$. These modules are free, by good reduction, positive degree and freeness of finite projective modules over a principal ideal domain. This gives a single rational matrix. The [determinantal ideal formula (1)](RANK-DETERMINANT.md#all-determinantal-ideals) gives full row rank and first Smith exponent zero at each $p\ge5$, so primitive normalization changes no such exponent.

Let $r_p$ be the order of $\bar Q$ at $p\ge5$. At $r_p=n$ only the first and last sections coincide on reduction. The Smith exponents are $n$ zeros and one exponent $e_p=1+k_p$, where $k_p$ is the [extra local division depth of $P$](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Indeed, in the formula for the last Smith factor only the denominator at index $n$ contributes, and $3n\le\#E(\mathbf F_p)\le(\sqrt p+1)^2<3p$ gives $p>n$. At this prime we obtain
$$
 G_p(t)=G_{p,e_p}(t),\qquad
 G_{p,e}(t)=\log\frac{n+1}{n+p^{-te}}. \tag{3}
$$
The comparison $G_{p,1}$ keeps the same reduction and replaces the single positive exponent by one. It is a local reference value. There is no assumption of a second elliptic orbit realizing all the replacements.

For example, take $n=21$ and $b\ge23$. The displayed primes are two members of the first-contact set.

| Prime | Final Smith exponent | $G'_p(0)$ | $G_p(\infty)$ |
| ---: | ---: | ---: | ---: |
| 163 | 1 | $\log(163)/22$ | $\log(22/21)$ |
| 181 | 2 | $2\log(181)/22$ | $\log(22/21)$ |

### Isolating new primes at one positive parameter

We can extract the new contacts from matrix measurements without supplying their ranks in advance. Keep $b>n+1$ and take the first $j$ rows for each $1\le j\le n+1$. Let $G_p^{[j]}$ be their finite profile and put $L_{j,p}=j\exp(-G_p^{[j]}(t))$, with $L_{0,p}=0$. The [Smith factor formula](RANK-DETERMINANT.md#all-determinantal-ideals) gives the same initial list of exponents as rows are added. Thus $L_{j+1,p}-L_{j,p}$ is the single term for the new Smith factor. Its ratio to the preceding term is $p^{-t v_p(B_j)}$, where $B_j$ is the good part of the square root of the denominator of $x([j]Q)$.

It suffices to test $p>n$, $p\ge5$, since every first contact of rank $n$ lies there. Then $v_p(B_j)=e_p\mathbf1_{r_p\mid j}$ for $j\le n$. Möbius inversion gives
$$
 \prod_{j\mid n}
 \left(\frac{L_{j+1,p}-L_{j,p}}{L_{j,p}-L_{j-1,p}}\right)^{\mu(n/j)}
 =\begin{cases}
 p^{-te_p} & r_p=n,\\
 1 & r_p\ne n.
 \end{cases}
$$
This is exact algebra. Numerically, subtracting nearly equal values of $L$ can lose precision. Finding all contributing primes can also require factoring large integers.

## The parameter must follow the height

Use [the orbit triple](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) $a_n/c_n=(1-Y([n]P)/24)/2$ in lowest terms with $c_n>0$, $b_n=c_n-a_n$. Write $H_n=\max(|a_n|,|b_n|,c_n)$ and $h_n=\log H_n$. Define
$$
 E_n=\sum_{r_p=n} k_p\log p,\qquad
 F_n(t)=\frac{n+1}{t h_n}\sum_{r_p=n}
       \big(G_{p,e_p}(t)-G_{p,1}(t)\big)
 \qquad (p\ge5).
$$
For every $n\ge1$, the two choices of scale give
$$
\boxed{\quad
 0\le F_n(t)\le 2n^{-t}\quad (t>0),\qquad
 e^{-1/3}\frac{E_n}{h_n}\le F_n(1/h_n)\le\frac{E_n}{h_n}.
 \quad} \tag{4}
$$
Thus for each fixed $t>0$ the normalized difference goes to zero using just the elementary size bound. At the height-dependent scale, $F_n(1/h_n)\to0$ is **equivalent** to $E_n=o(n^2)$, since $h_n=3\hat h_E(P)n^2+O(1)$.

**Proof.** At a first contact, $p^{3e_p}$ divides one of the three nonzero entries of the primitive triple. The factor three is the local degree of the cubic map. Hence
$$
 e_p\log p\le h_n/3,\qquad
 \sum_{r_p=n}e_p\log p\le \tfrac13\log|a_nb_nc_n|\le h_n .
$$
The contribution of $p$ to $F_n(t)$ is exactly
$$
 \frac1{h_n}\int_{\log p}^{e_p\log p}
         \frac{n+1}{n\exp(tz)+1}\,dz .
$$
The integrand inside the integral lies between $\exp(-tz)$ and $\min(1,2\exp(-tz))$. For fixed $t$ use $p>n$ and the total mass bound. At $t=1/h_n$ every $tz$ in the interval is at most $1/3$. This proves (4).

For a numerical check, [the exact addition law](../../scripts/check_benchmarks.py) gives $h_{21}\approx2155.561332$. At $t=1/h_{21}$ the 181 term contributes $22(G_{181,2}-G_{181,1})\approx0.002403354$ to $F_{21}$. Its contribution to $E_{21}/h_{21}$ is $\log(181)/h_{21}\approx0.002411667$. The 163 term is zero in both differences.

## Why the direct upper bound misses by a quadratic factor

At $t=1/h_n$ the prefactor in $F_n$ is $m=n+1$. Keeping this normalization but dropping the subtraction and the restriction to new primes gives
$$
 m\sum_{p\ge5}G_p(1/h_n)\asymp n^2. \tag{5}
$$
Here $G_p$ is the full matrix measurement. Even the finite sum on the left of (1) thus contains much more than the bounded quantity in (4).

**Proof.** The [good part of the maximal minor gcd](RANK-DETERMINANT.md#matching-the-local-weights) has logarithm $O(m^4)$. The finite arithmetic–geometric mean bound gives the upper estimate in (5). For the lower estimate, take primes of rank $n/2<r\le3n/4$. Since $2r>n$, the first return at index $r$ is the only return through index $n$. Hence the [Smith factor formula](RANK-DETERMINANT.md#all-determinantal-ideals) gives $r$ zero exponents and $m-r$ copies of $e_p$. For $x=e_p\log p/h_n\le h_r/(3h_n)\le1$ at large $n$,
$$
 mG_p(1/h_n)
 =-m\log\left(1-\frac{m-r}{m}(1-e^{-x})\right)
 \ge (m-r)(1-e^{-1})x .
$$
The [first-contact mass estimate](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth) gives $\sum_{r_p=r}e_p\log p\gg r^2$. Thus each such rank contributes $\gg n$ and there are $\gg n$ ranks.

The [local counterfamilies](RANK-DETERMINANT.md#matching-the-local-weights) also illustrate why matching the leading size of the determinants does not settle the excess. A direct proof along this route would have to control the **difference** in (4) for the one global mark. The calculation supplies a test of that estimate. It gives no independent proof of the general tensor theorem, abc or a definition of an absolute shtuka.
