# The determinant cost after changing the interpolation basis

**Project deduction for independent review.** The [row-length argument](ROW-COST.md) leaves open how much cancellation is possible among the interpolation rows. On the **full set of columns** in [the spaced-residue proof](SPACED-RESIDUES.md#the-finite-and-real-determinant-estimates), we can bound the largest interpolation minor from below even after dividing out the gcd of all maximal minors. This bound is independent of the rational basis. If the proof charges for that entire interpolation space separately, its normalized gain still cannot exceed $(1+o(1))LJ$.

The bound persists for the combined space after [adding a limited number of rows or deleting columns](#adding-rows-or-deleting-columns). It leaves open a choice of substantially fewer columns tailored to a particular determinant.

## Statement

Use integers $k\ge4$, $1\le s\le q$, with $q$ prime. Write
$$
 m=ks,\qquad D=mq,\qquad K=D+q,\qquad h=D/k=sq,\qquad
 M=\binom{D+k-1}{k}.
$$
Take $v_i\equiv si\bmod m$ for $0\le i<k$, with $|v_i|\le D/2$. For integral $x$ and nonnegative integral $k$-vectors $y$ put
$$
 \mathcal V=\{(x,y): |y|\le K,\ 0\le Dx+v\cdot y<sK\},\quad
 \mathcal S=\mathcal V\cup(\mathcal V+(1,0)),\qquad
 j=x+\lceil K/2\rceil .
$$
Identify a column with $(j,y)$ when convenient. Let $A$ on $\mathcal S$ have all rows
$$
              \binom jr\binom y\nu,\qquad qr+|\nu|<D,
$$
with nonnegative integral indices and the multi-index binomial interpreted componentwise as a product. Write $W$ for their rational span and $n_0$ for their number. They are independent already on $\mathcal V$ by the [interpolation lemma](SPACED-RESIDUES.md#interpolation-lemma).

Let $g(A)$ be the positive gcd of the $n_0$-by-$n_0$ minors. Uniformly in these parameters as $q\to\infty$,
$$
 \boxed{\displaystyle
 \log\frac{\max_{|I|=n_0}|\det A_I|}{g(A)}
       \gg M h\log k .} \tag{1}
$$
Here $I$ selects columns. Changing the rows by an invertible rational matrix multiplies every minor by the same determinant. Clearing denominators and dividing by the new gcd gives the same primitive minors up to sign.

The proof extracts one subspace by a first difference in $j$. The operator has small integer coefficients. Its kernel consists of lower-degree polynomials on the whole $y$ simplex, multiplied by one binomial in $j$. An exact product for the Gram determinant on that simplex gives the lower bound.

## A lattice inequality

For a rational subspace $U\subseteq\mathbf Q^a$ let
$$
 \Lambda_U=U\cap\mathbf Z^a,\qquad
 \ell(U)=\log\operatorname{covol}(\Lambda_U)
$$
in its real span, with the ordinary Euclidean inner product. For independent integral rows $A$ spanning $W$,
$$
 \ell(W)=\tfrac12\log\det(AA^{\mathsf T})-\log g(A).
$$
Indeed Smith normal form identifies the index of the row lattice in $\Lambda_W$ with $g(A)$. By Cauchy–Binet, $\exp(2\ell(W))$ is the sum of the squared primitive minors.

For an integral linear map $T$ of Euclidean operator norm at most $B\ge1$, set $U=W\cap\ker T$. Then
$$
              \ell(W)\ge\ell(U)-(\dim W-\dim U)\log B . \tag{2}
$$
To see this, extend an integral basis of $\Lambda_U$ to one of $\Lambda_W$, possible since the quotient is torsion free. Project the additional basis vectors orthogonally off $U$. Their volume times the covolume of $\Lambda_U$ gives that of $\Lambda_W$. Their images under $T$ are independent integral vectors and hence have volume at least one by Cauchy–Binet. Applying $T$ can multiply the projected volume by at most $B^{\dim W-\dim U}$.

## Extracting a low-degree simplex

Define an integral map from values on $\mathcal S$ to values on $\mathcal V$ by
$$
       (Tf)(j,y)=(j+1)f(j+1,y)-(j+s+1)f(j,y).
$$
Both selections of coordinates have norm at most one. Since $0\le j\le K+sK/D+2$, the map has norm at most $6D$. On a polynomial $P$ of weighted degree $<D$, it acts by $(j+1)\Delta_jP-sP$ with $\Delta_j$ the first forward difference. The difference lowers weighted degree by at least $q$, so the result still has weighted degree $<D$. If $TP$ vanishes on $\mathcal V$, that polynomial is identically zero by interpolation.

In fact the basis $\gamma_r(j)=\binom{j+r}{r}$ diagonalizes this polynomial operator, with eigenvalue $r-s$. Passing from $\binom jr$ to $\gamma_r$ is an integral triangular change with diagonal 1 and respects the weighted degree. Consequently $U=W\cap\ker T$ consists exactly of the values
$$
        \gamma_s(j)P(y),\qquad
        \deg P\le t:=D-h-1 .
$$
For every $|y|\le K$ the interval in $x$ defining $\mathcal V$ has length $sK/D\ge s$. Thus $\mathcal S$ supplies at least $s+1$ consecutive $j$ at that $y$. Applying $\Delta_j^s$ to the displayed function gives $P(y)$, since $\Delta_j^s\gamma_s=1$. This proves that membership in $\Lambda_U$ is **equivalent** to integrality of $P$ on the entire simplex. The converse uses $j\ge0$ and integrality of $\gamma_s(j)$.

Write $Y_{K,t}$ for the space of evaluations of degree $\le t$ on $|y|\le K$. Passing from $P(y)$ to the repeated coordinates $\gamma_s(j)P(y)$ expands lengths in each coordinate direction by a factor at least one, with distinct directions remaining orthogonal. It identifies the two saturated lattices, so
$$
                   \ell(U)\ge\ell(Y_{K,t}). \tag{3}
$$
In particular no denominator for the binomial multiplier has been lost.

## An exact Gram determinant on the simplex

For $n\ge t$ let $G_{n,t}$ be the Gram matrix of $b_\nu(y)=\binom y\nu$, $|\nu|\le t$, on $|y|\le n$ with counting measure. On the sub-simplex $|y|\le t$ the evaluation matrix ordered by increasing degree is triangular with diagonal 1. Hence the rows always form a basis of the saturated lattice, and $\det G_{t,t}=1$. We have
$$
 \boxed{\displaystyle
 \exp(2\ell(Y_{K,t}))=\det G_{K,t}
   =\prod_{n=t+1}^{K}\prod_{i=0}^{t}
     \left(\frac{n+k+i}{n-i}\right)^{\binom{i+k-1}{k-1}} .} \tag{4}
$$

**Proof.** Index the $k$ coordinates here by $1,\dots,k$, and append the slack $y_0=n-|y|$. Use $e_i$ for the coordinate vectors, with $e_0=0$ in the original $k$ coordinates. For $n>t$ send a function on the simplex of size $n-1$ to size $n$ by
$$
            (\mathcal D_n f)(y)=\sum_{i=0}^k y_i f(y-e_i),
$$
omitting zero terms. Its adjoint for counting measure is
$$
            (\mathcal D_n^*g)(z)=\sum_{i=0}^k(z_i+1)g(z+e_i),
             \qquad z_0=n-1-|z|.
$$
The binomial identities give
$$
    \mathcal D_n b_\nu=(n-|\nu|)b_\nu,\qquad
    \mathcal D_n^* b_\nu=(n+k+|\nu|)b_\nu+
                     \sum_{\nu_i>0}\nu_i b_{\nu-e_i}.
$$
For the first equality use $y_i\binom{y_i-1}{\nu_i}=(y_i-\nu_i)\binom{y_i}{\nu_i}$. For the second, the added difference in direction $i$ contributes $(z_i+1)\binom{z_i}{\nu_i-1}=\nu_i\binom{z_i+1}{\nu_i}$. Now
$$
     (n-|\nu|)(G_{n,t})_{\nu,\mu}
                 =\langle b_\nu,\mathcal D_n^* b_\mu\rangle_{n-1}.
$$
Taking determinants gives the indicated ratio between consecutive Gram determinants, since there are $\binom{i+k-1}{k-1}$ indices of degree $i$. Multiplication proves (4).

For our value $t=D-h-1$, retain just the degrees $D-2h\le i<D-h$. Their total multiplicity is
$$
 \binom{D-h+k-1}k-\binom{D-2h+k-1}k\gg M.
$$
Indeed the first term is at least $(1-1/k)^kM$, and the second divided by the first is at most $\exp(-kh/(D-h+k-1))\le e^{-1/2}$. For every retained degree and every $D-h\le n\le K$,
$$
                   \frac{n+k+i}{n-i}\ge\frac{2k-3}{3},
$$
using $K\le D+h$. The log of this lower bound is $\gg\log k$ for $k\ge4$. All omitted terms have positive logarithm. There are at least $h$ values of $n$, giving
$$
                      \ell(Y_{K,t})\gg M h\log k . \tag{5}
$$

## Finishing the exterior estimate

The number of columns is $O(sM)$. Indeed each $y$ supplies at most $s+2$ values of $j$ since $sK/D=s+1/k$. The number of $y$ divided by $M$ is at most
$$
 \frac{\binom{K+k}k}{\binom{D+k-1}k}
      \le\exp((q+1)k/D)=\exp(1/s+1/h).
$$
Thus $n_0=O(sM)$ as well. By (2), (3) and (5),
$$
          \ell(W)\ge \ell(Y_{K,t})-O(sM\log(6D)).
$$
The subtracted term is $o(Mh\log k)$ uniformly, since $h=sq$, $s\le q$ and $\log(6D)\le\log(6k)+2\log q$. Replacing the Euclidean norm of the primitive minors by their maximum costs at most $\tfrac12|\mathcal S|\log 2=O(sM)$ in logarithm by Cauchy–Binet. This proves (1).

## Adding rows or deleting columns

Adjoin $N$ arbitrary rational rows to $A$ and delete any $b$ columns. Write $W'$ for the resulting row space, allowing rank loss. Then
$$
 \boxed{\displaystyle
 \ell(W')\ge\ell(Y_{K,t})-O\big(sM\log(6D)+(N+b)D\big).} \tag{6}
$$
Thus the lower bound $\gg M h\log k$ still holds for the largest primitive minor of a basis of $W'$ if $N+b=o(M\log k/k)$ as $q\to\infty$.

**Proof.** First keep all columns. Let $Z$ contain $W$ with $\dim Z-\dim W\le r$, and put $U'=Z\cap\ker T$. Then $U\subseteq U'$ with $\dim U'-\dim U\le r$. We need to control how much this enlargement can lower the covolume. For this, we can cut out $U$ inside $U'$ by integral equations of bounded size.

On the full kernel of $T$, any vector has the form $f(j,y)=\gamma_s(j)a(y)$ for an arbitrary function $a$ on $|y|\le K$. Indeed the recurrence connects every pair of consecutive $j$ on each such fiber and $\gamma_s(j)$ is nonzero. If $j_y$ denotes the first index there, then $a(y)=(\Delta_j^s f)(j_y,y)$. The function $a$ belongs to $Y_{K,t}$ precisely when
$$
                 (\Delta_y^\nu a)(0)=0\quad(t<|\nu|\le K).
$$
Here $\Delta_y^\nu$ takes the indicated number of forward differences in each coordinate. These values, including the lower degrees, are exactly the coefficients in the full binomial basis on the simplex, by the forward difference identity for a binomial. Each displayed condition on $f$ is an integral linear form of coefficient sum in absolute value at most $2^{K+s}$.

Select $\dim U'-\dim U$ of these forms independent on $U'$, with common kernel $U$ there. Their joint map has norm at most $\sqrt{|\mathcal S|}\,2^{K+s}=\exp(O(D))$ since $|\mathcal S|\le(s+2)2^{K+k}$. Applying (2) to this map and to $T$ gives
$$
   \ell(Z)\ge\ell(U')-O((n_0+r)\log(6D))
       \ge\ell(Y_{K,t})-O(sM\log(6D)+rD).
$$
To include deletion, let $Z$ be the space obtained by adding the $N$ rows and also the $b$ unit vectors of the coordinates to be deleted. Then $r=N+b$ suffices. This space is the orthogonal direct sum of the deleted coordinate space and $W'$ extended by zeros. Their saturated lattices split as well, so $\ell(Z)=\ell(W')$. This proves (6).

For example, consider the full finite-place matrix of [the spaced-residue estimate](SPACED-RESIDUES.md#the-finite-and-real-determinant-estimates) with $N=o(M\log k/k)$ additional rows and no deleted columns. Its rows are independent. The subtractions there show that **every** maximal minor is divisible by $p^{\sum_\beta(D-|\beta|)}$. Applying (6) after dividing out the common gcd gives the simultaneous lower bound
$$
 \log\max_I\left|\det\begin{pmatrix}A\\ C\end{pmatrix}_I\right|
 \ \ge\ \sum_\beta(D-|\beta|)\log p+c M h\log k
$$
for some absolute $c>0$ and large $q$. The first term records divisibility. The second survives even after removing **all** common divisibility.

## What this limits

In the notation of [the row-cost calculation](ROW-COST.md#choosing-the-additional-degrees-freely), take $N$ additional rows indexed by a nonempty subset of $|\beta|<D$ and write $w$ for the mean of $(D-|\beta|)/D$. Suppose one pays separately for the largest primitive interpolation minor on all of $\mathcal S$, or for the corresponding Euclidean exterior norm. This includes using global row lengths after arbitrary changes to an integral basis of the saturated interpolation lattice. Keep the other estimates in [the height argument](ROW-COST.md#consequence-for-the-height-argument).

For this calculation to force a positive lower bound on the height, its gain $DNwG$ must cover at least (1). With $a=kw$, [the degree count](ROW-COST.md#choosing-the-additional-degrees-freely) then gives
$$
          aG\gg \frac{M}{N}\log k
                 \gg \exp\!\left(\frac{a}{1+1/h}\right)\log k .
$$
Thus $G\le L=\log H$ still implies $a\le(1+1/h)(J+O(\log J))$ with $J=\log L$. The normalized gain $aG$ cannot exceed $(1+o(1))LJ$. Here using a saturated basis is compatible with subtracting the finite-place Taylor terms because the original interpolation rows are integral combinations of that basis.

If $k\le L^{C_0}$ for a fixed $C_0$ and one tries $kw/J\to\infty$, the same degree count gives $N=o(M\log k/k)$, so (6) also applies to the combined matrix on all columns. The [earlier bound](ROW-COST.md) concerns original row lengths even on a selected minor. Here we permit cancellation but give no lower bound on every selected minor. In particular, estimating an individual combined determinant, or cancelling a common geometric cost on both sides of a determinant inequality, could give a different outcome. None of these restrictions is an upper bound for the actual logarithmic radical.

## Exact checks

Run `python3 scripts/check_exterior_cost.py`. The [script](../../scripts/check_exterior_cost.py) compares (4) with integral Gram determinants, checks the difference operator and extraction of the $y$ lattice, and computes the gcd by unimodular column operations. It also checks the effect of rescaling a basis row. These small matrices test the exact identities, with some dimensions below the asymptotic range of (1).

| $s,q$ | Lifts $v$ | Columns | Interpolation rank | Kernel rank | Minor gcd | Bits in $\exp(2\ell(W))$ |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| $1,2$ | $(0,1)$ | 74 | 13 | 3 | 1 | 86 |
| $1,3$ | $(-2,1)$ | 139 | 27 | 6 | 1 | 230 |
| $2,2$ | $(0,2)$ | 237 | 70 | 10 | 1 | 601 |
| $2,2$ | $(-4,-2)$ | 231 | 70 | 10 | 1 | 595 |
| $1,2$ | $(3,-2,2)$ | 386 | 80 | 20 | 1 | 644 |
