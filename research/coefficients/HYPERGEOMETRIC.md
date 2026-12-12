# A finite sum for the first excess layer

**Project derivation.** On the [orbit of $3/128$](../orbits/DIVISION-DEPTH.md), an extra layer at a prime $p$ is equivalent to the vanishing of a rational sum of just $\lfloor p/3\rfloor$ terms modulo $p$. This includes supersingular primes. For deeper layers we give a different finite calculation using the compositional inverse of one fixed series. These identities use the CM action and the formal group. The estimate on how much weight the vanishing sums can carry is open.

**Further calculations.** [An odd sum](ODD-DIGIT.md) shortens the test and identifies a marked line in the kernel of a curvature matrix. [A second method](RAW-COEFFICIENTS.md) recovers every digit from rational coefficients without supplying the CM scalar. [The general rational parameter](RATIONAL-CURVATURE.md) and [a moment formula](MOMENT-TEST.md) give other comparisons.

## The test

For any prime $p\ge5$ write $p=3h+e$, $e\in\{1,2\}$, and $\theta=e/3$. Let $(a)_k=a(a+1)\cdots(a+k-1)$ and $(a)_0=1$. Define two sequences of rational numbers by
$$
 B_e(h)=\sum_{k=1}^h\frac1k
 \left(\frac{(e/3)_k}{(2e/3)_k}(3^k-3^{-k})-\frac23\right).
$$
All terms are integral at $p$ since $2\theta\equiv h+e\bmod p$ and $2h+e-1<p$.

On $Y^2=X^3+576$ take $P=(-15/4,183/8)$ with logarithm $\ell_{\rm old}$ in $dX/(2Y)$. Write $k_p=v_p(\ell_{\rm old}(P))-1$ as in the [local calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Then
$$
 \boxed{\displaystyle B_e(h)\equiv6\frac{\ell_{\rm old}(P)}p\bmod p,\qquad
 k_p>0\ \Longleftrightarrow\ p\mid\operatorname{numerator} B_e(h).} \tag{1}
$$
For example at $p=181$ the hypergeometric part of the sum is $132\bmod181$ and the remaining harmonic part is $49\bmod181$. Their cancellation detects the extra layer at rank 21. A separate calculation below gives $k_{181}=1$ exactly.

## One series for every depth

As in the [Frobenius calculation between ranks](../orbits/RANK-RECIPROCITY.md#points-labels-and-the-choice-of-frobenius), scale by $(X,Y)=(4x,8y)$. On
$$
 E:y^2=x^3+9,\qquad t=(3-y)/6,\qquad \eta=dx/(2y),
$$
use $H=(3,6)$, $T=(0,3)$, $R=H-T=(6,-15)$. The old point corresponds to $[2]H$ and the old differential pulls back to $\eta/2$. Thus $\ell_{\rm old}(P)=\ell_\eta(H)=\ell_\eta(R)$. The advantages of this translate are $t(R)=3$ and $dt/\eta=-x^2/2=-18$ there, a unit even at 5.

Fix a place of $K=\mathbf Q(\zeta_3)$ above $p$, with $v_p(p)=1$. Write $\pi$ for the CM endomorphism reducing to **residue-cardinality Frobenius** at this place. Its differential is $\pi$ with $v_p(\pi)=1$ and its degree is
$$
 b=\begin{cases}p & e=1,\\p^2 & e=2.\end{cases}
 \qquad J=(b-1)/3.
$$
For $e=1$ choose the root of $x^2-a_p x+p$ of positive valuation, $a_p=p+1-\#E(\mathbf F_p)$. For $e=2$ the trace is zero by bijectivity of cubing on $\mathbf F_p$. Thus the square of $p$-power Frobenius is $[-p]$, and we use $\pi=-p$. Both choices fix $T$ and $-T$ since reduction is injective on three-torsion.

Define over $\mathbf Q$
$$
 b_j=\frac{(2/3)_j}{j!},\qquad A_j=\frac{b_j}{3j+1},\qquad
 G(t)=\sum_{j\ge0} A_j t^j,\qquad \Theta(t)=tG(t)^3.
$$
Here $G={}_2F_1(1/3,2/3;4/3;t)$. For each $m\ge1$ form
$$
 C_m(t)=\left[\Theta^{\langle-1\rangle}\big(\pi^3\Theta(t)\big)\right]_{\le b+(m-1)J},
$$
where the inverse is **compositional** and the subscript keeps all terms through the indicated degree. The coefficients of $C_m$ are integral at the chosen place. We have
$$
 \boxed{\displaystyle k_p\ge m-1\quad\Longleftrightarrow\quad
                         C_m(3)\equiv3\pmod{p^m}.} \tag{2}
$$
In particular $k_p$ is the number of successful tests with $m\ge2$. Evaluation is on a polynomial. We will not need the infinite series $G$ to converge at 3.

### Local expansion

The map $t$ is the quotient by $[\zeta_3](x,y)=(\zeta_3 x,y)$. Its branch points upstairs are $T,-T,O$, with labels $0,1,\infty$. Complex multiplication commutes with this action, so $t([\pi]Z)=F(t(Z))$ for a rational map $F$ of degree $b$. Near $T$ take a unit $d$ with $d^3=-36$, if necessary in an unramified extension, and a parameter $u$ given by
$$
 t=u^3,\qquad x=d\,u(1-u^3)^{1/3},\qquad y=3-6u^3.
$$
These identities follow from $x^3=-36t(1-t)$ and the cube root with constant term 1. The coordinate change is integral with invertible linear coefficient in $x$. We have
$$
 \eta=\frac d6 (1-u^3)^{-2/3}du,\qquad
 \lambda(u)=uG(u^3),\qquad d\lambda=(6/d)\eta .
$$
Write $f(u)$ for the integral series representing $[\pi]$ at $T$. Pullback of the differential and the zero constant terms imply $\lambda(f(u))=\pi\lambda(u)$. Cubing gives $\Theta(F(t))=\pi^3\Theta(t)$ in the formal series ring. Since $\Theta'(0)=1$, the series in (2) is the expansion of $F$. It is integral since $F(u^3)=f(u)^3$.

### Why the degree bound suffices

The kernel of $[\pi]$ in characteristic zero has $b$ points and meets $\{T,-T,O\}$ only at $O$. The nonzero points form $J$ free orbits of size three. Their $t$-values $t_i$ give triple poles of $F$ since $t$ has a triple pole at the image and is unramified at each source. At infinity $F$ has a simple pole, since both source and target have ramification index three for $t$. Thus
$$
 F(t)=N(t)/D(t)^3,\qquad D(t)=\prod_{i=1}^J(1-t/t_i),\qquad \deg N=b .
$$
Every kernel point reduces to $O$ because the reduced map upstairs is purely inseparable. In particular $v_p(1/t_i)>0$. The polynomial $D$ is defined over the base completion by Galois invariance. That field is unramified, so $D\equiv1\bmod p$ coefficientwise. The series at zero now gives $N$ integral as well. Modulo $p^m$, expanding $D^{-3}$ requires only powers $(D-1)^j$ for $0\le j<m$. This proves $F(z)\equiv C_m(z)\bmod p^m$ at **every integral** $z$.

Finally $[\pi]R-R$ reduces to $O$ and has logarithm $(\pi-1)\ell_\eta(R)$. The formal logarithm is isometric on the reduction kernel. Taylor expansion in the translated formal parameter at $R$ gives, with $a=1+k_p$,
$$
 F(3)-3\equiv-18(\pi-1)\ell_\eta(R)\equiv18\ell_{\rm old}(P)
                         \pmod {p^{a+1}}. \tag{3}
$$
The quadratic terms have valuation at least $2a\ge a+1$. This proves (2).

## The first digit before shortening

Define
$$
 U=pA_J\bmod p,\qquad
 S(z)=\sum_{\substack{0\le j\le 2J\\ j\ne J}} A_j z^j\bmod p .
$$
We first show $U\ne0$ and all the other displayed coefficients are integral. Since $F(t)$ reduces to $t^b$, we have $f(u)\equiv \rho u^b\bmod p$ with $\rho^3=1$ in the residue field of the parameter extension. Indeed $f(u)^3\equiv u^{3b}$, and the cube roots of unity are distinct.

In each coefficient of degree $<2b$ of $f^{3j+1}$ for $j\ge1$, at most one factor can have degree $b$ or greater. All the other factors contribute a multiple of $p$. Since $b_j$ is integral by the binomial expansion with exponent $-2/3\in\mathbf Z_p$, the corresponding terms of $A_j f^{3j+1}$ have valuation at least $3j-v_p(3j+1)\ge2$. Using $\lambda(f)=\pi\lambda(u)$ gives
$$
 f(u)\equiv g(u):=\pi u\sum_{j=0}^{2J} A_j u^{3j}\pmod{(p^2,u^{2b})}.
$$
Here $3(2J)+1=2b-1$. Comparing coefficients with $f\bmod p$ proves the claimed integrality, and $\pi A_J\equiv\rho\bmod p$. In particular **$U=-1$ at inert primes**. In that case $\pi=-p$ implies $\rho=-U$ belongs to $\mathbf F_p$ and the only cube root of unity there is 1.

Both $f$ and $g$ reduce to $\rho u^b$. Terms of $f-g$ in degrees $\ge2b$ are multiples of $p$, so in $(f-g)(f^2+fg+g^2)$ they only matter modulo $p^2$ from degree $4b$ on. The polynomial bound for $C_2$ ends at $3(b+J)=4b-1$ in $u$. Also $g^3\bmod p^2$ has degree at most $4b-1$ since two factors must contribute $u^b$. Consequently
$$
 F(t)\equiv \pi^3 t\left(\sum_{j=0}^{2J} A_jt^j\right)^3\bmod p^2.
$$
Normalizing by the value $F(1)=1$ removes $\pi^3$. For $z\in\mathbf Z_p^\times$ write $q_p(z)=(z^{p-1}-1)/p$. Expanding the ratio gives
$$
 \frac{F(z)-z}{pz}\equiv q_p(z)+
                 \frac3U\big(z^{-J}S(z)-S(1)\big)\pmod p . \tag{4}
$$
For inert $p$, $(z^{p^2-1}-1)/p\equiv q_p(z)$ because $p^2-1=(p-1)(p+1)$.

## Shortening to the same length in both cases

We claim the second term on the right of (4), as a function of $z\in\mathbf F_p^\times$, equals
$$
 \sum_{k=1}^h \frac{(\theta)_k}{(2\theta)_k}\,\frac{z^k-z^{-k}}{k}.
 \tag{5}
$$

**Split primes.** Here $J=h$. For $0\le j\le2h$ the coefficient $b_j$ reduces to $(-1)^j\binom{2h}{j}$ since $-2/3\equiv 2h\bmod p$ and $2h<p$. Also $U=b_h\bmod p$. Pair $j=h+k$ and $j=h-k$ in (4). Their denominators are $\pm3k$ modulo $p$, their $b_j$ are equal and
$$
 \frac{b_{h+k}}{b_h}\equiv\frac{(-h)_k}{(h+1)_k}
                   \equiv\frac{(1/3)_k}{(2/3)_k}\pmod p.
$$
This proves (5).

**Inert primes.** Here $J=hp+2h+1$ and $2J=(2h+1)p+h$. In particular $z^J=1$ on $\mathbf F_p^\times$. Write $j=ip+r$, $0\le r<p$. Modulo $p$ the two digits of the exponent $-2/3$ give
$$
 b_{ip+r}\equiv(-1)^{i+r}\binom{2h+1}{i}\binom hr.
$$
Indeed $-2/3\equiv h+(2h+1)p\bmod p^2$, so $(1-t)^{-2/3}$ agrees with $(1-t)^h(1-t^p)^{2h+1}$ modulo $p$ through degrees $<p^2$. The remaining factor is a power series in $t^{p^2}$ with constant term 1.

When $r>h$ only $r=2h+1$ can contribute to $S$, because only there does $p\mid 3r+1$. Put $g_0=b_{2h+1}/p\bmod p$. Directly in the product for $b_{ip+2h+1}/b_{ip}$, the numerator factor at index $h$ is $p(3i+1)$ and the other numerator and denominator factors are units. Thus for $0\le i\le2h$
$$
 b_{ip+2h+1}/p\equiv (-1)^i\binom{2h+1}{i}(3i+1)g_0\bmod p .
$$
At $i=h$ this is $U$ because $3J+1=p^2$. Since $U=-1$ and $3h+1\equiv-1$, we have $(-1)^h\binom{2h+1}{h}g_0=1$ in $\mathbf F_p$. At the other indices the denominator of $A_j$ is $p(3i+2)$. Using $z^p=z$ we obtain
$$
 \begin{aligned}
 S(z)&=V(z)+W(z),\\
 V(z)&=(1-z)^{2h+1}\sum_{r=0}^{h}\frac{(-1)^r\binom hr}{3r+1}z^r,\\
 W(z)&=g_0 z^{2h+1}\sum_{\substack{0\le i\le2h\\i\ne h}}
       (-1)^i\binom{2h+1}{i}\frac{3i+1}{3i+2}z^i .
 \end{aligned} \tag{6}
$$

To read the positive powers, reduce exponents modulo $p-1=3h+1$. For $1\le k\le2h$ the coefficient of $z^k$ in $V$ is
$$
 c_k=\frac{(2/3)_k}{(4/3)_k}\bmod p .
$$
Indeed $\deg V\le p-1$, and through degree $2h$ it agrees with $D_*(z)=(1-z)^{-1/3}G(z)$ modulo $p$. The coefficients of $G$ from $h+1$ through $2h$ vanish modulo $p$ by the digit formula and $2h+1\equiv-1/3\bmod p$. Over $\mathbf Q$, $3zG'+G=(1-z)^{-2/3}$ gives
$$
 3z(1-z)D_*'+(1-2z)D_*=1.
$$
The recurrence $(3k+1)c_k=(3k-1)c_{k-1}$ with $c_0=1$ proves the formula, since $p\nmid3k+1$ in this range. Thus $c_k=0$ for $h<k\le2h$.

In the same range $W$ contributes only when $1\le k\le h$, from $i=h+k$ after subtracting $p-1$ from the exponent. Its coefficient is
$$
 \frac{(-h-1)_k}{(h+1)_k}\frac{3k-1}{3k}
   =\frac{(-1/3)_k}{(1/3)_k}\frac{3k-1}{3k}
   =-\frac{3k+1}{3k}c_k\quad\text{in }\mathbf F_p .
$$
Hence the coefficient in $-3(S(z)-S(1))$ is $c_k/k$ for $1\le k\le h$ and zero for $h<k\le2h$.

The rest follows from inversion. The map $Z\mapsto T-Z$ commutes with $[\zeta_3]$ and exchanges $T$ and $O$ while fixing $-T$. It descends to $t\mapsto1/t$ and commutes with $[\pi]$. Thus $F(1/z)=1/F(z)$. The left side of (4) and $q_p(z)$ both change sign modulo $p$ under inversion. The functions $z^k$, $0\le k<p-1$, are linearly independent on $\mathbf F_p^\times$ by the root bound. So the constant coefficient of the difference vanishes and the negative coefficients are forced. This proves (5) with $\theta=2/3$.

**The harmonic term.** The integers $3i-p\lfloor3i/p\rfloor$ for $1\le i\le p-1$ permute $1,\dots,p-1$. Comparing products modulo $p^2$ gives
$$
 q_p(3)\equiv\frac13\sum_{i=1}^{p-1}\frac{\lfloor3i/p\rfloor}{i}
          \equiv-\frac23\sum_{i=1}^h\frac1i\pmod p .
$$
In the middle interval the summands cancel under $i\mapsto p-i$. In the upper interval this substitution gives the last sum. Combining (3), (4) and (5) gives (1).

## A test for a determinant approach

[Bachmann, Lemmas 1–2](https://arxiv.org/pdf/2612.09531v1#page=2), using the method of [Matsusaka](https://arxiv.org/abs/2611.36287), converts a classical Wieferich condition into vanishing of an alternating harmonic interval sum. When one shifts the summation index in a partial fraction, the interior weights there are controlled by parity. Formula (1) also gives an interval sum. Its numerator weights have a different shift property.

**Project observation.** Put $w_k=(\theta)_k/(2\theta)_k$ in $\mathbf F_p$ and $a_k=w_k(3^k-3^{-k})$. Whenever $3m+2\le h$, the matrix
$$
             (a_{k+i})_{1\le k\le h-m,\ 0\le i\le m}
$$
has full column rank $m+1$. Subtracting $2/3$ from each entry leaves rank at least $m$. Thus even on the common interior, shifts of the numerator in (1) cannot be expressed in a bounded number of fixed weight sequences uniformly in $p$.

**Proof.** For $0\le i\le m$ put $r_i(X)=(X+\theta)_i/(X+2\theta)_i$. The denominators are units at the row indices, where $w_{k+i}=w_k r_i(k)$ and $w_k\ne0$. A column relation with coefficients $d_i$, multiplied at row $k$ by $3^k(k+2\theta)_m/w_k$, would give $9^k A(k)=B(k)$ with
$$
 A(X)=(X+2\theta)_m\sum_i d_i 3^i r_i(X),\qquad
 B(X)=(X+2\theta)_m\sum_i d_i 3^{-i} r_i(X)
$$
of degree at most $m$. Apply $m+1$ forward differences. With $S$ the shift on polynomials, $(9S-1)^{m+1}A$ vanishes at $h-2m-1\ge m+1$ distinct arguments. It is identically zero. The operator $9S-1$ is invertible on this polynomial space since its diagonal in the monomial basis is 8. Therefore $A=0$. The $r_i$ are independent because the last pole $-2\theta-i+1$ of each $r_i$ for $i>0$ is new and uncancelled. The numerator factors there run from $h-i+1$ to $h$ modulo $p$. Taking the largest index in a relation forces its coefficient to vanish, then descending gives all $d_i=0$.

This rules out the direct bounded-weight simplification for these shifts. It leaves open other choices of kernels, transformations of (1) and other ways of proving nonvanishing. Even infinitely many nonzero first digits would leave the [fixed-orbit estimate](../orbits/FIXED-ORBIT.md#what-remains-to-bound) open. It asks for $o(n^2)$ total $\log p$ over successes of (2) at $m\ge2$, counted separately for every layer at first rank $n$.

## Independent checks

* In a local build, open **Research notes → New contact shares** at level 21 and expand **Why does 181 add a layer?**. The [viewer calculation](../../docs/orbit-digit.js) recomputes the two sums term by term at 163 and 181. The [Node test](../../tests/orbit-digit.test.mjs) compares the final digit against addition of $H$ itself at all 301 good primes through 2000, using $dy/\eta=27$ at $-H$.
* Run [the Python check](../../scripts/check_hypergeometric.py) with `python3 scripts/check_hypergeometric.py`. It compares (1) at all 301 primes from 5 through 2000 with point addition modulo $p^2$. If $r=\operatorname{ord}(\bar R)$, the walk stops at $[r-1]R\equiv-R\bmod p$. Since $dy/\eta=3x^2=108$ at $-R$, the independent value is $(y([r-1]R)+y(R))/(18rp)\bmod p$. Until the stop only the first step can require doubling and all denominators used are units. At 5 it stops immediately. All digits agree, with only 181 giving zero. For all units at primes through 53 and at 181 the script also constructs $A_j$ over $\mathbf Q$ and compares the long expression in (4) with (5). It checks both shift rank bounds by elimination for maximal allowed $m$ at every prime from 7 through 181.
* Run [the PARI/GP check](../../scripts/verify_hypergeometric.gp) with `gp -fq scripts/verify_hypergeometric.gp`. It reverses the series and compares every truncation against the CM group law through precision $p^8$ at 5 and 7, $p^4$ at 11 and $p^3$ at 181. It also tests deeper contacts **by changing the point** to $[p^j]R$, increasing the logarithm valuation by $j$. Those points stay off the branch locus modulo $p$ by bijectivity of multiplication by $p$ on the reduction group and its order-three subgroup.
* For the unchanged mark at 181, $U=174$ and $3^{-J}S(3)-S(1)=54$ in $\mathbf F_{181}$. Using the root of $x^2+7x+181$ of positive valuation gives $C_3(3)\equiv3+166\cdot181^2\bmod181^3$ with degree bound 301. Dividing the digit by 18 in (3) gives $150\bmod181$, agreeing with the [independent elliptic logarithm](../../scripts/verify_division_depth.gp).
