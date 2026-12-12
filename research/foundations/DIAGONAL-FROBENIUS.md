# Counting each prime by its own Frobenius differential

**Project result on the cubic cover.** We obtain the radical of a rational triple from a differential comparison with no prescribed contact allowance. At a good prime $p$ use the $p$-adic Frobenius map [reconstructed from the coefficients](../descent/COEFFICIENT-DESCENT.md), on the **same** parameter sphere for every prime. Take the pullback on logarithmic differentials and divide by $p$, even when the map lifts $p^2$-power Frobenius. The denominator of this map at the mark is exactly one copy of $p$ at a contact, with no dependence on its depth. On a ramified base one step can give too much or too little. The eventual value restores a field-independent weight.

We compare this local family with a single global multiplication map. Their finite-place norm discrepancy recovers every excess layer on the fixed orbit. This identifies two natural quantities of the desired size on opposite sides of the [open estimate](../orbits/FIXED-ORBIT.md#what-remains-to-bound). It gives no upper bound of the required strength for their discrepancy.

## The differential and its local cost

Let $p\ge5$, $B=p$ for $p\equiv1\bmod3$ and $B=p^2$ otherwise, $h=(B-1)/3$. Use $F=F_p$ lifting the $B$-power map in [the coefficient calculation](../coefficients/RAW-COEFFICIENTS.md). Write
$$
 D=[0]+[1]+[\infty],\quad \mathcal L=\Omega^1_{\mathbf P^1}(\log D),
 \qquad \mathcal J_p=p^{-1}d_{\log}F_p:F_p^*\mathcal L\dashrightarrow\mathcal L .
$$
For a finite extension of $\mathbf Q_p$ use $v(p)=1$. At a point $t$ let $j_p(t)$ be the scalar of this map in integral log frames at the source and target. Only its valuation will matter. Write $b_p(t)=-v(j_p(t))$. For an interior reduction we have $b_p(t)=0$ by [the unit derivative calculation](../descent/COEFFICIENT-DESCENT.md#base-change-and-a-divided-comparison).

Suppose the reduction is a boundary label and $t$ itself is outside $D$. Let $x$ be $t,1-t$ or $1/t$ according to that label. Put $c=v(x)>0$, and $c'=v(F(x))$ if finite. The permutations commute with $F$. Thus when the image is outside $D$,
$$
 \boxed{\quad b_p(t)=\frac{c'-c}{3}=
 \begin{cases}
    hc & hc<1,\\
    1  & hc>1,\\
    \text{at least }1 & hc=1 .
 \end{cases}\quad} \tag{1}
$$

**Proof.** Near the label 0 the scalar is $(x/F(x))F'(x)/p$. Cubing the invariant differential identity gives
$$
     \left(x F'(x)/F(x)\right)^3
       =\pi^3\frac{(1-F(x))^2/F(x)}{(1-x)^2/x}
$$
where $v(\pi)=1$. The factors $1-x$ and $1-F(x)$ are units. This gives the first equality. By [the denominator and inversion formula](../coefficients/RAW-COEFFICIENTS.md#second-proof-by-laurent-coefficients),
$$
      F(x)=x(A(x)/D_p(x))^3,\quad
      D_p(x)\equiv1\bmod p,\quad D_p(0)=1,\quad
      A(x)=x^h D_p(1/x).
$$
Thus $A$ is monic with all lower coefficients divisible by $p$. Moreover $A(0)^3=F'(0)=\pi^3$ by the expansion at the branch point, so $v(A(0))=1$. All intermediate terms have valuation strictly larger than 1 at $x$. Consequently $v(A(x))=\min(hc,1)$ unless $hc=1$, when cancellation is possible. Since the denominator is a unit, $b_p(t)=v(A(x))$, proving (1).

For rational $t=a/c_0\notin D$ in lowest terms write $b=c_0-a$. Every positive contact has valuation at least 1, whereas $h\ge2$. Thus
$$
      \boxed{\quad \prod_{p\ge5}|j_p(t)|_p
            =\prod_{\substack{p\ge5\\p\mid abc_0}}p .\quad} \tag{2}
$$
Here $|p|_p=p^{-1}$. Formula (2) applies to all rational inputs. It uses different maps at different primes, so there is no product formula for the scalars as a single rational number.

## Field extension and intermediate fields

A fixed place over $p$ gives a sequence $t_i=F^i(t)$. For an interior reduction all the $b_p(t_i)$ are zero. For a boundary reduction the finite contact depth grows by a factor $B$ as long as it is below $1/h$. At equality it grows by at least 3, and once above $1/h$ it grows by exactly 3 on each step. Thus
$$
 \lim_{i\to\infty} b_p(t_i)
     =\begin{cases}1&\text{boundary reduction},\\0&\text{interior reduction}.\end{cases} \tag{3}
$$
If a point lands precisely on a label there can be one undefined step at a pole of the logarithmic pullback. All subsequent steps at the fixed label are defined, since $F$ has order one there and $xF'/F$ extends with value 1. The limit concerns this tail. For absolute ramification index $e$, any $i$ with $B^i>e/h$ suffices, since the initial finite positive depth is at least $1/e$. This gives a finite rule even for ramified inputs.

For instance at 7, $h=2$. With $x=\sqrt 7$ in the quadratic extension and $\beta$ the root of $\beta^2+\beta+7=0$ reducing to zero, $A(x)=x^2-\beta x+\beta=-\beta^2-\beta x$ has valuation $3/2$. The first cost is therefore $3/2$. With $x=\sqrt[4]7$ it is $1/2$. At the next step both give 1. [SageMath](../../scripts/verify_diagonal.py) checks both cases, a degree-20 example with costs $1/10,7/10,1$, and the first twelve multiples of the original mark at 5 and 7. The checks use the [explicit degree-seven map](FROBENIUS.md#a-map-one-can-compute-directly) and the fifth division polynomial.

**Tower law.** Use $F^a$ for a residue extension of degree $a$ over the chosen CM completion. Divide its logarithmic differential by $p^a$. By the chain rule its cost is the sum of $a$ consecutive costs, wherever these are defined. The eventual cost per step is unchanged, and grouping the steps through any intermediate fields gives the same answer. Valuations here are absolute. An extra ramification index multiplies both the integer length and the integer valuation of $p$ by that index. For arbitrary number fields the rule (3) can be evaluated using the original $F_p$ over $\mathbf Q_p$ without choosing a global embedding of the CM field.

Write $\epsilon_w(t)$ for (3) at a place $w\mid p$ of a number field $L$, with absolute ramification index $e_w$ and residue degree $f_w$. Then
$$
 \mathscr R(t)=\frac{1}{[L:\mathbf Q]}
        \sum_{w\mid p,\ p\ge5} e_w f_w\epsilon_w(t)\log p
$$
is unchanged by passing to any finite extension by the local degree sum. Compare with the usual normalized log radical $\mathscr R_L$ away from 6, defined by the same formula without $e_w$. The different exponent is at least $e_w-1$, so
$$
      0\le\mathscr R(t)-\mathscr R_L(t)
           \le \frac{\log|\operatorname{disc}(L)|}{[L:\mathbf Q]} .
$$
This is one way to obtain a field-independent term controlled by the radical and discriminant. It does not identify the usual one-count radical of a smaller field with that of a larger one. See [the separate contact-ring characterization](../orbits/CONTACTS.md).

## A comparison of two differential norms on the fixed orbit

Use $t_1=3/128$ on $Y^2=X^3+576$ as in [the fixed-orbit calculation](../orbits/DIVISION-DEPTH.md). Put $t_n=t([n]P)$, write $c_{p,n}=v_p(a_n b_n c_n)$ for its contact depth, with $c_n$ the denominator, and let $R_n^{\rm mult}$ be the rational map induced on the parameter by multiplication by $n$. It exists since multiplication commutes with the deck group. It sends $t_1$ to $t_n$. Write $a_{p,n}$ for the scalar of
$$
                      n^{-1}d_{\log} R_n^{\rm mult}
$$
at $t_1$, in integral log frames. We have
$$
           v_p(a_{p,n})=(c_{p,1}-c_{p,n})/3 .
$$
Indeed the cubic differential $\tau=(dt)^{\otimes3}/(t^2(1-t)^2)$ pulls back by $R_n^{\rm mult}$ to $n^3\tau$ since on the cubic cover it is the cube of a constant multiple of the invariant differential. In a log frame the coefficient of $\tau$ at $t_i$ has valuation $c_{p,i}$. At 0 it is $t_i/(1-t_i)^2$ and the other labels follow by permutation. Comparing valuations gives the identity, including when $p\mid n$.

Define the finite-place discrepancy by
$$
     \mathcal G_n = \sum_{p\ge5}\log
                 \left|\frac{a_{p,n}\,j_p(t_1)}{j_p(t_n)}\right|_p .
$$
Only the norms of these scalars are compared. This requires no identification of their source and target fibers. Here $c_{p,1}=3$ at 5 and zero at every other good prime, so $v_p(j_p(t_1))=-c_{p,1}/3$. Consequently each summand is nonnegative and we get
$$
 \boxed{\begin{aligned}
 \mathcal G_n
 &=\sum_{p\ge5}\left(c_{p,n}/3-\mathbf1_{c_{p,n}>0}\right)\log p\\
 &=\sum_{d\mid n}E_d+
        \sum_{\substack{p\ge5,\ p\mid n\\r_p\mid n}}v_p(n)\log p,
       \qquad E_d=\sum_{r_p=d}k_p\log p .
 \end{aligned}} \tag{4}
$$
The second equality is the [return law](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). In particular at every first rank $n>1$, $p>n$ and $c_{p,1}=0$. The normalized multiplication differential costs $1+k_p$ and the local divided Frobenius differential costs exactly 1. At rank 21 both costs are 1 at 163, while they are 2 and 1 at 181.

The last sum in (4) is at most $\log n$. Therefore $\mathcal G_n=o(n^2)$ for all indices if and only if $E_n=o(n^2)$ at all first ranks. For the reverse implication bound the tail of $\sum_{d\mid n} E_d$ by $\varepsilon n^2\sum_{j\ge1}j^{-2}$ and the finitely many remaining terms by a constant. In particular (4) retains **every** prime and depth from [the conjugacy cost](../orbits/FIXED-ORBIT.md), including arbitrarily large exceptional primes. The step missing from a proof is an upper bound on this norm discrepancy. Commuting the two maps alone compares four sides of a square and gives no such bound on the two costs above.

## How much does one inverse branch cost?

There is also a comparison between the largest and the average cost on the *same* finite fiber. Fix $n>1$ and $r_p=n$. The original $t_1$ is interior at $p$, since 5 is its only good contact and has rank one. Write $m=1+k_p$ and take all $B$ distinct geometric preimages $z$ of $t_1$ under $F_p$ in characteristic zero. They have interior reduction. Put
$$
       b(z)=-v_p\big((n^{-1}d_{\log} R_n^{\rm mult})(z)\big)
$$
in integral log frames over their fields of definition, with $v_p(p)=1$. Then as a multiset
$$
 \boxed{\quad
  \{b(z)\}=
  \begin{cases}
      B\text{ copies of }1/B & m=1,\\
      \text{one }m-1\text{ and }B-1\text{ copies of }1/(B-1)&m\ge2 .
  \end{cases}\quad} \tag{5}
$$

[The Lean check](../../formal/InverseBranch.lean) proves the valuation dichotomy, separation and uniqueness given the local valuation rules, fiber size and total. It also checks the one-step charge at rational contacts and the weighted mean inequality below.

Indeed the map $R_n^{\rm mult}$ bijects this fiber with the inverse fiber of $t_n$ under $F_p$. Upstairs choose the preimages of the particular lift $P$ under $[\pi]$. Their projections give the whole first fiber without repetitions, since no nontrivial deck transformation fixes $P$. Multiplying by $n$ bijects them with the preimages of $[n]P$ since $p\nmid n$ and the kernel of $[\pi]$ has $p$-power order. Again the images remain distinct on projection. By the cubic differential identity $3b(z)$ is the contact depth of $R_n^{\rm mult}(z)$.

Move the target label to 0 and write the resulting parameter as $x_n$ of valuation $3m$. The preimages are the roots of the monic polynomial
$$
            x A(x)^3 - x_n D_p(x)^3 .
$$
Every root has positive valuation, since reduction gives $x^B$, and the sum of their valuations is $3m$ by the constant term. For $m=1$ equation (1) forces each depth to be $3/B$, since a depth at least $1/h$ would give target depth at least $3+1/h$. For $m\ge2$ a depth below $1/h$ is impossible and each depth strictly above it equals $3(m-1)$. There must be exactly one such depth by the sum $3m$ and the identity $(B-1)/h=3$. This proves (5), including the contribution from roots exactly at the cancellation threshold. [The SageMath check](../../scripts/verify_diagonal.py) verifies the full Newton polygons at $5,7$ on test parameters $x_n=p^{3m}$ for $m=1,2,3,8$. These are local inputs with prescribed depths.

Define $U_n^{\max}$ and $U_n^{\rm mean}$ by summing the respective maximum and arithmetic mean of the $b(z)$ with weight $\log p$ over $r_p=n$. Then
$$
   0\le U_n^{\max}-E_n
      =\sum_{\substack{r_p=n\\k_p=0}}\frac{\log p}{B}
          \ll_\varepsilon n^{-1+\varepsilon},
   \qquad
   U_n^{\rm mean}=\sum_{r_p=n}\frac{1+k_p}{B}\log p
          \le W_n/n=O(n).
$$
Here $B$ varies with $p$. We used [the inverse-degree sum](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank), $B\ge p>n$, and the [full mass bound](../ranks/IDEAL-MASS.md). In particular the maximum sum agrees with the discriminant gap up to an error tending to zero. The average sum is unconditionally negligible on the quadratic scale. When $m\ge2$ a single branch carries the entire excess $k_p$. [A sharper estimate](../orbits/ALL-LAYERS.md) gives $U_n^{\rm mean}\ll_\varepsilon n^\varepsilon$ everywhere and convergence to zero at a set of ranks of density one. [Factorization over the local field](../division/DIVISION-ORDER.md#recovering-the-same-calculation-on-the-parameter-line) shows that the exceptional branch is rational over $\mathbf Q_p$. At level $j$ a rational branch exists exactly when $j\le k_p$. Controlling that branch uniformly in aggregate remains necessary.
