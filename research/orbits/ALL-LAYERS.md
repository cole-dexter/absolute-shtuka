# Small primes at almost every first rank

**Project derivation under review.** On the orbit of $3/128$ we can discard the full weight of split primes up to $o(n^2\log n)$ and inert primes up to $o(n\log n)$ at a set of ranks $n$ of natural density one. **There is no upper cutoff on the depth.** We also bound the mean cost of the [inverse Frobenius branches](../foundations/DIAGONAL-FROBENIUS.md#how-much-does-one-inverse-branch-cost). At almost every rank this sum of means tends to zero already at the first inverse level.

The main idea is to fix the primitive ideal in a CM annihilator, then vary its rational integer factor. A possible split prime is a value of an explicit quadratic polynomial in that factor. Sieving the values and averaging the loss at its bad residue classes gives a bound even if one successful prime takes the entire weight of its ideal. A second sieve interchanges the two factors.

## Statements

On $E:Y^2=X^3+576$ take $P=(-15/4,183/8)$, the boundary group $B_0=\{O,(0,\pm24)\}$ and $Q$ the image of $P$ on $E/B_0$. For $p\ge5$ set
$$
 r_p=\operatorname{ord}(\bar Q),\qquad
 m_p=1+k_p=v_p(\ell_E(P)),\qquad
 w_p=m_p\log p,\qquad W_n=\sum_{r_p=n}w_p .
$$
Here $\ell_E$ uses $dX/(2Y)$ and $m_p$ is the [normalized first contact depth](DIVISION-DEPTH.md#an-exact-local-formula). We have $W_n\asymp n^2$ by the [ideal calculation](../ranks/IDEAL-MASS.md). The desired estimate concerns $E_n=\sum_{r_p=n}k_p\log p$.

Use $\mathcal O=\mathbf Z[\zeta_3]$ and write $\mathrm N$ for the norm. For split $p\equiv1\bmod3$ write $D_p=\mathrm NI$ for the norm of the annihilator $I=\operatorname{Ann}_{\mathcal O}\bar Q$ at either prime over $p$. This norm is independent of the choice. Use $\mathrm{sp}$ and $\mathrm{in}$ for split and inert primes respectively. For $N<n\le2N$, put $L=\log N$. Uniformly for $1\le T\le L$,
$$
 \boxed{\begin{aligned}
 \sum_{N<n\le2N}\sum_{\substack{r_p=n,\ \mathrm{sp}\\p\le T n^2}}w_p
   &\ll N^3\frac TL\left(1+\log\frac LT\right),\\
 \sum_{N<n\le2N}\left(
   \sum_{\substack{r_p=n,\ \mathrm{sp}\\p\le T D_p}}w_p+
   \sum_{\substack{r_p=n,\ \mathrm{in}\\p\le T n}}w_p\right)
   &\ll N^3\frac TL .
 \end{aligned}} \tag{1}
$$
In particular, for any fixed positive sequence $T_n=o(\log n)$ the full contribution at $p\le T_n n^2$ split and $p\le T_n n$ inert is $o(n^2)$ on a set of density one. This follows from (1) by using $T=\max(1,\sup_{N<n\le2N}T_n)$ on dyadic blocks and discarding the ranks above the square root of the resulting mean bound for the normalized contribution. It holds for the excess alone as well. The [pointwise layer bounds](LAYER-BOUNDS.md) reach much larger primes for bounded depths.

**Prime ranks and fixed multiples.** Fix a positive integer $a$. Among $n=a\ell\in(N,2N]$ with $\ell$ prime, exclude at most $O_a(TN/L^2)$ ranks. At every remaining rank we have simultaneously
$$
    p>TD_p\ \text{at every split contact of first rank }n,\qquad
    p>Tn\ \text{at every inert contact of first rank }n.
$$
One can also require the full split weight at $p\le Tn^2$ to be $O_a(n)$, and zero if $\ell\equiv2\bmod3$. In particular, at prime ranks ($a=1$) the ideal-scale exclusion covers both the ideal $(n)$ of norm $n^2$ and the two smaller ideals of norm $n$ when they exist. The exception fraction among these fixed multiples tends to zero whenever $T=o(L)$ by the prime number theorem.

**Exclusion at every ideal.** Let
$$
 \delta=1-\tfrac12\log3=0.450693\ldots .
$$
For each $\varepsilon>0$, at density one of the ranks, simultaneously
$$
 \boxed{\quad
 \begin{array}{ll}
  p>D_p(\log n)^{\delta-\varepsilon}&\text{for every split prime of rank }n,\\
  p>n(\log n)^{1-\varepsilon}&\text{for every inert prime of rank }n.
 \end{array}\quad} \tag{2}
$$
This is stronger than an upper bound on the total weight in those ranges.

**Inverse levels.** Write $B_p=p$ for split primes and $B_p=p^2$ for inert primes. At inverse level $j$ use the mean over the $B_p^j$ preimages under $F_p^j$ of the original mark. Sum the mean costs of the normalized multiplication differential with weight $\log p$ over $r_p=n$. For every $n>1$ this gives
$$
 A_{n,j}=\sum_{r_p=n}\frac{w_p}{B_p^j}
 \ll_{j,\varepsilon} n^{1-j+\varepsilon}\qquad (j\ge1).
 \tag{3}
$$
For each $\varepsilon>0$, on a set of ranks of density one we also have
$$
              A_{n,1}\le(\log n)^{-\delta+\varepsilon}. \tag{4}
$$
Since $B_p>n$, (4) implies $A_{n,j}\le n^{1-j}(\log n)^{-\delta+\varepsilon}$ for all $j$ on the same ranks. At $n=a\ell$ outside the exceptional set just described, simultaneously for every $j\ge1$,
$$
       A_{n,j}\ll_a n^{1-j}T^{-j},\qquad
       A_{n,j}\ll n^{2-2j}T^{-j}\quad\text{if }\ell\equiv2\bmod3 .
$$
These estimates leave open the sum of the **maximum** costs at level one, which differs from $E_n$ by a quantity tending to zero.

## Two integer factors and a quadratic polynomial

By the [Smith normal form calculation](../ranks/CM-CUTOFF.md#the-division-ideal) write
$$
 I=hJ,\quad J=(\alpha),\quad \alpha=A+B\zeta_3,\quad
 (A,B)=1,\quad d=\mathrm NJ,\quad n=hd,\quad D_p=h^2d=n^2/d.
$$
Here $h$ is a positive rational integer. The [height of the pole](../ranks/CM-CUTOFF.md#the-bound-includes-every-layer) gives, counting all places of exact ideal $I$ together,
$$
     \sum_{\mathfrak p:\ I_{\mathfrak p}=I} m_p\log\mathrm N\mathfrak p
        \ll \mathrm NI. \tag{5}
$$
We may count both places over a split prime in upper bounds. For example the full weight in our dyadic block at $d>Y\ge1$ is
$$
  \ll \sum_{J:\ Y<d\le2N} (N/d)\,N^2/d\ll N^3/Y . \tag{6}
$$
The number of ideals of norm at most $x$ is $O(x)$ by counting lattice points up to units. This proves the last inequality by dyadic summation.

At a split place its [Frobenius generator](FIXED-ORBIT.md#a-vanishing-error-at-every-rank) has norm $p$ and fixes $\bar Q$, so
$$
 \pi=1+h\alpha z,\quad 0\ne z\in\mathcal O,\qquad
 p=1+h\operatorname{Tr}(\beta)+h^2\mathrm N\beta,\quad
 \beta=\alpha z=a+b\zeta_3 .
 \tag{7}
$$
In particular $b\ne0$ since otherwise the norm is a square. At $p\le Tn^2$ we have $|z|\le2\sqrt{Td}$, while at $p\le T D_p$ we have $|z|\le2\sqrt T$. These follow from $|\pi-1|\le2\sqrt p$. Conversely the conditions on the right of (7) only produce candidates. We do not assume their reduction ranks or their depths.

## A sieve with a weight on the integer factor

Here are the elementary sieve details for uniformity in the polynomial. Define for nonzero integers $v$
$$
   \mathcal B(v)=\prod_{q\mid v,\ q\ge7\ {\rm prime}}(1-4/q)^{-1}.
$$
Consider points of $\mathbf Z^s$ in a box of side lengths $O(H)$, $s=1,2$, $H\ge2$. At each prime $7\le q\le Z=H^{1/20}$ take a forbidden set modulo $q$. The sets can be random, independently chosen at different primes. Write $\rho_q$ for the expected forbidden proportion. Assume $0\le\rho_q\le4/q$ and, except for primes dividing $v$,
$$
 \rho_q=c_{q\bmod3}/q+O(1/q^2),\qquad
 \kappa=(c_1+c_2)/2.
$$
In the uses below the excluded primes may have $\rho_q=0$, and we take $0\le c_i\le4$ with absolute implied error. Then the expected number of survivors is
$$
                \ll H^s\mathcal B(v)/(\log H)^\kappa . \tag{8}
$$

For the proof, use squarefree integers $d\le Z$ supported on the primes with $\rho_q>0$. Extend $\rho$ multiplicatively to squarefree integers and put
$$
 g(d)=\prod_{q\mid d}\frac{\rho_q}{1-\rho_q},\qquad
 G=\sum_{d\le Z}g(d).
$$
Choose real weights on this set by $\sum_{d:\ l\mid d}\lambda_d\rho(d)=\mu(l)g(l)/G$, summing over the multiples $d$ of each given $l$. Möbius inversion gives $\lambda_1=1$ and $|\lambda_d|\le g(d)/\rho(d)\le d$. Indeed the remaining sum of $g(r)$ for multiples $dr$ is at most $G$ after factoring out $g(d)$. For each point square the sum of $\lambda_d$ over $d$ such that the point falls in every forbidden set over $q\mid d$. This square is one for survivors. For modulus $u=[d,e]$ the expected count in the intersection is the box volume times $\rho(u)$ with error $O(H^{s-1}u^s)$ by counting each residue class. Independence at distinct primes gives the product even when a prime occurs twice in the pair. Thus the main term multiplier is
$$
   \sum_{d,e}\lambda_d\lambda_e\rho([d,e])
    =\sum_l\frac1{g(l)}
           \left(\sum_{d:\ l\mid d}\lambda_d\rho(d)\right)^2
    =1/G,
$$
using $1/\rho((d,e))=\sum_{l\mid(d,e)}1/g(l)$. The error is $O(H^{s-1}Z^{4+2s})$.

For the lower bound on $G$, first expand the full product of $1+g(q)$ up to $Z^c$ for a small absolute $c>0$. With weights normalized to total one, the mean of $\log d$ is $\sum_{q\le Z^c}\rho_q\log q\le4c\log Z+O(1)$ by Mertens' estimate. Hence for large $H$ at least half the product survives $d\le Z$. By [Mertens' theorem in progressions](https://arxiv.org/pdf/0706.2807#page=1) the product is $\gg (\log Z)^\kappa/\mathcal B(v)$, since $1+g(q)=(1-\rho_q)^{-1}$ and omitted factors cost at most $\mathcal B(v)$. This proves (8), enlarging constants on bounded intervals.

**Sieve in $h$.** At a split prime $q\ge7$ not dividing $b\mathrm N\beta$, the polynomial (7) has two distinct nonzero roots. Indeed $\beta$ has two distinct nonzero components modulo $q$ and the norm is the product of the two linear factors. For $H<h\le 2H$ eliminate those roots, ignoring the primes dividing $b\mathrm N\beta$. With $\kappa=1$ in (8) this leaves
$$
              \ll \frac H{\log H}\mathcal B(b\mathrm N\beta) \tag{9}
$$
possible values of $h$ giving a prime. The norm exceeds $Z$ for large $H$ since $|\beta|\ge1$. If we also require $h$ prime, forbid $h=0$ modulo both split and inert sieve primes. This raises $\kappa$ by one, saving a further $\log H$ in (9).

For the density result let $u=1/3$, and set
$$
       U(n)=u^{\omega_{\rm sp}(n)},\quad
       \omega_{\rm sp}(n)=\#\{q\mid n:q\equiv1\bmod3\text{ prime}\}.
$$
This time at split sieve primes additionally forbid $h=0$ with probability $1-u$, still omitting primes dividing $b\mathrm N\beta$. This omission includes all split divisors of $d$. For a successful prime value the probability of surviving is at least $U(hd)/U(d)$, since only a subset of split divisors of $h$ outside $d$ are tested. With $\kappa=(3-u)/2$ in (8) we obtain
$$
 \sum_{H<h\le2H,\ \mathrm N(1+h\beta)\ {\rm prime}} U(hd)
 \ll \frac{H\, U(d)\mathcal B(b\mathrm N\beta)}{(\log H)^{(3-u)/2}} . \tag{10}
$$

**Sieve in $\alpha$.** Fix $h,z$ and let $D<\mathrm N\alpha\le2D$. In the two coefficients of $\alpha$ use a box of side $O(\sqrt D)$. At split primes $q\nmid h\mathrm Nz$, $\mathrm N(1+h\alpha z)=0$ forbids the union of two coordinate lines in $\mathbf F_q^2$, with $2q-1$ elements. With probability $1-u$ also forbid the two axes $\mathrm N\alpha=0$, adding $2q-3$ further elements. This is because each axis meets just one of the two original lines, at different nonzero points. The expected proportion is $(4-2u)/q+O(q^{-2})$. The same survivor argument and (8) give
$$
 \sum_{\substack{D<\mathrm N\alpha\le2D\\
         \mathrm N(1+h\alpha z)\ {\rm prime}}}
       U(h\mathrm N\alpha)
 \ll \frac{D\, U(h)\mathcal B(h\mathrm Nz)}{(\log D)^{2-u}}
 \qquad(D\ge2). \tag{11}
$$
Here the norm in the primality condition is $\ge(\sqrt D-1)^2$ in the original annulus. Equations (10) and (11) count with nonnegative weights and require no probabilistic hypothesis on primes.

## The loss at bad residue classes

Uniformly for $A,R\ge1$ and fixed $t\ge1$,
$$
 \sum_{\substack{0<|\alpha|\le A,\ 0<|z|\le R\\
              \alpha z=a+b\zeta_3,\ b\ne0}}
       \mathcal B(b\mathrm N(\alpha z))^t\ll_t A^2 R^2. \tag{12}
$$
We give details because a worst-case bound on this factor at each polynomial would lose precision when $T$ approaches $L$.

Expand $\mathcal B(m)^t=\sum_{j\mid m}g_t(j)$, where $g_t$ is nonnegative, multiplicative, supported on squarefree integers, and $g_t(q)\ll_t1/q$ at primes. Then $\sum_{j\le x}g_t(j)\ll_t(\log(2x))^{O_t(1)}$ by the Euler product. For nonzero $z$ with $|z|\le R$ and $j\mid\mathrm Nz$ squarefree, $z$ lies in a union of at most $2^{\omega(j)}$ ideals of norm at least $j$, by choosing a prime ideal above each divisor prime. Each ideal contributes $O(R^2/j)$ nonzero points by scaling the Eisenstein lattice. Consequently
$$
 \sum_{0<|z|\le R}\mathcal B(\mathrm Nz)^t\ll_t R^2
             \sum_j 2^{\omega(j)}g_t(j)/j\ll_t R^2 .
$$
The ordinary integer sum of $\mathcal B(m)^t$ over $1\le m\le X$ is likewise $O_t(X)$.

By symmetry in (12) suppose $A\le R$. For fixed $\alpha$ write $\alpha=g(A_0+B_0\zeta_3)$ with $g>0$, $(A_0,B_0)=1$. Since $g\mid\mathrm N\alpha$ it suffices to count the loss from
$$
 b/g=B_0 x+(A_0-B_0)y,\qquad z=x+y\zeta_3 .
$$
This is a primitive linear form bounded by $O(R^2)$. Its divisibility by $j$ in the box $|x|,|y|\le2R$ leaves $O(R^2/j+R+1)$ pairs. In fact $y$ is divisible by $(B_0,j)$ and then $x$ is fixed modulo $j/(B_0,j)$. Thus for $b\ne0$ the sum over $z$ of $\mathcal B(b/g)^{2t}$ is $O_t(R^2)$ using the bounds on $g_{2t}$ through $O(R^2)$. Cauchy–Schwarz with the same moment of $\mathcal B(\mathrm Nz)$ costs $O_t(R^2)$ for each $\alpha$, times $\mathcal B(\mathrm N\alpha)^t$. Summing that last factor proves (12).

Two useful weighted versions follow. By forbidding just zero at each split prime with probability $1-u$, or the two axes in the two-dimensional case, (8) gives
$$
 \sum_{h\le H}U(h)\ll\frac H{(\log(2H))^{(1-u)/2}},\qquad
 \sum_{0<\mathrm N\alpha\le D}U(\mathrm N\alpha)
       \ll\frac D{(\log(2D))^{1-u}}. \tag{13}
$$
For the axes use that the forbidden proportion is $(1-u)(2q-1)/q^2$. Inserting $\mathcal B(h)$ in the first sum loses at most a factor $O_\eta((\log(2H))^\eta)$ for any fixed $\eta>0$, by Hölder with $t$ large and $U^{t/(t-1)}\le U$. The same reasoning using (12) gives
$$
 \sum_{\substack{0<\mathrm N\alpha\le D,\ 0<|z|\le R\\ b\ne0}}
       U(\mathrm N\alpha)\mathcal B(b\mathrm N(\alpha z))
       \ll_\eta D R^2(\log(2D))^{u-1+\eta}. \tag{14}
$$

## Proof of the full weight estimates

For split primes first take dyadic blocks $D\le d<2D$ with $d\le\sqrt N$ and $H=N/d$. Count parameters in (7), allowing all six generators of each primitive ideal. By (9) and (12), the number of occurrences in such a block at $p\le Tn^2$ is at most
$$
          \ll \frac N{D L}\cdot D\cdot TD=\frac{NTD}{L}.
$$
Indeed $\log H\ge L/2$, $|\alpha|\ll\sqrt D$ and $|z|\ll\sqrt{TD}$. At $p\le TD_p$ the bound instead is $O(NT/L)$ since $|z|\ll\sqrt T$. Each occurrence costs at most $O(N^2/D)$ by (5).

At $p\le Tn^2$ sum the first cost through $Y=L/T$ and use (6) for $d>Y$. This gives
$$
           \ll N^3\big(T\log(2Y)/L+1/Y\big).
$$
At $p\le TD_p$ summing the second cost through $\sqrt N$ gives $O(N^3T/L)$ by a geometric series, and (6) handles the rest. For inert primes $p\le Tn$ we have at most $O(TN/L)$ primes by the prime number theorem. Each has just one rank and costs $O(N^2)$ by $W_n\ll n^2$. This proves (1).

**Very small contribution at the ideal scale.** For $1\le Y\le\sqrt N$, the unweighted count above also shows that outside $O(NT\log(2Y)/L)$ ranks no split prime $p\le TD_p$ occurs with $d\le Y$. By (6), at most $O(N/\sqrt Y)$ ranks have weight exceeding $N^2/\sqrt Y$ at larger $d$. For example for $0\le a<1$, $0<\varepsilon<1-a$, put $T=(\log(2N))^a$ and $Y=\exp(4L^{1-a-\varepsilon})$. Then at density one of the ranks
$$
       \sum_{\substack{r_p=n,\ \mathrm{sp}\\
                       p\le D_p(\log n)^a}} w_p
          \le n^2\exp\big(- (\log n)^{1-a-\varepsilon}\big).
$$

## Prime ranks and fixed multiples

Fix $a\ge1$, put $X=N/a$ and let $n=a\ell$ with $X<\ell\le2X$ prime. For large $N$ we have $\ell>3a$ and $\log X\asymp L$. We show that at most $O_a(SN/L^2)$ ranks have a split prime $p\le S D_p$ or an inert prime $p\le S n$, uniformly for $S\ge1$. This counts the union over **all** annihilators.

For split $p$, (7) gives $0<|z|\le2\sqrt S$. As $d\mid a\ell$, write $d=d_0$ or $d=d_0\ell$ with $d_0\mid a$. Put $h_0=a/d_0$. There are only boundedly many $d_0$ and elements $\gamma\in\mathcal O$ of norm $d_0$, with the bound depending on $a$.

* **When $d=d_0$**, take $\alpha=\gamma$ and $h=h_0\ell$. Write $\beta'=h_0\gamma z=a'+b'\zeta_3$. We require both $\ell$ and $\mathrm N(1+\ell\beta')$ prime. The case $b'=0$ gives a square and is impossible. Apply (9) with the extra primality condition in the variable $\ell$. For fixed $\gamma,z$ this gives $O(X\mathcal B(b'\mathrm N\beta')/(\log X)^2)$ candidates. Sum the loss over $z$ by (12), taking its first radius to be $a$ since $|h_0\gamma|=a/\sqrt{d_0}\le a$. This costs $O_a(S)$.
* **When $d=d_0\ell$**, the prime $\ell$ must split, since an inert prime has even exponent in every norm. Factor $\alpha=\gamma\alpha'$ with $\mathrm N\alpha'=\ell$ by principality and ideal factorization. Here $h=h_0$ is fixed. We require both $\mathrm N\alpha'$ and $\mathrm N(1+h_0\gamma z\alpha')$ prime. Use a box of side $O(\sqrt X)$ containing the annulus $X<\mathrm N\alpha'\le2X$. Both norms on the annulus exceed the sieve cutoff for large $X$, the second being at least $(\sqrt X-1)^2$. At split $q\ge7$ outside $h_0d_0\mathrm Nz$, forbid all four lines of the sieve in (11) with probability one. In the two coordinates of $\mathcal O/(q)\simeq\mathbf F_q^2$ each coordinate must avoid zero and one specified nonzero value. Thus exactly $q^2-(q-2)^2=4q-4$ pairs are forbidden. Ignore inert primes. Formula (8) with $\kappa=2$ gives
$$
           \ll \frac{X\,\mathcal B(a\mathrm Nz)}{(\log X)^2}
$$
candidates. The sum of the loss over $z$ is $O_a(S)$ by the norm estimate following (12). For prime ranks this is the additional sieve for the two ideals of norm $\ell$.

For inert $p$ we have $3n\mid p+1$, so $p=3ja\ell-1$ with $1\le j\ll S$. In the variable $\ell$, the two primality conditions forbid two distinct residues at every $q\ge7$ outside $ja$. By (8) there are $O(X\mathcal B(ja)/(\log X)^2)$ possibilities for each $j$. Sum using $\mathcal B(ja)\le\mathcal B(a)\mathcal B(j)$ and the integer estimate after (12). This completes the exception bound. Overcounting candidates is harmless, as each candidate determines $\ell$ and hence one rank.

Use $S=aT$ to obtain all the stated exclusions on the same ranks. When $d=d_0$, we have $D_p=n^2/d_0\ge n^2/a$, so even $p\le T n^2$ is excluded. When $d=d_0\ell$, we have $D_p=h_0 n\le an$ and there are $O_a(1)$ such ideals, since $\ell$ has only two possible orientations. Their total weight over **all** split primes is $O_a(n)$ by (5). This case cannot occur when $\ell$ is inert.

In particular the [six odd inert sums](../ranks/INERT-SECTORS.md#results) still occur at relative density $1/12$ among prime ranks with the additional condition that every inert contact prime exceeds $nT_n$, for any positive $T_n=o(\log n)$. Apply the exception estimate with the dyadic supremum as after (1). This uses an intersection with a relative density-one set and needs no independence between the sign and size tests.

## A weighted count that includes all annihilators

Put $C_n(T)=\#\{p:r_p=n,\ \mathrm{sp},\ p\le T D_p\}$. We prove for all $T\ge1$
$$
         \sum_{N<n\le2N} U(n) C_n(T)
                  \ll_\eta NT L^{-1+\eta} \qquad(\eta>0). \tag{15}
$$
Take $d\le\sqrt N$ first. On the same dyadic blocks in $d$, replace (9) by (10) and (12) by (14). The result is
$$
   \ll_\eta \frac{NT}{L^{(3-u)/2}}
          \sum_{D\ {\rm dyadic}\le\sqrt N}
               (\log(2D))^{u-1+\eta}
   \ll_\eta NT L^{-(3-u)/2+u+\eta}.
$$
When $d>\sqrt N$ fix $h\le2\sqrt N$ instead. In (11) use $D=N/h$ and sum over $0<|z|\le2\sqrt T$. By the norm estimate after (12) and the weighted integer estimate after (13), this costs
$$
   \ll \frac{NT}{L^{2-u}}
                \sum_{h\le2\sqrt N}\frac{U(h)\mathcal B(h)}h
   \ll_\eta NT L^{-(2-u)+(1+u)/2+\eta}.
$$
At $u=1/3$ both powers are $-1+\eta$. This proves (15).

For completeness, for every fixed $\eta>0$ outside $o(N)$ ranks in the dyadic interval,
$$
         U(n)^{-1}\le L^{(\log3)/2+\eta}. \tag{16}
$$
Indeed the number of split prime divisors up to $N^{1/4}$ has mean $\tfrac12\log\log N+O(1)$ by Mertens in progressions, and variance $O(\log\log N)$. For the latter expand the square, using independence of the divisibility densities at distinct primes up to an error $O(1/N)$ per pair from integer endpoints. Larger prime divisors number at most five for large $N$. Apply Chebyshev's inequality.

Take $T=(\log(2N))^{\delta-\varepsilon}$ with $0<\varepsilon<\delta$ in (15). By (16) the number of ranks with $C_n(T)>0$ is $o(N)+O_\eta(N L^{-\varepsilon+2\eta})=o(N)$ for small enough $\eta$. The inert claim follows by counting primes up to $2N(\log(2N))^{1-\varepsilon}$ directly, proving (2) by dyadic summation. Larger $\varepsilon$ follow by inclusion.

## The inverse-level calculation

For $r_p=n>1$ the [one-step argument](../foundations/DIAGONAL-FROBENIUS.md#how-much-does-one-inverse-branch-cost) bijects the $F_p^j$-preimages of the initial mark with the $F_p^j$-preimages of the target mark, using that $p\nmid n$ on the isogeny kernel. The source reductions remain interior. Each branch cost is one third of its corresponding target preimage's contact depth by the cubic differential identity. Move the target label to zero. For any parameter of positive valuation $c$ outside the labels, its $B_p$ preimages have positive valuations summing to $c$ by the monic polynomial and its constant term. This step holds also over ramified fields, with $v_p(p)=1$. The inverse fibers here have no branch values since the starting point is nontorsion. Iterating gives total cost $m_p$ at every level. This proves the equality in (3).

At split primes $p\ge D_p/4$ by Hasse. By (5), for each ideal $I$ the mean contributions with weights $\log p$ sum to $O_j((\mathrm NI)^{1-j})$. Now $\mathrm NI\ge n$, and there are at most $\tau(n^2)=O_\varepsilon(n^\varepsilon)$ ideals of exponent $n$. For inert primes the sum is $O(n^{2-2j})$ by $p>n$ and $W_n\ll n^2$. This proves the bound in (3).

For the nonexceptional ranks $n=a\ell$ there are $O_a(1)$ ideals. Their split terms at level one each sum to $O(1/T)$ by (5) and $p>TD_p$. The inert terms together cost $O(1/T^2)$ by $p>Tn$ and $W_n\ll n^2$. Since $B_p>Tn$ throughout, level $j$ saves a further factor $(Tn)^{1-j}$. If $\ell$ is inert, the stronger exclusion gives $B_p>Tn^2$ for every contact, including the inert ones since $T\ge1$. Thus $A_{n,j}\le W_n/(Tn^2)^j$ in that case.

At level one, for split primes in the range $T D_p/2<p\le T D_p$ each contribution $w_p/p$ is $O(1/T)$ by (5). Use (15) for dyadic $T$ through $L^2$, including all $p\le D_p$ at $T=1$ by Hasse. The result after weighting by $U(n)$ and summing over $N<n\le2N$ is $O_\eta(N L^{-1+\eta}\log L)$. Above the last cutoff the total per ideal is $O(L^{-2})$ by (5). The number of ideals in the whole block is $O(N\log N)$ by summing $O(N/d)$ over $J$ of norm $d\le2N$. Thus this tail costs $O(N/L)$. For inert primes in $Tn/2<p\le Tn$ each contribution $w_p/p^2$ is $O(1/T^2)$. There are $O(TN/L)$ such primes, so summing over all dyadic $T\ge1$ costs $O(N/L)$. Hence
$$
     \sum_{N<n\le2N}U(n) A_{n,1}\ll_\eta N L^{-1+2\eta}.
$$
Apply (16) and Markov's inequality with $3\eta<\varepsilon$ to obtain (4).

**What is left.** The bounds in (1) count all depths at the specified primes. They allow a positive proportion of exceptional weight at primes above the cutoffs, including the first extra layer at very large primes. In (3) and (4) the mean discounts a unique high-cost branch. At a first contact with $m_p\ge2$ that branch still costs $k_p$ at level one. The [full height comparison](FIXED-ORBIT.md#what-remains-to-bound) for this orbit remains open.

## Independent finite checks

Run [the standard-library check](../../scripts/check_all_layers.py) with `python3 scripts/check_all_layers.py`. At all 277 split primes from 7 through 4096 it computes the annihilator by rotating the reduced point, obtains the Frobenius trace by point counting and tests (7) for each of the six generators of the primitive factor. There are 262 with $d>1$. At the exceptional prime 181, $n=21$, $h=3$, $d=7$, $D_p=63$ and one choice is $\beta=1+5\zeta_3$. At all 284 inert primes in the range it verifies $3n\mid p+1$. Separate checks enumerate both random residue tests at 7, 13 and 19 and average their squared Selberg sums exactly over the eight choices of exclusions at five different cutoffs. The asymptotic bounds use the proofs above.
