# Where the new contact weight has to go

**Project derivation.** On the orbit of $3/128$ we can predict the full logarithmic weight of **each** possible complex multiplication annihilator, down to its branch labels. This sharpens the [rank totals](../orbits/DIVISION-DEPTH.md). It also rules out a large part of the possible contribution from small primes, even if those primes have arbitrarily high multiplicity.

The distinction between full weight and the radical remains essential. At a new prime of depth $3(1+k_p)$ we count $(1+k_p)\log p$. The radical sees only $\log p$.

## The exact ideal and the estimate

Use the [quotient and notation](CM-CUTOFF.md#the-division-ideal)
$$
 E:Y^2=X^3+576,\quad P=(-15/4,183/8),\quad
 \phi:E\to E'=E/B,\quad Q=\phi(P),\quad
 L'=\hat h_{E'}(Q)=3\hat h_E(P).
$$
Let $K=\mathbf Q(\zeta)$ for a primitive cube root of unity, $\mathcal O=\mathbf Z[\zeta]$, and $\lambda=1-\zeta$. For $\mathfrak p$ above a prime $p\ge5$ let $I_{\mathfrak p}=\operatorname{Ann}_{\mathcal O}(\bar Q)$. Its additive exponent, meaning the exponent of $\mathcal O/I_{\mathfrak p}$, is $r_p$. Write $NI$ for the absolute ideal norm and $\varphi_{\mathcal O}(I)=\#(\mathcal O/I)^\times$ with value one at the unit ideal. Define
$$
 D(I)=\frac12\sum_{I_{\mathfrak p}=I}(1+k_p)\log N\mathfrak p.
$$
The factor $1/2$ accounts for $[K:\mathbf Q]=2$. Summing over the ideals of a given exponent counts each rational prime of that rank once, whether split or inert. Uniformly for nonzero integral ideals and any $\epsilon>0$,
$$
 \boxed{\qquad D(I)=L'\varphi_{\mathcal O}(I)+O_\epsilon((NI)^\epsilon).\qquad} \tag{1}
$$

**Height calculation.** Write $I=(\alpha)$, possible since $\mathcal O$ is Euclidean. The absolute logarithmic $x$-height of $[\alpha]Q$ is $2L'NI+O(1)$ by the canonical height formula and $\deg[\alpha]=NI$. We need a bound for the part of this height away from the good finite primes.

* At the complex places use [David's elliptic logarithm estimate as stated by Bosser–Surroca, Theorem 4.2 and proof of Proposition 4.1](https://arxiv.org/pdf/1208.2693#page=6). For $\alpha=a+b\zeta$, the integers $a,b$ are $O(\sqrt{NI})$. The elliptic logarithm of the multiple reduced to a fixed centered period parallelogram is the corresponding linear combination of logarithms of the two fixed points $Q,[\zeta]Q$, plus two periods with integer coefficients $O(1+\sqrt{NI})$. The form is nonzero since $Q$ is nontorsion and $\alpha\ne0$. The theorem with fixed points bounds the positive logarithm of its inverse absolute value by $O(\log^2(2NI))$, absorbing fixed powers of $\log\log(3NI)$ into the second logarithm. The $x$-function has a double pole at zero and is bounded off its neighborhood, giving the same bound for the archimedean contribution.
* Above 2 and 3 take a fixed multiple $[M]Q$ in a sufficiently small isometric logarithm neighborhood, stable under $\zeta$. If $[\alpha]Q$ is there, its logarithm is $\alpha\log([M]Q)/M$ in a fixed local frame. Thus its parameter valuation is $v_{\mathfrak p}(\alpha)+O(1)$. Elsewhere the pole contribution is bounded by compactness. These places cost $O(\log(2NI))$.
* At every good $\mathfrak p$, there is a pole exactly when $I_{\mathfrak p}\mid I$. Its half order is $1+k_p+v_{\mathfrak p}(\alpha)$ by the [formal logarithm](CM-CUTOFF.md#the-bound-includes-every-layer). In the absolute height the factor two from the pole cancels the field degree. The sum of the terms $v_{\mathfrak p}(\alpha)\log N\mathfrak p$ at these places is at most $\log NI$.

It follows that $\sum_{J\mid I}D(J)=L'NI+O(\log^2(2NI))$. Ideal Möbius inversion gives (1), since the number of ideal divisors is at most $\tau(NI)^2=(NI)^{o(1)}$. The constants here depend on the fixed curve and point. The same argument works for $[\alpha]P-S$ with a fixed $S\in B$, using that translation by torsion preserves canonical height and adding the fixed logarithm of $-S$ in the complex estimate.

For related primitive-divisor results see [Verzobio on CM endomorphisms](https://arxiv.org/abs/2010.10175). The estimate here is a worked specialization with our quotient, weights and labels. We make no priority claim.

## The three labels within one ideal

Choose a generator $\alpha_I$ of each $I$. Split $D(I)$ according to the reduction of $[\alpha_I]P$ in $B$, in the order $T=(0,24),-T,O$ corresponding to $0,1,\infty$. Write the vector as $\mathbf D(I)$. If $\lambda\nmid I$ the three weights have equal main terms. If $\lambda\mid I$ only the two finite labels occur. More precisely,
$$
 \mathbf D(I)=L'\varphi_{\mathcal O}(I)
 \begin{cases}
 (1/3,1/3,1/3)&\lambda\nmid I,\\
 (1/2,1/2,0)&\lambda\mid I
 \end{cases}
 +O_\epsilon((NI)^\epsilon).
$$
For $J\mid I$ let $T_{I,J}$ push the three entries forward by the action of $\alpha_I/\alpha_J$ on $B$. These operators compose and have norm one for the sum of absolute values. The three translated height calculations just proved give
$$
 \sum_{J\mid I}T_{I,J}\mathbf D(J)
    =\tfrac13 L' NI\,\mathbf1+O(\log^2(2NI)).
$$
Indeed $\phi$ is étale at the good primes, so the matching translate has the same parameter order as $[\alpha_I]Q$. The Möbius inverse uses $\mu_{\mathcal O}(I/J)T_{I,J}$. The action is a permutation unless $\lambda\mid I/J$, in which case everything goes to $O$. At a factor $\lambda\mid I$ the inverse therefore replaces $\mathbf1$ by $\mathbf1-(0,0,3)/3=(1,1,0)$. Every other prime factor contributes its usual totient factor. This proves the expression. The zero is exact. If $\alpha_I\bar P=O$ and $\lambda\mid I$, then $(\alpha_I/\lambda)\bar P\in B$, contradicting exactness of $I$.

The labels of **$nP$** require one more push by $n/\alpha_I$. When $3\mid n$, the $\lambda$ exponent of an ideal of additive exponent $n$ is either $2v_3(n)-1$ or $2v_3(n)$. In the first case both finite labels go to infinity. In the second they stay finite. The two local totient factors are in ratio $1:3$, explaining the limiting shares $3/8,3/8,1/4$ at the rational rank. When $3\nmid n$ all three shares are $1/3$.

## How many new primes are forced?

Write $\mathcal I_n$ for the ideals of additive exponent $n$. At a split prime $\ell^a\parallel n$ the two exponents have maximum $a$, giving $2a+1$ choices. An inert prime allows one, and 3 allows two if present. Thus
$$
 c(n)=\#\mathcal I_n=(1+\mathbf1_{3\mid n})
   \prod_{\ell^a\parallel n,\ \ell\equiv1\bmod3}(2a+1),
 \qquad
 \sum_{I\in\mathcal I_n}\varphi_{\mathcal O}(I)=J_2(n).
$$
For the second identity partition elements of additive order $n$ in $\mathcal O/(n)\cong(\mathbf Z/n)^2$ by annihilator. The elements of annihilator $I$ are $(n/\alpha_I)$ times a unit modulo $I$. Since $n\le NI\le n^2$ and $c(n)\le\tau(n^2)$, (1) gives the stronger rank estimate
$$
 W_n=L'J_2(n)+O_\epsilon(n^\epsilon).
$$
The same error works in each label formula. Also $\varphi_{\mathcal O}(I)\gg\sqrt{NI}$ by the prime-power factors. Hence every possible ideal is realized at every sufficiently large rank. By [the inert classification](CM-CUTOFF.md#split-and-inert-primes-behave-differently) only $(n)$ can come from an inert prime. A split rational prime accounts for at most two ideals, giving **at least $(c(n)-1)/2$ distinct new split primes**. Each one satisfies $p\ge(\sqrt{NI}-1)^2$ by Hasse. For example at large $3\mid n$ the ideal $(n/3)(\lambda)$ supplies a new infinity prime $p\ge(n/\sqrt3-1)^2$.

For squarefree $n$ with $k$ split prime factors and no other factors, this gives
$$
 \log R_n\gg 4^k\log n\qquad(k\to\infty)
$$
for the radical of the orbit triple. In fact each sufficiently large $r\mid n$ contributes $\gg (3^{\omega(r)}-1)\log r$ from distinct primes of exact rank $r$, and
$\sum_{r\mid n}3^{\omega(r)}\log r=\frac34\,4^k\log n$ by counting the divisors containing each prime. The subtracted sum is $2^{k-1}\log n$ and the finitely many small ranks cost a bounded amount. This lower bound still falls far below order $n^2$.

The label calculation strengthens the prime count. For a conjugate pair of distinct ideals, one rational prime can give only one place in a chosen member of the pair. Each label with positive main term needs its own place for all large $n$. Thus each such pair supplies at least three split rational primes if $3\nmid n$, and at least two otherwise. The only conjugation-stable ideals are $(n)$ and, if $3\mid n$, $(n/3)(\lambda)$. The latter must supply a split prime. This improves the lower bound to $3(c(n)-1)/2$ if $3\nmid n$ and $c(n)-1$ otherwise. [Python checks](../../scripts/check_reconstruction.py) enumerate the ideal counts and label factors through rank 500.

## A cutoff close to quadratic

For $I\in\mathcal I_n$ put $d=n^2/NI$, a divisor of $n$. Give the ideals probability proportional to $\varphi_{\mathcal O}(I)$. This is a product distribution. At a split prime $\ell^a\parallel n$ and $1\le j\le a$ the probability of $v_\ell(d)=j$ is at most $2\ell^{-j}/(1-\ell^{-2})$ by the two local choices of norm $\ell^{2a-j}$. The factor 3 contributes at most $\log3$ to $\log d$. Inert factors contribute zero. Therefore
$$
 \mathbf E\log d\ll 1+\sum_{\ell\mid n}\frac{\log\ell}{\ell}
 \ll \log\log(3n).
$$
For the last step split at $\log(3n)$, using the elementary Chebyshev estimate below the cutoff and $\sum_{\ell\mid n}\log\ell\le\log n$ above it. By Markov's inequality and (1), for $Y>1$ the full weight with $d\ge Y$ is
$$
 \ll_\epsilon n^2\frac{\log\log(3n)}{\log Y}+n^\epsilon.
$$
For split primes $p\le n^2/(4Y)$ we have $NI\le4p$ and hence $d\ge Y$. Their entire contribution is negligible whenever $\log Y/\log\log n\to\infty$. This strengthens the [elementary cutoff](CM-CUTOFF.md) when $Y$ grows slowly.

**An all-prime consequence.** Along $n=\prod_{\ell\le x,\ \ell\equiv1\bmod3}\ell$ all inert weight lies in the single ideal $(n)$. Its full weight satisfies
$$
 D((n))=L'n^2\prod_{\ell\mid n}(1-1/\ell)^2+O_\epsilon(n^\epsilon)
       \asymp n^2/\log\log n
$$
by [Mertens in progressions](https://arxiv.org/pdf/0706.2807#page=1) and the prime number theorem in progressions. Consequently the cutoff on this subsequence holds for **all primes**, including their exceptional layers. Also each individual prime contributes at most $O(n^2/\log\log n)$ since every $I$ divides $(n)$ and ideal totients are monotone under divisibility. Any $o(\log\log n)$ exceptional primes together have negligible weight there.

## The boundary of the result

All these estimates concern $(1+k_p)\log p$. They allow most of the mass of a large ideal to be concentrated in repeated powers of its large primes. To reach [qualitative abc on the orbit](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem) we still need $\sum_{r_p=n}k_p\log p=o(n^2)$ for unrestricted $n$. On general ranks $(n)$ may itself carry a positive proportion of the total.

[Exact SageMath checks](../../scripts/verify_ideal_mass.py) cover the 86 ideals of norm at most 144, the 65 places above good primes below 200 including both over 181, and the three rational entries through rank 12. They test the finite valuation and transport identities. The asymptotics use the proof above.
