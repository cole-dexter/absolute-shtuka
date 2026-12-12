# Spacing the residues in the determinant

**Extensions.** [Cubic descent](../ranks/CUBIC-SECTORS.md) increases the lower constants on the orbit. [First-contact estimates](../ranks/EXACT-SECTORS.md) exclude older factors. [An exterior power calculation](EXTERIOR-COST.md) bounds what changing the interpolation basis alone can achieve.

**Project derivation, for independent review.** We obtain a leading constant on the scale of [Pasten's Theorem 1.1](https://arxiv.org/pdf/2612.02284v1#page=1). We use his arc lemma, his earlier bound on the product of exponents, and the interpolation method in the preprint. We change the interpolation region and also run a real version. The order of magnitude is still vastly smaller than that required by abc. The application to a single elliptic orbit uses additional geometry.

## Results

Let $a+b=c$ be coprime positive integers with $a\le b$. Put
$$
 H=\log c,\quad L=\log H,\quad J=\log L,\quad
 W=\log\operatorname{rad}(abc),\quad V_p=v_p(abc)\log p .
$$
As $H\to\infty$,
$$
                       \boxed{W\ge(3-o(1))LJ .} \tag{1}
$$
The stronger individual estimate, for each fixed $\epsilon>0$, is
$$
 W=o(L^2/J)\quad\Longrightarrow\quad
 v_p(abc)\le(1+o(1))\frac{H}{LJ}\quad(p\ge H^\epsilon).
 \tag{2}
$$
The error is uniform in those primes along any sequence satisfying the hypothesis. In particular if one such prime carries a fraction $\theta$ of $H$ then $\log p\ge(1-o(1))\theta LJ$. Compare the previous factor $\theta/(1+\theta)$ in [our width-one argument](../orbits/SHARP-DEPTH.md#results). A prime as large as $\exp(H/2)$ with exponent two could still carry all the mass of an entry.

For the triple of $[n]P$ from [the fixed orbit](../orbits/DIVISION-DEPTH.md), write $W_n^{\rm rad}=\log R_n$ for its **full** radical, $L_n=2\log n$ and $J_n=\log L_n$. We get
$$
 \boxed{\qquad W_n^{\rm rad}\ge
 \begin{cases}
            (6-o(1)) L_n J_n & \text{all indices},\\
            (9-o(1)) L_n J_n & \text{composite indices}.
 \end{cases} \qquad} \tag{3}
$$
At prime indices the first bound holds even when counting only first-contact primes, as all older primes have rank one. Below we give a separate count for each label and a divisor-dependent constant when the full radical is small. These results do not bound $E_n$ by $o(n^2)$.

## Why the residues are spaced

In the [earlier interpolation](../orbits/SHARP-DEPTH.md#an-interval-of-width-one-for-the-height-calculation) there was a variable for every residue modulo $m$. Here choose $k$ variables and an independent integer spacing $s$, with $m=ks$. Use only the $k$ evenly spaced residues $0,s,\dots,(k-1)s$. Increasing $s$ makes the extra degree charged for corrections smaller relative to the total degree. We pay for this by widening the interval for the height calculation. After normalization the leading term from the width is $H/(kq)$, unchanged, while the correction cost falls to $t/(ks)$. Even the extra width of one needed for shifting the columns is negligible. This also removes the need to separate the equal-correction case from the distinct-correction case.

### Interpolation lemma

Let $q$ be prime, $D=mq$, $K=D+q$. Take integer lifts $v_i\equiv si\bmod m$, $0\le i<k$. For integer $x$ and $y\in\mathbf Z_{\ge0}^k$ put $|y|=\sum_i y_i$ and define
$$
 \mathcal V=\{(x,y): |y|\le K,\quad 0\le Dx+v\cdot y<sK\}.
$$
Then evaluation on $\mathcal V$ is injective for polynomials over $\mathbf Q$ of weighted degree $<D$, using weights $q$ for $x$ and 1 for each $y_i$.

**Proof.** Suppose a nonzero polynomial vanishes there. Scale it to an integer-valued polynomial $P$ on the infinite set $y\ge0$, $Dx+v\cdot y\ge0$ with at least one value nonzero modulo $q$. This is possible by clearing denominators and cancelling the minimum valuation since the set is Zariski dense. Use the functional on $\mathbf F_q[U,T_0,\ldots,T_{k-1}]$ defined on monomials by
$$
  \ell(U^j T^y)=
  \begin{cases}
    P((j-v\cdot y)/D,y)\bmod q & j\equiv v\cdot y\bmod D,\\
    0 &\text{otherwise}.
  \end{cases}
$$
For $a_i\ge0$ with $a_i\equiv v_i\bmod D$, this functional kills $I^K$, where
$$
 I=(U^m-1,\ U^{a_i}T_i-1\ (0\le i<k)).
$$
Indeed in a product of $K$ generators group the factors $U^m-1$ in blocks of $q$, each giving $U^D-1$ in characteristic $q$. Expand fewer than $q$ leftovers into monomials. The grouped differences preserve the support congruence and lower weighted degree by at least $q$ apiece on the underlying polynomial. Each remaining difference $U^{a_i}T_i-1$ preserves the congruence and lowers degree by at least one, since it translates $(x,y)$ by a constant vector. The total decrease is at least $K-(q-1)>D-1$. These differences can be taken on the rational polynomial before reducing the integer values.

A second generating set of $I$ is
$$
                    T_0-1,\qquad U^s T_i-T_{i-1}
                       \quad(0\le i<k,\text{ cyclically}).
$$
In the second quotient $T_0=1$ and the relations around the cycle imply $U^{sk}=1$, then $T_i=U^{-si}$. Both presentations therefore give $\mathbf F_q[U]/(U^m-1)$ with the same images of all variables. The $m$ monomials $U^a T_i$ for $0\le a<s$ span this quotient because $a-si$ runs through the residues modulo $m$.

By successively reducing coefficients modulo $I$, one such monomial times fewer than $K$ generators of the second presentation span the quotient by $I^K$. Their expansions have $U$-degree at most $s-1+s(K-1)=sK-1$ and total $T$-degree at most $K$. Thus every monomial in these expansions on the support of $\ell$ comes from $\mathcal V$. This makes $\ell$ zero, a contradiction.

## The finite and real determinant estimates

Take $q\ge s$, $|v_i|\le D/2$, and use $\mathcal S=\mathcal V\cup(\mathcal V+(1,0))$. Write $\mathcal H$ for the log maximum of the primitive integer coordinates of $(z^x w^y)_{\mathcal S}$ for nonzero rational $z\ne1,w_i$. Let $0<u<1$.

* **Finite case.** Let $p$ be prime and $z,w_i$ be $p$-units with $z\equiv1\bmod p^q$. Suppose positive integer $p$-units $\rho_i,\rho_*\le e^t$ satisfy $\rho_i w_i\equiv\rho_*\bmod p$. Put $G=\log p-t>0$.
* **Real case.** Let $z>1$, $|z-1|\le e^{-qG}$, $|w_i-1|\le e^{-G}$ for $G>0$. Set $t=0$ and $\rho_i=\rho_*=1$.

In both cases,
$$
    (1-u)G\le \frac{\mathcal H}{D}+\frac{t}{m}+O(m u^{-k}) .
 \tag{4}
$$

For clarity, the proof follows [the determinant calculation](../orbits/DEPTH-BOUNDS.md#cost-of-the-determinant). Set $j=x+\lceil K/2\rceil$, so $0\le j\le K+sK/D+2=O(D)$. For a column $l=(x,y)$ put $B_l=\gamma z^j w^y$ with common rational $\gamma$ giving primitive integer coordinates. Take rows
$$
 \begin{aligned}
   A_{r,\nu}(l)&=\binom jr\binom y\nu &&(qr+|\nu|<D),\\
   C_\beta(l)&=B_l\binom y\beta\,\rho_*^{K-|y|}\rho^{y-\beta}
                                    &&(|\beta|<uD).
 \end{aligned}
$$
All multi-indices are nonnegative. Use zero for the second row unless $y\ge\beta$ componentwise. A relation has form $P(x,y)+z^j f^y B(y)=0$ with $f_i=\rho_i w_i/\rho_*$. Comparing the two shifts gives $P(x+1,y)-zP(x,y)=0$ on $\mathcal V$ and thus identically. Its leading weighted part is $(1-z)P_{\rm top}$ if $P\ne0$, so $P=0$. Injectivity also gives $B=0$. The binomial families are independent, giving a nonzero integer minor with all rows.

In the full binomial expansion of $C_\beta$ the coefficient of $A_{r,\nu}$, for $\nu\ge\beta$, is
$$
  \gamma\rho_*^{K-|\beta|}w^\beta\binom\nu\beta
                         (z-1)^r(f-1)^{\nu-\beta}.
$$
Subtract the terms with $qr+|\nu|<D$ by row operations. At $p$ the remainder has valuation at least $D-|\beta|$, since $\gamma$ is a unit. Thus the determinant has log absolute value at least $\sum_\beta(D-|\beta|)\log p$. Its upper bound uses the original rows. Each $A$ row costs $O(D)$ by the binomial theorem, each $C$ row at most $\mathcal H+(K-|\beta|)t+O(D)$. Row norms and term counts add only $O(D)$ per row, since $k,m\le D$ and the number of rows is at most $(m+1)\binom{D+k}k$. Subtract the lower bound and use $K-D=q$ and the row ratio
$$
 \frac{\# A}{\# C}\le m\binom{D+k-1}k\Big/\binom{\lceil uD\rceil+k-1}k
                   \le m u^{-k}.
$$
This gives (4).

In the real case use instead the upper bound **after** subtraction. We have $|\gamma|\le e^{\mathcal H}$ from the column $x=0,y=0$, since $z>1$. Also $|w^\beta|\le2^D$. Every surviving term contains a factor of absolute value at most $e^{-G(D-|\beta|)}$ from $z-1,f_i-1$. All remaining binomial products and the number of terms in an entry are bounded by $\exp(O(D))$ since $j+|y|=O(D)$. Each new row thus costs at most $\mathcal H-G(D-|\beta|)+O(D)$. The determinant still has absolute value at least one, proving (4) again.

## From the determinant to (1) and (2)

Assume $W=o(L^2/J)$. For $H^\epsilon\le p\le H^{3/2}$ use [the earlier binary estimate](../orbits/DEPTH-BOUNDS.md#reduction-to-a-single-prime-power) with parameters $3/2$ and $1/4$, which gives $V_p/H\ll L^{-1/3}=o(1/J)$. This suffices for (2). For $\log p\ge LJ$ use $V_p\le H$. Also $V_p<H/L$ is negligible since $\log p\ge\epsilon L$.

Fix $0<\delta<1/8$ and write $G=(1-\delta)L$. In the remaining finite case we have $3L/2<\log p<LJ$ and $V_p\ge H/L$. Put $t=\log p-G$ and $d=v_p(abc)$. Take $z=-a/b,c/b,c/a$ for $p$ dividing $c,a,b$ respectively, so $v_p(z-1)=d$.

In the real case we will bound $\Delta=\log(b/a)$. It suffices to treat $\Delta\ge H/L$. Set $t=0$, $d=\Delta/G$, $z=c/b=1+e^{-\Delta}$.

In both cases $H/(L^2J)\ll d\ll H$. Write $|z|=\alpha^e$ with distinct prime bases and nonzero signed exponents, and let $A_0=\max_i|e_i|$. Since the numerator or denominator is at least $c/2$,
$$
 (H-\log 2)/W\le A_0\le H/\log 2,\qquad \log A_0=L+O(J).
$$
Choose
$$
 s=\lceil J\rceil,\quad k=\lfloor(1-\delta)J^2\rfloor,\quad
 m=ks,\quad u=1-1/J,\quad \xi=L^{-6}.
$$

### Selecting the columns

For $1\le j\le A_0^{1-\delta/2}$ round $je/A_0$ to an integer vector $g(j)$. Group the rounding errors into boxes with side at most $\xi$ and a central interval of width $\xi$ in each coordinate. When $|e_i|\le A_0^{\delta/4}$ the error never leaves the central interval for large $H$. By [Pasten's product estimate, Theorem 1.10](https://arxiv.org/pdf/1705.09251v4#page=8),
$\sum_{p\mid abc}\log v_p(abc)\le3W+O(1)$, so only $O_\delta(W/L)$ coordinates are left. The log number of boxes is $O_\delta(WJ/L)=o(L)$.

* At $p$, group pairs $(j,\rho)$ with $1\le\rho\le e^t$ by box and by the residue of $\rho\alpha^{g(j)}\bmod p$. Indices in a group are distinct since $e^t<p$.
* Over the reals, take $\rho=1$. In one box, the numbers $\log\alpha^{g(j)}$ have range at most $\log z+\xi W=o(1)$. Group them further by intervals of length $e^{-G}/2$, using $O(e^G)$ intervals per box.

Some group has $N\ge\exp((1-\delta/2)L-G-o(L))\ge\exp(\delta L/3)$ indices. They are distinct modulo $A_0$. By [Pasten's arc lemma 4.1](https://arxiv.org/pdf/2612.02284v1#page=4) there is a prime $q\in((1-\delta)d,d]$ for which every arc of radius $\xi$ contains at least $N\xi$ classes $qj/A_0$ from this group. Indeed the exceptional count in $(d/2,d]$ is $O((d+A_0)/(N\xi^3))=o_\delta(d/\log d)$ by $A_0/d\ll L^2J$, so the prime number theorem on the shorter fixed-proportion interval suffices.

Put $D=mq$, $K=D+q$. Fix $(j_*,\rho_*)$ in this group and choose $(j_i,\rho_i)$ there for $0\le i<k$ with
$$
 \lambda_i=(j_i-j_*)/A_0,\qquad |q\lambda_i-v_i/m|\le\xi,\qquad
 v_i\equiv si\bmod m.
$$
Indeed $si/m=i/k$ and the lemma works on translated arcs. Since $|\lambda_i|\le A_0^{-\delta/2}$ the lifts satisfy $|v_i|\le D/2$ for large $H$. With $w_i=\alpha^{g(j_i)-g(j_*)}$ we have the hypotheses of (4), using $e^{e^{-G}/2}-1\le e^{-G}$ in the real case. In particular $q\ge s$.

### Height and errors

On $\mathcal S$, the numbers $x+\lambda\cdot y$ lie in an interval of width
$$
 B\le sK/D+1+2K\xi/q=s+1+o(1).
$$
At each base $\alpha_i$, the exponent in $|z^x w^y|$ is $e_i(x+\lambda\cdot y)$ up to $K\xi$ by the common box. Clear the minimum at each prime separately. At distance $b'$ from the lower endpoint, the resulting log coordinate is at most
$$
 b'\sum_{e_i>0}e_i\log\alpha_i+(B-b')\sum_{e_i<0}(-e_i)\log\alpha_i+
 2K\xi W\le BH+2K\xi W
$$
since the numerator and denominator each have log at most $H$. Thus $\mathcal H\le BH+2K\xi W$.

Multiply (4) by $k$. We have $kt/m=t/s\le L$, $k\xi W=o(1)$ and
$$
 k m u^{-k}=\exp((1-\delta)J+O_\delta(\log J))=o(LJ).
$$
Since $kB/D\le(1+o(1))/q$, this gives
$$
 ((1-\delta)^2+o(1))LJ\le (1+o(1))H/q+o(LJ).
$$
Now $q>(1-\delta)d$, so $d\le((1-\delta)^{-3}+o_\delta(1))H/(LJ)$. Letting $\delta$ tend to zero after $H\to\infty$ proves (2) and also
$$
          \Delta\le(1+o(1))H/J . \tag{5}
$$

For (1) restrict to $W\le4LJ$. Then (5) gives $\log(abc)=(3-o(1))H$. Among primes $p\le H$ the terms with exponent $\le\sqrt H$ cost at most $W\sqrt H=o(H)$ in total. The product estimate leaves $O(W/L)=O(J)$ larger exponents. The binary estimate above bounds each corresponding $V_p$ by $O(HL^{-1/3})$, so $\sum_{p\le H}V_p=o(H)$. Applying (2) with $\epsilon=1$ to all other terms gives $(3-o(1))H\le(1+o(1))HW/(LJ)$, as required.

## On the fixed orbit

We use [the half and the auxiliary triples](../ranks/ALL-SECTORS.md#separating-the-two-possible-ranks-of-the-half) on $y^2=x^3+9$. Write $H_0=(3,6)$, $P=2H_0$, $B_0=\{O,(0,3),(0,-3)\}$. Group the good primes of $R_n$ by the order $r\mid 2n$ of $\bar H_0$ modulo $B_0$ and the label $U=[r]\bar H_0\in B_0$. For odd $r$ use the parameter $t([r]H_0)$ and for even $r$ use $-x([r/2]H_0-[2]U)^3/9$. Let $H'$ be the log height of the resulting positive triple. We have $H'\asymp r^2$, radical dividing $R_n$ and exponents $3m_p$ for odd $r$, $2m_p$ for even $r$ in the indicated group, where $m_p=1+k_p$. By [the mass calculation there](../ranks/ALL-SECTORS.md#a-triple-for-each-set) the sum of these exponents times $\log p$ in the group is
$$
 (\Lambda(r,U)+o(1))H',\qquad
 \Lambda(r,U)=3c_U(r)\rho(r_{\rm odd}),\quad
 \rho(d)=\prod_{\ell\mid d}(1-\ell^{-2}).
$$
Here $r_{\rm odd}$ is the odd part, $c_U=1/3$ unless $3\mid r$, in which case $c_O=1/4$ and the others are $3/8$. In particular $\sum_U\Lambda(r,U)=3\rho(r_{\rm odd})$.

Assume $W_n^{\rm rad}=o(L_n^2/J_n)$. For fixed $0<\epsilon<1/2$ and $r\ge n^\epsilon$, (2) applies uniformly since $\log H'=2\log r+O(1)$ and $p>r>(H')^{1/3}$ for large $r$. Thus
$$
 \sum_{p\ {\rm in\ group}\ (r,U)}\log p
       \ge (\Lambda(r,U)-o(1))(2\log r)\log(2\log r).
 \tag{6}
$$
This holds even after removing primes of total $m_p\log p$ weight $o(r^2)$ in a group. Counting only first ranks of $P$ means using $r=2n$, and also $r=n$ for odd $n$. This gives $(3\rho(n_{\rm odd})-o(1))L_nJ_n$ for even $n$, $(6\rho(n)-o(1))L_nJ_n$ for odd $n$ under the same full-radical hypothesis.

For the full sum put
$$
 S_n=\sum_{r\mid 2n}\rho(r_{\rm odd})=\tau(2n)
 \prod_{\ell^a\parallel n,\ \ell\ {\rm odd}}
 \left(1-\frac{a}{(a+1)\ell^2}\right).
$$
The weighted mean exponent of an odd prime $\ell^a\parallel n$ is $(1-\ell^{-2})a(a+1)/(2(1+a(1-\ell^{-2})))$. Hence
$$
 \sum_{r\mid2n}\rho(r_{\rm odd})\log r=
 \frac{S_n}{2}\left(\log(2n)-
 \sum_{\ell^a\parallel n,\ \ell\ {\rm odd}}
 \frac{a\log\ell}{\ell^2(1+a(1-\ell^{-2}))}\right).
$$

The correction in parentheses is bounded in absolute value by the convergent sum $\sum_\ell\log\ell/(\ell^2-1)$. The part with $r<n^\epsilon$ costs at most $\epsilon S_n\log n$ in the weighted sum. Summing (6), using $\log(2\log r)=J_n+O_\epsilon(1)$ on the retained range, then letting $\epsilon\to0$ proves
$$
 W_n^{\rm rad}=o(L_n^2/J_n)\quad\Longrightarrow\quad
 W_n^{\rm rad}\ge(3/2-o(1))S_n L_nJ_n. \tag{7}
$$
See also [the refinement using CM ideals](../ranks/SHARP-SECTORS.md).

To prove (3), restrict to $W_n^{\rm rad}\le10 L_nJ_n$. For primes $S_n\to4$. For composite $n$ with $\tau(2n)<8$, the only unbounded families are $n=2\ell,\ell^2$ for odd primes $\ell$, and $S_n\to6$. Otherwise $S_n\ge8\tau(2n)/\pi^2\ge64/\pi^2>6$. This proves (3).

The estimates count distinct primes on a logarithmic scale. The [fixed-orbit objective](../orbits/FIXED-ORBIT.md#what-remains-to-bound) would require nearly the entire quadratic mass at first ranks to survive removal of the repeated factors. A lower bound of order $L_nJ_n$ cannot establish that, even at prime indices.

## Checks and a limitation

Run `python3 scripts/check_spaced_residues.py`. [The script](../../scripts/check_spaced_residues.py) directly enumerates five small regions including negative lifts. It certifies the two row ranks by modular elimination and checks the prime divisibility and real remainder bounds with rational arithmetic. [Lean](../../formal/SpacedResidues.lean) checks both degree budgets and distinctness of the representatives. [The row cost analysis](ROW-COST.md) shows a limitation of the determinant estimate even with exact row lengths and arbitrary subsets of the additional degrees.
