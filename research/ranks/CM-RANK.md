# How much of a rank can a few exceptional primes carry?

On the [orbit of $3/128$](../orbits/DIVISION-DEPTH.md), write
$$
 w_p=(1+k_p)\log p,\qquad W_n=\sum_{r_p=n}w_p,\qquad
 E_n=\sum_{r_p=n}k_p\log p.
$$
A prime of rank $n$ has a first layer $\log p$ and $k_p$ extra layers. We want $E_n=o(n^2)$. How far could a small number of exceptionally deep contacts get us in the opposite direction?

**Project result.** Take $n$ to be the product of the primes $\ell\le x$ with $\ell\equiv1\bmod3$. Even if the primes are chosen **after seeing all their depths**, any $(\log n)^{o(1)}$ primes of rank $n$ together carry $o(n^2)$ weight. More precisely, any $(\log n)^{a+o(1)}$ such primes carry at most $F(a)+o(1)$ of $W_n$, where $F$ is the Dickman distribution function defined below. For $0\le a\le1$ this is $e^{-\gamma}a+o(1)$, with $\gamma$ Euler's constant.

For example, at these ranks at least $3e^{-\gamma}/4-o(1)$ of all the weight, about **42%**, lies at primes satisfying both
$$
 p>\frac{n^2}{4\log n},
 \qquad (1+k_p)\log p < \frac{n^2}{(\log n)^{1/4}} .
$$
These bounds count every exceptional layer. They use the [CM ideal mass formula](IDEAL-MASS.md) and Mertens' theorem in progressions. The distribution here comes from a finite product of ideal counts. There is no randomness assumption about the primes of contact.

## A statement for general ranks

Measure the contribution of the split prime factors of $n$ by
$$
 S(n)=\prod_{\substack{\ell\mid n\\\ell\equiv1\bmod3}}
    \frac{\ell+1}{\ell-1},\qquad
 C=\lim_{x\to\infty}\frac{1}{\log x}
   \prod_{\substack{\ell\le x\\\ell\equiv1\bmod3}}\frac{\ell+1}{\ell-1},
 \qquad Y_n=S(n)/C .
$$
The limit is finite and positive by [Mertens in progressions](https://arxiv.org/pdf/0706.2807#page=1), since each factor is $(1-\ell^{-2})(1-\ell^{-1})^{-2}$. For the products of split primes above, $Y_n\sim\log x\sim\log\log n$ by the prime number theorem in progressions. In general $Y_n\le(1+o(1))\log\log n$. Indeed the factors at $\ell>\log n$ together have logarithm $O(1/\log\log n)$ by counting how many such primes can divide $n$.

Let $F(a)=\Pr(Z\le a)$ for the sum $Z$ of the points of a Poisson process on $(0,1]$ with intensity $dt/t$. We give details of this distribution below. Two bounds hold.

1. Along **any sequence with $S(n)\to\infty$**, take sets $A_n$ of at most $\exp((a+o(1))Y_n)$ primes of rank $n$, with $a\ge0$ fixed. Then
$$
 \limsup\frac{\sum_{p\in A_n}w_p}{W_n}\le F(a).
 \tag{1}
$$
2. At **all ranks** tending to infinity, for each fixed $b>0$,
$$
 \limsup\frac{1}{W_n}
 \sum_{\substack{r_p=n,\ p\equiv1\bmod3\\ p\le n^2/(4(\log n)^b)}}w_p
 \le 1-F(b).
 \tag{2}
$$
If $S(n)\to\infty$, (2) includes inert primes as well. In (1) the bound is sharp for sets of CM ideals, in the sense proved below. A single ideal can distribute its mass over many primes. We have no corresponding sharpness assertion for sets of primes.

**Consequence for the missing estimate.** For $0<a<b$ keep just the primes of rank $n$ satisfying
$$
 p>n^2/(4(\log n)^b),\qquad w_p<n^2\exp(-aY_n).
 \tag{3}
$$
Since $W_n\asymp n^2$, the number violating the second inequality is $O(\exp(aY_n))$. Applying (1) and (2) along $S(n)\to\infty$, the retained proportion of $W_n$ is at least $F(b)-F(a)-o(1)$. This proves the numerical example, since $(\log n)^{1/4}=\exp((1/4+o(1))Y_n)$ on that sequence.

Along any such sequence, $E_n=o(n^2)$ is **equivalent** to the same estimate restricted to (3) for each fixed $0<a<b$. Indeed the excluded excess divided by $W_n$ has limsup at most $F(a)+1-F(b)$, which tends to zero as $a\downarrow0,\ b\uparrow\infty$. In particular, if the excess is a positive fraction along a subsequence, a positive fraction must persist among the primes in some fixed window (3). For the products of split primes, (3) then needs at least a constant times $(\log n)^{a+o(1)}$ exceptional primes there. This rules out explanations by a few very deep contacts on those ranks.

## From weighted primes to a product distribution

Use $\mathcal O=\mathbf Z[\zeta_3]$. For the annihilator ideal $I$ of the reduced quotient point as in [the ideal calculation](IDEAL-MASS.md#the-exact-ideal-and-the-estimate), put
$$
 d(I)=n^2/NI,\qquad
 \mu_n(I)=\frac{\varphi_{\mathcal O}(I)}{J_2(n)}
$$
on the ideals of additive exponent $n$. Here $NI$ is the ideal norm and $J_2(n)=n^2\prod_{\ell\mid n}(1-\ell^{-2})$. The probabilities sum to one by partitioning the elements of additive order $n$ in $\mathcal O/(n)$ by annihilator. The mass formula gives
$$
 \sum_{I}\left|\frac{D(I)}{W_n}-\mu_n(I)\right|=o(1).
$$
Indeed there are at most $\tau(n^2)=n^{o(1)}$ terms with $NI\le n^2$, each having an unnormalized error $O_\epsilon((NI)^\epsilon)$, and $W_n\asymp n^2$. Each rational prime distributes its weight over at most two ideals, with the same $d$ at both. The total error above works simultaneously for every selection of ideals.

Under $\mu_n$ the variables $J_\ell=v_\ell(d)$ are independent. At inert factors $J_\ell=0$, and $J_3\le1$. At a split $\ell^h\parallel n$ the two ideal exponents have maximum $h$. Their weights are proportional to $\varphi(\ell^i)\varphi(\ell^j)$, with $\varphi(1)=1$. Summing the possibilities with smaller exponent at most $h-r$ gives
$$
 \Pr(J_\ell\ge r)
 =\frac{2\varphi(\ell^h)\ell^{h-r}}{\ell^{2h}-\ell^{2h-2}}
 =\frac{2\ell^{1-r}}{\ell+1}
 \quad(1\le r\le h).
 \tag{4}
$$
In particular $\Pr(J_\ell=0)=(\ell-1)/(\ell+1)$, so $\mu_n((n))\le 1/S(n)$. [All inert contact primes lie in $(n)$](CM-CUTOFF.md#split-and-inert-primes-behave-differently), proving their negligibility when $S(n)\to\infty$.

We also need two elementary bounds. For every integer $d$ there are at most $2^{\omega(d)}$ ideals with that value, since each positive split valuation has two orientations. And
$$
 \mu_n(I)\le\frac{1}{\varphi(d(I))}.
 \tag{5}
$$
Indeed relative to $(n)$, dropping one split exponent by $r>0$ multiplies the totient by $\ell^{-r}$ if $r<h$ and $1/\varphi(\ell^r)$ if $r=h$. Dropping the ramified exponent by one multiplies it by $1/3$. Now use $\mu_n((n))\le1$.

**A bound with an explicit rate.** For any $m\ge1$ and any $m$ primes of rank $n$ the sum of their weights is
$$
 \ll n^2\frac{\log(2m)}{S(n)}.
 \tag{6}
$$
In fact the argument for (5) gives $\mu_n(I)\le1/(S(n)\varphi(d))$. For $d>m^2$, use $\varphi(d)\ge\sqrt{d/2}$ from the prime-power factors and count at most $2m$ ideals. For $d\le m^2$, sum $2^{\omega(d)}/\varphi(d)$ over the possible values. Only split primes and possibly one factor of 3 occur, so this sum is bounded by
$$
 2\prod_{\substack{\ell\le m^2\\ \ell\equiv1\bmod3}}
  \left(1+\frac{2\ell}{(\ell-1)^2}\right)
 \ll\log(2m)
$$
by Mertens' theorem. The unnormalized $n^{o(1)}$ error from summing the ideal estimates is absorbed since $S(n)\ll\log\log(3n)$. This already proves the vanishing assertion for $(\log n)^{o(1)}$ primes at the ranks in the introduction. The next argument finds the limiting constants.

## The two tails of the norm

Put $\kappa_\ell=\log((\ell+1)/(\ell-1))$ at split primes. Replace $\log d$ by
$$
 T_n=\sum_{\substack{\ell\mid n\\\ell\equiv1\bmod3}} N_\ell\log\ell,
 \qquad N_\ell\ \text{independent Poisson variables of means }\kappa_\ell.
$$
There is a coupling with $\mathbf E|\log d-T_n|=O(1)$ uniformly in $n$. Take $J_\ell\ge1$ exactly when $N_\ell\ge1$ using (4), then sample the remaining exponent conditionally by (4). Both $\mathbf E(J_\ell-1)_+$ and $\mathbf E(N_\ell-1)_+$ are $O(\ell^{-2})$. Sum against $\log\ell$ and include the possible $\log3$.

First consider $T(x)$ using **all** split primes through $x$. We claim that
$$
 T(x)/\log x\ \Longrightarrow\ Z .
 \tag{7}
$$
For $0<u<v\le1$, Mertens' formula gives $\sum_{x^u<\ell\le x^v}\kappa_\ell\to\log(v/u)$ over split primes. Thus the counts of Poisson points with scaled logarithms in any fixed disjoint intervals away from zero converge jointly to the desired independent counts. On $[\eta,1]$ we may approximate the sum by a step function with arbitrarily small expected error, since the expected count stays bounded for fixed $\eta>0$. The omitted portion below $\eta$ has expectation $O(\eta)$ by $\sum_{\ell\le y}(\log\ell)/\ell\ll\log y$, and expectation $\eta$ in the limit. This proves (7).

For **the upper tail**, the chance that any selected $\ell>\log n$ contributes to $T_n$ is $O(1/\log\log n)$ by the earlier factor count. The rest is bounded above in a coupling by $T(\log n)$. Therefore
$$
 \limsup_{n\to\infty}\Pr_{\mu_n}(\log d\ge b\log\log n)\le1-F(b).
 \tag{8}
$$
At a split prime, $NI\le(\sqrt p+1)^2\le4p$ by the reduced group size, so (8) proves (2).

For **the lower tail**, suppose $S(n)\to\infty$. Run a Poisson process of intensity one on the interval $[0,\log S(n)]$. Partition that interval into pieces of length $\kappa_\ell$ for the selected split primes in increasing order. Weight a point in piece $\ell$ by $\log\ell$. This gives $T_n$. Instead use the same interval with **all** split primes, stopping partway through the last piece if necessary. The weight assigned to every point can only decrease, since all the earlier primes are now available. If the last prime used is $x_n$, then
$$
 \log S(n)=\sum_{\substack{\ell\le x_n\\\ell\equiv1\bmod3}}\kappa_\ell+o(1)
           =\log(C\log x_n)+o(1).
$$
Thus $\log x_n\sim Y_n$. The last partial piece can be completed with error probability at most $\kappa_{x_n}=o(1)$. By (7), and the bounded mean coupling error divided by $Y_n\to\infty$,
$$
 \limsup\Pr_{\mu_n}(\log d\le aY_n)\le F(a).
 \tag{9}
$$

For any fixed $\epsilon>0$, among at most $2\exp((a+o(1))Y_n)$ ideals, those with $d>\exp((a+\epsilon)Y_n)$ have total probability $o(1)$ by (5) and $\varphi(d)\ge d^{1-o(1)}$. Apply (9) with $a+\epsilon$ to the rest, then let $\epsilon\downarrow0$. This proves (1).

**Sharpness for ideals.** When $n$ is the product of all split primes through $x$, we have $T_n=T(x)$, so both (8) and (9) are equalities in the limit. Given $0<a'<a$, there are at most $\exp((a'+o(1))Y_n)$ ideals with $d\le\exp(a'Y_n)$ by the $2^{\omega(d)}$ count. Taking all of them already gives limiting weight $F(a')$. Letting $a'\uparrow a$ shows that the heaviest $\lfloor\exp(aY_n)\rfloor$ ideals have limiting proportion $F(a)$. The upper bound alone suffices for $a=0$. The same conclusion holds for the actual $D(I)$ by the uniform error bound.

## The distribution used here

The nonnegative Poisson sum $Z$ is finite almost surely since its expectation is $\int_0^1 t\,dt/t=1$. Taking negative logarithms of the points gives the arrivals of a unit rate Poisson process on $[0,\infty)$. The largest original point is therefore a uniform variable $U$ on $(0,1)$, with the points below it an independent scaled copy. Thus $Z$ has the law of $U(1+Z')$ for an independent copy $Z'$. In particular $F$ is continuous and $F(a)=a\,\mathbf E[1/(1+Z)]$ on $[0,1]$.

For completeness its Laplace transform, obtained first on a truncated interval by independence and then by passage to the limit, is
$$
 f(s)=\mathbf E[e^{-sZ}]=\exp\left(-\int_0^s\frac{1-e^{-v}}{v}\,dv\right).
$$
Hence $(sf(s))'=e^{-s}f(s)$ and
$$
 \mathbf E[1/(1+Z)]=\int_0^\infty e^{-s}f(s)\,ds
 =\lim_{s\to\infty}sf(s)=e^{-\gamma}.
$$
The last step is the [classical exponential integral identity](https://dlmf.nist.gov/6.2#E4). This gives the stated constant without an assumption on prime depths.

**Boundary.** Prime ranks, for example, have bounded $S(n)$, and (1) gives no gain there. Even on the products of split primes, a large collection of contacts each with $k_p=1$ could still carry substantial weight within (3). The argument controls concentration. The frequency of local divisibility remains open.
