# One orbit tests the entire twist

**Project derivation.** On $E:Y^2=X^3+576$ the point $P=(-15/4,183/8)$ above $3/128$ has a rational half $H=(12,48)$ above $-1/2$. In fact
$$
 E(\mathbf Q)=\mathbf ZH\oplus B,\qquad B=\langle T\rangle,\quad T=(0,24).
$$
This lets us strengthen the [fixed-orbit reduction](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem). The following two statements are equivalent. The [two-slot height calculation](../heights/TWO-SLOT-BOUND.md) gives a conditional proof using external modular tensor geometry.

1. $E_n(P)=o(n^2)$ for the excess defined below.
2. For every $\varepsilon>0$ some $K_\varepsilon$ works in $c\le K_\varepsilon \operatorname{rad}(abc)^{1+\varepsilon}$ for **every** coprime positive triple $a+b=c$ with $abc=6u^3$, $u\in\mathbf Z$.

The factor 6 is fixed. We obtain neither an effective constant nor a result for arbitrary twists. The [finite certificates](#finite-certificates) include an exact calculation of the excess at ranks 1–16 and 18 for $P$ and through rank 22 for $H$.

## Changing the mark

At $p\ge5$ write $r_p(U)$ for the order of the reduction of $U$ modulo $B$, and $k_p(U)$ for the largest $j$ with $U\in p^jE(\mathbf Q_p)$. For a nontorsion $U$ put
$$
 M_n(U)=\prod_{r_p(U)=n}p^{1+k_p(U)},\quad W_n(U)=\log M_n(U),\quad
 E_n(U)=\log\frac{M_n(U)}{\operatorname{rad} M_n(U)} .
$$
For $V=[a]U+S$, $a\ge1$, $S\in B$, one has $r_p(V)=r_p(U)/\gcd(r_p(U),a)$ and $k_p(V)=k_p(U)+v_p(a)$ by the [formal logarithm](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Therefore
$$
 E_n(V)=
 \sum_{\substack{d\mid a\\(n,a/d)=1}} E_{nd}(U)
 +\sum_{\substack{p\ge5,\ p\mid a\\ r_p(V)=n}} v_p(a)\log p .
$$
Indeed $r/\gcd(r,a)=n$ exactly for $r=nd$ with the indicated conditions. The second sum is supported on finitely many ranks for fixed $a$. The $o(n^2)$ condition transfers in both directions by nonnegativity, since every $r$ occurs, $r/a\le n\le r$, and there are at most $\tau(a)$ terms in the first sum.

Doubling $H$ gives $P$. In this case we get the coprime factorization
$$
 M_n(P)=M_{2n}(H)
 \begin{cases}
 M_n(H)& n\text{ odd},\\
 1& n\text{ even}.
 \end{cases}
$$
For the odd extra factor, doubling the first contact swaps the labels $T,-T$ and fixes $O$. The $2n$ factor has unchanged labels. The same formula with sums gives $E_n(P)$ from the excesses for $H$.

**Why this covers all triples of the stated type.** The [orbit proof](../orbits/DIVISION-DEPTH.md) applies to $H$ as well, using only nontorsion on this curve. Thus the first assertion gives qualitative abc on all positive multiples of $H$. Negation and translation by $T$ act on $t=(1-Y/24)/2$ by $1-t$ and $1/(1-t)$ respectively, by the chord law. These actions permute the absolute values of the three primitive entries. By the generator calculation below this covers every rational point outside $B$ with the same constant.

For such a point write $t=a/c$ in lowest terms with $c>0$, $b=c-a$. Then $abc=6(-cX/24)^3$, with integer cube parameter since 6 is cube-free. Taking absolute values and putting the largest last gives a positive primitive triple of the required type, even when one entry was negative. Conversely a positive triple with $abc=6u^3$ gives the point $(-24u/c,24(1-2a/c))$ outside $B$. Hence the second assertion also implies the height inequality on the original orbit of $P$ and therefore the first assertion.

## Checking the generator

Here are the details using classical two-descent and canonical heights. Scale by $x=X/4$, $y=Y/8$ to $y^2=x^3+9$. The images of $H,T$ are $h=(3,6)$ and $s=(0,3)$. The torsion injects into the group of order 6 modulo 5 because the reduction kernel is torsion free. There is no rational two-torsion. Thus $s$ accounts for all torsion, and $h$ has infinite order.

Let $\theta^3=3$, $K=\mathbf Q(\theta)$. The descent map to $K^\times/K^{\times2}$ sends $(x,y)$ to $x+\theta^2$ and $O$ to 1. It is a homomorphism since for a nonvertical line through three intersections the product of their images equals the square of the line's value at $-\theta^2$ before passing to square classes. Vertical lines give inverse points with the same class. The kernel is exactly twice the group. Indeed, if $x+\theta^2$ is square, take the three conjugates of its square root, choosing the overall sign to give product $-y$. Write $u,v$ for their sum and second elementary symmetric function. Then $u^2=3x+2v$, $v^2=3x^2-2yu$. Substitution and doubling show $(x+v,-y-uv)$ is a rational half.

Write $x=A/D^2$, $y=C/D^3$ in primitive form. The norm of $A+\theta^2D^2$ is $C^2$. Away from 3 the polynomial of $\theta^2$ has discriminant $-3^7$, so at most one prime over each rational prime can divide this element, with residue degree one, since $\theta^2$ reduces to $-A/D^2$. Above 3 there is just one prime, totally ramified. All ideal valuations are therefore even.

The Minkowski bound is at most $(4/\pi)(6/27)\sqrt{243}<5$ by the discriminant of $\theta$. The prime over 3 is generated by $\theta$. Over 2 the factor degrees are 1 and 2, giving principal primes generated by $\theta-1$ and $2/(\theta-1)$. This proves class number one. Consequently every descent image is represented by a unit of norm $+1$. The unit theorem and signature $(1,1)$ give just two such classes modulo squares. The rank is at most one, hence exactly one.

To check the index, use logarithmic $x$-height $h_x$ and the duplication pair at $x=a/b$ in lowest terms,
$$
 F=a(a^3-72b^3),\qquad G=4b(a^3+9b^3).
$$
A common prime divides 6 by subtraction. The common power of 2 divides 4 since $F$ is odd for odd $a$, and the common power of 3 divides 9 since $3\mid F$ requires $3\mid a$. With $L=\max(|a|,b)$, $\max(|F|,|G|)$ lies between $L^4/2$ and $73L^4$. For the lower bound use $G$ when $|x|\le1$ or $1\le x\le8$, and $F$ otherwise. Iterating and summing the geometric series gives
$$
 h_x(Q)-\tfrac13\log72\le 2\hat h(Q)\le h_x(Q)+\tfrac13\log73.
$$
If $h$ had index at least two modulo torsion, a generator $V$ would satisfy
$$
 h_x(V)\le(\log3+\tfrac13\log73)/4+\tfrac13\log72<\log8 .
$$
Testing $|A|\le7$, $D=1,2$ in $C^2=A^3+9D^6$ leaves just $x=-2,0,3,6$. These are the coordinates of $h+s,s,h,h-s$, respectively. Every nontorsion candidate is already $\pm h$ modulo torsion, proving the claim.

## Finite certificates

Run [the PARI/GP verifier](../../scripts/verify_rank_certificates.gp) from the repository root with the command below. It checks each [viewer row](../../docs/orbit-certificates.js) against the prime count, number of remaining composites and upper bound in thousandths. It also cross-checks the rank by PARI's [algebraic descent](https://pari.math.u-bordeaux.fr/dochtml/html/Elliptic_curves.html#ellrank).

~~~sh
gp -fq scripts/verify_rank_certificates.gp
~~~

The verifier computes the two orbits independently. From each primitive triple it strips all powers of 2, 3 and earlier primes by gcd, then takes exact cube roots to obtain the labelled factors of $M_n$. To split these further it takes gcds with denominators of $x([a+b\zeta]H+jT)$ using the [CM action](../ranks/IDEAL-MASS.md), $j=0,\pm1$, $\zeta$ a primitive cube root of unity. The norm condition $(a^2-ab+b^2)/\gcd(a,b)=m$ selects ideals of additive exponent $m$ by Smith normal form. Only exact coprimality and product checks on the resulting factors enter the certificate.

Divisor searches used PARI/GP, GMP-ECM and [CADO-NFS](https://cado-nfs.gitlabpages.inria.fr/). A search is never used as a proof of primality. The [independent Python verifier](../../scripts/check_rank_certificates.py) needs only the standard library, the [divisor list](../../scripts/verify_cubic_discriminants.gp) and the [certificate data](../../scripts/atlas-primes.json). It reconstructs the factors directly on the orbit of $P$ without a CM split or the half $H$. It checks both the viewer rows and the table below.

~~~sh
python3 scripts/check_rank_certificates.py
~~~

[Primality checks](../../scripts/atlas_primes.py) use trial division through $10^8$ for small candidates and Lucas certificates below $2^{64}$ for the next range. For a larger candidate $N$ each elliptic certificate gives a nonsingular short Weierstrass equation at every prime divisor of $N$ and an affine point $Q$ with $[q]Q=0$, where $q<N$ is proved prime recursively. The chord operations check the invertibility of every denominator modulo $N$ and use only identities valid in each residue field, so $Q$ is nonzero of order $q$ at every prime divisor. If $N$ were composite it would have a prime divisor $p\le\sqrt N$. Hasse's bound gives $q\le(\sqrt p+1)^2\le(N^{1/4}+1)^2$, contradicted by the verified lower bound $q>(\lfloor N^{1/4}\rfloor+2)^2$. GP is needed to regenerate these certificates, not to check them.

GP proves primality of each reported prime, including all supplied divisor hints. It verifies each residual $C_i$ is composite and not a perfect power, and excludes all prime factors up to $10^8$ by gcd with products of primes. Each residual therefore has at least two distinct prime divisors above $10^8$. For $D$ the product of proved distinct primes at rank $n$, $q$ the number of pairwise coprime residuals, and $M=M_n(P)$, the exact bounds are
$$
 \frac{M}{D\prod_i C_i}\le \exp E_n(P)\le \frac{M}{D\,10^{16q}}.
$$
The last column uses $R_n=6\prod_{d\mid n}\operatorname{rad} M_d(P)$ and $H_n$ the largest absolute entry of the triple. All roundings use integer powers.

| Rank of $P$ | Proved primes | Residual decimal lengths | Upper bound on $E_n/W_n$ | Lower bound on $\log R_n/\log H_n$ |
|---:|---:|---|---:|---:|
| 1 | 1 | none | 0 | 0.700 |
| 2 | 4 | none | 0 | 0.921 |
| 3 | 7 | none | 0 | 0.960 |
| 4 | 6 | none | 0 | 0.972 |
| 5 | 10 | none | 0 | 0.976 |
| 6 | 8 | none | 0 | 0.970 |
| 7 | 23 | none | 0 | 0.993 |
| 8 | 10 | none | 0 | 0.990 |
| 9 | 20 | none | 0 | 0.992 |
| 10 | 14 | none | 0 | 0.993 |
| 11 | 17 | none | 0 | 0.997 |
| 12 | 15 | none | 0 | 0.992 |
| 13 | 32 | none | 0 | 0.997 |
| 14 | 21 | none | 0 | 0.998 |
| 15 | 25 | none | 0 | 0.996 |
| 16 | 13 | none | 0 | 0.997 |
| 17 | 19 | 144 | 0.209 | 0.791 |
| 18 | 17 | none | 0 | 0.996 |
| 19 | 39 | 118, 146 | 0.303 | 0.697 |
| 20 | 10 | 129, 151, 193 | 0.693 | 0.499 |
| 21 | 48 | 144 | 0.160 | 0.859 |

For $H$ the verifier proves $E_{21}(H)=\log181$ and $E_m(H)=0$ at every other $m$ from 1 through 22, as well as at 24, 26, 28, 30, 32 and 36. In particular
$$
 E_{21}(P)=\log181+E_{42}(H).
$$
The residual in the last row belongs to rank 42 for $H$. It could contain further repeated primes. These are unconditional finite bounds. They do not prove either asymptotic statement.
