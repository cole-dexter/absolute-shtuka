# One small section at all the marks

**Project derivation for review.** The [arithmetic line](../jets/ARITHMETIC-DIGITS.md) suggests testing sections on all integral points over the same unramified rings. On our elliptic curve this gives a global multiplicity theorem. It uses a **choice of integral structure** on sections, a fixed plane model and the usual absolute values. We do not know whether Alpöge makes any of these choices.

Write $K=\mathbf Q(\zeta_3)$ and let $E$ have equation $F=X^3+576Z^3-Y^2 Z=0$, with $O=[0:1:0]$. Give points their absolute logarithmic projective height $h$ in these coordinates. At $p\ge5$ write $W_p$ for the integer ring of a completion of $K$ over $p$, and $b=b_p$ for its residue size, $p$ for split primes and $p^2$ for inert primes. This is the length of the connected kernel of $[p]$ in the special fiber.

**Evaluating after cancellation.** A [separate calculation](TRANSLATED-EVALUATIONS.md) gives an exact minimum for nonzero first-stage evaluations with prescribed boundary multiplicity. It also gives lower bounds on actual integer values for the full lattice, including translated tuples and determinants.

**Result.** For each $d=3r>0$ there is one nonzero rational section $s_d$ of $\mathcal O_E(r)=\mathcal O_E(d[O])$ with integral values on every $E(W_p)$, integral coefficients at 2 and 3, and
$$
 \boxed{\quad 1+\operatorname{ord}_P s_d\ \ge\ c_E\sqrt d\,e^{-2h(P)/3}
                         \qquad(P\in E(K)).\quad}                      \tag{1}
$$
Here $c_E>0$ is independent of $P,d$. Thus every fixed mark eventually has multiplicity at least a constant times $\sqrt d$. For each $\epsilon>0$ **all** marks of height at most $(3/4-\epsilon)\log d$ are zeros for sufficiently large $d$. The useful extra information is a bound on the size of this same section, proved below. Prescribing a few zeros without a size bound would already be easy by Riemann–Roch.

## A lattice of sections

Use the $d$ monomials $X^iY^jZ^k$ of degree $r$ with $i\le2$, reducing $X^3$ by the equation. They are a basis by division by a monic polynomial and the restriction sequence on the projective plane ($H^1(\mathcal O_{\mathbf P^2}(r-3))=0$). Let $M=\mathbf Z^d$ be their lattice. Enlarge it to $M'_d\subset\mathbf Q^d$ by the integrality conditions in (1). At a good prime evaluate on **primitive** homogeneous coordinates in $W_p$, meaning at least one coordinate is a unit. A change of such coordinates multiplies the answer by a unit.

Write $N=N_p=\#E(\mathbf F_b)$. For $N>d$ a primitive polynomial section cannot reduce to zero at all $N$ points since it has degree $d$ on the curve. Thus there are only finitely many places of enlargement. At each such place the $W_p$-span of all rows of evaluation in $M^\vee\otimes W_p$ has full rank since $E(W_p)$ is infinite. It is stable under the unramified Galois action, hence descends by finite étale descent. Its dual is the lattice of integral values. Equivalently, the rational local condition extended to $W_p$ is the full value condition there. Intersecting the local conditions in $\mathbf Q^d$ recovers a lattice with these completions by the Chinese remainder theorem. No factor $[W_p:\mathbf Z_p]$ multiplies a local elementary exponent under this base change.

This lattice also comes from the [modified models](../jets/ARITHMETIC-MODIFICATION.md#the-local-operation). A section with denominator dividing $p^k$ and integral values extends on the $k$th modification in the pulled-back bundle. Near each label take local coordinates centered at a lift and a local frame. The constant term is integral and all higher terms acquire at least $p^k$ before dividing by the denominator. Equivalently subtract the constant value of the integral numerator at the lift and use the ideal of the lifted section, which pulls back into $(p^k)$ near that component. Conversely every integral section on any stage has integral values since all $W_p$-points lift. Thus the value condition allows finite but variable levels of modification.

## Exact elementary divisors

Put $M_a=\#E(W_p/p^a)=N b^{a-1}$ for $a\ge1$, by smoothness. Define
$$
 A_p(j)=\sum_{i=0}^{j-1}\sum_{a\ge1}\lfloor i/M_a\rfloor,\qquad
 L_p(d)=\#\{a\ge1:M_a\mid d\}.
$$
The minimum valuation of a nonzero $j$-row minor of evaluation on the whole lattice $M$ is
$$
 \begin{cases}
 A_p(j),&j<d,\\
 J_p(d)=A_p(d)+L_p(d),&j=d .
 \end{cases}                                                         \tag{2}
$$
In particular $J_p(d)$ is the length of the local enlargement, and the successive differences of (2) are its elementary exponents. **The largest possible denominator exponent** at $p$ of a section with integral values is exactly
$$
 K_p(d)=\sum_{a\ge1}\lfloor d/M_a\rfloor
             \ \le\ \frac{d}{N}\frac{b}{b-1}.                        \tag{3}
$$
The last correction in (2) changes $d-1$ to $d$ in this formula.

**Proof for a fixed tuple.** Use distinct points $P_1,\ldots,P_j$. For $j<d$ restriction to the divisor $\sum[P_i]$ is onto, since the residual bundle has positive degree and vanishing $H^1$ on both fibers. The index for evaluation on the separate sections is then the sum of their pairwise intersection lengths. Indeed add one point at a time. The kernel of restriction to the earlier points as a divisor evaluates on the new point in the product of their ideals there, giving the sum of lengths. This is the mechanism in [the orbit determinant](RANK-DETERMINANT.md). For $j=d$ the kernel after $d-1$ points is free of rank one. Its primitive generator has the earlier zeros and the final zero
$$
                    B=-\sum_{i<d}P_i
$$
by the elliptic divisor class law. It has no vertical zero divisor since its reduction is nonzero on the integral special fiber. Evaluating the generator at $P_d$ therefore adds the pair costs with $P_d$ and the intersection length of $P_d$ with $B$. By translation the latter is the depth of $\sum_{i\le d}P_i$ at $O$, infinite if the sum is $O$.

**Minimizing the costs.** At level $a$ count one for each pair with the same image in $G_a=E(W_p/p^a)$. Summing over $a$ gives exactly the pair cost. For $j$ points in $M_a$ classes the minimum at that level is $\sum_{i<j}\lfloor i/M_a\rfloor$, attained by class sizes differing by at most one. Moving an entry from a class with at least two more than another strictly lowers the pair count. Balancing recursively works at every level simultaneously, because each class has $b$ children and dividing two consecutive counts as evenly as possible still gives counts differing by at most one. Once all points have separated, take arbitrary lifts.

For $j=d$ we must also charge one at every level where the sum is zero. The sum of all elements of $G_a$ is zero. Indeed inverse pairs cancel and there are either zero or three nontrivial involutions, since the residue field contains $\zeta_3$, the cubic has distinct roots and the reduction kernel has odd order. At any level with $M_a\mid d$ the balanced counts are uniform, forcing the sum to be zero. Any unbalanced choice costs at least one extra pair instead. This proves the lower bound in (2).

These forced levels form the initial interval $1,\ldots,L_p(d)$. At the next level one can balance with nonzero sum. If the interval is empty, the classes getting one extra entry form a nonempty proper subset of the residue classes. Otherwise in any one parent the children getting an extra entry form a nonempty proper subset, since $b\nmid d/M_{L_p(d)}$. Exchanging one selected and one unselected class changes the sum by a nonzero group element. Choose a nonzero sum and continue balancing. A nonzero sum persists at every deeper level. This proves attainability and (2).

## How much does this enlarge the space?

Put $J(d)=\log[M'_d:M]=\sum_{p\ge5}J_p(d)\log p$. Then
$$
                   J(d)=\tfrac14d^2\log d+O_E(d^2).                   \tag{4}
$$
There is also a second-order comparison with the [factorials of the arithmetic line](../jets/ARITHMETIC-DIGITS.md#a-basis-at-each-prime). Write $J_{\rm line}(d)=\sum_{i<d}\log B_i$ in that notation. Then
$$
 \lim_{\substack{d\to\infty\\3\mid d}}\frac{J(d)-J_{\rm line}(d)}{\binom d2}
    =\sum_{p\ge5}\log p\,\frac{b_p}{b_p-1}
                              \left(\frac1{N_p}-\frac1{b_p}\right).   \tag{5}
$$
The right side converges absolutely. Thus the reduction orders enter even when the two leading rates agree.

**Proof.** For positive integral $M$ set
$$
 C_d(M)=\sum_{0\le i<d}\lfloor i/M\rfloor=\sum_{k\ge1}(d-kM)_+.
$$
The contribution of a prime to $J_{\rm line}$ before weighting is $\sum_{a\ge1} C_d(b^a)$. It is at most $\binom d2/(b-1)$, and vanishes for $b\ge d$. The inert sum costs $O(d^2)$ by convergence. For split $p\le d$ the first layer alone contributes at least $\binom d2/p-d$. Use the classical estimate $\sum_{p\le x,\ p\equiv1\bmod3}(\log p)/p=\frac12\log x+O(1)$ and $\sum_{p\le x}\log p=O(x)$. The upper and lower bounds give (4) for $J_{\rm line}$.

For each fixed $M$, $C_d(M)/\binom d2\to 1/M$. The difference between $C_d(M)$ and $C_d(M')$ is bounded by $O(d^2|M-M'|/\min(M,M')^2)$ by summing the slopes up to $d/\min(M,M')$. Apply this with $M=N b^{a-1}$ and $M'=b^a$. Hasse gives $|N-b|=O(\sqrt b)$ and $N\gg b$. After division by $\binom d2$ and summation over $a$, the difference is $O(b^{-3/2})$ in absolute sum. Finally $L_p(d)\ll\log d$ and only $p\le 4d$ can contribute by Hasse. Their total weighted correction is $O(d\log d)$. Dominated convergence proves (5) and then (4).

## Exactly which modification is needed?

Let $H=H_p(d)=\#\{a\ge1:M_a\le d\}$. This counts **all** affordable stages, including stages where $M_a$ does not divide $d$. For $P\in E(W_p)$, choose an integral local frame and a parameter $z$ centered at $P$. If $s=\sum c_i z^i$ is any section of our enlarged lattice, then
$$
             v_p(c_i)\ge-\min\{K_p(d),i H_p(d)\}.                    \tag{7}
$$
In particular, the section already extends to stage $H$ of the [modified model](../jets/ARITHMETIC-MODIFICATION.md#the-local-operation). For two sections of the curve meeting to depth $m>0$, the minimum depth of the difference of evaluations in a common integral frame is exactly $(m-H)_+$, allowing the test section to vary in $M'_d$.

**Upper bound on the loss.** Write $k=K_p(d)$. All coefficients have valuation at least $-k$ by (3). If $H=0$ this proves the assertion on coefficients. Otherwise truncate at degree $k-1$. The removed terms have integral coefficients after $z=pT$, so the truncation has integral values at every $z\in pW_p$. Expand this polynomial in the monic Newton basis
$$
              Q_j(z)=\prod_{0\le l<j}(z-p a_l),
$$
with $a_l$ the digit representatives in [the interpolation proof](../jets/ARITHMETIC-DIGITS.md#a-basis-at-each-prime), starting at zero. Its coefficients in that basis have valuation at least $-k$ by triangularity, and at least $-U(j)$ with $U(j)=\sum_{t\ge0}\lfloor j/b^t\rfloor$, by the order-$j$ divided difference on the first $j+1$ nodes. Indeed each denominator is a product of $j$ differences with valuation in total at most $U(j)$.

All coefficients of $Q_j(p^H T)$ are divisible by $p^{\sum_{t=0}^{H-1}\lfloor j/b^t\rfloor}$. Count the factors divisible by each $p^a$ for $1\le a\le H$, using the multiples of $b^{a-1}$ among $0,\ldots,j-1$. The exponent is at least $\min(k,U(j))$ since $k=U(\lfloor d/N\rfloor)$ and $\lfloor d/N\rfloor<b^H$. Thus $s(p^H T)$ has integral coefficients. This proves (7) and the lower bound on difference depths. It also proves extension on each modified chart. Indeed the numerator modulo $p^k$ after this substitution is zero as a polynomial in the scaled parameter. Equivalently one may check regularity in the completion along the special fiber, where the chart is the scaled disk, and descend by faithful flatness at points on that fiber.

**Attainment.** Take $h=\min(m,H)>0$. At degree $D=N b^{h-1}$ lift each element of $G_h$ once, pairing opposite elements by negation and lifting elements of order dividing two by their unique two-torsion lifts. The sum is zero, so this is the zero divisor of a primitive integral section of $\mathcal O_E(D[O])$ over $W_p$. The degree $D$ is a multiple of three by the rational point of order three. Divide by $p^{K_p(D)}$. This has integral values everywhere. At each input the number of matching lifts through level $a\le h$ is $b^{h-a}$, whose sum over $a$ is exactly $K_p(D)$. The valuation of the primitive section is the sum of these intersection lengths, including any further matches.

On each disk of depth $h$, in the scaled parameter $T=z/p^h$, this normalized section reduces to a linear polynomial with nonzero slope. The one lift inside the disk supplies the linear factor, the other lifts in the residue disk give units constant modulo $p$ after extracting their powers of $p$, and the remaining local factor is a unit. Thus the two evaluations differ to depth exactly $m-h$ by taking the divided difference. To raise the degree from $D$ to $d$, multiply by a power of a coordinate that is a unit at this reduction. This preserves the nonzero slope. The same holds for a change of integral frame. When $H=0$, use the ordinary plane sections, which separate tangent directions by taking a unit coordinate to the power $r-1$ times a linear form vanishing at the first point with unit derivative. In either case the witness over $W_p$ implies attainment in $M'_d$, since that lattice spans after base change and a strict improvement of the lower bound for every basis vector would persist under integral linear combinations.

In particular the smallest plane bundle degree **on the curve** for the $h$th digit is $N b^{h-1}$, against $b^h$ on the arithmetic line. This also proves minimality of stage $H$, since extension to an earlier stage would lose fewer digits on pairs of depth $H$. At 7 the values are $N=9$, $b=7$. The first two stages require degrees 9 and 63, meaning plane forms of degrees 3 and 21.

## Small size forces simultaneous multiplicity

Minkowski applied to the coefficient cube in $M'_d$, of lattice covolume $e^{-J(d)}$, gives a nonzero $s=s_d$ with
$$
 \log\|s\|_\infty \le -J(d)/d+\log 2
                         =-\tfrac14 d\log d+O_E(d),                   \tag{8}
$$
where the norm is the maximum absolute monomial coefficient. Evaluation on complex coordinates of maximum norm one costs at most a factor $d$. Choose this one section before choosing any point.

Fix $P\in E(K)$ and put $i=\operatorname{ord}_P s$. Choose one of the integral tangent derivations on the cone
$$
            D=F_{X_a}\partial_{X_c}-F_{X_c}\partial_{X_a},
                        \qquad (X_1,X_2,X_3)=(X,Y,Z)
$$
whose projection to the curve is nonzero at $P$. Such a pair exists since these vectors span the tangent plane of the cone away from the vertex and the radial direction has dimension one. The value of $D^i s$ there is nonzero and homogeneous of degree $r+i$. At primitive local coordinates its valuation at good primes satisfies (7) as well. Indeed in a unit coordinate chart the leading term after differentiating is $i!c_i(Dz)^i$ times a unit. Terms differentiating the frame or the radial factor at a lower order vanish at $P$. The vector field is integral, even at places where its projection reduces to zero. At 2 and 3 use ordinary integrality of the coefficients.

**Total denominator cost.** We may suppose $i\le\sqrt d$ and $h(P)\le\log d$, since otherwise (1) holds with constant one. We claim
$$
 \sum_{p\ge5}\min\{K_p(d),iH_p(d)\}\log p
                \le \tfrac d2\log(i+1)+O_E(d).                       \tag{9}
$$
At inert primes use $K_p(d)\ll d/p^2$. At split primes above $x=d/(i+1)$ up to $4d$, (3) and Hasse give $K_p(d)\le d/p+O(d p^{-3/2})$. The progression estimate used in (4) gives the displayed main term. Below $x$, each weighted term costs $O(i\log d)$ and there are $O(x/\log d)$ primes since $x\gg\sqrt d$. This gives (9), also for $i=0$.

At either complex embedding the sum of absolute coefficients of $D^i s$ is at most $d(C_E(d+i))^i\|s\|_\infty$ by the product rule at each step. Apply the product formula to its nonzero value on any global homogeneous representative. Normalizing coordinates at every place contributes $(r+i)h(P)$ by homogeneity. The normalized local weights above each rational prime add to one. By (8) and (9),
$$
 0\le -\tfrac14 d\log d+\tfrac d2\log(i+1)+\tfrac d3 h(P)+O_E(d).
$$
This proves (1), decreasing the constant for small $d$ if needed.

## A test using just the first modification

In fact the size and multiplicity conclusions survive if we retain only the **first** modification at every prime. Form the graded subring of [the explicit presentation](../foundations/GRADED-MODEL.md#generators-and-relations) generated by the ordinary coordinates and just the $G_{p,1}$. In degree $d$ on the curve denote its lattice by $M^{(1)}_d$, retaining ordinary integrality at 2 and 3.

Its local length over the ordinary lattice is exactly
$$
          J_p^{(1)}(d)=\sum_{a\ge1}(d-aN_p)_+ + \mathbf1_{N_p\mid d}.
$$
Indeed for denominator $p^a$ the cleared reduction is a multiple of $\bar F_p^a$, and all such multiples occur by taking $G_{p,1}^a$ times ordinary forms. To see the upper inclusion, take a representation as a polynomial in $G_{p,1}$ with ordinary coefficients. If the top exponent is greater than the actual denominator exponent then its coefficient is divisible by $p$, by clearing that highest denominator and using that $\bar F_p$ is a non-zero-divisor. Use $pG_{p,1}=F_p$ and descend. Summing the dimensions of the possible cleared reductions proves the formula.

The omitted layers have total log length $O_E(d^2)$ by the convergent sum $\sum_{p\ge5}(\log p)/(N_p(b_p-1))$ and the correction estimate in (5). Thus applying Minkowski to this smaller lattice still gives (8) with the same leading constant and a possibly different $O_E(d)$ term. Its sections satisfy (7), so the same proof gives (1). In particular we can demand extension on the first modification and simultaneous high multiplicity in one construction.

**Consequence for a nonzero evaluation.** Take such a small section, $B=\{O,(0,\pm24)\}$ and $t_d=\min_{T\in B}\operatorname{ord}_T s_d$, so $t_d\gg\sqrt d$ for large $d$. For $P=(-15/4,183/8)$ and a first-rank prime $r_p=n$, the local order of contact with one of these three sections is $m_p=1+k_p$. After the first modification the order is $m_p-1$. For $N_p>d$ the section is already integral on the original curve. In either case the first $t_d$ Taylor coefficients vanish at the fixed section, even in the scaled parameter, and all the remaining ones in that chart are integral. Consequently, at primitive coordinates,
$$
 v_p(s_d([n]P))\ge t_d(m_p-\mathbf1_{N_p\le d}).
$$
This holds also when the right side is zero, by integrality. If $s_d([n]P)\ne0$, summing and applying (8) gives
$$
 t_d\left(E_n+\sum_{\substack{r_p=n\\N_p>d}}\log p\right)
 \le \frac d3 h([n]P)-\frac d4\log d+O_E(d).                         \tag{10}
$$
Here $E_n=\sum_{r_p=n}k_p\log p$ and $W_n=\sum_{r_p=n}m_p\log p$. In particular the left side is at least $t_d(W_n-o(n^2))$ uniformly for $d\le n^{4-\delta}$ and fixed $0<\delta<4$, by $N_p\asymp b_p$ and the [initial layer estimate](../jets/ARITHMETIC-MODIFICATION.md#a-uniform-restriction-on-the-height-test). This range charges nearly the full mass even if the repeated part is small. At larger degrees the $d/t_d$ factor and the possibility of a zero at the moving mark are serious limitations.

## A lower limit on the degree for this method

There is a uniform obstruction to making the right side small by finding better coefficients. It applies to **every** nonzero $s\in M'_d$, including the first-stage lattice. Put $t=\min_{T\in B}\operatorname{ord}_T s$ and $D=d-3t$. Then
$$
        \boxed{\quad \log\|s\|_\infty\ \ge\
                -\tfrac12 D\log\max(1,D)-C_E D.\quad}                \tag{11}
$$
In particular any sections as small as (8) have $t\le d/6+O_E(d/\log d)$, by comparing the two estimates and using $D\le d$.

**Proof.** The hyperplane $X=0$ cuts out $B$ simply. Thus $s=X^t R$ for an ordinary rational section $R$ of degree $D$ on the curve. On every residue disk away from $B$, this residual section still has integral values because $X$ is a unit in primitive coordinates. We need only those $N_p-3$ disks. Suppose the ordinary coefficients of $R$ have denominator exponent $k>0$ at a good prime. Reduce the primitive section $p^kR$. At one of those residue points it vanishes to order $a\le D/(N_p-3)$, by its degree. In a smooth parameter at a lift its Taylor series has integral coefficients with coefficient of order $a$ a unit. Apply the order-$a$ divided difference to this series at the nodes $p a_0,\dots,p a_a$ used in (7). The result is a unit. Indeed on monomials of degree less than $a$ it gives zero, in degree $a$ it gives 1, and in higher degree $j$ it gives a multiple of $p^{j-a}$, by taking the leading coefficient of the remainder modulo the monic nodal polynomial. The series converges on the chosen disk. Every input value is divisible by $p^k$ and the denominators cost at most $U(a)$. Hence
$$
               k\le U(a)\le\frac D{N_p-3}\frac{b_p}{b_p-1}.
$$
Only $N_p-3\le D$ can contribute. This also handles $D=0$, with no good-prime denominators. Multiplication by $X^t$ and integral monic reduction do not increase denominators. At 2 and 3 the original $s$ is integral by hypothesis. Summing the displayed estimate using Hasse and the split-prime estimate in (4) bounds the logarithm of a common denominator of $s$ by $\tfrac12D\log\max(1,D)+O_E(D)$. A nonzero rational coefficient is at least the reciprocal of that denominator in absolute value. This proves (11).

**Consequence.** Let $h_n=h([n]P)$ and $t>0$. The direct coefficient estimate for a nonzero value at primitive coordinates is $\log|s([n]P)|\le U_n(s)$, where
$$
 U_n(s)=\log d+\log\|s\|_\infty+\tfrac d3 h_n.
$$
Using $d=3t+D$ in (11) gives
$$
 U_n(s)\ \ge\ t h_n+\log d+
          D\left(\tfrac13 h_n-\tfrac12\log\max(1,D)-C_E\right).
$$
This is a **lower bound on the proposed upper bound**, with no lower bound on the actual value implied by it. Meanwhile $W_n\le h_n$ exactly. Every first-rank contact divides the nonzero primitive $X$-coordinate with its full intersection multiplicity, and $\log|X|\le h_n$.

Consequently, if $D=0$ or $\log D\le \tfrac23 h_n-2C_E$, the coefficient upper bound already allows $tW_n$. Even if each first-rank contact contributed the full $t m_p$ in the valuation lower bound, this comparison alone would give no improvement. Since $h_n=3n^2\hat h(P)+O_E(1)$, getting below $tW_n$ requires
$$
                  D\ \ge\ c'_E\exp(2n^2\hat h(P)).                   \tag{12}
$$
This rules out every polynomial degree for the direct single-evaluation estimate just specified. It leaves open cancellation at the actual evaluation, exploiting multiple dependent evaluations, or a different comparison of norms.

## What would turn this into a height argument?

For the fixed $P=(-15/4,183/8)$ one has $h([n]P)=3n^2\hat h(P)+O_E(1)$ by the height comparison for the symmetric plane bundle. To force even a single zero at $[n]P$ using (1) requires degrees exponential in $n^2$. Choosing this large a degree is allowed, but the number of zeros on the orbit forced by (1) is far below the degree of the section. Also (8) selects no particular **nonvanishing** coefficient at the moving point. A small section can spend its zeros there.

The estimate (9) sums over all good primes, including primes at which the moving mark misses the boundary. A height proof along (10) would need a nonzero evaluation with a substantially sharper upper bound relative to the multiplicity. The [first modification](../jets/ARITHMETIC-MODIFICATION.md#a-uniform-restriction-on-the-height-test) gives the local count and [several centers](MULTICENTER.md) detect the excess. Neither gives this global comparison. We have no derivation of the desired fixed-orbit estimate, abc or Vojta from (1).

[Direct evaluation and Smith checks](../../scripts/check_global_sections.py)
