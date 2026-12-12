# A single graded ring for the cubic model

**Proposed construction with proofs for this curve.** Three descriptions agree. One uses integral values, one uses explicit generators over the rational integers, and one changes the smooth model by successive dilatations. The resulting scheme recognizes the Eisenstein field in its algebraic sections. It also gives a global formula for the repeated contacts using four evaluations and ordinary gcds. This is an independent reconstruction in the fixed example. The choice of which residue points to use remains an input, and the arithmetic base envisaged in [Scholze's discussion](../RESEARCH.md#what-is-public) is still missing.

**A universal characterization.** The same limit is the [simultaneous equalizer of truncation and Witt Frobenius](../jets/WITT-COMPARISON.md#a-characterization-of-the-integral-model). We derive its terminal property on flat inputs and [compare it with the unique pointed lift](../jets/JET-RIGIDITY.md) of the original curve.

## Generators and relations

Take $E:X^3+576 Z^3=Y^2 Z$ over $R=\mathbf Z[1/6]$, and the [lattices of sections with integral values](../heights/GLOBAL-SECTIONS.md#a-lattice-of-sections). Grade by the **plane form degree** $r$, so the degree on $E$ is $d=3r$. Put
$$
 \mathcal S=R\oplus\bigoplus_{r\ge1} M'_{3r}[1/6],\qquad
 \mathcal E=\operatorname{Proj}\mathcal S.
$$
The condition on values makes this a graded subring of the rational homogeneous coordinate ring. At $p\ge5$ let $b$ be the length of the connected kernel of $[p]$ on reduction, $k=\mathbf F_b$, $W=W(k)$, $N=\#E(k)$, and $D_h=N b^{h-1}$ for $h\ge1$. These letters depend on $p$. Here $3\mid N$ and $N\ge9$ by the rational subgroup of order three, Hasse and the count at 7.

Start with the ordinary plane coordinates and the cubic relation. The following equations are a **presentation** of $\mathcal S$. Use one variable $G_{p,h}$ of plane degree $D_h/3$ for each $p,h$. Suppress the subscript $p$ within its recursion.
$$
 \boxed{\quad pG_1=F_p,\qquad
        pG_{h+1}=G_h^b-C_hG_h.\quad}                                  \tag{1}
$$

* Choose an integral form $F_p$ of degree $N/3$ whose reduction has zero divisor the sum of the $k$-points, each once. This divisor is Frobenius-stable with sum $O$ by [inverse pairing](../heights/GLOBAL-SECTIONS.md#exact-elementary-divisors). The space of sections vanishing there has dimension one geometrically by the elliptic divisor law, hence also over $\mathbf F_p$ by base change. Lift coefficients of a generator.
* $C_h$ is an integral form of degree $(b-1)D_h/3$ taking value 1 on every nonzero vector of $k^3$. For example use inclusion-exclusion on the three tests $X_i^{b-1}$ for nonzero coordinates. In the term indexed by a nonempty subset $A$ multiply $\prod_{i\in A} X_i^{b-1}$ by $X_{\min A}^{(b-1)(D_h/3-|A|)}$ and give it sign $(-1)^{|A|+1}$. This preserves the indicator of all those coordinates being nonzero.

Equation (1) gives integral values at $p$ inductively by $x^b=x$ in $k$, and the denominators are powers of $p$. The choices affect the coordinates for the generators. The ring and the filtration by plane degree are independent of them.

### Why no further equations or generators are needed

Localize at $p$. All variables for other primes can be eliminated. For any finite initial part of (1), the relations give a torsion-free algebra over $\mathbf Z_{(p)}$. At a step adjoining $y$ by $py=f$, it suffices that $\bar f$ is a non-zero-divisor in the previous reduction. Indeed if $pU=(py-f)V$, reducing gives $p\mid V$ and we cancel $p$. Initially $\bar F_p$ is nonzero on the integral cubic, and subsequently $\bar G_h^b-\bar C_h\bar G_h$ is monic in the newest free variable modulo $p$. Thus the algebra embeds in the rational coordinate ring. This also proves the assertion for the union, since any proposed relation involves only finitely many steps.

To prove generation let $U(a)=\sum_{t\ge0}\lfloor a/b^t\rfloor$. The denominator exponent of $G_h$ in the ordinary coefficient lattice is exactly $U(b^{h-1})$. On clearing that denominator the reduction is $\bar F_p^{b^{h-1}}$, by (1). If $a=\sum a_i b^i$, the product $\prod G_{i+1}^{a_i}$ has degree $aN$ on $E$, denominator exponent $U(a)$ and cleared reduction $\bar F_p^a$.

At degree $d$ on the curve and each denominator level $u\ge1$, take the smallest $a$ with $U(a)\ge u$. If $aN\le d$, multiply that product by $p^{U(a)-u}$ and by all ordinary forms of remaining degree. After clearing $p^u$, their reductions span a space of dimension
$$
                   (d-aN)_++\mathbf1_{d=aN}.
$$
Indeed multiplication by $\bar F_p^a$ is injective on the ordinary ring and degree zero contributes constants. This dimension lower bounds the length contributed by the level. More explicitly, for the generated lattice $L$ inside the rational sections, the quotient of $L\cap p^{-u}M$ by $L\cap p^{1-u}M$ embeds into $M/pM$ by multiplying by $p^u$, with $M$ the ordinary local lattice. Sum these lower bounds, grouping by $a$. Since $U(a)-U(a-1)=\#\{t\ge0:b^t\mid a\}$ the result is
$$
 \sum_{h\ge1}\left(\sum_{j\ge1}(d-jD_h)_+ + \mathbf1_{D_h\mid d}\right).
$$
For $d>0$ this is the **entire** local length by [the evaluation determinant](../heights/GLOBAL-SECTIONS.md#exact-elementary-divisors). Therefore the generated lattice equals the value lattice at every prime in every positive degree. The constants agree by definition.

Each $G_h$ is needed at its degree. In degree $D_h$ the maximum denominator from lower generators is strictly smaller than $U(b^{h-1})$. For $h>1$ this follows because $U(b^i)/b^i$ increases strictly with $i$ and at most $b^{h-1}$ units of degree $N$ are available. For $h=1$ there is no denominator available. In particular this graded ring is not finitely generated, even locally at a single good prime.

## What space does the ring define?

The standard charts $X_i\ne0$ cover $\mathcal E$. Indeed at a homogeneous prime containing all three coordinates, (1) forces every $G_{p,h}$ into the prime. For the residue characteristic $p$, use the **next** equation to force $G_{p,h}^b$ into the prime. This argument needs the infinite system. At a finite stage we use just the union of the standard charts, without claiming they exhaust its Proj.

On a chart divide each variable or form by the corresponding power of the unit coordinate. The first equation adjoins the quotient by $p$ of a local equation of the reduced $k$-points. It gives exactly the [first dilatation](../jets/ARITHMETIC-MODIFICATION.md#the-local-operation). After extension to $W$ every component of its special fiber is an affine line with coordinate the dehomogenized $G_1$, since the zeros were simple. On this fiber $C_1$ is 1, so the next equation divides by $p$ the equation cutting out all the $k$-points of each line, again with simple zeros. Repeat. The chart descriptions descend by faithful flatness, and the operations at different primes commute.

Consequently $\mathcal E$ is the inverse limit of the indicated modifications with finitely many steps at finitely many primes. The transitions are affine, and this description gives a group scheme by functoriality and compatibility with products. Its generic fiber is $E_{\mathbf Q}$. Over $k$ its fiber is the inverse limit of the finite constant schemes on $E(W/p^h)$, since each step factors on reduction through the preceding set of $k$-points. Its ring of functions over $k$ is the locally constant $k$-valued functions on $E(W)$. Each such function factors through a finite level by compactness.

For $K=\mathbf Q(\zeta_3)$ and any number field $L$ the [descent test](../jets/ARITHMETIC-MODIFICATION.md#the-local-operation) now reads
$$
                \mathcal E(\mathcal O_L[1/6])=E(L\cap K).             \tag{2}
$$
Maps under field extension are the ordinary inclusions. The actual ring was specified before picking $L$. At a marked integral section the pullback of relative differentials locally at $p$ grows by $p^{-1}$ per stage in the generic cotangent line, by the scaled parameters. The infinite union has lost its integral size. A metric comparison must use more information than this bare cotangent module. Nor do relative differentials on $\mathcal E/R$ supply a tangent direction on $R$.

**A restriction on the comparison.** Retain the stages. The [CM lift of Frobenius](../jets/FROBENIUS-SHIFT.md) on the original curve cannot lift Frobenius on this inverse limit. At each good place it gives an étale map between successive positive stages over the prescribed unramified base.

## The fixed orbit as a sequence of four evaluations

Set $B=\{O,(0,\pm24)\}$, $P=(-15/4,183/8)$, and $n\ge1$. For a positive multiple $d$ of three with $d\ge6$, let $I_d(n)$ be the prime-to-6 part of the index of the image
$$
        M'_d\longrightarrow\mathbf Z^4,\qquad
          s\longmapsto \left((s(T))_{T\in B},s([n]P)\right),          \tag{3}
$$
using primitive integral coordinates. The four points are distinct over $\mathbf Q$. At a good prime their first three evaluations are onto by restriction to a divisor of degree three. Away from contacts the four ordinary evaluations are onto by the same argument since $d>4$. At a contact exactly one pair coincides on reduction. Write $m$ for its intersection length and $H=\#\{h:D_h\le d\}$. Then
$$
                 v_p(I_d(n))=(m-H)_+.                                \tag{4}
$$

To see this, use a common unit coordinate for the pair, rescaling the two outputs by units. Their difference is always divisible by $p^{(m-H)_+}$ by [the sharp separation test](../heights/GLOBAL-SECTIONS.md#exactly-which-modification-is-needed). For $H>0$ take a witness for equality and subtract an ordinary section matching its values on the three fixed points. This changes the difference only by a multiple of $p^m$, so gives the exact minimum even in the kernel of those three rows. For $H=0$ restrict the ordinary system to the divisor consisting of the three fixed points and the moving point, with multiplicities before reduction. It is onto the divisor by positive residual degree. Splitting the coincident pair costs exactly $m$ by the intersection calculation. Unramified extension preserves these exponents.

### Extracting first ranks and repeated factors

For a positive rational $x$ write $[x]_{(n)}$ for the result of deleting the prime factors of $n$ with all their valuations. Set
$$
 A_d(n)=\left[\prod_{l\mid n} I_d(l)^{\mu(n/l)}\right]_{(n)},\qquad
 T_d(n)=A_{d-3}(n)/A_d(n)\quad(d\ge9,\ 3\mid d).
$$
These are integers. Indeed at $p\nmid n$ the [return law](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) says that among $l\mid n$ contact occurs exactly at the multiples of $r_p$, always with depth $m_p=1+k_p$. Also $r_p<p$, so deleting $p\mid n$ never deletes a first rank $n$. By (4) and Möbius inversion
$$
 A_d(n)=\prod_{r_p=n}p^{(m_p-H_p(d))_+},\qquad
 T_d(n)=\prod_{\substack{r_p=n\\d=N_p b_p^{h-1},\ 1\le h\le m_p}}p .
$$
In particular each step is squarefree. The initial index $A_6(n)$ is $M_n$ in [the fixed-orbit notation](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank), and $A_d(n)$ eventually becomes one for each fixed $n$.

Here $p\nmid N_p$. At split primes $3\mid N_p<3p$, while at inert primes $N_p=(p+1)^2$. Thus the first occurrence of $p$ in this degree sequence has $p\nmid d$, and **every subsequent occurrence has $p\mid d$**. This gives the exact formula
$$
 \boxed{\qquad E_n=\sum_{\substack{d\ge9\\3\mid d}}\log\gcd(d,T_d(n)).\qquad} \tag{5}
$$
In fact each gcd is one or the largest prime factor of $d$. At a repeated step $d=N_p b_p^{h-1}$ every prime divisor of $N_p$ is smaller than $p$, by the same formulas. Consequently two different repeated primes cannot share a degree. Multiple first appearances can coincide, even with a repeated step.

**Example.** At rank 21 both 163 and 181 have $N_p=189$. The jump at 189 includes both and neither divides 189. The second jump from 181 occurs at $189\cdot181=34209$, and the gcd there is exactly 181. The local line has its corresponding thresholds at 181 and $181^2=32761$ because its first layer has 181 residue classes. The two normalizations answer different questions.

**Scope.** Formula (5) uses only the graded ring, the orbit and integer operations. It makes no assumption that the prime supports are known. It may be extremely inefficient. Since $N_p\asymp b_p$, the [degree bounds on the line](../jets/ARITHMETIC-MODIFICATION.md#a-uniform-restriction-on-the-height-test) give $\sum_{d\le n^{8-\delta}}\log\gcd(d,T_d(n))=o(n^2)$ for any fixed $\delta>0$, with the same indexing as (5). Absorb the absolute constant in a slightly smaller positive $\delta$. The sum over **all** degrees remains open. A bound on the number of different primes per degree does not bound the number or size of degrees that contribute.

[Checks of the recursion, four rows and gcds](../../scripts/check_graded_model.py) · [Global size and forced zeros](../heights/GLOBAL-SECTIONS.md#small-size-forces-simultaneous-multiplicity)
