# What it costs to descend an elliptic logarithm

Divide a formal point by $p$ once. Its logarithm is the original logarithm divided by $p$, so the **number** already belongs to the ground field. Does it still represent an integral local mark there? Usually this depends on the point. For a point of depth one over an unramified base the answer is always **no**. We can measure the cost of the first division, every later division and descent through every intermediate field in one family of wildly ramified towers.

**Status.** The formal group, Weierstrass preparation, elementary Galois cohomology and local trace duality are established tools. The tests, tower calculation and application to the [proposed reconstruction](../foundations/RECONSTRUCTION.md#exact-reconstruction-at-one-place) below are project derivations. They give an obstruction to some choices of integral descent. We have no evidence that these choices are required in Alpöge's construction.

Here are three conclusions over $\mathbf Q_p$, $p\ge5$, for a good elliptic curve.

* At ordinary reduction the first division needs ramification index divisible by $p$. At supersingular reduction it needs $p^2$. Those minima are attained.
* Down $r$ steps of the tower the group of additional lower-field logarithms is cyclic of order $p^r$ in **both** cases. Its order is unchanged on passing upstairs to the Galois closure.
* At level $i$ in that closure, Galois invariance of the exact logarithm and the class of the point modulo $p^i$ suffices for descent of a formal mark. **Every smaller power fails**, even when descending just one step from level $i$ to level $i-1$.

These assertions concern the reduction kernel. We specify below when they apply to the logarithms of *all* local points.

## The descent datum on the logarithm

For any finite extension $M/\mathbf Q_p$ with good reduction, write $F(M)=E_1(M)$ for the subgroup reducing to the identity. Fix an integral invariant differential, a generator over the original base, and use its pullback throughout. Put
$$
 A_M=\log_E F(M),\qquad T_M=F(M)_{\rm tors}.
$$
Thus $A_M$ is the **actual additive lattice** of formal logarithms. We use neither its integer-ring span nor a valuation cutoff. The formal filtration shows that $T_M$ is $p$-primary and is precisely the kernel of the logarithm. [Formal group and logarithm conventions](LOG-LATTICES.md#two-integral-objects-at-every-finite-place)

For a finite Galois extension $R/M$ with group $G$ and $x\in A_R\cap M$, choose $Z\in F(R)$ with logarithm $x$. The differences $\sigma Z-Z$ lie in $T_R$. They give an exact obstruction
$$
 \frac{A_R\cap M}{A_M}
 \ \simeq\
 \ker\bigl(H^1(G,T_R)\longrightarrow H^1(G,F(R))\bigr).
 \tag{1}
$$
Indeed changing $Z$ by torsion adds a coboundary. Triviality of the class means some torsion translate of $Z$ belongs to $F(M)$. Any class in the kernel is represented by such point differences and their logarithms vanish. For an intermediate $B$ restriction to $\operatorname{Gal}(R/B)$ gives exactly the test over $B$. Enlarging the Galois overfield preserves the test since the condition $x\in A_M$ is unchanged. This also handles a nonnormal extension by first placing it in a Galois closure.

Thus an invariant logarithm alone is insufficient whenever (1) is nonzero. The torsor of its point lifts, with the Galois action, detects what was lost. Formula (1) follows from the usual connecting homomorphism. We next compute the obstruction without assuming a description of the ramified logarithm lattice.

## An exact ramification test

Let $K/\mathbf Q_p$ be finite unramified, $p\ge5$, and $E/K$ have good reduction. Use $v(p)=1$ throughout, even on extensions. Let $h=1$ in the ordinary case and $h=2$ in the supersingular case. Set $b=p^h$. For $x\in K$ put
$$
 n(x)=\min\{a\ge0:p^a x\in p\mathcal O_K\}.
$$

**Theorem.** If $x\in A_L$ for a finite $L/K$, then $b^{n(x)}$ divides $e(L/K)$. There exists a totally ramified extension of degree exactly $b^{n(x)}$ with $x\in A_L$. In particular for a prescribed ramification index $e$,
$$
 \bigcup_{e(L/K)=e}(A_L\cap K)
   =p^{1-\lfloor v_p(e)/h\rfloor}\mathcal O_K .
 \tag{2}
$$
This is a union. The realizing field can depend on $x$.

**Proof.** In an integral formal parameter $z$ at the origin the series $[p]\,(z)$ begins with $pz$. Its first unit coefficient is at degree $b$ by the height of the reduction. All earlier coefficients are divisible by $p$ since $K$ is unramified. For $t=v(z)>0$,
$$
 v([p]\,(z))\ge\min(1+t,bt)
$$
with equality unless $t=1/(b-1)$. In particular an output valuation in $(0,1]$ forces the input valuation to be that value divided by $b$. A formal point of exact order $p^m$ has parameter valuation
$$
 \frac{1}{(b-1)b^{m-1}},
 \tag{3}
$$
first by cancellation at $m=1$, then by taking inverse images. Weierstrass preparation applied to $[p^m]\,(z)$ gives degree $b^m$ on the formal disk. Its roots are simple by the invariant differential identity $[p^m]^*\eta=p^m\eta$. Thus the group $V_m$ of geometric formal $p^m$-torsion has order $b^m$ and is isomorphic to $(\mathbf Z/p^m)^h$, by counting the subgroup killed by $p$. Set $V_0=0$.

The formal logarithm identifies $F(K)$ with $p\mathcal O_K$ and preserves parameter valuation there. If $n=n(x)>0$, let $P=\exp_E(p^n x)$. It has depth one. For $Z\in F(L)$ with logarithm $x$, the point $[p^n]Z-P$ is formal torsion. If zero, $v(z(Z))=1/b^n$. If of order $p^m>1$, the unequal valuations of $P$ and this torsion point give
$$
 v(z(Z))=\frac{1}{(b-1)b^{m-1+n}} .
$$
Both denominators force the stated divisibility. Conversely $[p^n]\,(z)-z(P)$ has a distinguished polynomial of degree $b^n$ with constant term of valuation one. It is Eisenstein. Any root gives a realizing field of that degree. For $n=0$ the ground field suffices. A further totally ramified extension of the required degree gives (2).

[Silverman, IV.6.4 and IV.7, logarithm and formal height](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=153) · [V.3.1, elliptic formal heights](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf#page=164)

## Every intermediate field

Fix any $P\in F(K)$ of depth one. Choose successive formal divisions
$$
 Y_0=P,\qquad [p]Y_i=Y_{i-1},\qquad
 K_i=K(Y_i),\qquad x_i=\log_E Y_i=p^{-i}\log_E P .
$$
Here $K(Y_i)=K(z(Y_i))$ by the formal parametrization. Each $z(Y_i)$ is a uniformizer and $[K_i:K]=b^i$. The only intermediate fields of $K_i/K$ are
$$
 K=K_0\subset K_1\subset\cdots\subset K_i .
 \tag{4}
$$

We prove (4) and determine the formal torsion in the Galois closure $R_i$ for $i\ge1$. Write $H_i$ for the image of $G_K$ on $V_i$ and $I_i$ for its inertia image.

**The linear action.** Inertia acts transitively on $V_1\setminus\{0\}$. Indeed (3) forces degree at least $b-1$ even over the maximal unramified field, whose value group remains $\mathbf Z$. There are only $b-1$ possible conjugates. Fix $T_0\ne0$ in $V_1$. Reduction of $z(T)/z(T_0)$ embeds $V_1$ additively into the residue algebraic closure. The linear term of the group law gives additivity and (3) excludes a nonzero kernel. Inertia acts on the image by scalar multiplication, since it fixes the residue field. Transitivity and the presence of $1$ make the nonzero elements exactly the multiplicative subgroup of order $b-1$. Thus the image is $\mathbf F_b$, and $I_1=\mathbf F_b^\times$. An arithmetic Frobenius acts as $u\mapsto a u^{p^f}$ with $a\in\mathbf F_b^\times$ and $f=[K:\mathbf Q_p]$.

In particular the residual action is irreducible and $-1$ occurs. Lifting an inertia element congruent to $-1$ on the formal Tate module and raising it to successive $p$-powers gives $-1$ in the limit, by the binomial theorem. Hence $-1\in I_i$ at every level.

**The affine action.** All conjugates of $Y_i$ are $Y_i+T$ for $T\in V_i$, by the Eisenstein degree. Their splitting field is $R_i=K_iK(V_i)$. In these coordinates
$$
 \operatorname{Gal}(R_i/K)=V_i\rtimes H_i,\qquad
 \operatorname{Inertia}(R_i/K)=V_i\rtimes I_i .
 \tag{5}
$$
To see the full translations, take the kernel of the projection of the affine inertia image to $I_i$. This is an $I_i$-stable subgroup of $V_i$. If its reduction under $[p^{i-1}]:V_i\to V_1$ were zero, $\sigma Y_1-Y_1$ on inertia would factor through a cocycle on $I_i$ with values in $V_1$. Every such cocycle $c$ is a coboundary. Commuting $s$ with $-1$ gives $2c(s)=(1-s)c(-1)$. Then $Y_1+c(-1)/2$ would be an inertia-fixed formal $p$-division of $P$, impossible by its parameter valuation $1/b$. The reduction is therefore nonzero, hence all of $V_1$ by irreducibility. The translation subgroup is all of $V_i$ by Nakayama's lemma. This gives both assertions of (5).

Subgroups containing the stabilizer $H_i$ of $Y_i$ correspond to $H_i$-stable subgroups of $V_i$. For a nonzero such subgroup choose $j$ maximal with the subgroup contained in $p^j V_i$. It surjects onto $p^j V_i/p^{j+1}V_i$ by irreducibility. Nakayama again gives $p^j V_i$. Its translations fix $Y_j$ and the degrees identify the fixed field of $p^j V_i\rtimes H_i$ with $K_j$. This proves (4).

**Exactly the torsion at that level.** In fact
$$
 T_{K_i}=0,\qquad T_{R_i}=V_i .
 \tag{6}
$$
The first equality follows from (3). For the second, the kernel of the inertia action on $V_1$ contains an element acting on the Tate module as $1+pB$ with $B\not\equiv0\bmod p$. Otherwise $I_2$ would have order $b-1$, whereas (3) for a primitive point forces orbit size at least $(b-1)b$. The $p^{i-1}$-st power fixes $V_i$ and acts nontrivially on $V_{i+1}$ by binomial expansion. Hence $K(V_i)$ does not contain all of $V_{i+1}$. By (5) at level $i+1$, the translations of $V_{i+1}$ fixing $Y_i$ restrict trivially to $R_i$, and $R_i\cap K(V_{i+1})=K(V_i)$. Indeed the subgroup fixing $R_i$ consists of translations by $V_1$ and all linear elements reducing to the identity on $V_i$. So $R_i$ cannot contain all of $V_{i+1}$ either. Even one primitive point would force all of it by normality and the same irreducibility argument.

**Minimal Galois field.** For $x=x_i$, every finite Galois $L/K$ admitting a formal point $Z$ of logarithm $x$ contains $R_i$. Write $[p^i]Z=P+T$. Choose $\sigma\in G_K$ acting by $-1$ on the formal torsion. Then $(Z+\sigma Z)/2$ is a formal $p^i$-division of $P$ in $L$ since multiplication by $2$ is invertible on $F(L)$. Normality supplies all its conjugates. Thus the least possible Galois ramification index is $b^i |I_i|$ by (5). This condition is stronger than (2).

## The defect between any two levels

Let $0\le j<i$ and $r=i-j$. Put $A_i=A_{K_i}$. Then
$$
 S_{i,j}:=A_{R_i}\cap K_j=A_i\cap K_j,\qquad
 \boxed{S_{i,j}/A_j\simeq\operatorname{End}_{G_K}(V_r)} .
 \tag{7}
$$
This is an isomorphism of additive groups. The class of $x_i$ corresponds to the identity and has order $p^r$. If $h=1$ or $f$ is odd, all endomorphisms on the right are scalar. In particular
$$
 \boxed{\quad S_{i,j}=A_j+\mathbf Z_p\,x_i,\qquad
 S_{i,j}/A_j\simeq\mathbf Z/p^r
 \quad}\qquad (h=1\ \text{or}\ f\ \text{odd}).
 \tag{8}
$$

**Proof.** Lift $x\in A_{R_i}\cap K_j$ to $Z\in F(R_i)$. On $H_i$ its difference cocycle takes values in $V_i$ by (6). The central $-1$ calculation in (5) gives a torsion translate $Z'$ fixed by $H_i$, hence in $F(K_i)$. It is unique by (6). The translations of $\operatorname{Gal}(R_i/K_j)$ are $p^j V_i=V_r$. Send a translation $t$ to
$$
 c_x(t)=t(Z')-Z'.
$$
Translations fix $V_i$, making this a homomorphism into $V_i$, thus into $V_r$ by the exponent. Conjugating by $H_i$ gives equivariance since $Z'$ is fixed by $H_i$. The map vanishes precisely when $Z'$ is fixed over $K_j$. For $x=x_i$ it is the identity on $V_r$, proving the order assertion.

The residual endomorphisms commuting with inertia are multiplications by elements of $\mathbf F_b$. Commuting also with Frobenius restricts these to $\mathbf F_{p^{\gcd(h,f)}}$. When this is $\mathbf F_p$, any equivariant endomorphism modulo $p^r$ is scalar. Subtract a lift of its residual scalar and divide by $p$ to obtain an equivariant endomorphism modulo $p^{r-1}$, then induct. This proves (8). In particular for $K=\mathbf Q_p$,
$$
 A_{R_i}\cap\mathbf Q_p=A_i\cap\mathbf Q_p=p^{1-i}\mathbf Z_p .
$$

**Surjectivity in the remaining case.** Suppose $h=2$. All of $E[p^r]\,(\bar K)$ is formal, so $V_r$ is the full geometric torsion. A $G_K$-equivariant endomorphism $u$ of $V_r$ extends uniquely to the finite flat kernel of $[p^r]$ on the good model over $\mathcal O_K$ by [Raynaud, Corollaire 3.3.6(1°)](https://www.numdam.org/item/BSMF_1974__102__241_0.pdf#page=29). The small ramification condition holds **at $K$**, since $1<p-1$. Only after extending $u$ do we base change it to $\mathcal O_{K_j}$.

The torsor of $p^r$-divisions of $Y_j$ is finite flat over $\mathcal O_{K_j}$. Its class pushed forward by $u$ is again a flat cohomology class. On the generic fiber it belongs to the image of the local Kummer map by [Česnavičius, Proposition 2.5(d)](https://arxiv.org/pdf/1301.4724#page=7), since the curve has good reduction and both component groups are trivial. Thus there exists $W\in E(K_j)$ with this division class. Subtract $[p^r]$ times a lift of a suitable residue point to arrange $W\in F(K_j)$, possible because the residue group has order prime to $p$. Choose a $p^r$-division $Z$ of $W$. It is formal since the geometric special fiber has no $p$-torsion. Changing $Z$ by a torsion point to remove the coboundary gives
$$
 \sigma Z-Z=u(\sigma Y_i-Y_i)\qquad(\sigma\in G_{K_j}).
$$
The right side vanishes on $G_{K_i}$, so $Z\in F(K_i)$. Its logarithm belongs to $K_j$ and maps to $u$, finishing (7).

**Compatibility.** Increasing the upper index from $i$ to $i+a$ sends a class represented by $u$ to
$$
 V_{r+a}\xrightarrow{[p^a]}V_r\xrightarrow{u}V_r\hookrightarrow V_{r+a}.
$$
Indeed translating $Y_{i+a}$ by $t$ translates $Y_i$ by $[p^a]t$. Increasing the lower index from $j$ to $j+c\le i$ restricts $u$ to $V_{r-c}$. These formulas compose through all intervening fields in (4). Scaling or changing the original integral differential changes the scalar coordinates, while the cocycle description uses only points.

**A second summand.** When $h=2$, let $\delta$ be the largest $m$ for which some element of $\operatorname{End}_{G_K}(V_m)$ reduces to a nonscalar on $V_1$. Use $0$ for no such level and $\infty$ for unbounded levels. Then
$$
 S_{i,j}/A_j\simeq\mathbf Z/p^r\ \oplus\ \mathbf Z/p^{\min(\delta,r)} .
$$
Indeed half the matrix trace splits off the scalars. The residual trace-zero part has dimension at most one over $\mathbf F_p$ by the inertia calculation. Up to level $\delta$, choose a trace-zero element nonzero modulo $p$. This generates the entire trace-zero part by subtracting a multiple, dividing by $p$ and inducting on the level. Above $\delta$ every trace-zero map is divisible by $p$, so the trace-zero group is the previous one embedded by the upper transition above. In particular $\delta\ge1$ precisely for even $f$.

For $E:y^2=x^3+576$ over the unramified quadratic $K/\mathbf Q_5$, the automorphism $(x,y)\mapsto(\zeta_3 x,y)$ multiplies the logarithm by $\zeta_3$. Hence both $x_i$ and $\zeta_3 x_i$ occur. In (7) their images are the identity and this automorphism on $V_r$. These are independent modulo $5$ since $X^2+X+1$ is irreducible there and the automorphism satisfies that polynomial. Thus $\delta=\infty$ and both generators give the full defect $(\mathbf Z/5^r)^2$.

### Exactly how much Kummer data is needed

Use $R_i$ as the common overfield. For $Z\in F(R_i)$ record
$$
 \left(\log_E Z,\quad Z\bmod p^d F(R_i)\right).
 \tag{9}
$$
These are the formal versions of the data in [local reconstruction (4)](../foundations/RECONSTRUCTION.md#exact-reconstruction-at-one-place). For **every** $j<i$, invariance of (9) under $\operatorname{Gal}(R_i/K_j)$ forces $Z\in F(K_j)$ for all $Z$ if and only if $d\ge i$.

Indeed when $d\ge i$, each difference $\sigma Z-Z$ belongs to $T_{R_i}\cap p^d F(R_i)=0$ by (6), since a point with torsion multiple is torsion. This sufficiency works for **every** subgroup of $\operatorname{Gal}(R_i/K)$, hence through all intermediate fields of the closure. For $d<i$, take $Z=Y_{j+1}$. Its logarithm $x_{j+1}$ is in $K$ but outside $A_j$ by (2). All differences lie in $V_1\subseteq p^d V_i$, so the pair is invariant. There is not even a different lower-field formal mark with this logarithm.

The class in (9) also embeds in $E(R_i)/p^d E(R_i)$ whenever the reduction group has order prime to $p$, or when reduction has a torsion section over $R_i$. In either case this follows by subtracting a torsion lift of the reduction of a proposed divisor. More generally the counterexample is still invariant after mapping to that full Kummer quotient. In these tests it is the **upper** torsion that dictates the precision, even though $T_{K_j}=0$.

## An integral dual cannot descend through all divisions

Ordinary field trace on logarithms is induced by summing points. The conjugates of $Y_i$ over $K_j$ are its translates by $V_r$. Their sum is $[p^{(h-1)r}]Y_j$ because $V_r$ has odd order. Thus
$$
 \operatorname{Tr}_{K_i/K_j}(x_i)=p^{(h-1)r}x_j .
$$
Normalized trace fixes $x_i$ and so does **not** land in $A_j$. Even on elements already in $K_j$ the exact denominator for this map on $A_i\cap K_j$ is $p^r$, by (7). In particular no fixed $p^c$ can ensure $p^c A_i\subseteq B_i\subseteq A_i$ for a family carried down by normalized trace at every level. This obstruction occurs along a chain, independently of [noncommuting averaging projections](TOWERS.md).

For comparison the different is
$$
 \mathfrak D_{K_i/K_j}=p^r\mathcal O_{K_i}.
$$
Indeed $[p^r]\,(z)-z(Y_j)$ gives the Eisenstein equation of $z(Y_i)$ up to a power-series unit. Its derivative there is $p^r$ times a unit by the invariant differential identity. The uniformizer generates the integer ring in a totally ramified extension, so this derivative generates the different. The [trace-ideal formula](RAMIFICATION.md#one-extra-condition-restores-the-minimum) gives $\operatorname{Tr}_{K_i/K_j}\mathcal O_{K_i}=p^r\mathcal O_{K_j}$. Thus in the ordinary case normalized trace preserves the integer rings throughout this chain while it fails on the formal logarithms.

The denominator on **all** of $A_i$ can exceed that on $A_i\cap K_j$. Already for $i=1,j=0$, the deep ideal $\mathfrak m_{K_1}^{b-1}$ lies in $A_1$ since $b-1>b/(p-1)$. Its trace is $p\mathcal O_K$ by the same formula, equal to $A_0$. Hence ordinary trace is onto at this step and the normalized denominator on $A_1$ is $b$, whereas on $A_1\cap K$ it is $p$. These differ at supersingular reduction.

Now take the trace dual $A_j^\vee=\operatorname{Hom}_{\mathbf Z_p}(A_j,\mathbf Z_p)$, viewed in $K_j$ by absolute trace. Ordinary trace of dual elements is restriction of the corresponding functionals. Its exact image is
$$
 \operatorname{Tr}_{K_i/K_j} A_i^\vee
 =\{\lambda\in A_j^\vee:\lambda(S_{i,j})\subseteq\mathbf Z_p\},
 \tag{10}
$$
using the unique $\mathbf Q_p$-linear extension of $\lambda$ to $K_j$. Indeed $S_{i,j}$ is saturated in $A_i$ and hence a direct summand over $\mathbf Z_p$. Any integral functional there extends to $A_i$. This proof works with $R_i$ upstairs too. The image has index $[S_{i,j}:A_j]$. Under (8) the single condition is
$$
 \lambda(x_j)\in p^r\mathbf Z_p .
$$
A family of dual elements compatible under ordinary trace on the infinite chain thus has $\lambda_j(x_j)=0$ at each level. For $K=\mathbf Q_p$ its base component must vanish.

**Over all finite extensions, every component vanishes**, without assuming equivariance. For a given finite $M/K$, each $x\in A_M$ and every $a\ge1$, some finite extension $L/M$ contains a formal $p^a$-division of a lift of $x$ by Weierstrass preparation. Trace compatibility implies $\lambda_M(x)=p^a\lambda_L(x/p^a)$. This forces $\lambda_M(x)=0$. The same conclusion holds for the dual of $\Lambda_M=\log E(M)$ since $A_M$ has finite index there. This is a condition on a selected element of every dual lattice. The lattices themselves have the usual [extension and trace laws](LOG-LATTICES.md#extension-and-trace).

## Checks on the marked examples

For good supersingular reduction the residue group has order prime to $p$ over every finite extension. Each residue point then has a torsion lift by invertibility of prime-to-$p$ multiplication on the formal kernel. For a canonical ordinary lift the [Frobenius-fixed torsion section](../deformation/NORMAL-FORM.md#how-many-digits-can-be-lost-over-a-larger-residue-field) over the unramified subfield works also over any ramified extension with that residue field. In both cases $\Lambda_L=A_L$, so (2), (7) and (10) apply unchanged to the full logarithm lattices. Recovery of the *whole point* may still require recording additional torsion.

At $t=3/128$ take $E:y^2=x^3+576$ and $U=(-15/4,183/8)$. The point $P=[3]U$ is formal of depth one at $5$ and $7$. The [PARI/GP check](../../scripts/verify_ramified_descent.gp) computes Newton polygons of the exact rational division equations, independently of the formal height argument. With $w=1/x$ the positive root valuations are

| $p$ | reduction | $[p]Y=P$ | $[p^2]Y=P$ | $v_p$ of the first formal factor's discriminant |
| --- | --- | --- | --- | --- |
| 5 | supersingular | $2/25$ repeated 25 times | $2/625$ repeated 625 times | 49 |
| 7 | ordinary | $2/7$ repeated 7 times | $2/49$ repeated 49 times | 13 |

Here $x$ in $w=1/x$ denotes the Weierstrass coordinate. The two signs with the same coordinate divide $P$ and $-P$ respectively. Positive valuation of $w$ picks out the formal disk, where $w=z^2+\cdots$. At the first level every pair of distinct formal roots has parameter difference of valuation $1/(b-1)$ by (3) and the group law. Their $w$-difference has valuation $1/(b-1)+1/b$ since the sum of the two parameters has valuation $1/b$. The discriminant valuation in the last column is therefore $b(b-1)(1/(b-1)+1/b)=2b-1$. The field discriminant has valuation $b$ as calculated by the uniformizer above.

**A failed generalization.** On $y^2+y=x^3-x$ at $53$ the point $U=(0,0)$ has reduction order $53$. Its logarithm is a unit congruent to $27$ modulo $53$, computed as $\log_E([53]U)/53$. Thus $x=\log_E U$ already belongs to the full logarithm lattice over $\mathbf Q_{53}$, whereas (2) requires ramification divisible by $53$ to realize the same number by a *formal* point. [Anomalous reduction](../orbits/NON-CM.md) needs separate treatment.

**Implication for the reconstruction.** A local theory can use the actual point, its torsion-valued descent obstruction, or the logarithm with enough finite information as in (9). Forgetting the obstruction and taking fixed vectors of the additive lattice would add false lower-field marks. Requiring a distinguished integral linear functional to trace to itself over every extension also fails, even without a choice of Galois symmetry. These conclusions leave open a different arithmetic base or transition law and the [independent height estimate](../deformation/KS-HEIGHT.md#what-would-constitute-a-new-estimate).
