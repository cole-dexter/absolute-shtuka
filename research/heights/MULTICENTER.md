# Reading contact depth from several centers

**Our derivation for review.** Two equal lists of derivatives suffice. One integer, the largest Smith factor, detects every depth layer with an exact cutoff. Its excess over a fixed threshold measures the entire repeated part with a total logarithmic error less than $\log 2$, uniformly in the number of derivatives. Using two unequal lists removes even this error. We also compute all factors for an equidistant cluster in large characteristic and the first two layers for a consecutive orbit in every characteristic $p\ge5$.

These results concern the [frame-compatible derivatives](../jets/STEPANOV-JETS.md) on our elliptic curve. We have no evidence identifying these particular cutoffs with Alpöge's construction. The height estimate required of the factors remains open.

## The integral matrix

Use $E:Y^2=X^3+576$, $P=(-15/4,183/8)$ and the image $Q$ of $P$ on the quotient by $\{O,(0,\pm24)\}$. At $p\ge5$ let $r_p$ be the order of $\bar Q$, and $m_p=1+k_p$ the depth at the first contact. The [intersection length](RANK-DETERMINANT.md#all-determinantal-ideals) for $O,[d]Q$ is
$$
 e=e_p(d)=v_p(B_d)=\mathbf1_{r_p\mid d}(m_p+v_p(d)),\qquad d\ge1.
$$
Here $3r_p\le\#E(\mathbf F_p)\le(\sqrt p+1)^2<3p$, so $r_p<p$. We use the [fixed-orbit weights](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank)
$$
 W_n=\sum_{r_p=n}m_p\log p,\qquad E_n=\sum_{r_p=n}(m_p-1)\log p,
 \qquad G_n=\sum_{r_p=n,\ m_p=1}\log p .
$$
In particular $E_n\le W_n-G_n\le 2E_n$.

At finitely many distinct sections take consecutive orders $0\le i<s_v$ at section $v$, in a complete linear system of degree $>\sum_v s_v$. Set $b=p$ for $p\equiv1\bmod 3$ and $b=p^2$ otherwise. Write
$$
 S(i)=\sum_{j\ge1}\lfloor i/b^j\rfloor,\qquad T(s)=\sum_{0\le i<s}S(i).
$$
By [the dual lattice formula (5)](../jets/STEPANOV-JETS.md#a-definition-without-choosing-derivative-rows), the normalized rows are equivalent by integral invertible operations to $p^{S(i)}$ times Taylor coefficients. Changes of parameter and line bundle frame preserve this lattice.

Restriction to the sum of the thickened sections is onto. The residual line bundle has positive degree and hence vanishing $H^1$ on the special fiber, which gives the integral statement by cohomology and base change. Separate the residue disks. Within one disk take a common parameter $z$ with section values $a_v\in p\mathbf Z_p$. By division by the distinguished polynomial $\prod_v(z-a_v)^{s_v}$ the restriction has the monomial basis through degree $\sum_v s_v-1$ for that disk. Thus the matrix there is
$$
 M_{(v,i),j}=p^{S(i)}\binom ji a_v^{j-i}\quad (j\ge i), \qquad
 M_{(v,i),j}=0\quad (j<i). \tag{1}
$$
We use the ordered Smith exponents $\lambda_i$ of this map, including zeros. Their sum $J$ is the determinant length. Write $L_H=\sum_i\min(H,\lambda_i)$ for the cokernel length modulo $p^H$, and $x_+=\max(x,0)$.

## The largest factor alone

Give $O$ and $[d]Q$ each $s\ge1$ rows. Put $\Lambda=\max_i\lambda_i$, $L=2s-1$ and $c_s=\binom{2s-2}{s-1}$. Then
$$
 \boxed{\begin{aligned}
 e=0&\quad\Longrightarrow\quad \Lambda=S(s-1),\\
 e>0&\quad\Longrightarrow\quad Le-v_p(c_s)\le\Lambda\le Le.
 \end{aligned}} \tag{2}
$$
Consequently for every integer $k\ge0$ we have the **exact** band
$$
 H_0=\lfloor(s-1)/2\rfloor,\qquad H_k=kL\ (k\ge1),\qquad
 \boxed{\frac{\min(s,(\Lambda-H_k)_+)}s=\mathbf1_{e>k}.} \tag{3}
$$
The difference of the first two bands isolates simple contacts. Also $\lceil(\Lambda-L)_+/L\rceil=(e-1)_+$. The bounds follow from $S(s-1)\le(s-1)/(b-1)$ and $v_p(c_s)\le v_p((2s-2)!)\le(s-1)/2$.

**Proof of (2).** Disjoint disks give the first line immediately. For later use let the first center have $a\ge s$ rows. In a shared disk write the centers as $0,t$ with $v_p(t)=e$. The first $a$ pivots $p^{S(j)}$ at zero eliminate the other entries in their columns integrally. Indeed
$$
 S(j)-S(i)\le S(j-i)+v_p\binom ji\le (j-i)e+v_p\binom ji
$$
by superadditivity of $v_p(i!)-S(i)$. Change the remaining column polynomials to $z^a(z-t)^j$, $0\le j<s$. The residual block in $x=z-t$ is
$$
 R=\operatorname{diag}(p^{S(i)})_{i<s}\cdot
       \big[\text{multiplication by }(x+t)^a\text{ on }\mathbf Z_p[x]/x^s\big].
$$
Its largest exponent is the least $h$ for which $p^h R^{-1}$ is integral. Expanding $(x+t)^{-a}$, that exponent is exactly
$$
 \max_{0\le j\le i<s}
 \left\{(a+i-j)e+S(j)-v_p\binom{a+i-j-1}{i-j}\right\}. \tag{4}
$$
The maximum is at most $(a+s-1)e$ since $S(j)\le j$. Taking $a=s,i=s-1,j=0$ gives the claimed lower bound, and the first block has exponents at most $S(s-1)$. This proves (2).

### A global estimate with a bounded error

Sum over $p\ge5$ and retain only the excess of the largest factor. For the evaluation map over $\mathbf Z[1/6]$ write $Z=\prod_{p\ge5}p^{\Lambda_p(d,s)}$ for its largest Smith factor, choosing the positive representative prime to 6. Indeed the line bundle of any sufficiently large multiple of $O$ and the integral derivative lattices above give such a map, and Smith factors localize. Define
$$
 F(d,s)=\frac1L\sum_p (\Lambda_p(d,s)-L)_+\log p
   =\frac1L\log\frac{Z}{\gcd(Z,(\operatorname{rad} Z)^L)} .
$$
Only the primes with $p^2\mid B_d$ can contribute. Summing (2) gives
$$
 \boxed{0\le \sum_{r\mid d}E_r+
      \sum_{r_p\mid d}v_p(d)\log p-F(d,s)
      \le\frac{\log c_s}{2s-1}<\log 2.} \tag{5}
$$
Indeed the first two sums together equal $\sum_p(e_p(d)-1)_+\log p$. The return term lies between zero and $\log d$. For **any** choice of positive integers $s_d$, the estimate $F(d,s_d)=o(d^2)$ is equivalent to $E_n=o(n^2)$. For the forward direction keep just $r=d$ in (5). For the reverse direction use $\sum_{r\mid d}r^2\le\zeta(2)d^2$ and separate finitely many small $r$.

One can even work at exact rank with zero error. Fix $n\ge8$ and $s=n$. At $r_p=n$ we have $p\ge 2n$ by Hasse, since $p\le 2n-1$ would imply $n\le2\sqrt{2n-1}$. Only use primes $p\ge2n$ in every divisor term. Then $v_p(c_s)=v_p(d)=0$ for $d\mid n$. Möbius inversion gives
$$
 E_n=\frac1{2n-1}\sum_{d\mid n}\mu(n/d)
        \sum_{p\ge2n}(\Lambda_p(d,n)-(2n-1))_+\log p .
$$
For all $n,s$ we may instead take $p>n$ and use (3) in the same inversion, giving $\sum_{r_p=n,\ m_p>k}\log p$ for each $k$. At $s=1$ we already have $Z=B_d$. The point of (5) is uniformity as the lists grow. The radical in $F$ shows why an upper bound on the size of $Z$ alone can still miss the desired saving.

## Positive tails for unequal lists

There is an alternative using ordinary cokernel lengths. Take $a=\ell s$ rows at zero and $s$ at $[d]Q$, with integer $\ell\ge4$. Put $H=(\ell+2)s$ and $U_{\ell,p}=J-L_H$. Then
$$
 U_{\ell,p}=
 \begin{cases}
 0 & e\le1,\\
 \ell s^2(e-1)-2s^2+T(s) & e\ge2 .
 \end{cases} \tag{6}
$$
The separate single-center factors lie below $H$. For $e>0$ every residual exponent lies between $(a-s+1)e$ and $(a+s-1)e$, by the entries of $R$ and (4). Thus all $s$ lie below $H$ for $e=1$ and above it for $e\ge2$. Their sum is $ase+T(s)$ by the triangular determinant. This proves (6), including for $s$ well above $p^2$.

It follows that
$$
 \boxed{\frac{U_{5,p}-U_{4,p}}{s^2}=(e-1)_+},\qquad
 (1-2/\ell)(e-1)_+\le\frac{U_{\ell,p}}{\ell s^2}\le(e-1)_+ .
$$
Here $T(s)\le\binom s2/(b-1)$. In (5) replacing $F$ by the logarithmically weighted difference of the two normalized tails removes the entire binomial error. A single positive tail divided by $\ell s^2$ still gives the same small-$o$ criterion.

## All factors for an equidistant cluster

Consider $C\ge2$ centers in one disk with equal pairwise depth $e\ge1$ and equal lengths $s$. If $p\ge Cs$, their Smith exponents are
$$
 \boxed{\underbrace{0,\ldots,0}_{s},\qquad
 ej\quad(1\le j<Cs,\ C\nmid j).} \tag{7}
$$
For consecutive orbit sections $O,Q,\ldots,[m-1]Q$ split into residue classes of indices modulo $r_p$. Each class of size $C$ satisfying $p\ge Cs$ has the required depths $m_p$, since its nonzero differences of indices are $r_p u$ with $0<|u|<p$. Singletons contribute just their single-center exponents.

**Proof.** Here $S(i)=0$ for the rows used. Translate so the centers are $p^e b_v$ with the $b_v$ distinct modulo $p$. Each nonzero term in a $k$-minor matches rows of orders $i$ to columns $j\ge i$. The power of $p$ extracted by the center scaling is $e(\sum j-\sum i)$, independent of the matching. Counting indices at least $u$ gives the lower bound
$$
 e\sum_{u\ge1}\big(k-u-C(s-u)_+\big)_+ . \tag{8}
$$
Indeed the columns contribute at least $k-u$ and the rows at most $C(s-u)_+$ at this threshold. The matching makes each difference nonnegative.

For $k\le s$ use one center and columns $0,\ldots,k-1$. Otherwise choose $0\le h<s$, $0\le t\le C-1$ with $k=h+C(s-h-1)+t+1$. Take columns $0,\ldots,k-1$, every row of order $>h$, $t+1$ rows of order $h$, and one row of each lower order at a common center. This attains the count in (8). For $u\le h$ the difference is zero, and for $u>h$ every available row of order at least $u$ occurs.

To select the rows at $h$, work at the scaled centers $b_v$ over $\mathbf F_p$. Given a polynomial $f$ of degree $<k$, put $g=f^{(h)}$ of degree at most $C(s-h-1)+t$. All factorials involved are units. The higher rows impose $C(s-h-1)$ independent conditions on $g$ by surjectivity of differentiation onto the smaller degree space and Hermite interpolation of $g'$ at distinct centers. On their common kernel of dimension $t+1$ the values $g(b_v)$ separate points. If they all vanished, $\prod_v(x-b_v)^{s-h}$ would divide $g$, exceeding its degree. Choose $t+1$ of these values giving a basis of the dual kernel. The lower rows then determine the remaining polynomial of degree $<h$. Thus the scaled minor is a unit, proving equality in (8). Its successive differences after the first $s$ zeros are $e(l+\lfloor(l-1)/(C-1)\rfloor)$ for $1\le l\le (C-1)s$, as claimed.

At $n=s=21$ the first collision in the orbit has two centers. For $163$ the nonzero exponents are $1,3,\ldots,41$. For $181$ they are $2,6,\ldots,82$. The ranks modulo the primes are identical. For any such two-center cluster the exact matched cutoffs $\lambda_{s+i}=(2i-1)e$ give $\sum_{i=1}^s(\lambda_{s+i}-(2i-1))_+=s^2(e-1)$.

## The second layer of the whole orbit

Let $\rho_{p,1}(m,s)$ count exponents equal to **one** among all $m$ consecutive centers with $s$ orders each. There is no size constraint on $m,s$ relative to $p$. Then
$$
 \begin{aligned}
 \rho_{p,1}(m,s)={}&(\min(s,2b)-b)_+\min(m,r_p)\\
 &+\mathbf1_{s<b,\ p\nmid s,\ m_p=1}
       \min((m-r_p)_+,r_p).
 \end{aligned} \tag{9}
$$
In each disk center the parameter at the first point and write $\delta_i$ for the $i$-th coefficient there. Modulo $p^2$ the rows at $a_v$ for $i<b$ are $\delta_i+(i+1)a_v\delta_{i+1}$. For $b\le i<2b$ they are $p\delta_i$ and the others vanish. The first center already supplies all base rows. The sole possible addition is $s a_v\delta_s$ for $s<b$, since at $s=b$ its coefficient vanishes modulo $p^2$. It gives one exponent of valuation one exactly when $p\nmid s$ and some difference has depth one. Each disk with at least two sections contains consecutive indices in that residue class, at depth $m_p$. Counting such disks gives (9).

Put $\Delta^2 f(n)=f(n+1)-2f(n)+f(n-1)$ with $f(0)=0$. Hold $s=\lceil n/2\rceil$ fixed in the three evaluations. Then
$$
 \boxed{\sum_{p\ge5}\Delta^2\rho_{p,1}(n,s)\log p
       =G_n-\mathbf1_{2\mid n}G_{n/2}.} \tag{10}
$$
The first term of (9) turns only at $n=r_p$, where $s<p$ so its coefficient is zero. The second turns up at $n=r_p$ and down at $n=2r_p$, where again $s<p$. This proves (10). Summing the formula down the chain of halvings gives the full simple-contact weight. Thus even reduction modulo $p^2$ at every prime gives an exact target for a global lower bound on $G_n$. None of these local calculations proves $W_n-G_n=o(n^2)$.

## Reproduction

Run `python3 scripts/check_multicenter.py`. The [check](../../scripts/check_multicenter.py) uses direct elimination of (1) modulo prime powers. It includes the rational orbit at 163 and 181, collisions with $s\ge b$, uneven depths in one disk, and equidistant clusters with more than two centers. Synthetic configurations test the local algebra only.
