# A family of height tests from the projective Witt jet

[Simultaneous conditions](PROJECTIVE-FLAGS.md) · [Getting integer matrices](FLAG-PROBES.md) · [Transport at every length](MOMENT-GROUP.md) · [Remaining geometric input](PLANAR-INPUT.md)

**Project derivation for review.** Under the [external geometric hypotheses](PLANAR-INPUT.md#what-we-import) and the paper arguments in this directory we obtain the full asymptotic radical coefficient on the rational projective line. We give a calculation at **each fixed length**, then take a limit of bounds for ordinary real numbers. This is a different construction of the auxiliary sections and of the group used in the transport. The comparison method and the strategy of letting the length grow are heavily indebted to [OpenAI, *The abc conjecture*, §§2–12](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf). This is neither an independent proof of that manuscript nor a claim to have identified Alpöge's definition.

## Statement at a fixed Witt length

Let $b\ge3$ and let $L_i$ be fixed, primitive, pairwise nonproportional integral linear forms in two variables. At coprime integers $x,y$ set
$$
     A_i=L_i(x,y)\ne0,\qquad H=\log\max_i|A_i|>0,\qquad
     r_{ie}=\sum_{q^e\Vert A_i}\frac{e\log q}{H}\quad(e\ge1).
$$
The sum is over primes. The remaining mass $1-\log|A_i|/H$ is assigned exponent $\infty$. These are the [one-point distributions](PROFILE-INEQUALITY.md#the-distribution-attached-to-a-marked-point).

Use $s=m+1\ge2$ Witt slots. Take $(U_1,\ldots,U_m)$ uniform by volume on the simplex $U_j\ge0,\ \sum U_j\le1$. Define
$$
 W=\sum_{j=1}^m\frac{U_j}j,\qquad
 a=\mathbf E W=\frac{h_m}{m+1},\qquad h_m=\sum_{j=1}^m\frac1j,\qquad
 c_m(r)=\frac1a\inf_{0\le t\le1}\left(rt+\mathbf E(W-t)_+\right).
$$
The function $c_m$ gives the fraction of the mean of $W$ carried by its largest fraction $r$ of values. Indeed $W$ has no atoms, and a quantile with $\Pr(W>t)=r$ minimizes the expression by integrating the tail. In particular $c_m(0)=0,\ c_m(1)=1$ and $r\le c_m(r)\le r/a$.

One can evaluate this test by a finite sum. The law of $W$ equals that of the maximum of $U_1,\ldots,U_m$. Indeed order those coordinates decreasingly as $x_1,\ldots,x_m$, put $x_{m+1}=0$ and set $v_j=j(x_j-x_{j+1})$. This invertible linear map has constant determinant on the ordered chamber and takes it onto the simplex, since $\sum v_j=\sum x_j$. Then $x_1=\sum v_j/j$. Inclusion-exclusion on $U_j>t$ and integration give
$$
  \Pr(W>t)=\sum_{j=1}^m(-1)^{j-1}\binom mj (1-jt)_+^m,\qquad
  \mathbf E(W-t)_+=\sum_{j=1}^m(-1)^{j-1}\binom mj\frac{(1-jt)_+^{m+1}}{j(m+1)}.
$$

The bound we obtain with this length is
$$
    \boxed{\quad
        \sum_{i=1}^b\sum_{e\ge1}\frac{c_m(r_{ie})}{e}
                   \ \ge\ b-2-o_{m,L}(1) .\quad}                         \tag{1}
$$
At $m=1$, $c_1(r)=2r-r^2$. The [two-sample inequality](PROFILE-INEQUALITY.md) is stronger at that length. It uses the same ordered monomials for **all** exponents, so the tails at different exponents overlap. In (1) we allow separate sets of equations for each power map. This works even when there is no common ordering of the transformed monomials.

## From these tests to the full coefficient

Barycentric integration, including the slack as a coordinate, gives $\mathbf E U_i U_j=(1+\mathbf1_{i=j})/((m+1)(m+2))$. Thus with $h_m^{(2)}=\sum_{j=1}^m1/j^2$,
$$
       v_m^2:=\frac{\operatorname{var} W}{a^2}
         =\frac{m+1}{m+2}\frac{h_m^{(2)}}{h_m^2}-\frac1{m+2}.
$$
Apply Cauchy–Schwarz to $W$ and the indicator of its upper tail, after centering. Apply it again to the sum over exponents. This gives
$$
 \begin{aligned}
       0\le c_m(r)-r&\le v_m\sqrt{r(1-r)},\\
       \sum_{e\ge1}\frac{c_m(r_{ie})-r_{ie}}e
            &\le \frac{\pi}{\sqrt6}v_m\le\frac{\pi^2}{6h_m}.
 \end{aligned}
$$
Here $\sum_e r_{ie}\le1$. Also $\sum_e r_{ie}/e=\log\operatorname{rad}|A_i|/H$. Primes counted in more than one form divide fixed pairwise determinants, by primitivity. Hence
$$
   \frac{\log\operatorname{rad}|\prod_i A_i|}{H}
          \ge b-2-\frac{b\pi^2}{6h_m}-o_{m,L}(1).
$$
For a coefficient loss $\eta>0$ one can take $\log s\ge b\pi^2/(6\eta)$ before the final $o(1)$ term. The constant is a sufficient bound on slot length in this qualitative argument. It says nothing about a last exceptional height. Taking the lower limit in $H$ **first**, then letting $m$ grow, gives
$$
     \boxed{\quad
       \liminf_{H\to\infty}\frac{\log\operatorname{rad}|\prod_i A_i|}{H}
                      \ge b-2 .\quad}                                     \tag{2}
$$
Taking $L_1=x,L_2=y,L_3=x+y$ gives the usual rational abc coefficient. By the [boundary calculation](PROFILE-INEQUALITY.md#a-sharp-boundary-case), the family of first-contact nilradicals on the marked cubic actually needs only two slots. For $r$ concentrated at one finite exponent per form, (1) already has the full coefficient at every length.

## Why (1) follows

Suppose the sum in (1) stays below $b-2$ by a fixed positive amount along an unbounded sequence. Use the [exponent cutoff](LINE-PROBES.md#freezing-the-exponents) at an integer $E$. Splitting a prime of exponent $n>E$ into an $E$ part and a possible remainder adds at most $2/n$ **per unit of its original mass** to the sum of reciprocal exponents if $E<n<2E$, and more generally at most $1/E+1/n\le2/E$. More explicitly, the replacement mean is $\lceil n/E\rceil/n$. The function $c_m$ is increasing and $1/a$-Lipschitz by its infimum formula. Counting just the additions to the masses therefore raises the left side by at most $2b/(aE)$. Choose $E$ large, then pass to limiting masses $w_{ie}$ on this finite alphabet including $\infty$. We still have a gap
$$
                  \Delta=(b-2)a-\sum_{i,e\le E} a c_m(w_{ie})/e>0.
$$
Here $i$ always ranges over all $b$ forms. Take a minimizing threshold $t_{ie}$ for each term and define
$$
  I=\sum_{i,e\le E}\frac{\mathbf E(W-t_{ie})_+}{e},
  \qquad
  \lambda_{ie}=\frac{1-t_{ie}/e}{b},\qquad \lambda_{i\infty}=\frac1b,
  \qquad
  \mu=\frac{b-(b-2)a+I+\Delta/3}{b}.
$$
Then $1/2<\mu<1$, since $a\le1/2$, and
$$
                 \sum_{i,e\le\infty}w_{ie}\lambda_{ie}
                       =\mu+\frac{2\Delta}{3b}.                          \tag{3}
$$
The sum in (3) uses the finite alphabet plus $\infty$. In fact the two parts of the quantile formula pay for two different things. A high threshold loses $w_{ie}t_{ie}/e$ from the desired order, while a low one increases the number of coefficient constraints by the integrated tail divided by $e$.

The [projective calculation](PROJECTIVE-FLAGS.md) supplies sections of normalized degree at most $\mu$ with these orders, up to arbitrarily small losses on the jets at every mark. The [integral probes](FLAG-PROBES.md) turn (3) into a strictly negative sum of placewise minimum log norms. The [transport on the group of moments](MOMENT-GROUP.md) applies at this fixed length. It produces a single family of decoded tests with the parameters needed for the [adelic contradiction](DECODED-COMPARISON.md). This proves (1) under the dependencies below.

The [moving-field calculation](MOVING-FIELDS.md) extends this argument to any fixed number field, and to fields of bounded degree with an additional cost for the discriminant. It uses a different cutoff near the mean of $W$ to handle algebraic parameters.

## Scope of the evidence

There are two routes for the last comparison. One takes [OpenAI's adelic theorem A.1](ADELIC-RULES.md) as input. The [longer route via rational trace and long chains](RATIONAL-HEIGHT.md) takes its geometric inputs from [the modular spectral geometry](PLANAR-INPUT.md#what-we-import). Neither takes abc, Vojta, the arithmetic finite obstruction or the simultaneous vanishing proposition of the abc manuscript as an assumption. Both use substantial arguments learned from those papers. The distinction between reproving a step and verifying the papers independently matters here. These are connected paper proofs for review, with only parts checked by Lean and finite experiments.

The ranks and transports still use auxiliary primes and a chosen presentation. The calculation does not show that this mechanism is forced by a marked object, nor that its morphisms are those of any unpublished category.

[Exact tail and budget checks](../../scripts/check_exponent_flags.py) · [Lean checks on the last implication](../../formal/ExponentFlags.lean)
