# How far up a first contact can we count?

**Project result on the fixed orbit.** At **every** large rank $n$, for every fixed $\delta>0$, the total logarithmic weight in the following ranges, counting **all layers**, is $o(n^2)$.

| Reduction prime | Contacts covered |
| --- | --- |
| Split, $p\equiv1\bmod3$ | $p(1+k_p)\le n^{4-\delta}$ |
| Inert, $p\equiv2\bmod3$ | $p(1+k_p)\le n^{3-\delta}$ |

There is a power saving, also for the corresponding **initial layers of deeper contacts**. For instance the first $\lfloor\sqrt n\rfloor$ layers at split primes up to $n^{13/4}$ have negligible weight. A sieve gives a sharper result sensitive to the individual CM ideal. We give the implications for [class groups at composite levels](#counting-the-composite-correction) separately.

The [desired estimate](FIXED-ORBIT.md) would force almost all the weight onto **locally indivisible marks** at primes beyond these cutoffs. Proving that indivisibility remains open.

## Two bounds on the same sum

Use $E:y^2=x^3+576$, $P=(-15/4,183/8)$, $\mathcal O=\mathbf Z[\zeta_3]$ and the [quotient point](../ranks/CM-CUTOFF.md#the-division-ideal) $Q=\phi(P)$. At $p\ge5$ put
$$
 r_p=\operatorname{ord}(\bar Q),\quad k_p=\max\{j:P\in p^j E(\mathbf Q_p)\},\quad
 w_p=(1+k_p)\log p,\quad
 W_n=\sum_{r_p=n}w_p,\quad E_n=\sum_{r_p=n} k_p\log p.
$$
Work at one rank $n\ge2$. Then $3n\mid N_p=\#E(\mathbf F_p)$, so $p>n$ by Hasse. The [ideal mass formula](../ranks/IDEAL-MASS.md) gives $W_n\asymp n^2$. For a split prime choose a place with annihilator $I=\operatorname{Ann}_{\mathcal O}(\bar Q)$ of additive exponent $n$. Put $D=NI$ and $\Phi_I=\#(\mathcal O/I)^\times$. Then $n\le D\le n^2$. Its conjugate has the same $D,\Phi_I$. Upper bounds may count both places.

For $X\ge2$, $B\ge1$ real define $T_{\rm sp}(X,B)$ and $T_{\rm in}(X,B)$ by summing $\min(1+k_p,B)\log p$ over split and inert primes respectively with $r_p=n,\ p\le X$. Then
$$
 \begin{aligned}
 T_{\rm sp}(X,B)
 &\ll\sum_{I\text{ of exponent }n}
      \min\left(D,\frac{BX\log(2X)}{D}\right)
 \ll \tau(n^2)\sqrt{BX\log(2X)},\\
 T_{\rm in}(X,B)&\ll BX\log(2X)/n .
 \end{aligned} \tag{1}
$$
Here $\tau$ counts positive divisors. The first entry in the minimum follows from the [pole height bound](../ranks/CM-CUTOFF.md#the-bound-includes-every-layer) for a generator of $I$. The second follows because the [split Frobenius](FIXED-ORBIT.md#a-vanishing-error-at-every-rank) satisfies $N\pi=p$ and $\pi-1\in I$. A disk of radius $2\sqrt X$ contains $O(X/D)$ **nonzero** elements of $I$, by scaling the Eisenstein lattice. A fixed $\pi$ determines $p$. Take the geometric mean and use the count of ideals. At an inert prime $3n\mid p+1$, giving $O(X/n)$ possibilities.

For $Y\ge2$, let $U_{\rm sp}(Y),U_{\rm in}(Y)$ sum $\min(1+k_p,Y/p)\log p$ over the respective rank primes $p\le Y$. Then
$$
 U_{\rm sp}(Y)\ll\tau(n^2)\sqrt Y\log(2Y),\qquad
 U_{\rm in}(Y)\ll Y\log^2(2Y)/n . \tag{2}
$$
Indeed on each dyadic interval $(X/2,X]$ the cap is at most $2Y/X$. Sum the counting bound over these intervals **before** taking the minimum with $D$. This gives $O(Y\log^2(2Y)/D)$ per split ideal and proves (2). These estimates include the entire weight at $p(1+k_p)\le Y$. Thus the bounds in the introduction are respectively $O_\epsilon(n^{2-\delta/2+\epsilon})$ and $O_\epsilon(n^{2-\delta+\epsilon})$, interpreting an empty range as zero. They also bound the excess alone.

## Retaining the arithmetic of each ideal

Define a scale for every rank prime by
$$
 V_p=\begin{cases}
 \Phi_I^2 & p\text{ split},\\
 n^2\varphi(3n) & p\text{ inert}.
 \end{cases}
$$
Here $\varphi$ is the ordinary Euler function. The scale is $D^{2-o(1)}$ at split primes and $n^{3-o(1)}$ at inert primes by the prime-power formula. Uniformly for $0<\eta\le1$,
$$
 \boxed{\displaystyle
 \sum_{r_p=n}\min\left(w_p,\frac{\eta V_p}{p\log\log(10n)}\right)
 \ll\eta n^2.} \tag{3}
$$
There is **no size cutoff** in (3). In particular a vanishing fraction of $W_n$ can have $p\,w_p\le\eta_n V_p/\log\log(10n)$ when $\eta_n\to0^+$.

For $B\ge1$ and any fixed $\epsilon>0$ we also have
$$
 \boxed{\displaystyle
 \sum_{\substack{r_p=n\\p\le\eta V_p/B}}\min(1+k_p,B)\log p
 \ll_\epsilon \eta n^2 + B n^\epsilon.} \tag{4}
$$
Thus if $E_n=o(n^2)$, for every sequence $\eta_n\to0^+$ the primes with $k_p=0$ and $p>\eta_n V_p$ carry $W_n-o(n^2)$. Indeed primes with $k_p>0$ have $w_p\le2 k_p\log p$. Even without that hypothesis, among primes with $p\le\eta_n V_p$ the sum of the weights differs from their contribution to $E_n$ by $o(n^2)$, by (4) with $B=1$.

For instance take $n=3^j$. At the infinity label all rank primes are split with $I=(n/3)(1-\zeta_3)$ and $\Phi_I=2n^2/9$. This label carries $(1/4+o(1))W_n$ by the [label calculation](../ranks/IDEAL-MASS.md#the-three-labels-within-one-ideal). Consequently if the desired estimate holds, for some constant $c>0$ every sufficiently large $3^j$ has a prime of that label with $k_p=0$ and $p>c n^4$. If the largest prime of this label were $o(n^4)$ along a subsequence, (4) would give $\liminf E_n/W_n\ge1/4$ there.

### Proof of the sieve estimate

For a fixed split ideal the number of possible rank primes up to $X$ is
$$
 \ll\frac{X}{\Phi_I\log(2+X/D)} . \tag{5}
$$
For inert primes the same bound holds with $D=3n,\ \Phi_I=\varphi(3n)$, using $p\equiv-1\bmod 3n$. Here are details of the elementary Selberg upper bound sieve for uniformity in the modulus.

Work in $\mathcal O$ or $\mathbf Z$, with modulus of norm $D$ and residue $1$ or $-1$ as appropriate. Write the candidates as $\pm1+\alpha z$ with $(\alpha)$ the modulus. Put $s=X/D$. For bounded $s$ the nonzero lattice point count suffices. Otherwise take the disk $|z|\le2\sqrt s$ or interval $|z|\le2s$. For each ideal $d$ coprime to the modulus the condition $d\mid(\pm1+\alpha z)$ specifies one residue class. Its count is
$$
 \frac{A}{Nd}+O(1+\sqrt{s}),\qquad A\asymp s,
$$
by tiling with scaled copies of a fixed fundamental region and counting boundary tiles. The interval has error $O(1)$. The constant in the displayed error is independent of $d$.

Let $Z=s^{1/16}$ and use squarefree ideals of norm at most $Z$ coprime to the modulus, including the unit ideal. Write $\Phi_d$ for the ring totient and $G=\sum_d1/\Phi_d$. Choose real weights by
$$
 \sum_{d:\,l\mid d}\lambda_d/Nd=\mu(l)/(G\Phi_l)
$$
on this finite divisor-closed set, using the ring Möbius function. Inversion gives $\lambda_1=1$ and $|\lambda_d|\le Nd/\Phi_d\le Z$. For the latter bound write a multiple as $dr$ and bound the restricted sum of $1/\Phi_r$ by $G$. A candidate of prime norm exceeding $Z$ has squared divisor sum $(\sum_{d\mid(\pm1+\alpha z)}\lambda_d)^2=1$. Summing these squares over the whole region, the main term is
$$
 A\sum_{d,e}\frac{\lambda_d\lambda_e}{N[d,e]}
  =A\sum_l\Phi_l\left(\sum_{l\mid d}\lambda_d/Nd\right)^2=A/G.
$$
The identity uses $\sum_{l\mid(d,e)}\Phi_l=N(d,e)$. The total error is $O(Z^4\sqrt s)$ by the $O(Z)$ count of ideals. There are at most $O(Z)$ additional primes of norm at most $Z$.

Finally $\sum_{Nr\le Z}1/Nr\gg\log Z$ by the lattice count up to units. Split each $r$ into a part supported on the modulus and a coprime part. The former contributes at most $D/\Phi_I$ by a geometric series at each prime. Grouping the latter by its radical $d$ contributes at most $G$, since the reciprocal norm sum over ideals of given squarefree radical $d$ is $1/\Phi_d$. Hence $G\gg(\Phi_I/D)\log Z$, giving (5) including the error.

### Summing the bounds

For a split ideal sum $1/p$ up to $n^6$ using (5) on dyadic intervals. Only $p\ge D/4$ occur, so the sum is $O(\log\log(10n)/\Phi_I)$ by the harmonic sum over interval indices. The inert calculation is identical with its own $D,\Phi_I$ since $p\ge3n-1$. Beyond $n^6$ the sum of $1/p$ over the entire rank is $O(n^{-4})$ by $W_n\ll n^2$. Multiply by the caps in (3) and use $V_p\ll n^4$ and
$$
                    \sum_{I\text{ of exponent }n}\Phi_I=J_2(n)\le n^2 .
$$
This proves (3).

For (4) use (5) at $X=\eta V_p/B$ when $X\ge D^{1+\epsilon/4}$. Now $\log(2+X/D)\gg_\epsilon\log X$, so the cost per ideal is $O_\epsilon(BX/\Phi_I)=O_\epsilon(\eta\Phi_I)$ in the split case and $O_\epsilon(\eta n^2)$ in the inert case. When $X<D^{1+\epsilon/4}$ the unsieved lattice bound gives $O(B D^{\epsilon/4}\log(2n))$ per ideal, totaling $O_\epsilon(B n^\epsilon)$ since $D\ll n^2$ and $\tau(n^2)=n^{o(1)}$.

**Distribution across ideals.** For any fixed $a,\rho>0$, at most $1-F(a)+o(1)$ of $W_n$ can come from split primes satisfying
$$
             p\,w_p\le n^4/(\log n)^{2a+\rho}, \tag{6}
$$
where $F$ is the [Dickman distribution function](../ranks/CM-RANK.md#the-distribution-used-here). The same bound holds for the first $B$ layers at split primes with $pB\le n^4/(\log n)^{2a+\rho}$ for fixed $B$. Indeed by [the upper tail of the norm](../ranks/CM-RANK.md#the-two-tails-of-the-norm), the smaller ideals $D<n^2/(\log n)^a$ already cost at most this fraction. For the rest,
$$
 \Phi_I/D\ge\prod_{\ell\mid n}(1-1/\ell)^2\gg(\log\log(10n))^{-2},
$$
using Mertens' product below $\log n$ and the elementary count of larger factors of $n$. Apply (3) or (4) with $\eta=(\log n)^{-\rho/2}$. Along ranks with $S(n)\to\infty$ as in [the concentration estimate](../ranks/CM-RANK.md#a-statement-for-general-ranks), even adding all inert weight is harmless. For example, on products of the split primes through $x$, at least $e^{-\gamma}-o(1)$ of the weight lies at split primes with $p\,w_p>n^4/(\log n)^{2+\rho}$.

### Consequences for the largest contacts

These bounds lead to two unconditional alternatives on the actual orbit. In both, assume only that the rank tends to infinity. The constants do not depend on that rank.

* At **every rank** there is a constant $c>0$ such that at least half of $W_n$ comes from $p^{1+k_p}> c n^2\varphi(3n)$. Under the extra hypothesis $E_n=o(n^2)$ we may insist on $k_p=0$ for this half, possibly decreasing $c$.
* At **every rank divisible by three**, for any fixed $a,\rho>0$, at least $(F(a)/4-o(1))W_n$ comes from split primes at the infinity label satisfying $p\,w_p> n^4/(\log n)^{2a+\rho}$. The same lower bound holds for the condition $p^{1+k_p}> n^4/(\log n)^{2a+\rho}$ in place of the condition on $p\,w_p$. If $E_n=o(n^2)$ then at least this much weight comes from $k_p=0$ at primes above $n^4/(\log n)^{2a+\rho}$. For instance $a=1$ gives a share of about 14% of the whole rank.

For the first assertion the inert threshold is a constant times $V_p$, so (4) with $B=3$ makes the share of contacts below it as small as desired by choosing $c$ sufficiently small. Indeed if $p^{1+k_p}\le c n^2\varphi(3n)$ then $1+k_p\le3$ for large $n$ since $p>n$. For split primes up to $3c n^3$, the first three layers cost $o(n^2)$ by (1). Discarding every exceptional prime under the extra hypothesis costs at most $2E_n$.

For the second assertion recall that the infinity label is exactly the event $3\mid d$ for $d=n^2/D$ under the [ideal distribution](../ranks/IDEAL-MASS.md#the-three-labels-within-one-ideal). Its probability is $1/4$ and it excludes inert primes. The factor at 3 is independent of all the others under the normalized ideal totients. Conditioning on this label multiplies $d$ with its 3-part removed by three, adding at most $\log 3$ to its logarithm. The [upper tail estimate](../ranks/CM-RANK.md#the-two-tails-of-the-norm) therefore still holds conditionally, by continuity of $F$. The total normalized error in passing to actual weights is $o(1)$. Apply the proof of (6) on this label. For the prime-power assertion use the capped version with $B=4$, since larger depths already give $p^{1+k_p}>n^4$. The conditional assertion again follows by discarding at most $2E_n$.

The prime-power assertions do not imply the same size for a single prime factor. For example, a single squared prime of size near $n^2$ would pass a test for a prime power near $n^4$.

## Counting the composite correction

Now consider [class group maps over a composite torsion field](../division/COMPOSITE-SELMER.md). Two sums occur, one from the local allowances and one from a global obstruction to realizing those allowances. **Neither sum is the marked excess** $E_n$. The following estimates improve how far we can separate all three.

Use any subset $\Sigma$ of the rank primes. For $p\ne q$ in $\Sigma$ let $h_{pq}$ be the largest $h$ for which the full $E[p^h]$ is rational over the residue field at a place of the CM field above $q$, and $g_q$ the number of such places. For fixed $j\ge1$ consider
$$
 A_j(X)=\sum_{\substack{q\in\Sigma,\ q\le X\\p\in\Sigma\setminus\{q\},\ h_{pq}\ge j}}
       g_q h_{pq}\log p .
$$
Superscripts denote the type of **$q$**. Uniformly in $X\ge2$ and $\Sigma$,
$$
 A_j^{\rm in}(X)\ll_{j,\epsilon}n^\epsilon X/n^{j+1},\qquad
 A_j^{\rm sp}(X)\ll_{j,\epsilon}n^\epsilon\sqrt X/n^j. \tag{7}
$$
In particular the full local correction $\log J$ is negligible on any subset restricted to $q\le n^{4-\delta}$ inert, $q\le n^{6-\delta}$ split. Its terms have $h_{pq}$ truncated at the chosen exponent of $p$.

First, for fixed $m\ge1$,
$$
                 \sum_{r_p=n}\frac{\log p}{p^m}\ll_\epsilon n^{-m+\epsilon}.
$$
For $m=1$ the split case follows from the [discriminant error estimate](FIXED-ORBIT.md#a-vanishing-error-at-every-rank). Inert primes up to $n^4$ are of the form $3nr-1$ and cost $O(\log^2(2n)/n)$ by the harmonic sum. Above $n^4$ use $W_n\ll n^2$. Now use $p>n$.

Fix $p$ and require $h_{pq}\ge i$ for $i\ge j$. At inert $q$ this forces $3np^i\mid q+1$, giving $O(X/(np^i))$ choices. At split $q$ of ideal $I$, the Frobenius satisfies $\pi_q-1\in p^i I$ since $(p,I)=1$. Indeed the CM Frobenius is the same on the isogenous quotient, and full $p^i$-torsion forces the congruence modulo $p^i$ by the free rank-one CM torsion module. Thus there are $O(X/(D p^{2i}))$ choices. Sum over $i\ge j$, giving the first layer $i=j$ multiplicity $j$ to count $h_{pq}$ in full. The geometric series and the preceding reciprocal sum give the inert bound in (7) and $O_{j,\epsilon}(n^\epsilon X/(D n^{2j}))$ per split ideal. For a given $q$ all charges total at most $\log N_q$ by [the group order calculation](CROSS-RANK.md#how-large-can-the-correction-be), so each split ideal also costs $O(D)$. Take the geometric mean and sum over the ideals.

## Paying for only one witness

At level $M=\prod_{p\in\Sigma}p^{k_p+b}$ with fixed integer $b\ge1$, the [Selmer calculation](../division/COMPOSITE-SELMER.md#a-formula-from-pairs-of-primes) gives
$$
 \tfrac12\log\#\mathcal H_M
   =\sum_{p\in\Sigma}k_p\log p+\log J-\sum_{p\in\Sigma}e_p\log p,
 \qquad 0\le e_p\le\min(k_p,(\max_{q\ne p} h_{pq}-b)_+)
$$
with an empty maximum set to zero. For each $p$ with $e_p>0$ choose just **one** $q$ attaining the maximum of $h_{pq}$. It satisfies $h_{pq}\ge b+e_p$. Write $L(X)$ for the portion of $\sum e_p\log p$ with this chosen $q\le X$. Split it by the type of $q$. Here $j=b+1$, and $2\le X\le n^C$ for any fixed $C$. Then
$$
 \begin{aligned}
 L^{\rm in}(X)&\ll_{b,C,\epsilon} n^{\epsilon-1}(X/n)^{1/j},\\
 L^{\rm sp}(X)&\ll_{b,C,\epsilon} n^{\epsilon}(X/n^{2j})^{1/(2j+1)} .
 \end{aligned} \tag{8}
$$
To see this, each $p$ costs at most $\log N_q\ll_C\log n$. The number of possible rank primes $p\le Y$ of either type is $O_\epsilon(n^\epsilon Y/n)$ by the counts in (1) and $D\ge n$. At inert $q$, $Y=((X+1)/(3n))^{1/j}$ suffices by $3np^j\mid q+1$, proving the first bound. At split $q$ of ideal $I$, $3D p^{2j}\mid N_q\le4X$. So $Y=(4X/(3D))^{1/(2j)}$ suffices. The costs assigned to each $q$ total at most $\log N_q$ as in (7), so each ideal costs at most
$$
             \ll_{b,C,\epsilon}n^\epsilon
             \min\left(D,\frac{1}{n}(X/D)^{1/(2j)}\right).
$$
Raise the second entry to power $2j$ and multiply by the first to eliminate $D$. Take the $(2j+1)$-st root and sum over the ideals, absorbing divisor counts and logarithms by starting with a smaller $\epsilon$. This proves (8).

For the sub-sums with **$p$ also required to be split**, improve (8) to
$$
 L^{\rm in}_{p\ {\rm split}}(X)\ll_{b,C,\epsilon} n^\epsilon(X/n)^{1/(2j)},\qquad
 L^{\rm sp}_{p\ {\rm split}}(X)\ll_{b,C,\epsilon} n^\epsilon X^{1/(4j+1)} . \tag{9}
$$
Indeed $e_p\log p\le\log N_q\ll_C\log n$ makes $e_p=O_C(1)$ since $p>n$. Also $e_p\le k_p$. Thus for $p\le Y$ the total cost from split $p$ is $\ll_{C,\epsilon} n^\epsilon\sqrt Y$ by (1). Insert this in the preceding argument. For split $q$ take the minimum with $D$ and use the power $4j$ in place of $2j$. Along $S(n)\to\infty$ the entire contribution with inert $p$ is already $o(n^2)$ by [the ideal distribution](../ranks/CM-RANK.md#from-weighted-primes-to-a-product-distribution).

At the original exponents $b=1$ the following table gives powers $\theta$ for which the indicated sum over $q\le n^{\theta-\delta}$ is $o(n^2)$ for every fixed $\delta>0$.

| Quantity | Inert $q$ | Split $q$ |
| --- | ---: | ---: |
| All local contributions to $\log J$ | 4 | 6 |
| Loss after subtracting $\log J$, any $p$ | 7 | 14 |
| Same loss restricted to split $p$ | 9 | 18 |

These estimates allow larger primes elsewhere in the rank. A loss assigned to a larger $q$ is outside the corresponding bound. The [Lean checks](../../formal/LayerBounds.lean) verify the power inequalities and finite summation steps, given the input estimates.

For $n=3^m$ or $n$ an inert prime, the last two rows even allow **any** $X=o(n^\theta)$. Indeed every split ideal has $D,\Phi_I\gg n^2$, and $\varphi(3n)\gg n$. At $b=1$, (8) uses $p\ll(X/n)^{1/2}$ for inert $q$ and $p\ll(X/n^2)^{1/4}$ for split $q$. Under the penultimate row's cutoffs with $X=o(n^\theta)$ this gives $p=o(n^3)$, and under the last row's cutoffs $p=o(n^4)$ for the split $p$ considered there. In each case $p=o(V_p)$. Apply (4) with $B=1$ since $e_p=O(1)$ for polynomial $X$.

**An exact alternative for the unrestricted rank.** Divide the rank into bands $[n^{2^i},n^{2^{i+1}})$ for integers $i\ge0$. There are $O(\log n)$ possible bands since $\log p\le W_n\ll n^2$. Within one band $q<p^2$ for any two primes. Thus $h_{pq}\ge2$ is impossible by the divisibilities used in (8). Form the class group and $J$ separately within each nonempty band at its actual exponents. The loss vanishes in each, so summing the half-logarithms minus $\log J$ gives exactly $E_n$. This identity does not bound the sizes of the class groups. The unresolved term can still come from $k_p=1$ at very large primes or much higher $k_p$ at smaller primes.

## Independent finite checks

Run `python3 scripts/check_layers.py`. The [verifier](../../scripts/check_layers.py) computes the orbit ranks at all good primes through 4096. For the 277 split primes it counts points to recover the Frobenius, computes the size of $\mathcal O\bar Q$ by a separate search for the first multiple of $[\zeta_3]\bar Q$ in $\mathbf Z\bar Q$, and checks the annihilator and group order constraints. At $q=1801$ direct enumeration recovers all $625$ points killed by 25, including the origin. This tests the two-layer local criterion without a common-rank requirement. The common-rank interaction in this window is $11\mid131+1$.

The script also verifies the Selberg main term over 20 sets of ideals using exact fractions. It checks all allowed readings of the [adaptive test](../division/COMPOSITE-SELMER.md#keeping-the-levels-small) for $0\le k_p\le128$, $0\le H_p\le32$, assuming the proved loss bound. These finite calculations do not estimate the asymptotic tail.

## Inert primes at almost all ranks

**Unconditional project result for the fixed orbit.** Averaging over ranks improves the inert cutoff in (3). With natural logarithms put
$$
 \delta_F=1-\frac{1+\log\log 2}{\log 2}=0.086071\ldots,\qquad
 L(t)=(\log(t+3))^{\delta_F}(\log\log(t+3))^{3/2}.
$$
For $B\ge1$ let
$$
 A_n(B)=\sum_{\substack{r_p=n\\p\equiv2\bmod3}}
          \min\left(w_p,\frac{Bn^3}{p}\right).
$$
Then, uniformly in $B\ge1$ and $\epsilon>0$,
$$
 \sum_{N<n\le2N} A_n(B)\ll\frac{BN^3}{L(N)},\qquad
 \#\{N<n\le2N:A_n(B)>\epsilon n^2\}
      \ll\frac{BN}{\epsilon L(N)}. \tag{10}
$$
In particular, for all but $O(X/(\log\log X)^{1/4})$ ranks $3\le n\le X$,
$$
 \sum_{\substack{r_p=n,\ p\equiv2\bmod3\\
          p\,w_p\le n^3(\log n)^{\delta_F}\log\log n}}w_p
 \le \frac{n^2}{(\log\log n)^{1/4}}. \tag{11}
$$
This counts every layer under the displayed cutoff. It allows arbitrary depth above the cutoff and leaves open the pointwise bound on $E_n$.

**Proof.** The key is that each prime has just one rank. An inert $p$ counted anywhere in the average satisfies $3r_p\mid p+1$. We can count primes for which $p+1$ has **some** divisor in the required interval, charging each prime once even when it has many such divisors.

For $c=2$ or $4$, $1\le y\le\sqrt X$ and $cy\le X$, the number of primes with $p+1\le X$ and some divisor of $p+1$ in $(y,cy]$ is
$$
 \ll \frac{X}{\log X\, L(y)}.
$$
Indeed [Ford, Theorem 6](https://arxiv.org/pdf/math/0401223#page=12) with shift $+1$ bounds this by a constant times $H(X,y,cy)/\log X$, where $H$ counts all positive integers up to $X$ with such a divisor. Here $cy\ge y+1$ and $cy\ge y+(\log y)^{2/3}$. In [Corollary 2](https://arxiv.org/pdf/math/0401223#page=6) the lower condition $y\ge1/(c-1)$ holds, and $\min(y,X/y)+3=y+3$.

It suffices to prove the first estimate in (10) for $B=1$, since $A_n(B)\le B A_n(1)$. Take $X=2^jN$ for $j=2,3,\ldots$ through the first $X\ge N^6$, covering $X/2<p+1\le X$. The first interval suffices at the lower end since $p+1>3N$. Each prime costs $O(N^3/X)$.

* If $X\ge N^2$, take $y=N$ and $c=2$ using the divisor $n$. These $O(\log N)$ intervals together cost $O(N^3/L(N))$.
* If $X<N^2$, use the complementary divisor $(p+1)/n\in(X/(4N),X/N]$. Now $y=2^{j-2}$ and $c=4$ satisfy the same hypotheses. Since $L(2^{j-2})\asymp j^{\delta_F}(\log(2j))^{3/2}$, the total cost here is
$$
 \ll\frac{N^3}{\log N}
 \sum_{2\le j\le(\log N)/\log 2}
 \frac{1}{j^{\delta_F}(\log(2j))^{3/2}}
 \ll\frac{N^3}{L(N)}.
$$
For the last bound split at $j=\sqrt{\log N}$ and use $\delta_F<1/2$.

The remaining primes have $p\gg N^6$. There are $O(N^3)$ of them by $\sum_{N<n\le2N}W_n\ll N^3$ and $w_p\ge\log5$, so their total capped cost is $O(1)$. This proves the average. Each exceptional rank costs at least $\epsilon N^2$, giving the second estimate in (10).

Finally take $B=(\log(2N))^{\delta_F}\log\log(2N)$ and $\epsilon=(\log\log(2N))^{-1/4}$ for large $N$. The sum in (11) is bounded by $A_n(B)$ throughout the interval. Apply (10) on successive dyadic intervals down to $\sqrt X$ and count the smaller ranks trivially.
