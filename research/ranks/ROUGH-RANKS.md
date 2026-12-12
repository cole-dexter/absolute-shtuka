# First contacts at ranks with no small prime factor

**Project derivation for independent review.** A bound on the radical of the full triple can be paid entirely by primes from proper divisors of the index. Here we get a lower bound using only the **first** contacts. The size of the least prime factor controls how much of the determinant argument survives when we discard every older prime in the approximation step.

## Results

Use $E:y^2=x^3+9$, $H_0=(3,6)$, $P=[2]H_0$, $T=(0,3)$, $B_0=\{O,T,-T\}$ and $t=(1-y/3)/2$. For a prime $p\ge5$ write $r_p(M)$ for the order of $\bar M$ modulo $B_0$ and $m_p=1+k_p$ for the [normalized depth at first contact](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). For $n>1$ put
$$
  W_*(n)=\sum_{r_p(P)=n}\log p,\qquad
  L=2\log n,\qquad J=\log L,\qquad G=2\log P^-(n),
$$
where $P^-(n)$ is the least prime divisor of $n$. Our bound as $n\to\infty$ is
$$
             \boxed{\displaystyle W_*(n)\ge
                    \left(7-O\!\left(\frac{\log J}{J}\right)\right)GJ .}       \tag{1}
$$
There is **no hypothesis on the radical at any proper divisor**. The proof first gives the coefficient 6 from [the six sets of half-ranks and labels](ALL-SECTORS.md#separating-the-two-possible-ranks-of-the-half). The [rational cubic factorization](CUBIC-SECTORS.md) replaces one of the six sets by two, giving 7.

* For fixed $\eta>0$, every sufficiently large $n$ with $P^-(n)\ge n^\eta$ gives $W_*(n)\ge(7\eta-o(1))LJ$. In particular, products of two primes of comparable size give coefficient $7/2$, including squares. The primes need not split in the CM field.
* At $G\ge L/J$ the conclusion is still $W_*(n)\ge(7-o(1))L$. At $G\ll L/J$ one should also use the elementary bound $W_*(n)\ge3\log n$ from the three labels and $p>n$. The proof below treats the whole range $G\ge L/(6J)$ uniformly.
* For $0<\eta<1/2$ there are $\gg_\eta X/\log X$ **composite** indices $X/2<n\le X$ with $P^-(n)\ge n^\eta$. Indeed choose any fixed $\eta<\eta'<1/2$, a prime $X^\eta\le p\le X^{\eta'}$, then a prime $X/(2p)<q\le X/p$. The smaller prime recovers the pair. Sum the prime number theorem bound $\gg X/(p\log X)$ using Mertens' theorem.

By [the mass formula](IDEAL-MASS.md#how-many-new-primes-are-forced) the total weight $\sum_{r_p(P)=n}m_p\log p$ has order $n^2$. The much smaller bound (1) allows almost all this mass to consist of repeated factors.

## Auxiliary triples and their older primes

When $G<L/(6J)$, (1) follows from $3\log n$ since $7L/6<3L/2$. For the rest of the proof suppose
$$
                 G\ge L/(6J),\qquad W_*(n)\le 8GJ .                      \tag{2}
$$
The second condition loses nothing for proving (1). Now $n$ is eventually prime to 6 and has at most $L/G\le6J$ distinct prime factors. Put $\rho(n)=\prod_{\ell\mid n}(1-\ell^{-2})$ over primes $\ell$. Thus $1-\rho(n)\ll Je^{-G}$.

The primes of first rank $n$ for $P$ are partitioned by $r=r_p(H_0)\in\{n,2n\}$ and $V=[r]\bar H_0\in B_0$. For a rational $z\ne0,1$ use the primitive positive triple obtained from its numerator, denominator and their difference by taking absolute values and placing the largest last. Write $H$ for the logarithm of the largest entry, $b_p$ for the valuation of the product of the three entries and $h_0=\hat h(H_0)$.

The following table gives one auxiliary triple for each indicated set. The column $b_p$ refers to primes **in that set**, and the height column is up to $O(1)$.

| Set | $z$ | $H$ | $b_p$ |
| --- | --- | ---: | ---: |
| $r=n$, each $V$ | $t([n]H_0)$ | $3h_0 n^2$ | $3m_p$ |
| $r=2n$, each $V$ | $-x([n]H_0-[2]V)^3/9$ | $6h_0 n^2$ | $2m_p$ |

These are [the half-rank identities](ALL-SECTORS.md#a-triple-for-each-set). For each set $\mathcal A$,
$$
          \sum_{p\in\mathcal A} b_p\log p
                       = H\rho(n)+O(n).                                 \tag{3}
$$
Indeed the label sums for $H_0$ give $h_0r^2\rho(r)$ in normalized weight with error $O(n)$, by [the quantitative ideal estimates](IDEAL-MASS.md#the-three-labels-within-one-ideal) applied to this fixed mark. At $r=2n$ use $\rho(2n)=3\rho(n)/4$. Every good prime in the support of either triple has $r_p(P)\mid n$.

For the refinement replace only the set $r=2n,V=O$. Choose $\nu=\pm n$ congruent to 1 modulo 3 and write $y([\nu]H_0)=3+3U^3$ with $U$ rational, as in [the cubic calculation](CUBIC-SECTORS.md#a-rational-factorization). Use the following two triples.

| Additional condition at $p$ | $z$ | $H$ | $b_p$ |
| --- | --- | ---: | ---: |
| $U+1\equiv0\bmod p$ | $-U$ | $h_0 n^2$ | $m_p$ |
| $U^2-U+1\equiv0\bmod p$ | $(U+1)^2/(3U)$ | $2h_0 n^2$ | $m_p$ |

The two polynomials are coprime away from 3 and their product is $y([\nu]H_0)/3$. The [quantitative cubic weights](CUBIC-SECTORS.md#returning-to-rational-ranks) give (3) for each of the two sets. In the second row $z-1=(U^2-U+1)/(3U)$. Its target primes all split since $-U$ reduces to a primitive cube root of unity. A zero or pole of $U$ away from 2 and 3 requires $[\nu]\bar H_0=T$ or $O$, and a zero of either displayed polynomial gives a nonzero two-torsion reduction. Thus all good support still has $r_p(P)\mid n$.

For **every** triple here and all good primes in its support we have
$$
                    b_p\le 6(m_p+v_p(n)).
$$
For the first two rows this follows from local orders at $B_0$ and the nonzero two-torsion points. The orders of zeros and poles of $x^3$ there are at most six, and $y^2$ vanishes to order two at nonzero two-torsion. Translation by torsion leaves the formal logarithm unchanged. For the two cubic rows, zeros and poles of $U$ have depth $m_p+v_p(n)$ by taking a cube root of a function of order three. At either polynomial's zero the depth is that of the simple zero of $y$, using coprimality. The factor $(U+1)^2$ costs at most twice this depth.

Call a good prime **old** if $r_p(P)$ is a proper divisor of $n$. The total cost of all old primes in each auxiliary triple satisfies
$$
 \begin{aligned}
 R_{\rm old}=\sum_{p\ {\rm old}} b_p\log p
    &\ll \log n+\sum_{\substack{d\mid n\\d<n}}d^2\\
    &\ll L+n^2\sum_{\ell\mid n,\ \ell\ {\rm prime}}\ell^{-2}
      \ll L+HJ e^{-G}.                                                   \tag{4}
 \end{aligned}
$$
Here the return corrections sum to at most $\log n$ and the total first mass at $d$ is $O(d^2)$. For the second inequality cover all proper divisors by $d\mid n/\ell$ and use $\sum_{i\ge1}i^{-2}<\infty$. The estimate charges old factors at their **full** depth, which will be multiplied by a small fraction.

## A shorter interval of fractional exponents

We show that under (2), in every auxiliary triple,
$$
                 b_p\le\left(1+O\!\left(\frac{\log J}{J}\right)\right)
                            \frac{H}{GJ}\quad(r_p(P)=n).                 \tag{5}
$$
Together with (3) and $1-\rho(n)\ll Je^{-G}$, this gives at least $(1-O(\log J/J))GJ$ in distinct log weight for each set, including the split-only set. Summing over the disjoint sets proves (1). This individual conclusion uses (2), while the total lower bound does not.

Fix a target prime of first rank $n$ with $b=b_p\ge H/(GJ)$. Write the auxiliary triple as $a_1+a_2=a_3$ with positive entries. Replace the parameter by $z=-a_1/a_2,a_3/a_2,a_3/a_1$ according as $p$ divides $a_3,a_1,a_2$. This preserves the triple and gives $v_p(z-1)=b$. We have
$$
              L/2<\log p\le GJ,\qquad h(z)\le H,\qquad
              \log H=L+O(1).
$$
The first inequality uses $p>n$. Factor $|z|=\prod_l l^{e_l}$ over rational primes, with $e_p=0$.

Put $A=\lceil H\rceil$, $\xi=L^{-6}$. Use the indices
$$
          1\le i\le M=\lfloor e^G/L^{10}\rfloor,\qquad s_i=i/A.
$$
In particular $M<A$ for large $n$. Round $s_i e_l$ to the nearest integer $g_l(i)$ only at $l=2,3$ and primes of first rank $n$ in the support of $z$. Put $g_l(i)=0$ elsewhere. Write $U_i=\prod_l l^{g_l(i)}$. These rationals are $p$-units. The retained primes number at most $2+2W_*(n)/L=O(J)$ by (2). Group the rounding errors in boxes of side at most $\xi$. There are $\exp(O(J^2))$ boxes.

For any two indices $i,i'$ in one box,
$$
 \sum_l \left|g_l(i)-g_l(i')-(s_i-s_{i'}) e_l\right|\log l
    \le \xi(W_*(n)+\log6)+(M/A)R_{\rm old}
    \ll L^{-4}.                                                         \tag{6}
$$
Indeed $M/A\le e^G/(HL^{10})$ and (4) applies. The bounds inside this sum hold prime by prime, with the uniform majorants $\xi$ for retained errors and $(M/A)|e_l|$ for old errors. This is what allows a maximum over all columns later.

Set
$$
          G_0=\min(\log p,G-J^3),\qquad t_0=\log p-G_0 .
$$
Group the pairs $(i,\rho)$, $1\le\rho\le e^{t_0}$ integral, by box and by $\rho U_i\bmod p$. One group has at least
$$
             \exp(G-G_0-O(J^2))\ge\exp(J^3/2)
$$
members, with distinct indices since $e^{t_0}<p$. The $i$ are distinct modulo $A$. The loss $J^3$ is $o(G/J)$ throughout the range (2).

By [Pasten's arc lemma 4.1](https://arxiv.org/pdf/2612.02284v1#page=4), there is a prime $q$ in $((1-1/J)b,b]$ such that the classes $qs_i$ of the group meet every arc of radius $\xi$ modulo one. Indeed the number of exceptional integers in $(b/2,b]$ is
$$
           O\big((b+A)e^{-J^3/2}\xi^{-3}\big)=o(b/(J\log b))
$$
since $A/b\ll GJ$ and $\log b\asymp L$. The classical prime number theorem with error $O(x\exp(-c\sqrt{\log x}))$ gives $\asymp b/(J\log b)$ primes on this shorter interval.

## Determinant costs

We give the parameter details to make the dependence on $G$ explicit. Use the [spaced determinant](../heights/SPACED-RESIDUES.md#the-finite-and-real-determinant-estimates), writing $D=mq$, $K=D+q$ and $k$ for the number of auxiliary variables. In the spaced region take spacing $s$, $m=ks$, $Y=K$ and the residues $si\bmod m$ for $0\le i<k$. In the [one-variable region](../orbits/DEPTH-BOUNDS.md#interpolation-with-fewer-variables) take $k=s=1$, $Y=mK$ and the single residue 1 modulo $m$. Both regions use $|y|\le Y$, $0\le Dx+v\cdot y<sK$ and a further shift by one in $x$.

Fix a pair $(i_*,\rho_*)$ in the selected group. As in [the column selection](../heights/SPACED-RESIDUES.md#selecting-the-columns), for each prescribed residue take a pair $(i_l,\rho_l)$ in that group with
$$
 \lambda_l=s_{i_l}-s_{i_*},\qquad
 |\lambda_l-v_l/D|\le\xi/q,\qquad |v_l|\le D/2,\qquad
 w_l=U_{i_l}/U_{i_*},\qquad \rho_l w_l\equiv\rho_*\bmod p .
$$
Here $v_l$ is an integer lift, using the translated arcs and $M/A=o(1)$. The determinant requires $v_p(z-1)\ge q$, already true. Let $\mathcal H$ be the projective log height of the monomial coordinates $(z^x w^y)$ over the indicated columns. The horizontal range of $x+\lambda\cdot y$ has width at most
$$
              \Delta=sK/D+1+2Y\xi/q .
$$
Clearing the least exponent at each prime as in [the rational height calculation](../heights/SPACED-RESIDUES.md#height-and-errors) gives
$$
                   \mathcal H\le\Delta H+O(YL^{-4}).
$$
Indeed the total prime-weighted error per auxiliary variable is bounded by the same majorants from (6), hence costs $O(YL^{-4})$ even after coordinatewise maxima. The positive and negative sums of $e_l\log l$ are each bounded in absolute value by $H$.

For $0<u<1$ the determinant inequality in both regions is
$$
       (1-u)G_0\le \frac{\mathcal H}{D}
             +(Y/D-1)t_0+O\big(m u^{-k}\log(2Y/D)\big).
$$
This is the [two-region calculation](SHARP-SECTORS.md#determinant-and-height-costs) over $\mathbf Q$. The local divisibility contributes $\log p$ per order, the correction costs $t_0$ per degree and the first-to-additional row ratio is at most $m u^{-k}$.

If $\log p\le G-J^3$, take the one-variable region with $m=\lceil J^2\rceil$, $u=1/2$. Then $t_0=0$, $\Delta=O(1)$, and
$$
     L/4<G_0/2\ll H/(m q)+mL^{-4}+m\log m\ll L/J ,
$$
a contradiction since $q\gg H/(GJ)$ and $G\le L$.

In the other range take
$$
      s=\lceil J\rceil,\qquad k=\lfloor J(J-12\log J)\rfloor,\qquad
      m=ks,\qquad u=1-1/J .
$$
For large $n$ we have $q>s$, $\Delta=s+O(1)$ and $u^{-k}\ll L/J^{12}$. Multiply the determinant inequality by $k$. The correction cost is $t_0/s\le G$, the row error is $O(L/J^7)=o(G)$ and the approximation error is $O(kL^{-4})=o(G)$. Thus
$$
    (J-12\log J+O(1))G\le(1+O(1/J))H/q+O(G) .
$$
Using $q>(1-1/J)b$ proves (5) and finishes the estimate.

The two changes relative to the full-radical argument are the shorter initial interval of indices and the unrounded older factors in (6). In particular, the proof does not transfer a lower bound on the radical at a divisor to a claim about new primes at $n$.

## Related estimates and scope

[Kym's product obstruction](https://arxiv.org/abs/2605.25797) restricts perfect-power relations among elliptic denominators with large prime indices and smooth cofactors, under a hypothesis on the first denominator. [Bhakta's sieve](https://arxiv.org/abs/2606.00466) bounds frequencies of perfect powers in products of denominators. The [modular factorization of Gezer, Çolak and Bizim](https://arxiv.org/abs/2610.37191) uses a torsion section. Our point is nontorsion and (1) counts the distinct-prime weight at one specified rank. None of those results is needed in the proof. We make no claim that the threshold in (1) is numerically effective or that any of the new primes has depth one.
