# A determinant estimate beyond every polynomial cutoff

**Project derivation.** A different interpolation set extends the [earlier determinant estimate](../orbits/DEPTH-BOUNDS.md) to every fixed polynomial cutoff, and even to a growing one. It gives a restriction on very deep contacts when the total radical is small. This is an adaptation of [Pasten's preprint, sections 2–5](https://arxiv.org/pdf/2612.02284v1#page=2). We make no claim that the result has been published or that it proves abc.

[A sharper estimate](../orbits/SHARP-DEPTH.md) tracks the constant. [An argument over number fields](../ranks/SECTOR-DEPTH.md) treats individual CM ideals, and [the combined estimates](../ranks/ALL-SECTORS.md) give a divisor-dependent bound at all indices.

## What changes on the fixed orbit

Use [the orbit of $3/128$](../orbits/DIVISION-DEPTH.md). Write $W=\log R_n$ for the weight of the **distinct** primes in the entire triple at $n$, $T=\log n$ and $J_0=\log T$. For any fixed $A>0$ there is $c_A>0$ such that
$$
 \boxed{\displaystyle
 \sum_{\substack{r_p=n\\ p\le n^{c_A J_0/\log J_0}}}
       (1+k_p)\log p
       \ll_A n^2\,\frac{W}{T J_0^A}.} \tag{1}
$$
This includes **every layer** at those primes, without bounding $k_p$ in advance. In particular if $W\le T J_0^B$ for a fixed $B$, then at **each** of the three labels all but $o(n^2)$ of the new weight must be carried by primes above this cutoff for $A>B$. The labels have positive limiting shares along each residue case by the [mass formula](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth). There is a stronger consequence near the scale of [Pasten's general bound](https://arxiv.org/pdf/2612.02284v1#page=1). For **each fixed** $D_0>0$, suppose $W\le D_0 T J_0$. Then at every sufficiently large such rank, **each label must have a new prime** satisfying
$$
       \log p\asymp_{D_0} T J_0,\qquad
       1+k_p\asymp_{D_0}\frac{n^2}{T J_0}.
$$
In particular each such prime would by itself carry a positive fraction of the height, with constants depending only on $D_0$ and the fixed orbit. This is a necessary condition for such a small radical. We do not know if there are infinitely many such ranks.

For a fixed polynomial cutoff $p\le n^a$ the factor $J_0^A$ in (1) can be replaced by
$$
           \exp\!\left(c\,\frac{J_0\log\log J_0}{\log J_0}\right)
$$
for an absolute $c>0$ and all sufficiently large $n$ depending on $a$. The following more general result implies both statements.

## A prime-power estimate for arbitrary triples

Take coprime positive integers $a+b=c$ and put
$$
 H=\log c,\quad L=\log H,\quad J=\log L,\quad B=\log J,\quad
 W=\log\operatorname{rad}(abc),\qquad V_p=v_p(abc)\log p .
$$
All statements concern sufficiently large $H$. Use the following choices of cutoff and gain $M$.

| Cutoff | $M$ |
|---|---|
| $p\le H^s$ for fixed $s\ge1$ | $\exp(c_1 J\log B/B)$ for some absolute $c_1>0$ |
| $p\le H^{c_2 J/B}$ | $J^A$ for any fixed $A>0$ and sufficiently small $c_2=c_2(A)>0$ |

We prove both bounds
$$
 \begin{aligned}
 W\le c_0 L^2/J&\quad\Longrightarrow\quad
               V_p\ll H/M\quad\text{at every prime below the cutoff},\\
 &\sum_{p\text{ below the cutoff}} V_p\ll H\,W/(LM).
 \end{aligned} \tag{2}
$$
Here $c_0>0$ is a sufficiently small absolute constant. Implicit constants may depend on $s$ or $A$. The second estimate is unconditional but is useful only for small enough $W$. The proof uses [Pasten's Theorem 1.10](https://arxiv.org/pdf/1705.09251v4#page=8) in the form $\sum_{p\mid abc}\log v_p(abc)\le 3W+O(1)$ and [his Lemma 4.1](https://arxiv.org/pdf/2612.02284v1#page=4) on arcs.

**Why change the interpolation?** In the earlier binary argument two units of degree can be spent per interpolation step. Large primes require that cost to be nearly one. Using one variable for every residue as in Pasten's paper permits this, but makes the determinant have too many rows. We group residues by the Chinese remainder theorem. A linear polynomial separates one bin of one coordinate from all other bins. We schedule these separations so that every surviving point pays almost one order of vanishing per step.

## Interpolating jets by residue classes

Let $b_1,\ldots,b_r\ge2$ be pairwise coprime and
$$
 m=\prod_i b_i,\qquad k=\sum_i(b_i-1),\qquad
 v_{i,a}\equiv a m/b_i\bmod m\quad(1\le a<b_i).
$$
Choose a prime $q\nmid m$ and an integer $C\ge2$. Put $h=(C-1)^{r-1}$. In the variables $U,T=(T_{i,a})$ over $\overline{\mathbf F}_q$, consider the $m$ points
$$
     U=z,\qquad T_{i,a}=z^{-a m/b_i},\qquad z^m=1 .
$$
For an integer $K\ge b_r$ define
$$
                       Y=\left\lceil\frac{K+r}{1-1/C}\right\rceil.
$$
**Interpolation lemma.** All jets of total order less than $K$ at these points can be prescribed simultaneously by one polynomial of $U$-degree $<2hK$ and total $T$-degree $\le Y$. Jets here mean residues modulo powers of maximal ideals. This works even for $K\ge q$.

**Proof.** Label a point by the $r$ roots of unity $z^{m/b_i}$, which together determine $z$. For a $b_i$-th root of unity $w$ the affine function
$$
              L_{i,w}=\frac1{b_i}\left(1+\sum_{a=1}^{b_i-1}w^a T_{i,a}\right)
$$
is 1 on the bin $z^{m/b_i}=w$ and zero on the other bins of coordinate $i$. This follows from the finite geometric sum.

Maintain a set of active points with positive jet lengths $a_z$, initially $K$, on a product of the $U$-line and an affine subspace in $T$. When some coordinate $i$ has at least $C$ occupied bins choose one bin $w$ as specified below and cut by $L=L_{i,w}=0$. The restriction to the current affine space is nonconstant, because active points have both values. There are two recursive problems.

* **Restriction.** On this hyperplane solve the prescribed jets restricted to it at the points there, with the same lengths. Extend the answer to the old affine space without increasing either degree, using affine coordinates in $T$.
* **Division.** Subtract the lifted answer. At a point on the hyperplane the remaining jet is a multiple of $L$, and the quotient is a jet of length $a_z-1$. Indeed in local coordinates with $L$ one variable, the remaining terms of degree below $a_z$ all contain that variable. Off the hyperplane $L$ is a unit, so divide without decreasing the length. Remove zero lengths, solve for the quotients on the old space, multiply the answer by $L$ and add the lift.

Both problems decrease the sum of active lengths. On a path through this recursion only division steps cost one $T$-degree. At each choice for coordinate $i$, avoid the bins used in the previous $C-1$ **division** steps for that coordinate along the path. At least one eligible occupied bin exists. This rule is inherited through restrictions. A point still active after $t$ divisions, with $t_i$ for coordinate $i$, has escaped a decrease in length at most
$$
                  \sum_i\lceil t_i/C\rceil\le t/C+r
$$
times, since successive escapes on the same coordinate are separated by at least $C$ such steps. Hence $a_z\le K-t(1-1/C)+r$.

**Saving a full coordinate at termination.** Stop when the first $r-1$ coordinates each have at most $C-1$ occupied bins. An empty set needs only the zero polynomial. Otherwise write $a=\max_z a_z$. Every bin of the last coordinate now has at most $h$ points. Lift the jets arbitrarily to the original ambient space, using surjectivity of restriction to an affine subspace. After solving there one can restrict back.

Write $E_i$ for the $b_r$ indicator forms of this last coordinate, indexing bins by $i$. They sum to one and any $b_r-1$ are affine coordinates for the last block by Fourier inversion. Write $Z$ for all remaining coordinates. In each bin choose a vector polynomial $g_i(U)$ of degree $<h$ taking the values $Z$ of the points there. The $U$ values are distinct. Change variables by
$$
                    Z'=Z-\sum_i E_i g_i(U).
$$
This invertible translation sends all the given $Z$ values to zero. Use a polynomial homogeneous of degree $a-1$ in $(E,Z')$, with coefficients in $U$. In bin $i$ divide the required jet by the unit $E_i^{a-1}$. The ratios $E_j/E_i$ for $j\ne i$ and $Z'/E_i$ are local coordinates together with $U-z$, since $E_i=(1+\sum_{j\ne i} E_j/E_i)^{-1}$. In this chart each monomial $E^d (Z')^\gamma$ divided by $E_i^{a-1}$ becomes a distinct monomial of order $a-1-d_i$ in the ratios, and all ratio monomials through degree $a-1$ occur.

Thus the coefficient of this monomial needs a prescribed residue modulo $(U-z)^{\max(0,a_z-a+1+d_i)}$ at each point in bin $i$. Over **all** bins the sum of the required lengths is at most
$$
                 h\sum_i(1+d_i)=h(b_r+a-1-|\gamma|).
$$
Univariate Hermite interpolation provides the coefficient with degree below this bound. Substituting for $Z'$ adds at most $(h-1)|\gamma|$ to the $U$-degree and keeps $T$-degree at most $a-1$. Thus the $U$-degree remains below $2hK$. Using only Hermite interpolation on the original points would have charged $K$ separately for every point in every bin.

Along the entire path the $T$-degree used is thus
$$
          t+\max_z a_z-1\le K+r+t/C-1\le Y ,
$$
since a positive length forces $t\le(K+r)/(1-1/C)$. Neither restriction nor multiplication by the separating forms increases $U$-degree. This proves the lemma. $\square$

## From jets to a determinant

Take $D=mq$, $K=D+q$ and $|v_i|\le D/2$, flattening the double index. Replace the interpolation region of [the earlier proof](../orbits/DEPTH-BOUNDS.md#interpolation-with-fewer-variables) by
$$
 \mathcal V=\{(x,y)\in\mathbf Z\times\mathbf Z_{\ge0}^k:
             |y|\le Y,\quad 0\le Dx+v\cdot y<2hK\},
 \qquad \mathcal S=\mathcal V\cup(\mathcal V+(1,0)).
$$
Rational polynomials of weighted degree $<D$ with weights $(q,1,\ldots,1)$ inject on $\mathcal V$. Indeed use the same nonzero functional $\ell$ on $\mathbf F_q[U,T]$ from a hypothetical vanishing polynomial, with $\ell(U^j T^y)$ supported on $j\equiv v\cdot y\bmod D$. Its finite differences kill $I^K$, where
$$
       I=(U^m-1,\ U^{a_i}T_i-1:\ 1\le i\le k),\qquad
       a_i\ge0,\quad a_i\equiv v_i\bmod D .
$$
Specifically $(U^m-1)^q=U^{mq}-1$ costs $q$ weighted degrees and the other generators cost at least one each. Rounding the exponent of the first generator down to a multiple of $q$ loses at most $q-1$ degrees. The quotient by $I$ is reduced since $q\nmid m$, and over the algebraic closure $I^K$ is the intersection of the $K$-th powers of the maximal ideals of the displayed points by comaximality. The interpolation lemma therefore gives a spanning set for the quotient by $I^K$. This remains a spanning set over $\mathbf F_q$ by invariance of matrix rank under extension. All these monomials are killed by $\ell$ because the supported ones correspond to $\mathcal V$, a contradiction.

Suppose $h\le m$, $r\le m$ and $k\le D$. For $Q\ge2$ take rational $Q$-units $z\ne1,w_i$ with $z\equiv1\bmod Q^q$ and positive integer $Q$-units $\rho_i,\rho_*\le e^t$ with $\rho_i w_i\equiv\rho_*\bmod Q$. Here $z$ is now a rational number. Put $G=\log Q-t>0$. Denote by $\mathcal H$ the logarithm of the maximum absolute primitive integer coordinate of $(z^x w^y)_{\mathcal S}$. For $0<u<1$ we get
$$
     (1-u)G\le\frac{\mathcal H}{D}
          +\left(\frac YD-1\right)t+O(m u^{-k}). \tag{3}
$$
Use the [determinant proof](../orbits/DEPTH-BOUNDS.md#cost-of-the-determinant) with this $\mathcal V$. The shift $j=x+\lceil Y/2\rceil$ satisfies $0\le j\le Y+2hK/D+2=O(D)$, and $Y=O(D)$. Hence each binomial product costs $O(D)$ in logarithm, as does the row-count logarithm. Independence follows by comparing $x$ and $x+1$ and applying the injection just proved. Each extra row indexed by $|\beta|<uD$ costs at most $\mathcal H+(Y-|\beta|)t+O(D)$ and contributes $(D-|\beta|)\log Q$ to the divisibility bound. Using the same row ratio $\le m u^{-k}$ gives (3). The enlargement by $h$ will instead matter in estimating $\mathcal H$.

## Uniform parameters including a growing cutoff

Suppose $1\le s\le J$ and $p\le H^s$, with $s$ now allowed to vary. Assume $W\le c_0 L^2/J$. We may restrict to $V_p>H/L$ as both gains $M$ in (2) are $o(L)$. Here is the congruence construction, with the constants included to show uniformity.

Use $z=-a/b$ if $p\mid c$, $z=c/b$ if $p\mid a$ and $z=c/a$ if $p\mid b$. Then $v_p(z-1)=v_p(abc)$. Write $|z|=\alpha^e$ as a product of primes to nonzero signed powers and set $A_0=\max_j |e_j|$. As in [the earlier argument](../orbits/DEPTH-BOUNDS.md#producing-the-congruences),
$$
     (H-\log2)/W\le A_0\le H/\log2,\qquad
     \sum_j\log|e_j|\le3W+O(1).
$$
Thus $\log A_0=L+O(J)$. Take $Q=p^\nu$ with the least positive exponent reaching $\log Q\ge L/4$. If $\nu>1$, take $G=\log Q$ and $t=0$. Otherwise take $G=L/4$ and $t=\log Q-G$. Then
$$
 L/4\le G\le L/2,\quad 0\le t\le sL,\qquad
 d=\lfloor v_p(abc)/\nu\rfloor\asymp V_p/\log Q\gg H/L^3 .
$$

Round $je/A_0$ to an integer vector $g(j)$ for $1\le j\le A_0^{3/4}$. Group the errors in boxes of side at most $\xi=L^{-6}$ with a central interval of that width about zero in each coordinate. Only coordinates of size $|e_i|>A_0^{1/8}$ can leave their central intervals, so only $O(W/L)$ coordinates matter by the product bound. The log number of occupied boxes is $O(WJ/L)\le L/8$ for small enough $c_0$. Group the pairs $(j,\rho)$ with $1\le\rho\le e^t$ also by $\rho\alpha^{g(j)}\bmod Q$. All corrections are units because either $t=0$ or $Q=p$. By pigeonhole some group has at least
$$
        N\gg A_0^{3/4}\exp(-G-L/8)\gg \exp(L/10)
$$
members for large $H$, using the lower bound for $\log A_0$. The indices are distinct modulo $A_0$ because $e^t<Q$ and $j<A_0$.

By Pasten's arc lemma all but $O((d+A_0)/(N\xi^3))=o(d/\log d)$ integers in $(d/2,d]$ send these indices divided by $A_0$ into every arc of radius $\xi$ modulo one, with at least $N\xi$ hits per arc. Choose such a prime $q$, so $q>m$ for any $m\le L$. Fix a pair $(j_*,\rho_*)$. For each required class $v_i\bmod m$ choose a pair $(j_i,\rho_i)$ in the group with $q(j_i-j_*)/A_0$ within $\xi$ of $v_i/m$ modulo one. Then with appropriate integer representatives,
$$
 \lambda_i=(j_i-j_*)/A_0,\quad |\lambda_i-v_i/D|\le\xi/q,
 \quad |v_i|\le D/2,\qquad
 w_i=\alpha^{g(j_i)-g(j_*)},\quad \rho_iw_i\equiv\rho_*\bmod Q .
$$
The bound on $v_i$ uses $|\lambda_i|\le A_0^{-1/4}$. Also $z\equiv1\bmod Q^q$.

The range of $x+\lambda\cdot y$ on $\mathcal S$ is at most $2hK/D+1+2Y\xi/q=O(h)$. Each prime exponent in $|z^x w^y|$ thus has range $O(h|e_j|+Y\xi)$ by the error boxes. Clearing minimum exponents and using $\sum_j|e_j|\log\alpha_j\le2H$ gives
$$
       \frac{\mathcal H}{D}\ll
           \frac{hH\log Q}{m V_p}+\xi W .
$$
Write $w=1-u$ for the fraction of degree reserved in (3). In the applications below,
$$
 C=\lceil 64s/w\rceil+1,\quad
 m\le L,\quad h\le m,\quad
 k\le D,\quad m u^{-k}=o(wL),\quad
 s/m=o(w),\qquad w\ge 1/J .
$$
Thus $Y/D-1=1/(C-1)+O(1/m+r/D)$, and the correction in (3) costs at most $wL/64+o(wL)$. Absorbing it and the determinant error into $wG\ge wL/4$ gives
$$
                        V_p\ll\frac{s h}{w m} H . \tag{4}
$$

### Choices of blocks

**Fixed $s$.** Use $w=B/J$ and $r=\lfloor J/(16B)\rfloor$. Take $r$ distinct primes $b_i$ between $J$ and $2J$, possible by the prime number theorem. Then $\log m=(1/16+o(1))J$, $k\le 2Jr$, and $k\log(1/u)\le 2wk\le J/4$. This gives the required determinant error. Also $s/m=o(w)$, $C-1\le 65sJ/B$ and
$$
 \log\frac{wm}{sh}
 \ge r\log\frac B{65s}+\log\frac{B}{sJ}
 \ge \frac{J\log B}{40B}
$$
eventually. This proves the first choice of gain by (4).

**Growing $s$.** Put $a_* = 4(A+2)$, $r=\lceil a_* B\rceil$, $Z=J/(16r)$ and take $r$ distinct primes in $[Z,2Z]$. Here $Z/\log Z\gg_A J/B^2\gg r$. Use $w=1/2$. We have $\log m\sim a_*B^2=o(J)$ and $k\le J/8$. Thus $m u^{-k}=o(wL)$. Set $s=c_2 J/B$ with $c_2=1/(10^4 a_*)$. Then $s/m=o(w)$, $C-1\le129s\le Z/2$ eventually and
$$
                    wm/(sh)\ge 2^{r-1}/s\gg J^A .
$$
This proves the second choice of gain. In each case the inequalities on $C$ and the $b_i$ give $h\le m$, and $k\le D$ follows already from $\sum_i(b_i-1)\le m-1$.

### Summing the estimates

When $W>c_0 L^2/J$, the second claim in (2) follows from $\log(abc)\le3H$ since $M=o(L/J)$. Otherwise, the terms with $v_p(abc)<\sqrt H$ cost at most $W\sqrt H$. The product bound leaves $O(W/L)$ other primes, to which the first claim applies. This proves (2).

Apply (2) to the absolute entries of the [orbit triple](../orbits/DIVISION-DEPTH.md#an-exact-local-formula), ordered with the largest last. Now $H=3\hat h_E(P)n^2+O(1)$ and $L=2T+O(1)$. At rank $n$ we have $V_p=3(1+k_p)\log p$. This proves (1), decreasing constants in the cutoff or the gain as necessary. The prime-wise estimate also bounds **any one** depth in this range when $W\le c_0 L^2/J$, even in cases where the sum estimate is vacuous.

## When a single prime has to carry a positive fraction

The saving of one coordinate at termination gives a third choice of parameters. With $s_*=\sqrt{J\log J}$, some absolute $c>0$ and $\delta=1/8000$, we have uniformly for $s_*\le s\le\delta J$
$$
 \begin{aligned}
 W\le c_0 L^2/J,\quad p\le H^s
      &\quad\Longrightarrow\quad V_p\ll H\exp(-cJ/s),\\
 \sum_{p\le H^s}V_p&\ll H\,\frac{W}{Ls}\exp(-cJ/s).
 \end{aligned} \tag{5}
$$
In particular under the first hypothesis a single prime with $\log p=o(LJ)$ contributes $o(H)$, regardless of depth.

Take $r=\lfloor J/(2000s)\rfloor\ge4$, $w=1/2$, and $r$ primes between $300s$ and $600s$. There are enough primes by the prime number theorem since $s^2\ge J\log J$ and $\log s\le\log J$. Then $k\le0.3 J$, $\log m=O(J(\log s)/s)=o(J)$, $s/m=o(1)$ and $C-1\le129s$. This time
$$
        \frac m{sh}\ge 300\left(\frac{300}{129}\right)^{r-1}.
$$
This verifies the parameter requirements above (4) and proves the individual estimate with some $c'>0$. The discarded range $V_p\le H/L$ satisfies it as well, since $J/s_*=o(J)$.

For the sum, first assume $W\le c_0L^2/J$. For primes with $s_*\le x=(\log p)/L\le s$, apply the individual estimate at $x$. Since $(s/x)e^{-c'J/(2x)}$ is bounded uniformly for $x\le s\le J$, this gives
$$
       V_p\ll H\,\frac{\log p}{Ls}\exp(-c'J/(2s)).
$$
Below $H^{s_*}$ use the product bound as before. Their total is $O(W\sqrt H + HW\exp(-c'J/s_*)/L)$, absorbed since $J/s_*\gg\log J$ with ratio tending to infinity. For $W>c_0L^2/J$ the second estimate follows from the trivial $3H$ bound. This proves (5) with $c=c'/2$.

On our orbit, $W\le D_0 T J_0$ gives $W\le D_1 LJ$ for fixed $D_1$. Choose $s=\eta J$ for a sufficiently small constant $\eta=\eta(D_1)>0$. By (5) the total below $H^{\eta J}$ is
$$
             \ll H (D_1/\eta)\exp(-c/\eta).
$$
The new mass at each label measured in $V_p$ is $\gg H$, with an absolute constant for this orbit. Choose $\eta$ so that the estimate just obtained is less than half that lower bound. There are at most $D_1/\eta$ primes above the cutoff, and each has $\eta LJ<\log p\le D_1 LJ$. Hence at each label some prime of exact rank $n$ has $V_p\gg_{D_1}H$. Dividing by $3\log p$ proves the asserted depth bounds. Combined with [the concentration estimate](../ranks/CM-RANK.md#from-weighted-primes-to-a-product-distribution) this precludes $W=O(TJ_0)$ on a sequence where $S(n)\to\infty$.

## A limit of optimizing the interpolation region

Can we bound a single prime of size $H^{s}$ with $s$ comparable to $J$ simply by a cleverer interpolation set? The following obstruction applies even if one proves injectivity directly without using jets. It concerns the **sufficient inequalities in this method**. It imposes no restriction on other ways of estimating a determinant.

Keep $D=mq$ and the full space of polynomials of weighted degree $<D$. Allow **any** evaluation set of integer pairs $(x,y)$ with $y\ge0$, $|y|\le Y=(1+\zeta)D$, $\zeta\ge0$, and at most $R$ possible $x$ at each $y$. A strip of width $2hK$ in $Dx+v\cdot y$ as above permits $R=O(h)$. Injectivity requires
$$
 \frac mR\le(k+1)(1+\zeta+1/D)^k .
$$
Indeed the space has dimension
$$
  \sum_{i=1}^m\binom{iq+k-1}k
  \ \ge\ \binom{D+k-1}k\sum_{i=1}^m(i/m)^k
  \ \ge\ \frac m{k+1}\binom{D+k-1}k .
$$
The first inequality follows factor by factor. There are at most $R\binom{Y+k}k$ points, and the ratio of the two binomials is at most $(1+\zeta+1/D)^k$.

At a prime with $\log p=sL$, $s\ge1$, the construction has $G=L/4$ and $t=(s-1/4)L$. For the correction term to fit in $wG$ and the same row error bound to be $O(wL)$ requires
$$
      \zeta\le w/(4s-1),\qquad k w\le k\log(1/u)\le J+O(1).
$$
Thus if $k\le D$,
$$
     \frac{wm}{sR}\ll
        \frac{J+1}{s}\exp\!\left(\frac{J+O(1)}{4s-1}\right).
$$
When charging height by the width as in (4), the expression on the left is the available saving up to constant factors. It stays bounded for $s\gg J$. In the growing range $s_*\le s=o(J)$ the exponential dependence on $J/s$ in (5) is of the right order for this calculation. To save an unbounded factor at $s\asymp J$ one must improve another input, for example the row cost, the congruences or the height estimate itself. Merely proving a sharper interpolation lemma while keeping these budgets cannot suffice.

## Independent checks

[JetBudget.lean](../../formal/JetBudget.lean) checks the scheduling, length and degree inequalities in the recursion. [The matrix test](../../scripts/check_jet_budget.py) compares direct Hasse evaluation with a calculation in characters, including jets in characteristic two. It tests the terminal interpolation separately with four bins, two points per bin and rank 448. A negative control with 105 monomials has rank 87 for 90 conditions after lowering the degree. Neither check proves the determinant estimate. The argument above supplies the geometry and the asymptotics.

## What remains beyond this bound

The determinant can control arbitrarily deep small-prime contributions even where the [unconditional layer estimate](../orbits/LAYER-BOUNDS.md) charged only a capped amount. The hypothesis on the radical is expensive. In the range $W$ comparable to $n^2$, where the desired qualitative abc inequality could still fail, (1) gives no saving. And for any value of $W$ the weight above the cutoff is uncontrolled. No assertion here excludes a large contribution from the first excess layer $k_p=1$ at very large primes.
