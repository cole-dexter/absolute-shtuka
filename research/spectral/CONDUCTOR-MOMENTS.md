# How many spectral tests can the discriminant alone force?

**Project derivation for review.** In the [ERH criterion](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement), sufficiently large root discriminant forces a growing initial segment of matrices to be **positive definite**, unconditionally. This works also for signed combinations of spectra, including [the combination measuring truncated contacts](SPECTRAL-CONTACTS.md). Thus a long finite sequence of positive matrices could have a different explanation than a proof of ERH.

## A uniform bound

Write $H_N(L)$ for the matrix
$$
 (b_{i+j+1}(L)-b_{i+j+2}(L))_{0\le i,j\le N},\qquad
 b_m(L)=(-1)^{m-1}m[t^m]\log\Xi_L(1/2+\sqrt{1+t}),
$$
where $\Xi_L$ is the completed entire Dedekind function, with poles removed as in the linked criterion. Use real coefficients $a_L$ on any finite list of number fields. Define
$$
 H_N=\sum_L\frac{a_L}{[L:\mathbf Q]}H_N(L),\qquad
 D=\sum_L a_L\frac{\log|\operatorname{disc}L|}{[L:\mathbf Q]},\qquad
 M=\sum_L|a_L|.
$$
Let $d\mu(x)=dx/(\pi\sqrt{x(1-x)})$ on $(0,1)$. For any real polynomial $Q$ of degree at most $N$ with coefficient vector $q$ in ascending order, put $\|Q\|_*^2=\int(1-x)Q(x)^2\,d\mu(x)$. Then with an absolute implied constant,
$$
 \boxed{\quad
 \left|q^{\mathsf T}H_Nq-\frac D4\|Q\|_*^2\right|
       \ll M\sqrt{N+1}\,9^N\|Q\|_*^2 .\quad}                             \tag{1}
$$
No zero-free region beyond absolute convergence is used.

In particular if $D/M\to+\infty$, then for every fixed $0<\delta<1$ all the matrices up to
$$
                     N\le (1-\delta)\frac{\log(D/M)}{\log 9}            \tag{2}
$$
are strictly positive for sufficiently large $D/M$. For a single field this means $D$ is the log root discriminant. We make no claim that the constant $1/\log9$ is optimal.

## Proof

For one field suppress $L$ in the notation. Write $s=1/2+\sqrt{1+t}$, $G(t)=(\log\Xi(s))'$, where the derivative is in $t$. The discriminant term in $G$ is $\log|\operatorname{disc} L|/(4\sqrt{1+t})$. The coefficient in $(1+t)^{-1/2}$ of $(-t)^j$ equals $\binom{2j}j4^{-j}=\int x^j\,d\mu(x)$. Since $G(t)=\sum_{j\ge0}b_{j+1}(-t)^j$, this gives precisely the main term in (1).

Let $G_0$ denote $G$ after subtracting that contribution, divided by $[L:\mathbf Q]$. The quadratic form of this remainder is the integral
$$
 \frac1{2\pi i}\int_{\mathcal E_R}
       (1-z)Q(z)^2 G_0(-1/z)\frac{dz}{z},                               \tag{3}
$$
where $\mathcal E_R$ is the positively oriented ellipse
$$
           z=\frac{2+\xi+\xi^{-1}}4,\qquad |\xi|=R>3 .
$$
Indeed the formula on a sufficiently large circle is coefficient extraction at infinity. In the exterior of this ellipse one has
$$
       w=\sqrt{1-1/z}=\frac{\xi-1}{\xi+1},\qquad
       \Re w=\frac{|\xi|^2-1}{|\xi+1|^2}>\tfrac12 ,
$$
using the root $w\to1$ at infinity and the inverse parameter $|\xi|>R$. Thus $\Re(1/2+w)>1$ and the contour can be deformed as asserted.

Take $R=3+1/(N+1)$, $\xi=R e^{i\theta}$, $-\pi\le\theta\le\pi$. All of $w,1/w,z,1/z,dz/d\theta$ are bounded absolutely. Moreover
$$
 \sigma-1=\Re w-\tfrac12
   =\frac{(R-3)(R+1)+2R(1-\cos\theta)}{2|\xi+1|^2}
   \gg (N+1)^{-1}+\theta^2,\qquad \sigma=\Re s .
$$
In the normalized logarithmic derivative the gamma terms are bounded on this compact region. The terms from $s(s-1)$ are $O(1+1/(\sigma-1))$. By the Euler factors,
$$
 \left|\frac{\zeta_L'}{\zeta_L}(s)\right|
      \le [L:\mathbf Q]\,\frac{-\zeta'}{\zeta}(\sigma)
      \ll [L:\mathbf Q](1+1/(\sigma-1)).
$$
The chain factor is $1/(2w)$. Consequently $\int_{-\pi}^{\pi}|G_0(-1/z)|\,d\theta\ll\sqrt{N+1}$, uniformly even in the field degree.

To bound the polynomial on the ellipse, use the degree-$j$ polynomials
$$
 P_j\left(\frac{2+\xi+\xi^{-1}}4\right)=\sum_{k=-j}^j\xi^k .
$$
They are orthogonal for $\|\cdot\|_*$ and have squared norm $1/2$. On the unit circle they equal $\sin((j+1/2)\theta)/\sin(\theta/2)$, and the measure $(1-x)d\mu$ on $0<\theta<\pi$ becomes $\sin^2(\theta/2)d\theta/\pi$. On $\mathcal E_R$ they have size at most $R^j/(1-1/R)$. Expand $Q$ in this basis and apply Cauchy–Schwarz to get
$$
                 |Q(z)|^2\ll\|Q\|_*^2 R^{2N}\ll \|Q\|_*^2 9^N .
$$
This bounds (3) and summing with the stated weights proves (1). The norm is strictly positive on nonzero polynomials. Dividing the error in (1) by $D$ proves (2).

## Consequences on the orbit

* For the [pure cubic field at rank $n$](CUBIC-SPECTRUM.md), take $a_L=3$ for the cubic and $a_{\mathbf Q}=-1$. This tests the entire quotient with its own completion. Now $M=4$, $D=\log|D_n|$. At all sufficiently large ranks supported on a fixed finite set of primes, and at prime multiples of a fixed rank, $D\gg\log n$ by the cited nondivisibility witnesses. Thus the quotient passes through $(1-\delta)\log\log n/\log9$. This is unconditional. A quadratic lower bound for $D$ would put $(2-\delta)\log n/\log9$ tests in reach. The converse does not follow.
* For [the radical of $x$](SPECTRAL-CONTACTS.md#start-with-abc) give the four normalized spectra the exact coefficients of (1) there, splitting an algebra by its dimension weights. Then $D=R_F(x)$ and $M\le9$ for odd auxiliary primes, independent of their sizes. For $x=t([n]P)$ over $\mathbf Q$, $D\ge\log n$ for all sufficiently large ranks by existence of a prime $p>n$ at first contact. So even this **signed** construction passes the same growing range of tests at every large index. This does not require the stronger conjecture for the first contacts.
* In the same four-term formula take $x$ replaced in the radicand by the [integer $M_n$](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank) itself, using $Z^b-M_n$ instead of $Z^b-x(1-x)$. Choose both primes away from the support and larger than the exponents. The proof there gives $D=\log\operatorname{rad} M_n=W_n-E_n$. Thus the same positivity range holds for the spectrum that counts only new primes. Formula (1) explains exactly which leading scale remains unproved.

For a single field, positivity at *every* size is equivalent to ERH. The estimate above stops at a finite size for each field. Signed combinations are tests of our proposed arithmetic comparison and need not themselves be completed zeta functions.

**Checks.** [The rational arithmetic script](../../scripts/check_logarithmic_mark.py) verifies all 225 inner products through degree 14 from the binomial moments, together with the ellipse and basis identities at rational sample parameters. These checks do not evaluate or assume the positions of zeta zeros.
