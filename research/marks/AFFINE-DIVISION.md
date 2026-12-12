# What does the third coordinate buy?

**A test beyond the released large-image question.** Let
$$
 E_A:\ y^2+y=x^3+Ax,\quad U=(0,0),\quad \Delta=-64A^3-27.
$$
Take $A=-1$ or any integer $A$ satisfying [the explicit primitive-mark criterion](PRIMITIVE-MARK.md#the-rational-height-calculation) with $3\nmid A$. This includes every $|A|\ge16$ with squarefree $\Delta$, and more generally a set of relative density one among coefficients prime to 3. The curves vary in $j$ and have no complex multiplication.

Let $C=\mathbf Q^{\rm tr}(i)$ be the compositum of all CM fields, $L=\mathbf Q(E_A[\mathrm{tors}])$ the field obtained by adjoining **every torsion point**, and $B=CL$. Here is our prediction and proof. For every $n\ge1$ and **every** solution $[n]X=U$,
$$
 \boxed{\qquad [B(X):B]=[C(X):C]=[\mathbf Q(X):\mathbf Q]=n^2 .\qquad} \tag{1}
$$
Thus even after giving away all the torsion and all the CM fields, the mark retains the largest possible division degree. Over $B$, each of the $n^2$ points of $E_A[n]$ occurs as a translation of $X$ by Galois. This holds simultaneously at all levels. Replacing $U$ by $[n]U$ on the **same curve** makes the degree over $B$ equal to one.

**Status.** This is a project derivation using the classical Kummer realization of a marked 1-motive. It gives [a sharp height bound and joint torsion cost](#the-price-of-dividing-and-adding-torsion) and [a test at thousands of new primes](AFFINE-TESTS.md). It uses the marking essentially. It does not require our particular choice of arithmetic base or Hodge comparison. Compare [Lombardo and Tronto, Theorems 1.1–1.2](https://arxiv.org/pdf/1909.05376#page=2) on bounds for Kummer extensions over division fields. We make no priority claim.

## What the model predicts

In the [integral division realization](../deformation/MARKED-EXTENSION.md#three-coordinates-in-arithmetic) of $[1\mapsto U]$, the fiber of 1 at level $n$ consists of the solutions of $[n]X=U$. Choose compatible solutions $X_n$ over the algebraic closure. Galois acts by
$$
 \begin{pmatrix}\rho_n(g)&t_n(g)\\0&1\end{pmatrix},
 \qquad
 t_n(g)=gX_n-X_n,\quad
 t_n(gh)=t_n(g)+\rho_n(g)t_n(h).
$$
Here $\rho_n$ acts on the first two coordinates, $E_A[n]$. The translation column is the third. Changing the chosen origin in the fiber changes this column by a coboundary. On $G_L=\operatorname{Gal}(\overline{\mathbf Q}/L)$ it is an ordinary homomorphism independent of that choice.

Put $G=G_{\mathbf Q}$ and $N=G_L$. We will prove
$$
 t(G_B)=\prod_\ell T_\ell E_A,\qquad G_B=N\cap G_C .
$$
The two input results are [rational indivisibility](PRIMITIVE-MARK.md) and [the adelic image](../benchmarks/NONCM-IMAGE.md). In particular every mod-$\ell$ linear image is full, the global scalar $-I$ belongs to the adelic image, and at 2 the projection is full with an order-three element modulo 2 supported only at 2. We use square brackets for group commutators $[g,h]=ghg^{-1}h^{-1}$ as well as integer multiplication of points.

### Odd primes

If $t_\ell$ vanished on $N$, it would factor through the full **adelic** linear image. In that quotient take the central element $z=-I$. Comparing the cocycle at $zg$ and $gz$ gives $2t_\ell(g)=(1-\rho_\ell(g))t_\ell(z)$. Thus $t_\ell(z)/2$ would be a common fixed point in the affine coordinates. That is a rational $\ell$-division of $U$, impossible.

Hence the translations from $N$ give all of $E_A[\ell]$ by irreducibility and normality. Take a lift in $G_C$ of a linear element acting by $-I$ at $\ell$, available by the [CM-field image](../benchmarks/NONCM-IMAGE.md#the-exact-image-over-all-cm-fields). Its commutator with a translation from $N$ lies in $G_B$ and gives that translation times $-2$. This proves surjectivity modulo every odd prime. The [Lean proof](../../formal/AffineDivision.lean) checks the group argument with these hypotheses.

### The prime 2 over the full torsion field

There is no division by two in this argument. Suppose $t_2$ vanishes on $N$ and hence is a cocycle on the adelic image. Its restriction to the kernel of reduction modulo 2 is a homomorphism $f$ into $V=E_A[2]$, equivariant for conjugation. An element with trivial 2-adic component commutes with a matrix supported at 2 whose reduction has order three. Since that matrix fixes no nonzero vector of $V$, $f$ vanishes on these elements. Therefore $f$ factors through $1+2M_2(\mathbf Z_2)$.

Choose the prime $r\parallel\Delta$ from the image calculation. At $r$ use Tate uniformization over the maximal unramified extension, where the Tate parameter has valuation one. A representative for $U$ in the multiplicative group can be multiplied by a power of that parameter to have valuation zero. A square root of this unit exists over the unramified extension since $r$ is odd. Thus inertia fixes **some** half of $U$. Choose an inertia element acting on $T_2$ by an upper unipotent with unit parameter. Its affine square is trivial on the halves since its linear square is trivial modulo 2 and it has a fixed point. Hence $f$ kills the corresponding upper unipotent with parameter twice a unit.

By continuity and conjugation $f$ now kills the entire principal subgroup of level two in $\mathrm{SL}_2(\mathbf Z_2)$. Indeed the conjugates of the upper elementary nilpotent span the trace-zero matrices modulo 2, so powers and conjugates correct each successive digit, as in [the linear argument](../benchmarks/NONCM-IMAGE.md#a-single-bad-prime-supplies-every-transvection). The remaining quotient factors through determinant. Conjugation acts trivially on determinant, whereas $V$ has no nonzero invariant. So $f=0$.

The affine action on the four halves would now factor through $\mathrm{GL}_2(\mathbf F_2)=S_3$. Its subgroup of order three has a unique affine fixed point since $1-g$ is invertible for a generator. Normality makes this point fixed by the full group, contrary to rational indivisibility. Thus $t_2(N)=V$.

### Why adjoining all CM fields does not spoil the result

If $\Delta<0$, $G_C$ contains an element whose linear action modulo 2 has order three. Commuting it with translations from $N$ gives all translations in $G_B$ since $g-1$ is invertible.

If $\Delta>0$, complex conjugation $c$ is trivial on $V$. The previous commutator argument at 2 fails. The location of the **real point** now matters. The three roots of $4x^3+4Ax+1$ consist of one negative and two positive roots, so $U$ lies on the bounded component of $E_A(\mathbf R)$. It has no real half, since doubling lands in the identity component. In particular $t_2(c)\ne0$.

On $T_2$ the idempotents $(1\pm c)/2$ are integral because $c$ is the identity modulo 2. In an eigenbasis $c=\operatorname{diag}(1,-1)$. The full 2-adic translation column $w=t_{2^\infty}(c)$ satisfies $(1+c)w=0$ since $c^2=1$. Thus its reduction is $(0,1)$. Choose $g\in G$ whose 2-adic matrix interchanges the two eigenvectors. Its other components can be arbitrary. Then $b=[g,c]\in G_C$ has linear action $-I$ at 2 and its affine translation modulo 2 is $(1,1)$. In fact conjugating a translation by an affine map applies just the linear part to that translation.

Now take $h$ whose linear action is supported at 2 and has order three modulo 2. Its adelic matrix commutes with that of $b$. Hence $[h,b]\in N\cap G_C$, and its translation modulo 2 is $(\rho_2(h)-1)(1,1)\ne0$. By normality and irreducibility this gives every translation. This second commutator bypasses the obstruction in characteristic two.

**Passing to all levels.** The image of $G_B$ is a closed additive subgroup of $\prod_\ell T_\ell E_A$. Each projection is a closed $\mathbf Z_\ell$-submodule, and is full by surjectivity modulo $\ell$ and Nakayama's lemma. At any finite collection of prime powers, surjectivity on each factor implies surjectivity on the product since their orders are coprime. Compactness proves the simultaneous claim. This gives $n^2$ conjugates over $B$, already the full size of the geometric fiber. Formula (1) follows.

## The price of dividing and adding torsion

**A relative height bound with equality.** Let $F$ have degree $d$. If $Y\in E_A(FB)$ satisfies
$$
 [n]Y=[m]U+T,\qquad (m,n)=1,\quad T\text{ torsion},
$$
then $[B(Y):B]=n^2$. Subtract a torsion preimage of $T$ already in $B$, then use that multiplication by $m$ is invertible on $E_A[n]$. In particular
$$
 n^2\le [FB:B]\le d,\qquad
 \hat h(Y)=\frac{m^2}{n^2}\hat h(U)
 \ \ge\ \frac{\hat h(U)}{d}\quad(m\ne0).
$$
For $F=\mathbf Q(X_n)$ we have $d=n^2$ and equality at $Y=X_n$. This is an exact lower bound on the divisible hull of one point modulo torsion, even with $B$ available for free. Uniformly in $F$ it gives at most $1+2\lfloor\sqrt{dH/\hat h(U)}\rfloor$ distinct classes of height at most $H\ge0$ in that hull modulo torsion. Indeed the available rational coefficients form an additive subgroup of $\mathbf Q$ containing $\mathbf Z$ with denominators at most $\sqrt d$, so they form $(1/e)\mathbf Z$ for some $e\le\sqrt d$. The same statements hold for $FC\subset FB$. Counting individual points in $FB$ would fail because there is infinite torsion.

**Simultaneous costs multiply.** Suppose $E_A(FC)$ contains $X_n$ and a torsion subgroup of type $\mathbf Z/M\oplus\mathbf Z/N$ with $M\mid N$. Write $i=6$ for $\Delta>0$ and $i=2$ for $\Delta<0$. Then
$$
 \boxed{\quad d\ge \frac{n^2}{i}\, M N^2 \prod_{\ell\mid N}(1-\ell^{-2}).\quad}
$$
Over $C$, first take the orbit of an ordered generating pair. The [torsion count](../benchmarks/NONCM-TORSION.md#an-orbit-of-two-generators) gives the factor after $n^2$. Over each conjugate pair, $G_B$ fixes all torsion and produces $n^2$ choices for the division point. This product works even when $n$ and $N$ share primes. Both growth exponents are attained together. For odd $N$ take the field in $\mathbf Q(E_A[N])$ fixed by the diagonal matrices $\operatorname{diag}(1,t)$ and then adjoin $X_n$. The original field has degree $|\mathrm{SL}_2(\mathbf Z/N)|$ and after adjoining $C$ has all the $N$-torsion by the cyclotomic determinant. The second degree is exactly $n^2$ since the first field lies in $B$.

**What is missing.** The extra coordinate explains the factor $n^2$, which is invisible from the linear torsion action alone. But the proof can be run entirely with classical Galois and Kummer theory. It tests the arithmetic of our mark, without selecting a unique geometry that carries it. A lower height bound on a divisible hull does not bound the excess contact weight in [the global abc test](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem).

**An exact combined example.** For $N=2k$ with $k$ odd and $k\ge3$, the minimum possible degree of $F$ with $E_A[2k]$ and a chosen $X_n$ both defined over $FC$ is
$$
 n^2\frac6i\,|\mathrm{SL}_2(\mathbf Z/k)|.
$$
Indeed the lower bound is the preceding formula at $M=N=2k$. The untwisted [field attaining the torsion bound](../benchmarks/NONCM-TORSION.md#exact-cost-of-full-even-torsion-over-the-compositum) lies inside $L$, so adjoining $X_n$ costs exactly $n^2$. In particular getting all 6-torsion and a fifth of $U$ costs degree **600** at $A=-1$ and **1800** at $A=221$, even though all CM fields are already available for free.

## Can the image determine the height?

**No, even if we use all levels at once.** On the [test curve](AFFINE-TESTS.md) $A=-445$ put $V=(-17,51)$. Both $U,V$ lie on the bounded component. Each is primitive, and together they span a saturated rank-two subgroup of $E_A(\mathbf Q)$.

To check this last claim, $\Delta=31\cdot37\cdot1777\cdot2767$ is squarefree and $17<\sqrt{445}$. For the squared norm $2\hat h$, [the scaled height estimate](PRIMITIVE-MARK.md#the-rational-height-calculation) gives minimum at least $a=\frac12\log445-\frac13\log2>2.81$ and squared norms of $U,V$ at most $b=\frac12\log445+\frac13\log9<3.79$. There is no rational torsion. Since $4a>b$, both are primitive and they are independent because they are distinct up to sign. Their lattice has covolume at most $b$. Its saturation in the Mordell–Weil lattice has covolume at least $\pi a/4$ by packing disks of radius $\sqrt a/2$. The index is at most $4b/(\pi a)<2$, hence one.

It follows that $P_j=U+[2j]V$ is primitive and on the bounded component for every integer $j$. The proof of (1) applies verbatim. In fact the only properties of $U$ used there were rational primitivity and, for positive discriminant, membership in the bounded component. Every $P_j$ therefore has the same **full image subgroup** of the adelic affine group, namely the full translation group above the same linear image. The global division degrees and the Chebotarev densities read from that image are all identical. Yet $\hat h(P_j)$ grows quadratically with $|j|$.

This test distinguishes the group of possible matrices from the representation assigning a matrix to each Galois element. We have not identified the latter representations with each other. In fact [one bit per good prime](ORDER-BITS.md) recovers a primitive mark up to sign. Exact pointwise data can still recover the mark as in [the reconstruction theorem](../foundations/RECONSTRUCTION.md#exact-reconstruction-at-one-place).

## A correction when two marks are divided together

More generally take a basis $P_1,\ldots,P_s$ of any saturated sublattice of $E_A(\mathbf Q)$ for $3\nmid A$. Over $L$ their simultaneous translation image is the whole product of $s$ copies of the adelic Tate module. To see this, the proof for $N$ works for an arbitrary point indivisible by the prime in question. At 2 choose $r$ with $v_r(\Delta)$ **odd**, which exists since $|\Delta|\equiv3$ or $5\bmod8$. A Tate representative can be adjusted by a power of the period to have even valuation and still has a square root over the unramified extension. This is the only change needed in the inertia argument.

Modulo each $\ell$ the joint translation image is a subspace of $(\mathbf F_\ell^2)^s$ invariant under the full linear image. It is stable under all matrix units since subtracting the identity from the elementary shears gives the two off-diagonal units, and multiplying gives the diagonal ones. Thus its two rows vary independently in the same subspace of $\mathbf F_\ell^s$. If that subspace were proper, some nonzero combination of the columns would vanish identically. The corresponding integer combination of the $P_i$ is indivisible by $\ell$ by saturation, contradicting the one-point result over $L$. The passage to all levels works as before.

Over $B$ all odd factors still survive, and at 2 every even translation survives by commutation with a lift of $-I$ over $C$. If $\Delta<0$, the order-three argument gives everything. If $\Delta>0$, let $e\in\{0,1\}$ be the dimension of the image of the lattice in the real component group. By a change of integral basis, at most one point lies on the bounded component. For every point in the identity component all four halves are real, since the real circle is divisible and all 2-torsion is real. All their rational conjugates are also halves, hence their coordinates are totally real and lie in $C$. This kills their translation columns modulo 2. The possible remaining column is full by the double commutator.

For chosen solutions $[n]X_i=P_i$ this gives the exact formula
$$
 [B(X_1,\ldots,X_s):B]=
 \begin{cases}
 n^{2s},&n\text{ odd or }\Delta<0,\\
 n^{2s}/4^{s-e},&n\text{ even and }\Delta>0 .
 \end{cases}
$$
In particular $U$ and $V$ above each cost degree four to halve, but halving **both together** also costs only four over $B$. Their difference is on the identity component. Treating the two individual degree predictions as independent would give the wrong answer.
