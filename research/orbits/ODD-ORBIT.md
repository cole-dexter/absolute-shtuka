# How large is the part at odd depth?

**Unconditional project derivation.** For almost every index on the orbit of $3/128$, each of the three entries has a product of split primes at odd normalized depth that grows faster than every fixed power of the index. The same holds on the generator orbit. This gives a statement about almost all positive primitive triples with $abc=6u^3$ ordered by height.

The primes in the proof **already occurred at earlier indices**. Odd depth includes $3,5,\ldots$, so the result leaves open both the existence of infinitely many depth-one primes and the [fixed-orbit height inequality](DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem).

For moduli 2 and 3 the [isogeny calculation](../ranks/NEAR-RANKS.md) gives a stronger lower bound on a density-one set and a separate theorem for first contacts. It gives no rate for the density-one assertion. The argument below works for every fixed modulus.

## The bound at each label

On $E:Y^2=X^3+576$ take either $M=H=(12,48)$ or $M=P=[2]H=(-15/4,183/8)$. Write
$$
 \frac{1-Y([n]M)/24}{2}=\frac{a_n}{c_n},\qquad
 b_n=c_n-a_n,\qquad (a_n,c_n)=1,\quad c_n>0.
$$
Write $A_0=|a_n|$, $A_1=|b_n|$, $A_\infty=c_n$. The corresponding points $U_0=T=(0,24)$, $U_1=-T$, $U_\infty=O$ form the subgroup $B$. For $p\ge5$ define
$$
 j_{p,\nu}=\frac{v_p(A_\nu)}{3},\qquad
 S_d(A_\nu)=\prod_{\substack{p\equiv1\bmod3,\ p\mid A_\nu\\d\nmid j_{p,\nu}}} p .
$$
Here $d\ge2$ is a fixed integer. The [local calculation](DIVISION-DEPTH.md#an-exact-local-formula) makes $j_{p,\nu}$ integral. It equals $v_p(D([n]M-U_\nu))$, where the $X$-coordinate in lowest terms has denominator $D^2$. Indeed the label function has local degree three and $X$ has a double pole at the origin, with unit leading factors at these primes. Thus $S_2(A_\nu)$ is exactly the split part of the squarefree part of that elliptic denominator. For general $d$ we count each prime once when its normalized depth is nonzero modulo $d$.

Put $\kappa=\tfrac32\log 2=1.03972\ldots$ with natural logarithms. For every $0<\varepsilon\le1$, simultaneously for all three labels and both marks,
$$
 \boxed{\begin{aligned}
 \log S_d(A_\nu)&\ge(\log n)(\log\log n)^{\kappa-\varepsilon},\\
 \omega(S_d(A_\nu))&\ge(\log\log n)^{1+\kappa-\varepsilon}.
 \end{aligned}} \tag{1}
$$
Here $\omega$ counts distinct prime factors. Among $16\le n\le X$ the number of exceptions is
$$
 O_{d,\varepsilon}\!\left(\frac{X}{(\log\log X)^{\varepsilon^2/32}}\right). \tag{2}
$$
One may impose (1) for any fixed finite list of $d$ by taking the union of the exception sets. Different $d$ can use different primes. The constants below depend on $d$ and give no explicit starting index.

**Related work.** For a general integral short Weierstrass equation over $\mathbf Q$ and a fixed nontorsion point, [Bhakta, §1.3](https://arxiv.org/pdf/2606.00466#page=6) considers the product $u_n$ of primes occurring to odd exponent in the elliptic denominator of the $n$-th multiple. His [Lemma 4.3](https://arxiv.org/pdf/2606.00466#page=16) and [Remark 4.4](https://arxiv.org/pdf/2606.00466#page=18) give a subpolynomial lower bound for almost all indices, for example $u_n\ge N^{1/\log\log N}$ for all but $o(N)$ indices $n\le N$. His [Lemma 7.2](https://arxiv.org/pdf/2606.00466#page=27) assumes rational abc for a primitive divisor of exponent one when $j=0,1728$. Our lower bound uses the additional CM ideals of this curve and the quantitative witness argument below. We make no priority claim.

## The input at an exact rank

We prove the result for $H$ first. Write $K=\mathbf Q(\zeta)$ for a primitive cube root of unity, $\mathcal O=\mathbf Z[\zeta]$ and $\lambda=1-\zeta$. For $\phi:E\to E/B$ and a place $\mathfrak p$ of $K$ over $p\ge5$ put
$$
 I_{\mathfrak p}=\operatorname{Ann}_{\mathcal O}(\overline{\phi(H)}),\qquad
 r_p=\operatorname{ord}(\overline{\phi(H)}),\qquad
 k_p=\max\{j:H\in p^j E(\mathbf Q_p)\}.
$$
The additive exponent of $\mathcal O/I_{\mathfrak p}$ is $r_p$. Conjugating the place conjugates the ideal. Also $3r_p\mid\#E(\mathbf F_p)$ and $p>r_p$ by Hasse. If $r_p\mid n$, the label and positive normalized depth at $n$ are
$$
 [n/r_p]([r_p]\bar H)\in B,\qquad 1+k_p+v_p(n/r_p). \tag{3}
$$
These facts follow from the [division ideal](../ranks/CM-CUTOFF.md#the-division-ideal) and the local calculation with $H$ in place of $P$.

**A small check on (3).** For the [two primes at rank 21](../ranks/SPLIT-COUNT.md#a-finite-check-at-rank-21), the table shows $(v_p(A_0),v_p(A_1),v_p(A_\infty))$ from rational multiplication. The return multiplier 2 exchanges the finite labels, while 3 sends both to infinity.

| Mark | Index | $p=163$ | $p=181$ |
| --- | ---: | --- | --- |
| $H$ | 21 | $(3,0,0)$ | $(6,0,0)$ |
| $P$ | 21 | $(0,3,0)$ | $(0,6,0)$ |
| $P$ | 42 | $(3,0,0)$ | $(6,0,0)$ |
| $P$ | 63 | $(0,0,3)$ | $(0,0,6)$ |

[The exact arithmetic check](../../scripts/check_odd_orbit.py) reproduces this table and checks the quartic for a half of the generator. Only 163 enters $S_2$ at these contacts. Both enter $S_3$. This illustrates the local test and gives no estimate of its frequency.

We use the following version of the [quantitative witness bound](../ranks/SPLIT-COUNT.md#allowing-a-growing-multiplier). For a nonzero integral ideal $J$ of norm $b$ and additive exponent $m$, there are at most
$$
                       \exp(C_d b\log(2b)) \tag{4}
$$
exceptional prime ideals $\mathfrak l$ over rational primes $\ell\nmid6b$. For every other such $\mathfrak l$ and each permitted label there is a rational prime $p$ with a place satisfying
$$
          I_{\mathfrak p}=J\mathfrak l,\qquad r_p=m\ell,\qquad
          d\nmid(1+k_p)
$$
at the requested label of $[m\ell]\bar H$. The bound counts exceptions for each $J$ and is uniform in $J$. It puts no restriction on the size of an exceptional $\ell$.

**Why the input works for the generator.** The proof in [SPLIT-COUNT](../ranks/SPLIT-COUNT.md#fixing-the-exact-division-ideal) uses the rational half $H$ of $P$. Choose once and for all a half $G$ of $H$ over $\overline{\mathbf Q}$. For a point $U$ of annihilator $J$ on the quotient choose $\phi(S)=U$, $[2]D=S$ and a nonzero two-torsion point $V=(v,0)$ on $E$. Use $[\alpha]G-D$ for a generator $\alpha$ of $\mathfrak l$. A nonunit value of its $X$-coordinate minus $v$ gives $[\alpha]\bar H=\bar S$ at good places away from $6b$. Thus $(I_{\mathfrak p}:\mathfrak l)=J$, leaving precisely the old possibility $J$ and the required $J\mathfrak l$. At the latter, $p\nmid m\ell$ and the valuation is $\pm2(1+k_p)$ by the same logarithm calculation. The bounded list of translates for each $J$ gives the same [label choices](../ranks/SPLIT-COUNT.md#fixing-the-exact-division-ideal).

For clarity, the changes to the field estimates in (4) are as follows.

* Start with $F_0=K(D,V)$ as in that proof and then pass to $F=F_0(G)$. The new step has degree at most four and is unramified away from 2 and 3. Indeed $H$ extends over each good local ring by properness and the fiber of multiplication by two there is finite étale. The degree stays $O(b)$ and the log discriminant stays $O(b\log(2b))$ by the relative different estimate in [step 3](../ranks/SPLIT-COUNT.md#allowing-a-growing-multiplier). No abelianity of the enlarged field is needed.
* Partition $\alpha$ modulo $\lambda J$ as before. At an old place the test $[\alpha]\bar H=\bar S$ is constant within the class since $\lambda J$ kills $\bar H$. Above a given old $\mathfrak p$ outside $6db$ the test fixes the image of $S$ by injectivity of prime-to-$p$ torsion reduction. There are at most $4\cdot3\cdot4$ possibilities for the images of $D,V,G$ under $K$-linear embeddings. The sum of log norms of excluded places remains $O_d(b\log(2b))$, using the [pole bound](../ranks/CM-CUTOFF.md#the-bound-includes-every-layer) for $\phi(H)$.
* In the absence of a witness the valuations outside these places are multiples of $2d$. Steps 3 and 4 of the quantitative bound therefore give at most $\exp(O_d(b\log(2b)))$ root fields and at most that many points per field on the same fixed curve $w^2=3v^2+3vu^{2d}+u^{4d}$. The curve point recovers $[\alpha]G-D$ and hence $\alpha$, since $G$ is nontorsion. The $3b$ residue classes and bounded list of translates are absorbed in (4).

## Selecting factors of a typical index

Take $n$ uniformly among the positive integers up to $X$, with $X$ large. Put
$$
 L=\log\log X,\qquad h=\log L,\qquad
 U_*=\exp(L^{1-\varepsilon/8}),\qquad T_*=\exp(\sqrt{\log X}).
$$
Let $s,i$ count distinct split and inert prime divisors of $n$ up to $U_*$, respectively. Let $\mathcal L$ consist of the prime divisors $\ell>T_*$ of $n$. Set
$$
         m_* =3^{v_3(n)}\prod_{\substack{q\le U_*\\q\mid n,\ q\ne3}}q .
$$
Except with probability $O_\varepsilon(L^{-\varepsilon^2/32})$, all of the following hold.
$$
 \begin{aligned}
 m_*&\le(\log X)^{1/5},&
 \min(s,i)&\ge(1/2-\varepsilon/4)h,\\
 |\mathcal L|&\ge L/4,&
 \sum_{\ell\in\mathcal L}\log\ell&\ge\tfrac12\log X .
 \end{aligned} \tag{5}
$$

For the first bound the mean of $\log m_*$ is $O(1+\log U_*)$ by $\Pr(q^a\mid n)\le q^{-a}$ and $\sum_{q\le y}(\log q)/q\ll\log y$ over primes. Markov gives failure probability $O(L^{-\varepsilon/8})$. For the last bound first discard $n<X^{3/4}$. The mean of $\log n-\sum_{\ell\in\mathcal L}\log\ell$ is at most
$$
 \sum_{q\le T_*}\frac{\log q}{q}+
 \sum_q\frac{\log q}{q(q-1)}\ll\sqrt{\log X}.
$$
Apply Markov at $(\log X)/4$.

Here are details of the lower tails in (5). For any set of primes $\mathcal Q$ up to $X$, let $Z$ count its distinct divisors of $n$ and $\mu=\sum_{q\in\mathcal Q}1/q$. For $t>0$ one has
$$
              \mathbf E e^{-t Z}\ll \exp(-(1-e^{-t})\mu).
$$
Indeed $f(n)=e^{-tZ}$ is multiplicative with $0<f\le1$. Factoring off exact prime powers gives
$$
 \sum_{n\le X} f(n)\log n
 \le\sum_{m\le X} f(m)\sum_{q^a\le X/m}a\log q
 \ll X\sum_{m\le X}\frac{f(m)}m.
$$
The inner bound follows from Chebyshev's estimate for $a=1$ and the $O(\sqrt y\log^2(2y))$ contribution of $a\ge2$ up to $y$. The last sum is bounded by the Euler product, at most $\exp(\sum_{q\le X}f(q)/q+O(1))$. Discarding $n\le\sqrt X$ at cost $O(X^{-1/2})$ in the mean and using Mertens' theorem proves the displayed estimate.

For $s$ and $i$, [Mertens' theorem in progressions](https://arxiv.org/pdf/0706.2807#page=1) gives $\mu=(1/2-\varepsilon/16)h+O(1)$. Apply Markov to $e^{-tZ}$ with $t=\varepsilon/4$. Since $1-e^{-t}\ge t-t^2/2$, the failure probability for each count is
$$
 \ll\exp\!\left(h\left(-3t\varepsilon/16+t^2/4\right)\right)
 = L^{-\varepsilon^2/32}.
$$
For $|\mathcal L|$ one has $\mu=L/2+O(1)$ and $t=1/4$ gives a failure probability $O(e^{-cL})$ for some absolute $c>0$. This proves (5).

## Keeping witnesses through a return

Two more exceptional sets can be removed **before** choosing the factors of $n$. Put $Z_*=(\log X)^{2/5}$. There are $O(Z_*)$ ideals of norm at most $Z_*$ by the Eisenstein lattice count. For each rational prime $\ell>T_*$ choose one prime ideal $\mathfrak l$ above it, independently of $n$. In particular $\ell\nmid6NJ$ for all these $J$ once $X$ is large.

1. By (4) the union of exceptional rational primes over these $J$ has size at most $\exp(O_d(Z_*\log(2Z_*)))\le\sqrt{T_*}$ for sufficiently large $X$. The probability that any such $\ell>T_*$ divides $n$ is at most $T_*^{-1/2}$.
2. For each remaining $\ell\le X$, each $J$ and each permitted label, fix one witness $p$. Since $p>m\ell\ge\ell$, the chance that both $\ell$ and this $p$ divide $n$ is at most $1/(\ell p)$. Summing over all choices costs
$$
                      \ll Z_*\sum_{\ell>T_*}\ell^{-2}\ll Z_*/T_* .
$$
Thus for every selected $\ell\mid n$ and every needed $J$, all chosen witnesses satisfy $p\nmid n$. This controls the extra valuation in (3) without an independence assumption.

Now take $n$ satisfying (5) outside those exceptions. We construct many $J$ of additive exponent $m\mid m_*$ for each target label at $n$. Write $j=v_3(n)$.

* If $j=0$, use no factor above 3. If $j>0$, include $(\lambda)^{2j}$ for either finite label and $(\lambda)^{2j-1}$ for infinity. In both cases with $j>0$ the additive exponent at 3 is exactly $3^j$ because $(3)=(\lambda)^2$. These are precisely the allowed label types in the witness bound.
* At one fixed small split factor of $n$ choose just one of the two prime ideals over it and keep this choice fixed. There is such a factor by (5). At each of the other $s-1$ split factors choose neither ideal, either one, or both. At each of the $i$ inert factors include its prime ideal or omit it.

Each $J$ has $NJ\le m^2\le Z_*$ since $(m)\subseteq J$. For every $\ell\in\mathcal L$ one has $m\ell\mid n$ and $3\nmid n/(m\ell)$. Thus multiplication by $n/(m\ell)$ permutes $B$, fixing $O$ and permuting the two nonzero elements. For a requested label at $n$ choose its inverse image at $m\ell$. This is why we kept the full 3-part even when the target is infinity. Equation (3) now preserves the selected depth and gives the required label.

Each $J\mathfrak l$ forces a split witness since the fixed small split factor occurs in just one orientation. The rational primes obtained for a given label are distinct. A rational prime determines its division ideal up to conjugation, and the fixed orientation rules out conjugation between any two choices. The unique factor over a prime $>T_*$ recovers $\ell$, and cancellation recovers $J$. Different labels at $n$ also have disjoint supports. Moreover $n/(m\ell)$ still contains another member of $\mathcal L$, so all the contacts used here are returns.

For each label this gives $4^{s-1}2^i$ distinct witnesses per $\ell$, each larger than $\ell$. Consequently
$$
 \begin{aligned}
 \log S_d(A_\nu)&\ge 4^{s-1}2^i\sum_{\ell\in\mathcal L}\log\ell,\\
 \omega(S_d(A_\nu))&\ge 4^{s-1}2^i|\mathcal L|,\\
 4^{s-1}2^i&\ge\tfrac14 L^{\kappa-(3\log2)\varepsilon/4}.
 \end{aligned}
$$
Since $3\log2/4<1$, (5) absorbs the fixed factors for sufficiently large $X$, proving (1) and (2) for $H$. Apply the same result up to $2X$ at indices $2n$ for $P$. There are at most as many exceptional $n$ as exceptional indices up to $2X$, giving the stated simultaneous estimate. The witnesses are still returns since $r_p(H)\le 2n/T_*<n$ and $r_p(P)\mid r_p(H)$.

## Consequence for the family of triples

Order the positive primitive triples $a+b=c$, $abc=6u^3$ by $c$, taking $a\le b$. For every fixed $d\ge2$ and $0<\varepsilon\le1$, a density-one subset satisfies, for **each** $A\in\{a,b,c\}$,
$$
 \log S_d(A)\ \ge\
      (\log\log c)(\log\log\log c)^{\kappa-\varepsilon}.
$$
Here $S_d$ uses the same condition $d\nmid v_p(A)/3$ at split primes. Indeed the [generator calculation](../marks/RANK-CERTIFICATES.md#changing-the-mark) gives one triple for each $n\ge1$ on the $H$ orbit and exhausts the family. The correspondence is injective after ordering. The six presentations of the same triple come from negation and translation by $B$, and $t=(1-Y/24)/2$ determines a rational point uniquely since it fixes $Y$ and hence the rational cube root $X$. The free coordinate up to sign therefore determines $n$. The [height formula](DIVISION-DEPTH.md#an-exact-local-formula) gives $\log c=3\hat h(H)n^2+O(1)$, so ordering by $c$ preserves density one. Use (1) with $\varepsilon/2$ to absorb the constant in passing from $\log n$ to $\log\log c$.

This improves the information on prime exponents in this family. The desired logarithmic radical is of order $\log c$, far larger than this lower bound. The argument gives no control of the fraction of the total weight carried by repeated primes.
