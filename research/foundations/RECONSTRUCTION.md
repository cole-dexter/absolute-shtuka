# A definition we can test in the elliptic case

**Independent proposal.** The object below has a base, a Frobenius, an integral modification, a notion of morphism and a way to recover a point. It works on elliptic curves without complex multiplication. It is a restricted model built out of established realizations of a 1-motive. We have no source identifying it with [Alpöge's candidate](../RESEARCH.md#what-is-public), and no construction here gives a theory of all absolute shtukas over $\operatorname{Spec}\mathbf Z$.

**Starting without the point.** The [generic definition](../marks/REDUCTION-HEIGHT.md#a-definition-from-the-generic-action-alone) and [integral definition](ABSOLUTE-CANDIDATE.md) give criteria for the existence of the marked 1-motive used below. They distinguish actual marks from systems which have a different matching point for every finite list of tests.

The idea is to mark a point by adding **one coordinate** to the two directions of an elliptic curve. At each good prime Frobenius chooses a unique lift of 1 in that coordinate. Its distance from a plane measures the motion of the point. Two pieces of information matter. How much must we multiply by to make that lift integral? How far into the plane does the resulting integral vector fall, digit by digit?

**A test of what survives.** For a geometric input we also have the standard integral [division realization](../deformation/MARKED-EXTENSION.md#three-coordinates-in-arithmetic) of the same marked 1-motive. It predicts [exact division degrees](../marks/AFFINE-DIVISION.md) and [recovery from order parity](../marks/ORDER-BITS.md) for a varying family. These use the actual integral mark, which we can recover under the stated comparison and geometric hypotheses. An arbitrary local Frobenius matrix alone does not supply a global Galois action.

* [Definition and one modification](#definition)
* [Computing the lift](#the-fixed-lift)
* [What the two measurements predict](#two-measurements)
* [Reconstructing the mark at one place](#exact-reconstruction-at-one-place)
* [Global recognition, descent and failure tests](#global-recognition-and-descent)

**A worked form of the definition.** At a prime with $\#A(\mathbf F_p)=p$ and nonzero reduced mark we get [one explicit matrix and two free parameters](../deformation/NORMAL-FORM.md). Over larger residue fields [the canonical fixed lift descends through every intermediate unramified field](../deformation/NORMAL-FORM.md#how-many-digits-can-be-lost-over-a-larger-residue-field). For general ordinary reduction, [auxiliary marks recover the complete framed deformation](../deformation/HIGHER-KS.md) and [the modular polynomial checks the curve independently](../deformation/MODULAR-CHECK.md).

**Two further requirements.** The [prismatic comparison at ramified good places](PRISMATIC-BASE.md) retains the integral extension needed to distinguish [Galois invariance of the logarithm from descent of the mark](../descent/RAMIFIED-DESCENT.md). At supersingular places the characteristic-$p$ Frobenius alone can fail to distinguish any lifts. [A different special endomorphism](../deformation/KS-RECOVERY.md) gives two readings that determine the entire framed pair under explicit unit conditions. The extra choice is part of that experiment.

## Definition

Choose a number field $F$, an elliptic curve $A/F$ and a section $Q\in A(F)$. These give the **input** $M_Q=[\mathbf Z\xrightarrow{1\mapsto Q}A]$. To retain a cover and distinguish several boundary labels, apply the construction to both ends of a specified quotient $\phi:E\to A=E/B$ with $Q=\phi(P)$ and retain the arrow and the labeling on $B$. For [the cubic example](../ranks/CM-CUTOFF.md#the-division-ideal) use $B=\{O,(0,\pm24)\}$, and for [the double cover](../orbits/NON-CM.md) use $B=E[2]$ and $\phi=[2]$. Passing to $Q$ alone forgets which preimage above $O$ was reached.

Here is our choice of **linear object**. Everything in this list has a construction without a Frobenius lift on the characteristic-zero curve.

1. On $S=\operatorname{Spec}\mathcal O_F[1/N]$ take a good model, discarding the primes over $2,3$, bad primes, ramified rational primes and, for a quotient, primes dividing its degree. Shrink this open if necessary. Use the rank-three de Rham realization $\mathscr D=T_{\rm dR}(M_Q)=\operatorname{Lie}G^\natural$ of the universal vector extension. Keep the weight sequence and Hodge plane
   $$
   0\longrightarrow\mathscr H=H^{\rm dR}_1(A)\longrightarrow
   \mathscr D\xrightarrow{\tau}\mathcal O_S\longrightarrow0,\qquad
   \mathcal P=\mathrm{Fil}^0\mathscr D=\ker(\mathrm{pr}:\mathscr D\twoheadrightarrow\operatorname{Lie}A).
   $$
   The weights are $-1,0$. The map to the Lie line comes from $G^\natural\to A$. On the kernel of $\tau$ it is the usual Hodge quotient for $A$.
2. Put $R=\prod_{v\in S_f}W(k_v)=\prod_v\mathcal O_{F_v}$ over the closed places of $S$. Use the diagonal base map to $R$, Witt Frobenius $\sigma=(\sigma_v)$, and $\pi=(p_v)$, with $p_v$ the rational prime below $v$. Write $\mathscr D_R$ for the pullback. Keep the isomorphism
   $$
   \boxed{\quad
   \Phi:\sigma^*(\mathcal P_R+\pi\mathscr D_R)
      \ \overset{\sim}{\longrightarrow}\ \mathscr D_R .
   \quad} \tag{1}
   $$
   At $v$ it is the restriction of the homological Ogus Frobenius $F_v$. Its action on the weight-zero quotient after inverting $\pi$ is $\sigma$. The inclusion of its source lattice into $\sigma^*\mathscr D_R$ has cokernel $\sigma^*(\operatorname{Lie}A_R/\pi)$. There is one lost residue direction at each place.
3. Keep the integral Betti lattice with its comparison at each complex embedding. Equivalently for reading the mark over a **fixed** curve, we describe below how to supplement a local logarithm by one finite Kummer class. These are different reconstruction tests.

Here $R$ is a deliberate choice. The divisor $(\pi)$ is Cartier since $\pi$ is a non-zero-divisor. Inverting it allows a **uniform** bound on denominators in powers of the respective $p_v$. This is different from requiring integrality at almost all places. Frobenius acts on this auxiliary base, and the diagonal map from $\mathcal O_F[1/N]$ need not be Frobenius equivariant. We have specified no endomorphism of the number field lifting all Frobenii. The product of local rings has additional primes besides its coordinate places. Formula (1) defines a map of finite projective modules over the ring itself.

Morphisms are $F$-linear on generic fibers, preserve weights and Hodge filtration, intertwine (1) on a common open after restriction, and respect the Betti lattices under comparison. For marked objects fix the identity on the rank-one quotient. Allowing an integer $r$ there gives an additive category once we allow finite direct sums. We call an object **geometric** when obtained from the construction above, up to isomorphism. The recognition result below is for geometric objects. Membership of an arbitrary diagram in this class is a separate question.

### Why (1) is an isomorphism

**Established inputs.** Use [Andreatta and Barbieri-Viale, §4.1 and Corollary 4.2.1](https://arxiv.org/pdf/math/0302161#page=22) and [Andreatta, Barbieri-Viale and Bertapelle, §§2.3–3.3](https://arxiv.org/pdf/1610.04341#page=12) (ABB). At an unramified good place the crystalline and de Rham lattices agree. In ABB's homological convention $pF_v$ is integral and modulo $p$ comes from Verschiebung on the 1-motive. The inverse of $F_v$ is integral. On $\mathscr H$ the eigenvalues of $F_v^f$ are the reciprocals of the usual Frobenius roots, with $q=p^f=\#k_v$.

**Deduction.** Modulo $p$ the Hodge plane is the vector part of the universal extension, the invariant differentials of the group of the Cartier dual. Verschiebung on the motive acts here by pullback along relative Frobenius on the dual. This pullback is zero in characteristic $p$. Thus $pF_v$ kills the twisted plane modulo $p$, and $F_v$ takes the lattice in (1) into $\mathscr D_v$. Its determinant on the original rank-three lattice has valuation $-1$, since the $f$-fold iterate has determinant $1/q$ and $\sigma_v$ preserves valuations. Restricting the source by one residue dimension adds exactly 1. The integral map now has unit determinant. This proves (1) coordinatewise, hence over $R$ by taking the product of the inverses. In particular
$$
 \{z\in\mathscr D_v:F_v z\in\mathscr D_v\}
    =\mathcal P_v+p\mathscr D_v
$$
in semilinear notation. This recovers only the plane **modulo $p$**. We keep its lift on $S$.

The same proof applies to the weight $-1$ part. In a splitting of the weight sequence with a lift $e\in\mathcal P_v$ of 1, the modification on the first two coordinates is that of the curve. The remaining column is $F_v e-e\in\mathscr H_v$. Changing $e$ by $h$ in the Hodge line of $\mathscr H_v$ changes the column by $(F_v-1)h$. Thus even a specified modification size leaves the extension to be determined.

## The fixed lift

At one good unramified place set $D=\mathscr D_v[1/p]$, $H=\mathscr H_v[1/p]$, $C=F_v^f|_H$ and $a_v=q+1-\#A(k_v)$. For any $e\in D$ above 1 put $b=F_v^f e-e$. Then
$$
 qC^2-a_v C+1=0,\qquad
 s_v=e+\frac{(q-a_v)b+qCb}{q+1-a_v}.
$$
Indeed $(1-C)((q-a_v)+qC)=q+1-a_v$ and this is a positive integer. This gives the unique $F_v^f$-fixed lift. Applying $F_v$ to it gives another such lift above 1, hence $F_v s_v=s_v$. It is independent of $e$. The formula extends compatibly under all unramified extensions since no positive power of an eigenvalue of $C$ is 1. The [Lean file](../../formal/FrobeniusSplit.lean) verifies the underlying splitting and transport identities under explicit linear hypotheses.

**What does the vector mean?** ABB Remark 2.3.2 and [Lemma 3.3.1](https://arxiv.org/pdf/1610.04341#page=15) identify this section with the logarithm of the canonical lift of the lattice generator into $G^\natural$. Projecting by functoriality gives
$$
 \boxed{\quad\mathrm{pr}(s_v)=\log_A(Q).\quad} \tag{2}
$$
This identifies the local quantity in [our connection calculation](../descent/LOCAL-DIRECTION.md) directly from a matrix and a plane. On a fixed curve with moving mark, its differential in the mark is the invariant differential. Composing with the tangent map of the cover gives the direction on the parameter line. This describes motion of the marked point. A Kodaira–Spencer map measuring variation of the curve itself has a different target.

## Two measurements

For a nontorsion $Q$, let $r=\operatorname{ord}(\bar Q)$, $a=v_p(r)$ and normalize $v_p(p)=1$. All valuations in the Lie line use a generator from the smooth model. Then
$$
 \begin{aligned}
 a&=\min\{i\ge0:p^i s_v\in\mathscr D_v\},\\
 k&=\max\{j\ge0:p^a s_v\in\mathcal P_v+p^{j+1}\mathscr D_v\}\\
  &=a+v_p(\log_A Q)-1
    =v_p(\log_A([r]Q))-1 .
 \end{aligned} \tag{3}
$$

**First equality.** The weight-zero projector is $s_v\tau$. Since $\tau$ maps the lattice onto the integer ring, clearing its denominator is equivalent to clearing that of $s_v$. For the special fiber this is the exact denominator in [Mohajer, Example 4.5 and Theorem 4.6](https://arxiv.org/pdf/2603.12407#page=10) (preprint). To see the reason in this case, the extension of $p$-divisible groups is
$$
 0\to \bar A[p^\infty]\to M_{\bar Q}[p^\infty]
   \to\mathbf Q_p/\mathbf Z_p\to0 .
$$
A splitting after multiplication by $p^i$ on the quotient is a compatible system of $p^j$-division points of $[p^i]\bar Q$ over $k_v$. In the finite group $\bar A(k_v)$ such points exist exactly when the $p$-primary part vanishes. Necessity follows by taking arbitrarily large $j$ and sufficiency by inverting $p$ on the prime-to-$p$ group. Integral Dieudonné theory over the perfect residue field identifies these maps with integral maps of the modules. The rational splitting is unique. Rescaling the Frobenius of both source and target by the same $p$ has no effect on commutation. This gives the first equality in the lattice used in (1).

**Second equality.** Project along the plane and apply (2). The factor $r/p^a$ is a unit, and $[r]Q$ lies in the formal kernel, where the logarithm preserves parameter valuation. Thus $k$ is nonnegative. It counts the number of additional powers for which the order stays unchanged. In fact for every $j\ge1$,
$$
 \operatorname{ord}(Q\bmod p^j)=r\,p^{\max(0,j-1-k)} .
$$
A multiple reducing to zero must first be divisible by $r$. After that, multiplication by $u$ adds $v_p(u)$ to the parameter valuation. This proves the formula. For a quotient étale at $p$ with cover ramification index $m$ and unit leading coefficients at its labels, contact occurs precisely at $r\mid n$, with depth
$$
 m(1+k+v_p(n/r)).
$$
The quotient preserves formal parameters up to a unit. The projection to the parameter line then multiplies the valuation by $m$. Here $m=3$ in the cubic and $m=2$ in the double cover. The denominator gives only the $p$-part of $r$. To know **when** a contact occurs one also needs the prime-to-$p$ order, obtainable from the actual reduction or the exact reconstruction below.

| Input | Prime | $r$ | $a$ | $v_p(\log_A Q)$ | $k$ | First depth |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Cubic, $Q=\phi(P)$ | 181 | 21 | 0 | 2 | 1 | 6 |
| 37.a1, $Q=2P$ | 53 | 53 | 1 | 0 | 0 | 2 |
| $y^2+y=x^3+1271x$, $Q=2(U+nT)$ | 53 | 53 | 1 | $1,\ldots,6$ | $1,\ldots,6$ | $4,\ldots,14$ by twos |

In the last row $U=(0,0)$ and $T=(2,50)-4U$. The [six marks](../../scripts/verify_non_cm.gp) all have the same reduction and zero local 53-division depth. In fact $k$ is unbounded even if we hold any prescribed finite list of Kummer classes fixed. [Proof and distribution](../orbits/NON-CM.md#even-one-fixed-curve-suffices). The first additional layer has a separate [arithmetic Kodaira–Spencer interpretation](../deformation/ARITHMETIC-KS.md) at anomalous generators. Higher layers depend on the mark even with the curve fixed.

## Exact reconstruction at one place

Here is a test independent of complex periods when $A$ is given. Let $L$ be any finite extension of $\mathbf Q_p$, $G=A(L)$, $\Lambda=\log_A G$ and choose $N$ killing $G_{\rm tors}$. We have a canonical isomorphism of groups
$$
 \boxed{\quad G \longrightarrow \Lambda\times_{\Lambda/N\Lambda}G/NG,
 \qquad Q\longmapsto (\log_A Q,[Q]_N).\quad} \tag{4}
$$
An element in the kernel is $Nb$ with $N\log b=0$. As the Lie line is torsion-free, $b$ is torsion and $Nb=0$. For a compatible pair $(x,[c])$, write $x-\log c=N\log b$. Its unique preimage is $c+Nb$. This proves the precise image condition, including the case $p\mid N$. The [Lean proof](../../formal/LocalRecovery.lean) also gives the general injectivity criterion $\ker(\log)\cap NG=0$.

The class $[Q]_N$ is read from the extension $0\to A[N]\to M_Q[N]\to\mathbf Z/N\to0$ on the generic fiber **with its ends identified**. Lifting 1 gives the usual division cocycle, so this follows by Kummer injectivity. At good reduction one may test whether a class lies in the Kummer image by flat cohomology of the good model, even for $p\mid N$ ([Česnavičius, Proposition 2.5](https://arxiv.org/pdf/1301.4724#page=7)). Equation (2) supplies $x$ at good unramified places. Finite data alone and the logarithm alone can each fail.

Take $j=\lfloor e(L/\mathbf Q_p)/(p-1)\rfloor+1$ and $N=[G:A_j(L)]$, using the formal subgroup of parameter valuation at least $j$. This subgroup has no torsion, so this choice works. At good reduction it gives $N=\#A(k_L)\,(\#k_L)^{j-1}$. In particular one good unramified place and $N=\#A(k_L)$ suffice to distinguish all $F$-rational marks on a known $A$. This is exact mathematical determination with an exact logarithm. It makes no finite-precision recovery claim without a height bound.

Over a tower, use (4) to recover the point, then extend or sum its conjugates and encode again. This composes by transitivity of point extension and trace. Mapping a coset to a finer modulus by retaining an arbitrary representative would be ambiguous. [Logarithm lattices](../descent/LOG-LATTICES.md) gives the integral bounds and the ramified case. Formula (4) at a ramified place uses the actual local logarithm. We have not extended the Witt Frobenius of (1) to every ramified integer ring.

## Global recognition and descent

### A condition on the whole vector

We can now describe the geometric extensions of a **fixed** elliptic realization more explicitly. First work without Betti lattices. Take the exact sequence in the definition with graded ends identified, strict for the Hodge filtration, over $F$. Use comparisons at almost all places. Choose $e\in\mathcal P(F)$ above 1, set $H=H_1^{\rm dR}(A/F)$, $V=\mathrm{Fil}^0 H$ and form
$$
 w_v=s_v-e\in H\otimes F_v .
$$
In these coordinates Frobenius is determined by its restriction to $H$ and $F_v e-e=(1-F_v|_H)w_v$. Conversely this formula defines the extension given any tuple. For (1) one must require these columns to be integral at almost all places in the chosen models. Two such tuples give the same framed extension precisely up to changing finitely many places and translating by one diagonal vector of $V(F)$. Indeed every change of the filtered splitting adds such a vector to $e$, and every isomorphism fixing the ends has this form.

Let $A^\natural$ be the universal vector extension of $A$, so $\operatorname{Lie}A^\natural=H$ and its vector kernel has Lie algebra $V$. The following is a criterion for coming from an actual mark, with the ends fixed. It requires
$$
 \boxed{\quad (w_v)_v =
   (\log_{A^\natural}\widetilde Q)_v
   \quad\text{at almost every }v
   \quad\text{for one }\widetilde Q\in A^\natural(F).\quad} \tag{5}
$$
One may absorb a diagonal vector into $\widetilde Q$ by addition in the vector kernel. In the isogeny category allow a common nonzero integer multiple of the tuple on the left. This is a global logarithm condition, potentially difficult to decide. It has more content than a list of separate conditions on the projections to the Lie line.

**Proof.** For a rational $Q$ choose a rational lift $\widetilde Q$ to $A^\natural$. Its fiber is a torsor under a vector group, so this is possible. The [universal extension construction](https://arxiv.org/pdf/math/0302161#page=11) gives the model
$$
 [\mathbf Z\longrightarrow A^\natural\times\mathbf G_a],
 \qquad 1\longmapsto(\widetilde Q,1).
$$
Indeed a vector extension of the marked object consists of an extension of $A$ by a vector group and a lift of $Q$ to it. Universality for $A$ gives the map on $A^\natural$. The difference of the two lifts determines the map on the additional $\mathbf G_a$ uniquely. These data spread out away from finitely many primes. ABB's splitting in this model is $(\log_{A^\natural}\widetilde Q,1)$, proving necessity. Conversely given (5), project $\widetilde Q$ to $A$ and use the same model. The columns then agree by the displayed formula for $F_v e-e$. This proves sufficiency. For integral Betti data one must additionally check agreement with the exponential lattice described below in the same coordinates.

**Failure test.** Even (1) and all the correct projected logarithms need not force (5). Start with $Q=O$ and at infinitely many good places independently choose $w_v$ to be zero or a nonzero integral vector in $V_v$. All project to zero. The columns are integral by (1) on $H$. There are uncountably many choices modulo finite changes and the countable diagonal group, whereas $A^\natural(F)$ is countable. More explicitly, pick zero on one infinite set and nonzero on another. If this came from (5), the projected mark would be torsion by (2). Some nonzero integer multiple of $\widetilde Q$ would then be a rational vector in the additive kernel. Its logarithms would be a single diagonal vector, impossible for this choice. We can even leave the Betti data unchanged and take the shift to be a fixed nonzero $h\in V(F)$ for $p\equiv1\bmod4$ and zero for $p\equiv3\bmod4$. After omitting finitely many primes the local shear $(x,t)\mapsto(x+tw_v,t)$ identifies each individual comparison with the trivial one. This choice persists under all finite extensions and is Galois compatible. Both sets stay infinite, so it never becomes geometric. Thus we need the second curve direction even to test coherence. This is consistent with [Chiarellotto and Mazzari, Remark 3.6](https://arxiv.org/pdf/1912.08091#page=4) on the size of extension groups.

### Which morphisms survive?

By [ABB Theorem 3.3.5](https://arxiv.org/pdf/1610.04341#page=17) the weight-filtered Ogus realization of 1-motives over a number field is fully faithful up to isogeny. In particular the local $s_v$ for a geometric mark come from one $F$-rational Frobenius-compatible section at almost all places **if and only if $Q$ is torsion**. A section comes from a morphism from $[\mathbf Z\to0]$ after clearing denominators, which requires a nonzero integer killing $Q$. Such an integer also gives a section after division. There is no global fixed lift for the point from $3/128$.

To recover integral information, at each embedding $F\hookrightarrow\mathbf C$ keep
$$
 T_{\mathbf Z}M_Q=
 \{(u,n)\in\operatorname{Lie} A(\mathbf C)\times\mathbf Z:
                    \exp_A(u)=nQ\}.
$$
In the splitting just constructed its image in $H_{\mathbf C}\oplus\mathbf C$ consists of $(\tilde u,n)$ with $\exp_{A^\natural}(\tilde u)=n\widetilde Q$. Each $u$ has a unique such lift because exponential on the vector kernel is an isomorphism. This describes the [Betti comparison](https://arxiv.org/pdf/1805.10104#page=83) explicitly. The kernel at $n=0$ projects to the period lattice of $A$. Projecting any lift of 1 and reducing modulo that lattice gives the exact mark, including torsion.

On geometric objects the morphisms in our definition are precisely pairs $(f,r)$ with $f:A\to A'$ an $F$-homomorphism, $r\in\mathbf Z$ and $f(Q)=rQ'$. To see this, first obtain a rational pair by ABB. Integral Betti compatibility makes $r$ integral and forces $df$ to send the full period lattice into the target lattice. Thus the map on complex tori is an actual homomorphism. It is algebraic by projectivity, and defined over $F$ since an integer multiple is defined there and homomorphisms have no additive torsion. Equivalently that multiple kills the corresponding division subgroup and factors through integer multiplication over $F$. Apply the exponential to a Betti lift of 1 to get the exact equation for the marks. The converse is functoriality. An arrow of marked curves with additional labels also has to preserve those labels.

Consequently compatible isomorphisms of geometric diagrams over a finite Galois extension satisfying the descent cocycle give descent of the marked curves and their arrows. Full faithfulness lifts the cocycle, then ordinary effective descent for elliptic curves with origin and rational sections applies. Restricting through an intermediate field agrees with direct restriction. At a common unramified good place the Witt comparison just extends scalars. Removing exceptional places during descent does not prescribe an integral model at the removed places. Equation (4) and [the trace calculation](../descent/LOG-LATTICES.md#extension-and-trace) address points over those fields separately.

## What remains open

* The ring, the elliptic input, and the chosen realizations are our proposal. We have a precise test for this class. Nothing in the [public benchmark statements](../benchmarks/BENCHMARKS.md) determines that choice uniquely.
* Global recognition with the integral Betti comparison determines a mark from exact compatible data. It supplies no small representative of a global arithmetic direction and no bound for its archimedean size. In particular the local Frobenius-fixed vectors need not be diagonal.
* The [discriminant calculation](../division/DIVISION-DISCRIMINANT.md) separates the cost of a global inverse point from the least cost of independent local lifts. Their difference is comparable to the missing height term.
* The [ideal calculation](../ranks/IDEAL-MASS.md) predicts where the **full** contact weight must lie. The missing step is to control the part that vanishes when a prime is counted only once. That step would have independent Diophantine consequences even on a single orbit.
