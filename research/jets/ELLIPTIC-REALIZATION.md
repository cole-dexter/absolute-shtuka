# A converse on an elliptic function field

[The invariant calculation](INVARIANT-CUBE.md) · [The arithmetic rule](../foundations/CUBICAL-DERIVATIVES.md#an-exact-local-formula) · [The cubic orbit](../orbits/DIVISION-DEPTH.md)

**Project equivalence for review.** On a single rational elliptic function field the local jet requirements at every fixed order can be realized if the repeated-contact estimate holds for every fixed reduced divisor along the orbit. There is no additional loss of height scale from arbitrary choices of residues at the repeated good primes. We give an explicit construction and a separate obstruction to uniformity in the exponent. This is a converse **assuming** the indicated growth estimate. It does not prove it for a general orbit.

## The two assertions

Fix $E/\mathbf Q$, a nontorsion point $P$, $Q_n=[n]P$, and the invariant derivation $D$ of [the preceding calculation](INVARIANT-CUBE.md). For a fixed reduced effective divisor $B$ over $\mathbf Q$ let $m_{n,p}$ be the ordinary order of its pullback at $Q_n$, away from a fixed set of bad primes. Omit the finitely many $n$ at which $Q_n$ belongs to its support. Consider the following assertions.

1. For every such $B$,
   $$
                 \sum_{p:m_{n,p}>0}(m_{n,p}-1)\log p=o(n^2).           \tag{1}
   $$
2. For each nonempty finite set $I$ of positive integers there are sequences of ordinary integers $a_{I,n}$ with $\log^+|a_{I,n}|=o(n^2)$. Their joint values are algebraically independent over $\mathbf Q(E)$ in the sense that every nonzero polynomial over that field in finitely many of them evaluates to a nonzero number eventually, using $Q_n$ for its coefficients. Set
   $$
     A_{r,n}=\sum_{\varnothing\ne I\subseteq[r]}a_{I,n} e_I,\qquad
     T_{r,n}(f)=f\big(Q_n+\exp_E(A_{r,n})\big)=\sum_I x_I e_I .
   $$
   The variables satisfy $e_i^2=0$. The exponential is the formal inverse of the invariant logarithm, and evaluation uses ordinary rational functions regular at $Q_n$. With $x=x_\varnothing=f(Q_n)$, for every fixed nonzero $f\in\mathbf Q(E)$ and every fixed $r$, require eventually the [size, residue and minimum valuation formulas (1)–(3)](../foundations/CUBICAL-DERIVATIVES.md) at all primes, using one table $c_{j,n,p}$ per slot shared by all tests.

These assertions are equivalent. In assertion 2 the homomorphisms are evaluated on finite lists eventually. In particular the rational function $f$ is fixed before $n$ grows. This is a coherent system of infinitesimal points on a curve. It does not give operators on every element of a target ultrapower. Already the order-one requirements with nonzero first variation suffice for the implication to (1).

Indeed (3) of [the invariant calculation](INVARIANT-CUBE.md#straightening-the-higher-variations) in the variables $\eta_i=\sum_{\min I=i}a_{I,n} e_I$ uses only the formal group law. Its change of variables and inverse have height $o(n^2)$ at any fixed order. The proof there at $r=1$ gives (1) for reduced zeros and poles of any fixed function. Every $B$ is contained in such a support, for example by taking a polynomial in the abscissa vanishing at the finitely many finite points, with a pole at infinity. Away from finitely many primes the distinct points of this larger support are disjoint after splitting. Contact with the sub-divisor is then counted in the same way. Additional fixed primes contribute $o(n^2)$ by [Roth as in the orbit calculation](../orbits/JOINT-CONTACTS.md#specialization-to-cyclic-orbits).

## The local problem in the reverse direction

Assume (1). Fix a finite list of functions, a positive order $r$, and finitely many nonzero polynomial tests on the coefficients $a_I$. Let $B$ be the reduced union of all the zeros and poles, and $M\ge1$ bound their absolute orders. Exclude finitely many small or bad primes, in particular all $p\le2rM+2r+2M$. At a good prime of contact depth $m>0$, choose a local parameter $z$ at the unique branch with value $z_0$ of valuation $m$. Over this rational trait the branch lifts to a $\mathbf Z_p$-point by étaleness of the finite divisor. One may take an étale coordinate in its neighborhood with $Dz$ a unit. Every tested function near this point has the form $z^h u$ with $|h|\le M$ and $u$ a unit. All assertions follow on a good spread of the fixed curve and divisors.

The coefficient of $e_I$ in $z(Q_n+\exp_E A)$ is
$$
               \sum_{\pi\text{ partition of }I}
                   D^{|\pi|}z(Q_n)\prod_{J\in\pi} a_J .                \tag{2}
$$
This follows by the Taylor formula in the invariant parameter. In particular all coefficients are integral for integral $a_I$. The one-block partition gives $Dz(Q_n)a_I$, with unit multiplier, so we can prescribe arbitrary integral coefficients of positive order in the lifted $z$ by successively solving (2). The same formula for $u$ gives an integral cube with unit constant term and integral inverse.

**Why the first-order repair alone fails.** Let $z_0=p^2$ and lift it to $Z=p^2+p e_1+p e_2$. The first readings require $c_1=c_2=1/2\bmod p$. At odd $p$ the second reading would be $2c_1 c_2=1/2$, whereas $[e_1 e_2]Z=0$. Being in the right lattice for each of the two first directions is insufficient.

## Prescribing the repeated primes

At each good prime with $m\ge2$, choose **arbitrary** slot residues $c_1,\ldots,c_r\in\mathbf F_p$. Let $C=\sum_j [c_j]e_j$ with integral lifts using zero for zero. We construct the local value
$$
                     Z_* = z_0(1+C/p)^\beta .                           \tag{3}
$$
The exponent $\beta\in\mathbf Z_{(p)}$ is chosen as follows. Include $h=1$ in the list of orders, dropping $h=0$. For each $h$ with $k_h=\overline{hm}<r$ require $h\beta=k_h$ as an **ordinary equality**. All the ratios $k_h/h$ on this sublist coincide, since
$$
            p\mid h' k_h-h k_{h'},\qquad |h' k_h-h k_{h'}|<2Mr<p.
$$
Use their common ratio, or $\beta=m$ if the sublist is empty. Then $\beta\equiv m\bmod p$. If $m<r$ we necessarily have $\beta=m$.

The power in (3) is the finite binomial expansion in the nilpotent increment. On $e_I$ its coefficient after division by $z_0$ is the falling product $(\beta)_{|I|}\prod_{i\in I}[c_i]/p^{|I|}$. Thus $Z_*$ is integral if $m\ge r$, and also if $m<r$ by truncation at $m$. Prescribe (2) to agree with $Z_*$ modulo $p^{m+r}$. The actual $Z/Z_*$ is a unit in the integral cube with constant one, since $Z_*^{-1}$ has denominator valuation at most $m+r$. Consequently the lift of each $z^h u$, divided by its constant value, has the form
$$
                   (1+C/p)^{h\beta} \cdot U,
        \qquad U\text{ integral with constant one}.
$$
This gives the residue formula by reduction of the falling products. For the minimum valuation, the first factor has no coefficient of denominator exponent greater than the number of active slots. When $k_h<r$ it also has no terms beyond degree $k_h$ by construction. The minimum is achieved by choosing $\min(k_h,\#\{j:c_j\ne0\})$ active slots and using the nonzero leading residue. For $h=0$ the result is immediate. Multiplication by the integral unit preserves the coefficient ideal. The proof works on every initial subcube simultaneously.

The small rational exponent in (3) matters. At $p=11,m=6,h=2,r=3$ the residue of $hm$ is one. The naive exponent $m$ gives a third coefficient of $(1+C/11)^{12}$ with denominator $11^2$ when all three slots are active. Choosing $\beta=1/2$ truncates the square at degree one as required. This illustration only concerns these two orders $h=1,2$, for which the ratio test agrees here even though our uniform safe prime cutoff is larger.

## Combining all places

At the fixed excluded primes choose every $a_I$ divisible by a sufficiently high power to give **integral normalized coefficients** of every tested function, and use table entries zero. For each such prime the maximum denominator exponent of the finitely many $D^j f(Q_n)/f(Q_n)$ is $o(n^2)$ by the same fixed-place approximation argument applied to their polar divisors. Formula (2) therefore suffices. At infinity these same rational functions have $\log^+$ size $o(n^2)$ by the archimedean version of that argument. In particular sublinear coefficient heights will suffice for the size rule.

For the remaining repeated primes, the combined log modulus of the congruences on each $a_I$ is bounded by
$$
           \sum_{p:m\ge2}(m+r)\log p
                         \le(r+2)\sum_{p:m\ge2}(m-1)\log p=o(n^2).
$$
Choose the singleton coefficients first by the Chinese remainder theorem in these progressions. Require them to be nonzero and to keep the product of the tested polynomials nonzero **as a polynomial in the remaining variables**. The tested product is nonzero before the choices for all large $n$, since some nonzero coefficient as a rational function is nonzero at $Q_n$. At each variable one needs only more choices than its degree. Use consecutive representatives in the progression, of log size $o(n^2)$.

For higher $a_I$ also require divisibility by every prime outside this modulus dividing the product of the chosen singleton coefficients. This additional log cost is $o(n^2)$ for the fixed list. Use the same bounded interpolation argument to keep the remaining tests nonzero.

Consider now any good prime of **simple** contact, $m=1$. Use
$$
               c_j=p\,Dz(Q_n)a_{\{j\}}/z_0\bmod p .
$$
The leading coefficient of $Z/z_0$ in degree one is as prescribed. In higher degrees its coefficients have denominator exponent at most one, so their scaled leading residues vanish. Thus for $z^h u$ the leading expression is $(1+\sum c_j e_j)^h$ modulo $p$ after scaling the variables by $p$. For the exact minimum, every nonconstant monomial of $Z/z_0$ with no active slot is integral, by (2) and the extra divisibility on higher coefficients. Each denominator factor consumes at least one active slot in a product of disjoint monomials. For $h>0$ there are at most $h$ factors, and for $h<0$ the residue of $h$ is larger than $r$ by the prime cutoff. This gives the required lower bound on the minimum, and the leading residues again attain it. At places off the support all functions are units and every coefficient is integral. This completes the simultaneous local test.

Finally enumerate the functions, slot orders and nonzero polynomial tests. At stage $l$ take finite initial lists and all slots through $l$. Choose increasing thresholds in $n$ after which the construction works with log sizes and log ratios at most $n^2/l$. At index $n$ take the largest applicable stage, requiring also $l\le n$. Set unneeded higher entries to zero. Every fixed list is then satisfied eventually. This proves assertion 2 on the whole sequence. Prescriptions at the repeated good primes apply to the finite problem at each stage, with its own excluded set.

## A genuine obstruction to an all-exponent rule at a fixed prime

For a prime $p$ suppose the two-slot lift of $z$ of valuation one uses two active slots. Divide by $z_0$ to get $Y=1+a e_1+b e_2+c e_1e_2$. Then $pa,pb$ are units, and $p^2c\equiv0\bmod p$ by the top residue rule. The coefficient of $e_1e_2$ in $Y^p$ is
$$
                              pc+p(p-1)ab .
$$
The first term is integral and the second has order $-1$. But for $z^p$ the minimum formula requires all coefficients of the normalized lift to be integral, since $\overline p=0$. This is impossible. It rules out asking for the exact mixed minimum law at a **fixed** active prime for all powers while preserving multiplication. In assertion 2 the functions are fixed before $n$ tends to infinity, and every fixed prime is eventually inactive. Passing from this system to a single finite-height theory would require handling this obstruction.

[Checks of the residue rules and the obstruction](../../scripts/check_cubical_derivatives.py)
