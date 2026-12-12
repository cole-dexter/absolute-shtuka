# How large must a prime be to carry a given fraction of the height?

**Project derivation for independent review.** We keep track of constants in [the determinant method](../heights/CRT-DEPTH.md) at the scale where that calculation stops giving a vanishing upper bound. An auxiliary multiplicative argument lets us take differences in the $y$ variables while leaving the $x$ interval unchanged. This saves a factor of two in the height term. The resulting inequality still allows a single large prime to carry almost all the height.

[Spaced residues](../heights/SPACED-RESIDUES.md) now improve the individual estimate and include the real place. [Separating the half mark](../ranks/ALL-SECTORS.md) strengthens the orbit consequences below. In particular the preliminary constant $3/2$ at prime ranks cannot be attained.

## Results

Let $a+b=c$ be coprime positive integers, with
$$
 H=\log c,\quad L=\log H,\quad J=\log L,\quad
 W=\log\operatorname{rad}(abc),\qquad
 X_p=\frac{\log p}{LJ},\qquad
 v_p^*=\frac{v_p(abc)\log p}{H}.
$$
All limits below have $H\to\infty$. For any fixed $\epsilon>0$, along any sequence with $W=o(L^2/J)$ we obtain, uniformly for primes $p\ge H^\epsilon$,
$$
            \boxed{\quad X_p\ \ge\ (1-o(1))\frac{v_p^*}{1+v_p^*}.\quad} \tag{1}
$$
In particular a prime carrying $(1-o(1))H$ must have $\log p\ge(1/2-o(1))LJ$. Since $v_p^*\le1$, (1) gives $v_p(abc)\le(2+o(1))H/(LJ)$ throughout this range. Summing gives the unconditional bound $W\ge(1-o(1))LJ$ for arbitrary triples, a constant in the scale of [Pasten's Theorem 1.1](https://arxiv.org/pdf/2612.02284v1#page=1).

For the [orbit of $3/128$](DIVISION-DEPTH.md), put $T=\log n$, $W_n^{\rm rad}=\log R_n$, and let $\tau(n)$ count positive divisors. In the notation above $H=3\hat h(P)n^2+O(1)$, $L=2T+O(1)$ and $J=\log T+O(1)$. We obtain
$$
 \begin{aligned}
 W_n^{\rm rad}&\ge(3/2-o(1))LJ &&\text{at prime ranks},\\
 W_n^{\rm rad}&\gg\min\{L^2/J,\ \tau(n)LJ\} &&\text{at every sufficiently large rank}.
 \end{aligned} \tag{2}
$$
The second bound uses only [the earlier estimate (5)](../heights/CRT-DEPTH.md#when-a-single-prime-has-to-carry-a-positive-fraction). In particular $W_n^{\rm rad}=O(LJ)$ on a sequence forces bounded divisor count there. At powers of any fixed prime the lower bound is $\gg L^2/J$. These are still far below the order $n^2$ in [the open question](FIXED-ORBIT.md#what-remains-to-bound).

## The useful relation among corrections

We first prove an elementary multiplicative observation. Fix constants $b,B>0$. If $\mathcal R$ contains at least $\exp(bL)$ distinct positive integers at most $\exp(BLJ)$, then for some **bounded** $h\ge1$ the number of distinct products of $h$ members, allowing repetition, exceeds $\exp(2L)$. Bounded here depends only on $b,B$.

Indeed represent the integers by their prime exponent vectors. The primes $\le\sqrt L$ contribute at most $(1+BLJ/\log2)^{\sqrt L}=\exp(o(L))$ patterns. Retain a subfamily with one fixed pattern and at least $\exp(bL/2)$ members. The remaining exponents sum to at most $2BL$ on each vector. Let $A$ be the resulting set in a finite nonnegative integer lattice. We must bound the cardinality of the $h$-fold sumset $hA$.

Compress the fibers of each coordinate in turn to initial intervals starting at zero. This keeps cardinality and the bound on exponent sums. It cannot increase $|hA|$ for any $h$. For a given sum in the other coordinates, each contributing tuple of nonempty fibers of sizes $s_1,\ldots,s_h$ has sumset of size at least $1+\sum_i(s_i-1)$ by the elementary inequality for sums of integer sets. After compression these sumsets are nested intervals of precisely those lengths. Compression preserves downward closure in previously treated coordinates by nesting of their fibers. Thus we may assume $A$ is downward closed.

Choose a fixed $h_1$ with $h_1 b/2>4$. If every vector has at most $\sigma L$ nonzero coordinates, any sum of $h_1$ vectors has support at most $h_1\sigma L$. For a **fixed** sum, an ordered representation uses at most $h_1^2\sigma L$ integer entries totaling at most $2Bh_1L$. The number of representations is at most
$$
       \binom{\lfloor2Bh_1L\rfloor+\lfloor h_1^2\sigma L\rfloor}
             {\lfloor h_1^2\sigma L\rfloor}\le\exp(L)
$$
for sufficiently small fixed $\sigma>0$ and large $L$, by the elementary binomial bound. Hence $|h_1A|>\exp(2L)$. Otherwise downward closure gives a binary cube on more than $\sigma L$ coordinates. Taking any fixed $h_2$ with $\sigma\log(h_2+1)>2$ gives $|h_2 A|>\exp(2L)$. This proves the observation.

We will use it on a family of distinct corrections $\rho_j$ indexed by integers $1\le j\le O(H)$. There are only $O_h(H)$ possible sums of $h$ indices, so two $h$-tuples have equal index sums and unequal products of corrections. Cancelling common indices leaves a relation with bounded support and bounded integer coefficients.

## Reducing to the critical range

We use the notation and the two published inputs of [the earlier proof](../heights/CRT-DEPTH.md#uniform-parameters-including-a-growing-cutoff), namely [Pasten's product estimate](https://arxiv.org/pdf/1705.09251v4#page=8) and [his arc lemma](https://arxiv.org/pdf/2612.02284v1#page=4). The product estimate is
$\sum_{p\mid abc}\log v_p(abc)\le3W+O(1)$. The notation $s_*=\sqrt{J\log J}$ is as in [estimate (5)](../heights/CRT-DEPTH.md#when-a-single-prime-has-to-carry-a-positive-fraction).

We only need primes dividing $abc$. If $H^\epsilon\le p\le H^{s_*}$, that estimate gives $v_p^*\ll\exp(-cJ/s_*)=o(1/J)$, whereas $X_p\ge\epsilon/J$. If $X_p\ge1$, (1) is immediate. The same holds asymptotically if $v_p^*<1/L$. Thus suppose
$$
                 s_*/J<X_p<1,\qquad v_p^*\ge1/L .
$$
In particular $d=v_p(abc)\gg H/(L^2J)$ and $\log p\le LJ$. Fix $0<\delta<1/8$ throughout the construction. Take
$$
  Q=p,\quad G=(1-\delta)L,\quad t=\log p-G,\quad
  m=\lfloor(1-\delta)J^2\rfloor,\quad u=1-1/J,\quad \xi=L^{-6}.
$$
For $p$ dividing $c,a,b$ respectively take $z=-a/b,c/b,c/a$. Thus $z\ne1$ and $v_p(z-1)=d$. Write $|z|=\alpha^e$ with distinct prime bases and nonzero signed integer exponents. Let $A_0=\max |e_i|$. At least one of the entries defining $z$ is $\ge c/2$, so $(H-\log2)/W\le A_0\le H/\log2$ and $\log A_0=L+O(J)$.

Round $je/A_0$ to an integer vector $g(j)$ for $1\le j\le A_0^{1-\delta/2}$. Partition the errors into boxes of side at most $\xi$, with a central interval about zero of width $\xi$ in each coordinate. Only coordinates with $|e_i|>A_0^{\delta/4}$ can leave the central interval for large $H$. By the product estimate there are $O_\delta(W/L)$ of them. Thus the log number of boxes is $O_\delta(WJ/L)=o(L)$.

Group the pairs $(j,\rho)$ with $1\le\rho\le e^t$ by box and by the residue of $\rho\alpha^{g(j)}\bmod p$. Some group has at least
$$
          \exp((1-\delta/2)L-G-o(L))\ge\exp(\delta L/3)
$$
members. Its indices are distinct since $e^t<p$. Write $\rho_j$ for their corrections. There are two possibilities.

* If fewer than $\exp(\delta L/6)$ different corrections occur, keep a subfamily of at least $\exp(\delta L/6)$ indices with the same correction. The ratios $\alpha^{g(j)-g(j_*)}$ are then already $1\bmod p$. In this case we reset every retained correction to 1 and use $t=0$, $G=\log p$.
* Otherwise keep at least $\exp(\delta L/6)$ indices with pairwise distinct corrections.

For either family the arc lemma gives a prime $q\in((1-\delta)d,d]$ such that every arc of radius $\xi$ contains at least $N\xi$ of the classes $qj/A_0$, with $N$ the size retained. Indeed the indices are distinct modulo $A_0$, and the exceptional count in $(d/2,d]$ is $O((d+A_0)/(N\xi^3))=o_\delta(d/\log d)$ since $A_0/d\ll L^2J$. Apply the prime number theorem on the fixed shorter interval. Put $D=mq$, $K=D+q$.

Fix a retained $(j_*,\rho_*)$. For each residue $i=0,\ldots,m-1$ choose a retained pair with
$$
 \lambda_i=(j_i-j_*)/A_0,\qquad
 |q\lambda_i-v_i/m|\le\xi,\qquad v_i\equiv i\bmod m .
$$
Here $v_i$ is an integer lift, with $|v_i|\le D/2$ for large $H$ since $|\lambda_i|\le A_0^{-\delta/2}$. Write
$$
   w_i=\alpha^{g(j_i)-g(j_*)},\qquad
   f_i=\rho_{j_i}w_i/\rho_*\equiv1\bmod p .
$$
Throughout the determinant let $\rho_i$ denote $\rho_{j_i}$. The vector of errors $g(j_i)-g(j_*)-\lambda_i e$ is bounded coordinatewise by $\xi$.

### Extra variables in the distinct case

Use only indices in the arc for $i=0$ to obtain a relation among corrections by the multiplicative observation. There are at least $\exp(\delta L/7)$ distinct corrections there for large $H$ and each is at most $\exp(LJ)$. Introduce one more variable for each distinct index occurring after cancellation, with $v_i\equiv0\bmod m$ chosen by the same arc rule. The original $m$ variables are unchanged. Write $k=m+O_\delta(1)$ for the total. On the extra variables we have a nonzero vector $b$ of signed integer multiplicities, extended by zero elsewhere, such that
$$
 \sum_i b_i=\sum_i b_i j_i=0,\qquad
 |b_+|=|b_-|\le h,\qquad \prod_i\rho_i^{b_i}\ne1 .
$$
Here $b=b_+-b_-$, $|\,\cdot\,|$ is the sum of nonnegative entries and $h$ is bounded solely in terms of $\delta$.

In fact $v\cdot b=0$. The sum $\sum_i b_i q\lambda_i$ is zero, and $v\cdot b/m$ is an integer within $2h\xi$ of zero. Likewise $\sum_i b_i g(j_i)=0$ by the common error box and integrality in each coordinate. Hence
$$
             w^b=1,\qquad f^b=\prod_i\rho_i^{b_i}\ne1. \tag{3}
$$
The combination of these two conditions lets us separate the two row families without shifting $x$.

## An interval of width one for the height calculation

For either case let
$$
 \mathcal V=\{(x,y)\in\mathbf Z\times\mathbf Z_{\ge0}^k:
        |y|\le K,\quad 0\le Dx+v\cdot y<K\}.
$$
Evaluation on $\mathcal V$ is injective for rational polynomials of weighted degree $<D$ with weights $q,1,\ldots,1$. This is [Pasten's finite-difference argument](https://arxiv.org/pdf/2612.02284v1#page=2) with repeated residues allowed. For clarity, a vanishing polynomial $P$ can be normalized to be integer-valued on $y\ge0$, $Dx+v\cdot y\ge0$, with some value nonzero modulo $q$, by clearing denominators and cancelling the common power of $q$ on this Zariski dense region. On monomials $U^jT^y$ use the functional $P((j-v\cdot y)/D,y)\bmod q$ on the support $j\equiv v\cdot y\bmod D$ and zero otherwise.

Take nonnegative $a_i\equiv v_i\bmod D$. The functional kills the $K$-th power of
$$
                    I=(U^m-1,\ U^{a_i}T_i-1\ (0\le i<k)).
$$
Indeed $(U^m-1)^q=U^D-1$ and $U^{a_i}T_i-1$ give forward differences lowering weighted degree by at least $q$ and 1, respectively, before reduction. Rounding down the exponent of $U^m-1$ loses at most $q-1$. Equivalently $I$ has generators $T_0-1$, $UT_i-T_{i-1}$ for $0\le i<m$ with cyclic subscripts on the original block, and $T_i-T_0$ for the extra copies. Both presentations have quotient $\mathbf F_q[U]/(U^m-1)$ with $T_i=U^{-v_i}$. The original $T_i$ span the quotient. Reducing coefficients successively modulo $I$ shows that one such $T_i$ times fewer than $K$ generators of the second presentation span the quotient by $I^K$. Their monomials have $U$-degree $<K$ and $T$-degree $\le K$. Thus the functional vanishes by restriction to $\mathcal V$, a contradiction.

In the distinct case put $R=\lfloor q/J\rfloor$ and take
$$
 \mathcal S=\bigcup_{a=0}^{R}
       \left(\mathcal V+(0,R b_-+a b)\right),\qquad
 Y=K+R|b_-|.
$$
Every shift is nonnegative in the $y$ variables. By (3) all columns satisfy $Rv\cdot b_-\le Dx+v\cdot y<K+Rv\cdot b_-$, so the width is unchanged, and $|y|\le Y$. The $x$ coordinates are those of $\mathcal V$ and $\lambda\cdot b=0$ by the index relation. Use the additional row indices
$$
 \mathcal B=\left\{\beta\in\mathbf Z_{\ge0}^k:
       |\beta|<uD,\quad\sum_{i:\,b_i\ne0}\beta_i<R\right\}.
$$
In the equal-correction case there are just $k=m$ variables. Use $\mathcal S=\mathcal V\cup(\mathcal V+(1,0))$, $Y=K$ and all $|\beta|<uD$, as in the earlier proof.

### The determinant

Write $j=x+\lceil Y/2\rceil$, so $0\le j\le Y+4$ since $|v_i|\le D/2$. On $\mathcal S$ take primitive integer coordinates $B_s=\gamma z^j w^y$ and put $\mathcal H=\log\max_s|B_s|$. The scalar $\gamma$ is a $p$-unit by primitivity. Use the same rows as in [the determinant calculation](DEPTH-BOUNDS.md#cost-of-the-determinant),
$$
 \begin{aligned}
 A_{r,\nu}(s)&=\binom jr\binom y\nu &&(qr+|\nu|<D),\\
 C_\beta(s)&=B_s\binom y\beta\,\rho_*^{Y-|y|}\rho^{y-\beta}
                                      &&(\beta\in\mathcal B).
 \end{aligned}
$$
Products of binomials are componentwise, and the second row is zero unless $y\ge\beta$ componentwise.

A relation has the form $P(x,y)+z^j f^y B(y)=0$, with $P$ of weighted degree $<D$ and $B$ a linear combination of the allowed binomial polynomials in $y$. In the distinct case let $T_b$ shift $y$ by $b$ and put $\theta=f^b$. Along that direction $B$ has degree $<R$ by construction. Applying $(T_b-\theta)^R$ kills the second summand by the ordinary $R$-th forward difference. All required evaluations are available on $\mathcal V+(0,R b_-)$. This translate retains injectivity since translating variables preserves the weighted degree bound. Thus $(T_b-\theta)^R P=0$ identically. Its leading weighted part would be $(1-\theta)^R P_{\rm top}$, so $P=0$ by (3). In the equal case the single difference $P(x+1,y)-zP(x,y)$ works instead since $z\ne1$. In both cases injectivity applied to $B$ then gives $B=0$. Each binomial family is independent as polynomials. This proves a nonzero square minor using all rows exists.

For each $C_\beta$ the coefficient at $A_{r,\nu}$ in the binomial expansion is zero unless $\nu\ge\beta$, and otherwise equals
$$
       \gamma\rho_*^{Y-|\beta|}w^\beta
           \binom{\nu}{\beta}(z-1)^r(f-1)^{\nu-\beta}.
$$
The expansion is finite on these columns. Subtracting the terms with $qr+|\nu|<D$ leaves entries divisible by $p^{D-|\beta|}$ in the localization at $p$, since $q\le d$ and $f_i\equiv1\bmod p$. Thus the integer determinant has at least the sum of these exponents in valuation. The binomial products cost $O(D)$ in log absolute value since $Y=O(D)$, and each extra row costs an additional $\mathcal H+(Y-|\beta|)t$. The logarithm of the total number of rows is $O(D)$ as $k\ll D$. Hadamard's bound gives, with $N_0,N_1$ the two row counts,
$$
           (1-u)G\le\frac{\mathcal H}{D}
                   +\left(\frac YD-1\right)t+O(1+N_0/N_1). \tag{4}
$$

**Cost of restricting the additional rows.** Write $a_0$ for the number of coordinates of $b$ used, zero in the equal case. It is bounded in terms of $\delta$. Let $U_0=\lceil uD\rceil$. The unrestricted count is $\binom{U_0+k-1}{k}$. For $a_0>0$, take each restricted component from $0$ through $\lfloor R/(2a_0)\rfloor$. This gives at least
$$
        (R/(2a_0))^{a_0}
          \binom{U_0-R+k-a_0-1}{k-a_0}
$$
choices. The ratio of this binomial to the unrestricted one is $\gg_\delta (k/U_0)^{a_0}$. Indeed first decrease the number of variables, costing a factor $\prod_{i=0}^{a_0-1}(k-i)/(U_0+k-1-i)$, then decrease $U_0$ by $R$, retaining a fraction at least $(1-R/U_0)^k\gg1$ since $kR/U_0=O(1/J)$. As $kR/U_0\asymp1/J$, this costs only a power of $J$. Hence
$$
 \frac{N_0}{N_1}\ll_\delta
       m J^{a_0} u^{-k}
     =\exp((1-\delta)J+O_\delta(\log J))
     =o_\delta(L/J).
$$
Here $N_0\le m\binom{D+k-1}{k}$ and $k=m+O_\delta(1)$. We also have
$$
                 Y/D-1=(1+O_\delta(1/J))/m .
$$

### Keeping the leading constant

The values $x+\lambda\cdot y$ lie in an interval of width
$$
 \Delta\le K/D+2Y\xi/q+
          \begin{cases}0&\text{distinct},\\1&\text{equal}.\end{cases}
$$
Thus $\Delta\le1+o(1)$ in the distinct case and $\Delta\le2+o(1)$ in the equal case. At a prime base $\alpha_i$ the exponent in $|z^x w^y|$ is $e_i(x+\lambda\cdot y)$ up to $Y\xi$ by the common error box. Clear the minimum exponent at each prime separately. If $x+\lambda\cdot y$ is distance $a$ from the lower endpoint of the interval, the log of that primitive coordinate is at most
$$
   a\sum_{e_i>0} e_i\log\alpha_i+
   (\Delta-a)\sum_{e_i<0}(-e_i)\log\alpha_i+2Y\xi W
        \le\Delta H+2Y\xi W .
$$
The positive and negative sums are each at most $H$ by the numerator and denominator of $|z|$. This estimates $\mathcal H$ because the shift defining $j$ rescales all coordinates equally.

Multiply (4) by $m$, and use $m\xi W=o(1)$. In the equal case $G=\log p$, $t=0$ and we get
$$
       (1-\delta+o(1))J\log p\le (2+o(1))H/q+o(LJ).
$$
Since $q>(1-\delta)d$, we obtain $v_p^*\ll_\delta1/J=o(X_p)$ in this range. In the distinct case we obtain
$$
       ((1-\delta)^2+o(1))LJ
          \le (1+o(1))H/q+(1+o(1))\log p .
$$
Using $q>(1-\delta)d$ again gives
$$
           X_p\ge ((1-\delta)^3-o(1))
                       \frac{v_p^*}{1+v_p^*}.
$$
First let $H$ tend to infinity for fixed $\delta$, then take $\delta$ arbitrarily small. This proves (1).

## Distinct-prime consequences

For nonnegative $x_i$ we have
$$
               \sum_i\frac{x_i}{1+x_i}
                   \ge \frac{\sum_i x_i}{1+\sum_i x_i}.
$$
This follows by enlarging every denominator. To prove the stated universal lower bound we may restrict to $W\le2LJ$. By [estimate (5)](../heights/CRT-DEPTH.md#when-a-single-prime-has-to-carry-a-positive-fraction) at $s_*$ the primes below $H$ then contribute $o(H)$ to the sum of $v_p(abc)\log p$. The two largest entries of the triple are each at least $c/2$, so on **each** of their disjoint supports above this cutoff the sum of the $v_p^*$ is $1-o(1)$. Summing (1) gives at least $(1/2-o(1))LJ$ per entry. This proves $W\ge(1-o(1))LJ$.

For the orbit let $\lambda_\nu(n)$ be the sum of $v_p^*$ over primes of first rank $n$ at label $\nu$. All have $p>n$ by the [group order bound](DIVISION-DEPTH.md#an-exact-local-formula), and $v_p(abc)=3(1+k_p)$ there. Thus whenever $W_n^{\rm rad}=o(L^2/J)$, (1) with $\epsilon=1/3$ gives
$$
          \sum_{r_p=n,\ \text{label }\nu}\log p
              \ge (1-o(1)) LJ\,
                   \frac{\lambda_\nu(n)}{1+\lambda_\nu(n)} . \tag{5}
$$
By the [label calculation](DIVISION-DEPTH.md#distinct-primes-versus-total-depth), writing $c_\nu$ for the relevant share $1/3,3/8$ or $1/4$,
$$
        \lambda_\nu(n)=3 c_\nu\prod_{\ell\mid n}(1-\ell^{-2})+o(1).
$$
In particular at prime ranks $\lambda_\nu(n)\to1$ for every label. To prove the first bound in (2) we need consider only $W_n^{\rm rad}\le 2LJ$. The three disjoint sums in (5) give the result.

**Rigidity at the lower bound.** If $W_n^{\rm rad}=(3/2+o(1))LJ$ along prime ranks, at each label one prime must satisfy $v_p^*=1-o(1)$ and $X_p=1/2+o(1)$. Indeed all three sums in (5) must approach their lower bounds. If the largest $v_p^*$ on one label stayed below $1-\eta$ for some fixed $\eta>0$, summing (1) would force at least $(1-o(1))/(2-\eta)$ in units of $LJ$, a contradiction. Apply (1) once more to that largest term and use the total at its label. We have no construction of such a sequence.

### Summing over divisors

For each $d\mid n$ with $d\ge\sqrt n$, use $H(d),L(d),J(d)$ for the same three height parameters at $d$. Uniformly on these divisors $L(d)\asymp L$ and $J(d)\asymp J$. The [radical identity](DIVISION-DEPTH.md#distinct-primes-versus-total-depth) gives $W_d^{\rm rad}\le W_n^{\rm rad}$. Therefore if $W_n^{\rm rad}\le c_1 L^2/J$ for sufficiently small absolute $c_1>0$, the hypothesis of [the earlier estimate (5)](../heights/CRT-DEPTH.md#when-a-single-prime-has-to-carry-a-positive-fraction) holds at every such $d$.

That estimate implies $v_p^*\ll X_p$ for first-rank primes at $d$, all quantities now evaluated at $d$. Indeed for $s=(\log p)/L(d)$ below $\sqrt{J(d)\log J(d)}$ it gives $v_p^*=o(1/J(d))$, and $p>d$ gives $X_p\gg1/J(d)$. Up to the stated upper cutoff $s=\delta_0 J(d)$ use $\exp(-cJ(d)/s)\ll s/J(d)$. Above it $v_p^*\le1$ suffices. The total $\sum_\nu\lambda_\nu(d)$ stays bounded below by the label formula. Consequently
$$
                         \sum_{r_p=d}\log p\gg L J .
$$
At least half the divisors satisfy $d\ge\sqrt n$, and their supports are disjoint. Summing and including the alternative $W_n^{\rm rad}>c_1 L^2/J$ gives the second assertion of (2).

## Two limits of the method

A tempting way to increase the number of additional rows would be to supply **two independent choices per coordinate** of the corrected ratios $f_i$, while keeping the same evaluation strip, and use the whole product grid. There are two obstacles within the present construction.

* At a prime with $v_p^*$ bounded below and $\log p=O(LJ)$, two indices giving the same integer lift $v_i$ in the same arc construction would satisfy $|j-j'|\le 2A_0\xi/q=O(\xi LJ)=o(1)$. Thus the arc lemma can supply many **different** lifts of the same residue, but cannot give two indices at a fixed lift. The height calculation uses the integer lifts.
* Fix the uncorrected $w_i$. The vectors $(\rho_*,\rho_1,\ldots,\rho_k)$ all reduce to one line modulo $p$, since $\rho_i w_i\equiv\rho_*\bmod p$. A full grid of two distinct $f_i$ per coordinate would give $k+1$ linearly independent vectors over $\mathbf Q$ by taking one vertex and its $k$ neighbors and rescaling to first coordinate 1. The determinant of the original integer vectors would be divisible by $p^k$ by clearing the first column modulo $p$. Each entry is at most $p e^{-G}$, so Hadamard would force
$$
                 (k+1)G\le\log p+\tfrac12(k+1)\log(k+1).
$$
This is impossible with $k\sim(1-\delta)J^2$, $G=(1-\delta)L$ and $\log p=O(LJ)$.

The bounded relation (3) uses different lifts as different variables in **one** strip. It fixes the width cost of the extra shift. The estimate still permits full concentration for $X_p\ge1/2$ and uses a small-radical hypothesis for (1). In particular it gives no proof of $E_n=o(n^2)$ and makes no identification of an unpublished construction.

## A finite check of the new shift

As a small synthetic check, take $m=q=2$, $D=4$, $K=6$, $u=1/2$, $p=5$, $z=26$, $\rho_*=1$ and
$$
 \begin{aligned}
 v&=(0,1,-2,0,2),& b&=(0,0,1,-2,1),\\
 w&=(1,1,2,4,8),& \rho&=(1,1,3,4,2).
 \end{aligned}
$$
Here $v\cdot b=0$, $w^b=1$, $f^b=3/8$ and every $f_i$ is $1\bmod5$. Use the union of translates above with $Y=K+2R$. Applying the modular row reduction and exact remainder calculation of [the earlier test](../../scripts/check_determinant.py) to those columns gave the following results.

| $R$ | Distinct columns | First rows | Additional rows | Rank modulo $1{,}000{,}003$ |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1204 | 62 | 3 | 65 |
| 2 | 1710 | 62 | 6 | 68 |
| 3 | 2216 | 62 | 6 | 68 |

In every case the indicated cancellation gave zero modulo $5^{4-|\beta|}$ in each entry. This checks the local row calculation on prescribed inputs. The existing script supplies the arithmetic routines and does not include these three cases in its default run. No asymptotic claim follows from the matrix sizes.
