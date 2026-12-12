# A tradeoff between the radical and concentration at small primes

**Research draft.** This is our proposed adaptation of Hector Pasten's determinant method. The argument below needs independent review. Its application to the [division-depth test](DIVISION-DEPTH.md) gives an alternative at each sufficiently large rank, including prime ranks. Fix any $\varepsilon>0$. Either

* $\log R_n\gg_\varepsilon (\log n)^{3/2}$, or
* **at each of the three labels**, at least half the new logarithmic weight lies at primes $p>n^{3-\varepsilon}$.

Here weight counts all layers $(1+k_p)\log p$ and $R_n$ is the radical of the entire triple at $n$. In particular the second case requires three distinct large primes. The primes can be split or inert. The argument gives no upper bound on how much excess those large primes can carry. At composite $n$ even the first case can be paid by old primes.

[The new interpolation argument](../heights/CRT-DEPTH.md) extends the tradeoff to cutoffs growing faster than every fixed power of $n$ with a revised dependence on the radical. It uses the determinant proof in this note.

## A quantitative statement

Write $T=\log n$. In the notation of the [local formula](DIVISION-DEPTH.md#an-exact-local-formula), the proposed bound is

$$
 \boxed{\displaystyle
 \sum_{r_p=n,\ p\le n^{3-\varepsilon}}(1+k_p)\log p
 \ll_\varepsilon n^2\frac{\log R_n}{T^{3/2}}.}
$$

The trivial full-mass bound $O(n^2)$ is stronger when the fraction is large. Two variants give different cutoffs.

| Cutoff for $p$ | Denominator replacing $T^{3/2}$ |
| --- | --- |
| $n^{2-\varepsilon}$ | $T^2/\log T$ |
| $n^{2s}$, $1\le s<2$ | $T^{1+\theta}$ for any fixed $0<\theta<1/(1+\log_2(1/(2-s)))$ |

Thus even at a cutoff $n^{4-\varepsilon}$ there is some fixed power saving over $T$. Below $n^{2-\varepsilon}$ the unconditional [CM cutoff](../ranks/CM-CUTOFF.md) for split primes works regardless of radical size. Here the extra information in the small-radical regime concerns inert primes too.

### Reduction to a single prime power

For an arbitrary coprime positive triple $a+b=c$, put
$$
 H=\log c,\qquad L=\log H,\qquad W=\log\operatorname{rad}(abc).
$$
These letters are local to this proof. Assume $H$ sufficiently large. We will derive the following two estimates, each under $W\le c_0 L^2/\log L$ with $c_0>0$ sufficiently small depending on the displayed parameters.

1. For fixed $0<\eta<1$, every $p\le H^{1-\eta}$ satisfies $v_p(abc)\log p\ll_\eta H(\log L)/L$.
2. Fix $1\le s<2$ and $0<u<2-s$. Set $\theta=1/(1+\log_2(1/u))$. Every $p\le H^s$ satisfies $v_p(abc)\log p\ll_{s,u} H L^{-\theta}$.

Applied to the absolute entries of the orbit triple, $H=3\hat h(P)n^2+O(1)$ and $L=2T+O(1)$. Use slightly larger exponents for the cutoff in terms of $H$ to absorb constants. For $n^{3-\varepsilon}$ take $s<3/2$ sufficiently close to $3/2$ and $u=1/2$. At rank $n$, the group-order bound $3n\le(\sqrt p+1)^2$ implies $\log p\gg T$, so at most $O(W/T)$ new primes occur. Their valuations in $abc$ are $3(1+k_p)$ since $p\nmid n$. Summation gives the bounds. When $W>c_0L^2/\log L$, the trivial bound suffices in each case. The alternative at the top follows because [each new label has mass $\gg n^2$](DIVISION-DEPTH.md#distinct-primes-versus-total-depth).

## Sources and change of parameters

* Pasten, [*Shimura curves and the abc conjecture*, Theorem 1.10](https://arxiv.org/pdf/1705.09251#page=8), proves $\prod_{p\mid abc}v_p(abc)\ll\operatorname{rad}(abc)^3$ by taking the exponent parameter $1/3$.
* Pasten, [*A bound related to the abc conjecture*, v1](https://arxiv.org/pdf/2612.02284v1), Lemmas 2.1, 3.1, 4.1 and §5, supplies the method. Its Theorem 1.1 states $L\ll W/\log W$. The proof below uses the arc estimate of Lemma 4.1 and gives the modified interpolation and determinant arguments explicitly.

We target a single prime power. Pasten uses one variable for each residue modulo $m$. We use either one variable or $\log_2 m$ variables and represent all residues by powers or binary digits. This changes the admissible degree in those variables. With correction factors of logarithmic size $t$, this change incurs an extra cost. Keeping that cost is essential and explains the size restrictions on $p$. There is no deduction here of a stronger bound on $W$ for arbitrary triples without a restriction on where the weight lies.

## Interpolation with fewer variables

Use one of the two choices below. In the second, $m$ is a power of two. In both, $q$ is a prime and $D=mq$, $K=D+q$.

| Choice | Number $k$ of variables $y_i$ | Residues $v_i$ modulo $m$, $0\le i<k$ | Maximum $Y$ of $\sum_i y_i$ |
| --- | --- | --- | --- |
| One | $1$ | $1$ | $mK$ |
| Binary | $\log_2 m$ | $2^i$ | $2K+k$ |

Let
$$
 V=\{(x,y)\in\mathbf Z\times\mathbf Z_{\ge0}^k:\ |y|\le Y,\quad 0\le mqx+v\cdot y<K\},
 \qquad S=V\cup(V+(1,0)).
$$
Evaluation on $V$ is injective on the space of rational polynomials of weighted degree $<D$ with weights $q,1,\ldots,1$.

Indeed, suppose a nonzero polynomial $P$ vanishes there. Scale it to be integer-valued on the region $y\ge0$, $mqx+v\cdot y\ge0$ with some value nonzero modulo $q$. This is possible by clearing denominators and removing the common power of $q$, since the region is Zariski dense. On $A_0=\mathbf F_q[U,T_0,\ldots,T_{k-1}]$ define a linear functional by
$$
 \ell(U^jT^y)=P((j-v\cdot y)/(mq),y)\bmod q
$$
when $j\equiv v\cdot y\bmod mq$, and by zero otherwise. This functional is nonzero. Choose nonnegative $a_i\equiv v_i\bmod mq$, set $F=U^m-1$, $G_i=U^{a_i}T_i-1$ and $I=(F,G_i)$. Multiplication by $F^q$ or $G_i$ on a monomial preserves the support class and computes a forward difference on it. The directions are $(1,0)$ and $((a_i-v_i)/(mq),e_i)$ respectively. They lower the weighted degree by at least $q$ and $1$, as seen before reduction. Hence $\ell(F^{qr}G^\nu A_0)=0$ if $qr+|\nu|\ge D$. Rounding the exponent of $F$ down to a multiple of $q$ loses at most $q-1$, so $\ell(I^K)=0$.

In the one-variable case the same ideal has generators $UT_0-1,T_0^m-1$. In the binary case they are
$$
 UT_0-1,\qquad T_i^2-T_{i+1}\ (0\le i<k-1),\qquad T_{k-1}^2-1.
$$
In each case both presentations identify the quotient with $\mathbf F_q[U]/(U^m-1)$ via $T_i=U^{-v_i}$. The quotient is spanned by $T_0^j$ for $0\le j<m$ in the first case and by squarefree monomials in the $T_i$ in the second. Reducing coefficients successively modulo $I$ shows that $A_0/I^K$ is spanned by one such monomial times fewer than $K$ of the new generators. Their expansions have $U$-degree $<K$ and total $T$-degree $\le Y$. Thus $P|_V=0$ forces $\ell=0$, a contradiction.

## Cost of the determinant

Suppose $|v_i|\le mq/2$. Take rational $Q$-units $z\ne1,w_i$ with $z\equiv1\pmod{Q^q}$, and positive integer $Q$-units $\rho_*,\rho_i\le e^t$ with $\rho_iw_i\equiv\rho_*\pmod Q$. A $Q$-unit has numerator and denominator coprime to $Q$. Put $G=\log Q-t>0$. Let $h$ be the logarithm of the largest absolute primitive integer coordinate of $(z^x w^y)_{(x,y)\in S}$. For $0<u<1$, the determinant gives
$$
 (1-u)G\le \frac hD+\frac{Y-D}{D}t+
 O\left(m u^{-k}\log(2Y/D)\right).
 \tag{1}
$$

For details write $b_s=\gamma z^j w^y$ for the primitive coordinates, where $j=x+\lceil Y/2\rceil\ge0$. Then $j\le Y+4$ by the range of $mqx+v\cdot y$ and $\gamma$ is a $Q$-unit by primitivity. Take integer rows indexed as follows, with columns $s\in S$.
$$
 A_{r,\nu}(s)=\binom jr\binom y\nu\quad(qr+|\nu|<D),\qquad
 C_\beta(s)=b_s\binom y\beta\rho_*^{Y-|y|}\rho^{y-\beta}
 \quad(|\beta|<uD).
$$
The latter entries are zero unless $y\ge\beta$ componentwise. With $f_i=\rho_i w_i/\rho_*$, a row relation has the shape $P(x,y)+z^j f^y B(y)=0$. Comparing the two shifts gives $P(x+1,y)-zP(x,y)=0$ on $V$, hence identically by injectivity. Its top weighted part forces $P=0$, and then $B=0$ by injectivity again. Both binomial families are independent as polynomials, so a nonzero square minor using all rows exists.

In the binomial expansion of $C_\beta$ in the $A_{r,\nu}$, the coefficient for $\nu\ge\beta$ equals
$$
 \gamma\rho_*^{Y-|\beta|}w^\beta
 \binom\nu\beta(z-1)^r(f-1)^{\nu-\beta}.
$$
Subtracting all terms with $qr+|\nu|<D$ leaves entries divisible by $Q^{D-|\beta|}$ in the localization with denominators coprime to $Q$. This proves that the integer minor is divisible by $Q^{\sum_\beta (D-|\beta|)}$.

Let $N_0,N_1$ be the two row counts. Since $r<m$,
$$
 \frac{N_0}{N_1}\le m\frac{\binom{D+k-1}k}{\binom{\lceil uD\rceil+k-1}k}
 \le m u^{-k}.
$$
The logarithm of the total row count is $O(D)$. Each binomial product costs $O(D\log(2Y/D))$ in logarithm by $\binom Nj\le(eN/j)^j$ and $\binom y\nu\le\binom{|y|}{|\nu|}$. The extra cost per $C_\beta$ row is at most $h+(Y-|\beta|)t$. Apply Hadamard's inequality and subtract the divisibility bound. Dividing by $DN_1$ gives (1).

**Finite checks.** The [Python test](../../scripts/check_determinant.py) constructs six small examples of the one-variable and binary regions, including negative representatives. It checks the rank of the interpolation rows on $V$ and the combined rows on $S$ modulo 1,000,003. It also verifies the exact cancellation modulo each required power of $Q=7$. The largest example uses 150 interpolation rows and 21 additional rows. The correction factors in this test are synthetic. It verifies neither the asymptotic choices nor the final inequality.

## Producing the congruences

Take a prime $p\mid abc$ and let $B_p=v_p(abc)\log p$. Use $z$ equal to $-a/b$ if $p\mid c$, $c/b$ if $p\mid a$, and $c/a$ if $p\mid b$. Thus $v_p(z-1)=v_p(abc)$. Write $|z|=\alpha^e$ in the other primes. Then
$$
 (H-\log2)/W\le A:=\max_i |e_i|\le H/\log2,
 \qquad \sum_i\log |e_i|\le3W+O(1).
$$
Here the first inequality uses that at least one of the other entries is $\ge c/2$, and the last is Pasten's product bound. In particular $\log A=L+O(\log L)$ under our hypothesis on $W$.

Fix a small constant $0<\delta<1/8$. In the one-variable case require $\delta<\eta/8$ and choose $Q=p^b$ so that
$$
 \delta L\le\log Q\le(1-4\delta)L.
$$
Take the smallest positive $b$ reaching the lower endpoint, using $\log p\le(1-\eta)L$. Set $G=\log Q$ and $t=0$. In the binary case use the one-variable result with $\eta=4\delta$ and its own smaller auxiliary constant whenever $p\le H^{1-4\delta}$. Otherwise take $b=1$, $Q=p$ and
$$
 G=(1-4\delta)L,\qquad 0\le t=\log Q-G\le (s-1+4\delta)L.
$$
Choose $\delta$ small enough that $s-1+4\delta<(1-u)(1-4\delta)$. In either case $\log Q\asymp L$.

We may assume $B_p>H/L$, since the desired estimates are immediate otherwise. Set $d=\lfloor v_p(abc)/b\rfloor\gg H/L^2$. We will use a prime $d/2<q\le d$ and take $2\le m\le L$. Let $M=\lfloor e^t\rfloor$. For integers $1\le j\le A^{1-\delta}$ round $(j/A)e$ to a nearest integer vector $g(j)$ and write $d(j)=g(j)-(j/A)e$. Partition the error cube into intervals of width at most $L^{-6}$ per coordinate with a central interval of that width about zero. When $|e_i|\le A^{\delta/2}$ the error stays in that central interval for large $L$. At most $O_\delta(W/L)$ other coordinates occur, by the product bound. Thus the number $B$ of occupied boxes satisfies
$$
 \log B\ll_\delta W\log L/L\le\delta L
$$
on taking $c_0$ sufficiently small.

Group the pairs $(j,\rho)$ with $1\le\rho\le M$ by error box and by $\rho\alpha^{g(j)}\bmod Q$. Some class has
$$
 N\gg A^{1-\delta} e^{-G}/B\ge e^{\delta L}
$$
members for large $L$. Their indices are distinct since $M<Q$ and $\alpha^{g(j)}$ is a $Q$-unit. The corrections are units too, since either $M=1$ or $Q=p$.

Apply Pasten's Lemma 4.1 with $X=d/2$ and radius $\xi=L^{-6}$. Except for $O((X+A)/(N\xi^3))$ integers $q\in(X,2X]$, every arc of radius $\xi$ contains at least $N\xi$ of the $qj/A$ modulo one. The indices are distinct modulo $A$. Since $A/X\ll L^2$ and $\log X=O(L)$ the exceptional count is $o(X/\log X)$. The prime number theorem permits the required prime $q$.

Fix a pair $(j_*,\rho_*)$ in the class. For each residue $r_i$ from the table choose a pair $(j_i,\rho_i)$ in it with $q(j_i-j_*)/A$ within $\xi$ of $r_i/m$ modulo one. Put
$$
 \lambda_i=(j_i-j_*)/A,\quad d_i=d(j_i)-d(j_*),\quad
 w_i=\alpha^{g(j_i)-g(j_*)}.
$$
There exist $v_i\equiv r_i\bmod m$ with $|\lambda_i-v_i/(mq)|\le\xi/q$ and $|v_i|\le mq/2$ since $|\lambda_i|\le A^{-\delta}$. We have $\rho_iw_i\equiv\rho_*\pmod Q$ by the common class, and $z\equiv1\pmod{Q^q}$ by $q\le d$.

## Finishing the estimates

On $S$, the range of $x+\lambda\cdot y$ is bounded by $K/(mq)+1+2Y\xi/q=O(1)$ since $Y=O(m^2q)$ and $m\le L$. The exponent of $\alpha_j$ in $|z^x w^y|$ is
$$
 e_j(x+\lambda\cdot y)+\sum_i y_i d_{ij}.
$$
Clearing each prime by its minimum exponent on $S$ bounds $h$ by the sum of the exponent ranges times $\log\alpha_j$. Thus
$$
 h\ll H+Y L^{-6} W,\qquad
 h/D\ll H/(mq)+o(1)\ll HL/(mB_p)+o(1).
$$

In the one-variable case use $u=1/2$ and $m=\lfloor c_1L/\log L\rfloor$ with sufficiently small fixed $c_1>0$. The left side of (1) is $\ge\delta L/2$ and $t=0$. The error is $O(m\log m)$, absorbed by choosing $c_1$ small. Hence $B_p\ll H/m$ as claimed.

In the binary case $Y/D=2+o(1)$, so $(1-u)G-(Y/D-1)t\gg_{s,u}L$ by the choice of $\delta$. Choose $m$ as the largest power of two at most $c_1 L^\theta$. The error in (1) is $O(m^{1+\log_2(1/u)})$, again absorbed for small $c_1$. This proves $B_p\ll H/m$. For the primes already covered by the one-variable estimate use $\log L/L\ll_u L^{-\theta}$. This completes the proposed proof.

**A consequence beyond this orbit.** Under the same cutoffs in terms of $H$, put $M=L/\log L$ or $L^\theta$ respectively. For arbitrary coprime triples, the sum of $B_p$ below the cutoff is $O(HW/(LM))$, with constants depending on the cutoff parameters. Indeed primes with $v_p(abc)<\sqrt H$ cost at most $W\sqrt H$ together. Pasten's product bound leaves only $O(W/L)$ others. Apply the single-prime estimate when $W\le c_0 L^2/\log L$, and use $\log(abc)\le3H$ above that threshold. In particular, if $c$ has all its prime factors below the cutoff then $W\gg LM$.

**Limit.** The [missing global inequality](DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem) would require $\sum_{r_p=n}k_p\log p=o(n^2)$ with no cutoff. This argument leaves open the case where large primes of very high depth pay most of the height. It uses the public determinant method independently of any proposed absolute shtuka definition.
