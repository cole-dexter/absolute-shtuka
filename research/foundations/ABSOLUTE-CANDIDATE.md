# From finite comparisons to one global mark

**A finite description of the special fibres.** For good elliptic reduction at $p\ge5$, [one homomorphism at each order](../jets/JET-PUSHOUT.md) gives an equivalent description of the reduced jet extension. Keep $E_0$, its Verschiebung $V_E$, a differential frame and $\chi_m:\ker V_E^m\to W[m]$ into the length-$m$ additive Witt group. This is the obstruction to lifting a Frobenius preimage as a torsion point, measured in the vertical Witt coordinates. Divide the product $E_0\times W[m]$ by the graph of $-\chi_m$. Truncation acts by $V_E$ on the first factor and drops the last Witt digit on the second. One must retain the map on finite group schemes, even at primes where all its geometric point values are zero. This describes the special fibres, leaving the global assembly and height comparison open.

**Which part of the first jet should we keep?** Our [cubic calculation](../heights/CUBIC-TORSOR.md) suggests retaining the whole space of lifts with its translations. Using ordinary $p$-typical jets at every good prime, the first global function varying along the lifts can have degree one or $p$. At inert primes it has degree $p$ and a level projects by Frobenius. At split primes the degree-one displacement gives a section at each level. The same [rational elliptic operator](../heights/CUBIC-TORSOR.md#the-same-rational-operator-reads-both-kinds-of-prime) detects this difference. Agreement of numerical digits over the prime field would miss it. This supports the local part of our proposal.

**First jet and global comparison.** The [two-slot construction](../heights/CUBIC-JETS.md#return-to-the-original-elliptic-curve) now identifies the first elliptic displacement inside a family of simultaneous polynomial identities. Removing its variation would violate the degree bound. The [resulting integral matrices](../heights/SQUARE-PROBES.md) give the fixed-orbit bound conditional on OpenAI’s finite obstruction. We still lack an intrinsic proof of that obstruction.

**December 12 extension.** For the marked cubic we can now put two [compatible lattices](../jets/CONTACT-ATLAS.md#what-is-being-compared) on its logarithmic cotangent line. Their difference measures the height problem up to lower-order terms. The global bound follows conditionally from external abc. The candidate still needs its own global comparison.

**Which data are visible to the announced statements?** In the [logarithmic version](LOGARITHMIC-MARK.md) applied to $t(P)$, the toric 1-motive keeps the compatible roots of $t(P)$ and $1-t(P)$. Its inertia column and its connection on the geometric line produce the two inputs to abc. Its Euler product has a finite correction carrying the radical. This is an extra comparison on the quotient of the elliptic curve. It does not identify the toric and elliptic 1-motives. [Exact tests against the release](../benchmarks/RELEASE-TESTS.md)

**Independent definition for a restricted problem.** Our input no longer contains a marked point. We give an arithmetic object with local Frobenius comparisons at good primes, including ramified ones, and a sharp test for when it describes one global section. This neither defines a general shtuka over $\operatorname{Spec}\mathbf Z$ nor identifies Alpöge's unpublished object.

For $E:Y^2=X^3+576$ let $H=(12,48)$. The mark above $3/128$ is $P=2H$. Imagine using $2H$ in the division data at 2 and zero in the division data at every odd prime. These data make sense over the **same global integer ring** at every finite level. At each place they even come from a genuine local point. They commute with field extension. Yet no rational point produces them. A real norm of a shortest representative detects exactly this failure.

**A smaller definition.** One can begin with [only the generic Galois action](../marks/REDUCTION-HEIGHT.md#a-definition-from-the-generic-action-alone). In particular the global condition can be stated without knowing the group of rational points. The proof that this recovers the integral models uses Chebotarev, Serre's homotheties and a determinant estimate. We first give the integral version and its independent lattice proof.

Our inputs are standard [flat Kummer theory](https://arxiv.org/pdf/1301.4724#page=7), the Mordell–Weil theorem, the canonical height and prismatic Dieudonné theory. The assembly and recognition test are our proposal. The norm bound used for recognition does **not** bound the radical of a triple.

**A local comparison from a different starting point.** For the cubic example the Taylor coefficients of a [fixed rank-three connection](../coefficients/ODD-DIGIT.md) recover the [Frobenius scalar and full elliptic logarithm](../coefficients/RAW-COEFFICIENTS.md#the-entire-logarithm-from-the-connection) at every good prime. This gives the local marked $p$-extension class in the given elliptic frame. Even all these logarithms leave [an explicit ambiguity](../coefficients/RAW-COEFFICIENTS.md#which-object-does-this-recover) in the global tower. The differential connection and the rank-three Galois representation are distinct objects. We have a numerical comparison of their local invariants and no equivalence of categories relating these two descriptions.

## A candidate comparison for any rational elliptic curve

Here is our current definition of the **comparison part** at good primes $p\ge5$, including curves without complex multiplication. Take the arithmetic jets of the elliptic model over $\mathbf Z_{(p)}$ and the constant jets of the recognized mark. At each order $r+1$ choose the origin-preserving map from order one whose composite with $r$ Witt Frobenius shifts is multiplication by the least possible positive integer. Keep the flat closure of its image, the two transition maps and the incidence of the mark after reduction.

The [classification and kernel calculation](../jets/JET-TRANSFER.md) prove that this specifies unique maps with multiplier $p^r$. The smooth closure has a geometric component group detecting the ordinary deformation depth. The mark gives a separate contact test. Simultaneous order-two comparisons recover the radical as a least multiplier. The [field comparison](../jets/JET-TRANSFER.md#the-comparison-through-intermediate-fields) commutes in towers, although the native kernel loses smoothness at supersingular places of absolute local degree greater than one. These are consequences, so the definition does not assume the radical, the deformation parameter or the missing inequality. This proposal covers the good elliptic comparison only. It does not specify the required global geometry for arbitrary varieties or a spectral proof.

## A proposed definition in the cubic example

Here is the most concrete version we can now give for the orbit in this project. It combines the generic extension below with a specified arithmetic base in this example. **This assembly is a proposal.** Its ingredients can be checked separately. It is not a definition attributed to Alpöge.

**A shorter specification of the integral part.** For this curve we can replace the choice of Frobenius lifts and the construction of the mark model in steps 7–8 by [one diagram](../jets/JET-RIGIDITY.md). Take the least field admitting pointed sections of the initial projections of all relative arithmetic jets at good unramified places. It is $\mathbf Q(\zeta_3)$. At every finite level take the equalizer of truncation and Witt Frobenius in each direction. On that locus compare its inclusion with the unique origin-preserving section applied to its initial point. Use conjugation-stable levels for descent. The [local splitting](../jets/WITT-COMPARISON.md) computes the comparison, including the first arithmetic Kodaira–Spencer torsor and all subsequent displacements. The [rational operator](../jets/JET-OPERATORS.md) combines several directions at once. This construction still uses a choice of jet theory and the recognized mark. The tower and metric tests below state additional properties and limitations.

1. **Base.** Use the projective line with the three labelled sections $0,1,\infty$ and the cyclic cubic cover, away from 2 and 3. Give the projective line over the Eisenstein integers the commuting residue-cardinality Frobenius lifts of [the CM construction](FROBENIUS.md). Equivalently, within this family, require the maps at the corresponding completions to satisfy all the [rational coefficient congruences](../descent/COEFFICIENT-DESCENT.md). These determine each map and even its boundary values. The equivalence here uses existence of the CM family and injectivity of the chosen completion. Removing the labels only gives a correspondence in general.
2. **Mark.** Use the generic extension with the global recognition condition below on $E:Y^2=X^3+576$. Denote its recovered section by $Q$ and require the projection $t(Q)=(1-Y(Q)/24)/2$ to avoid the three labels in characteristic zero. This selects the [pointed cubic cover](POINTED.md). For $Q=P$ one can specify the same section among rational points by the [Taylor logarithm and one reduction at 5](../coefficients/RAW-COEFFICIENTS.md#which-object-does-this-recover). Agreement with the local logarithms alone would give a larger class of objects.
3. **Comparisons.** Retain the integral division extensions of the section. On the good interior use the unique lift taking the pointed cover at $t$ to that at $F_p(t)$. Its divided differential is determined by [the coefficient rule](../descent/COEFFICIENT-DESCENT.md#base-change-and-a-divided-comparison). At contacts compare the log lattices by $p^{-1}d_{\log}F_p$, taking the [eventual cost](DIAGONAL-FROBENIUS.md#field-extension-and-intermediate-fields) after ramified base change. For this last operation we retain a number at each place. We have no gluing theorem that would turn these numbers into a global differential on an arithmetic base.

4. **Trace through intermediate levels.** On the integral division fibers of $P$ take the original order and its normalization. For $N\mid M$ divide the trace to level $N$ by $M/N$, the multiplier on the invariant differential. [The least denominators](../division/DIVISION-ORDER.md#intermediate-fields-keep-the-whole-exponent) multiply exactly in towers. [Wild inertia acting on the fiber over 1](../descent/WILD-MARK.md) recovers their prime exponents from the generic extension and gives a sharp bound for the change under restriction to a ramified field. On this CM curve every torsion field preserves the wild inertia reading of the rational mark. A [cyclic step between larger fields](../division/CYCLIC-JUMP.md) can increase the total by order $n^2$ while contributing arbitrarily little to the logarithmic root discriminant. This gives a concrete failure of a proposed way to bound the cost after changing the base.

5. **Filtered comparison after changing the base.** At a good prime keep the ramification filtration on the sets of lifts of 1 in the marked extension. Count the distinct nonempty proper sets fixed by successive groups at level $p^j$. For the rational mark $P$ and its nonzero multiples, the [eventual count](../descent/FILTERED-MARK.md) gives the original extra depth over **every** finite local extension. At finite precision $q$, take $j=q+1+v_p(e)$ and truncate the count at $q$, with $e$ the absolute ramification index. This recovers the original truncated depth even in the cyclic example in step 4. It gives a way to specify the comparison using the restricted action and the filtration on the chosen base. There is no claim of effective descent of arbitrary objects.

6. **Infinitesimal neighborhoods of the mark.** At a good prime let $b$ be the length of the connected kernel of $[p]$ in the special fiber. At each finite order adjoin $f^b/p$ for every function vanishing on the section, repeating until closed. The [dual lattice](../jets/STEPANOV-JETS.md#a-definition-without-choosing-derivative-rows) gives the largest integral diagonal rescaling of the invariant derivatives that respects arbitrary changes of local frame. Its image modulo $p$ recovers the distributions on that connected kernel. This is our proposed way to attach multiplicity to the model. It is forced once we impose those normalization requirements. The new conormal classes at each finite order are torsion, leaving the variation along the arithmetic base unexplained.

7. **An integral model for the marks.** In this version use the length $b_p$ in step 6 to specify the unramified test ring of residue size $b_p$. Starting with the plane cubic over $R=\mathbf Z[1/6]$, take the Proj of the [graded ring of rational sections with integral values](GRADED-MODEL.md). Keep its degree filtration. We derive explicit equations for it and identify it with the inverse limit of the [successive modifications](../jets/ARITHMETIC-MODIFICATION.md). Its sections over $\mathcal O_L[1/6]$ are precisely $E(L\cap\mathbf Q(\zeta_3))$. This step selects marks descending to the CM field. For a general mark in a larger field it is a test, not an assertion that the mark passes. The [arithmetic line](../jets/ARITHMETIC-DIGITS.md) explains the choice by recovering the infinitesimal lattice in step 6 as leading terms. Other models have the same leading terms. We have imposed the extra condition on values.

8. **Frobenius changes levels.** Keep both the original curve and the inverse system of modifications. At the specified completion the original curve carries its CM lift $\psi$ of $b_p$-power Frobenius. For $h\ge1$ use the [unique étale comparison](../jets/FROBENIUS-SHIFT.md#the-shifted-map) from modified level $h$ to $h+1$ over the unramified base. Requiring $\psi$ to lift Frobenius on a single modified level would be inconsistent. The number of levels gained on the native models after ramification agrees with the torsion length in the deformation of step 7. This is a compatibility test for the model, without a global norm estimate.

9. **A global test.** Equip sections with the [coefficient norm](../heights/GLOBAL-SECTIONS.md#small-size-forces-simultaneous-multiplicity) in the chosen plane coordinates. Use the four evaluation rows at the boundary and $[n]P$ to measure the finite discrepancy. The [integer in each degree](GRADED-MODEL.md#extracting-first-ranks-and-repeated-factors) has a gcd with the degree that isolates exactly the repeated contacts. Summing their logarithms gives the discrepancy at first rank $n$. A small section vanishes to high order at fixed marks. A [lower bound on the norm](../heights/GLOBAL-SECTIONS.md#a-lower-limit-on-the-degree-for-this-method) rules out improvement by the direct coefficient estimate at polynomial degree. We cannot yet bound that sum at the moving mark.

Only the marked elliptic extension in this description varies independently once the base and coordinates are fixed. The comparison data follow from the stated choices, including the condition on values and the archimedean norm. In particular we have **not** imposed the desired height bound as an axiom. For a concrete test, pass from $P$ to $[n]P$ by multiplying the extension class by $n$. Compare the normalized differential of multiplication with the one supplied by Frobenius at each prime. The [resulting discrepancy](DIAGONAL-FROBENIUS.md#a-comparison-of-two-differential-norms-on-the-fixed-orbit) is subquadratic exactly if the global conjugacy cost is. This last estimate is unproved. A construction of the common base in [Scholze's sense](../RESEARCH.md#what-is-public), and of its arithmetic Kodaira–Spencer class, would require additional mathematics.

## A compact version of the candidate

Here is a formulation using just a curve over a number field and a representation. Write $\widehat T A=\prod_\ell T_\ell A$ for the Tate module containing all primes. Take an elliptic curve $A/F$ and a continuous action on an extension of free $\widehat{\mathbf Z}$-modules
$$
          0\to\widehat T A\to\mathbb T\to\widehat{\mathbf Z}\to0 .
$$
Use the natural action on the left and the trivial action on the right. Require the $\ell$-part to be unramified at every good place away from $\ell$ on a common good open. Relative to a choice of lift of 1 the matrix at $g$ is
$$
                  \begin{pmatrix}\rho_A(g)&z(g)\\0&1\end{pmatrix}.
$$
At good $v$ where the residue characteristic does not divide $\#A(k_v)$, reduce the Frobenius column modulo $\rho_A(\operatorname{Frob}_v)-1$ on the prime-to-characteristic factors. This removes the choice of lift and gives a point $R_v\in A(k_v)$. Order these places by norm. In any projective embedding, write $b_j$ for the least absolute logarithmic height of an **ambient** $F$-rational projective point with the first $j$ specified reductions. Ignore finitely many places where the embedding fails to extend. Our condition is
$$
   \boxed{\qquad
      \limsup_{j\to\infty}
       \frac{[F:\mathbf Q]\,b_j}{\sum_{i=1}^j\log\#k_{v_i}}<\frac23 .
          \qquad}
$$
A morphism preserves the sequence, with a curve homomorphism on the kernel and an integer on the quotient. The [proof from Frobenius readings](../marks/REDUCTION-HEIGHT.md#if-every-reduction-must-match) shows that the condition is equivalent to bounded $b_j$, independent of the embedding. It recovers the integral version below, including its morphisms. This version uses **exact agreement** at each of the first $j$ places. The version allowing errors below uses a different condition.

The restriction to extensions with the prescribed elliptic kernel is substantial. The equivalence with marked elliptic curves tells us precisely what information the proposed objects carry. It leaves open how to obtain the arithmetic base envisaged in [the public discussion](FROBENIUS-FLOW.md).

## Definition without a distinguished rational section

Fix an elliptic scheme $A/S$ on a good open $S\subset\operatorname{Spec}\mathcal O_F$ over a number field $F$. Include ramified good places. By properness $A(S)=A(F)$.

1. **Integral data.** For every prime $\ell$ take an extension of $\ell$-divisible groups over $S$, with specified ends,
   $$
        0\longrightarrow A[\ell^\infty]\longrightarrow G_\ell
        \longrightarrow \mathbf Q_\ell/\mathbf Z_\ell\longrightarrow0. \tag{1}
   $$
   Equivalently keep its compatible finite flat levels with the divisibility transition maps. Away from $\ell$ its Tate module is a rank-three integral étale local system.
2. **Frobenius and modification.** At $v$ of residue characteristic $p$ take the [prismatic comparison](PRISMATIC-BASE.md) over the integers of $F_v$, with its identification with the one attached to $G_p$. Its effective contravariant version has a map $\varphi^*M\to M$ invertible away from the prism ideal, with cokernel killed by that ideal. In the homological convention at good unramified $p\ge5$ we recover the [rank-three plane modification](RECONSTRUCTION.md#definition) for geometric marks. For $\ell\ne p$ keep the residue Frobenius. These come from the **same global groups**, with no arbitrary local shears to glue.
3. **Global condition.** Require the infimum of the heights of lines in the [modified projective lattices](../marks/REDUCTION-HEIGHT.md#a-modification-on-the-fixed-arithmetic-base) to grow sublinearly in the log weight of the primes. Equivalently use the strict separation test (3) below, with its rank-zero convention. We call the system before this test a trial object.

An arrow specifies a homomorphism $f:A\to A'$ of elliptic schemes and an integer $r$, with maps of the extensions inducing $f$ on the kernels and $r$ on the quotients, and their induced comparisons. Set $r=1$ for pointed morphisms. To keep boundary labels take a diagram with the covering isogeny and labeled kernel as in [the original proposal](RECONSTRUCTION.md#definition). The underlying elliptic scheme is given. We do not claim recognition for arbitrary rank-two motives.

## The real condition

Put $\Gamma=A(F)$ and $\Lambda=\Gamma/\Gamma_{\rm tors}$ with Euclidean length $\|U\|=\sqrt{\hat h_A(U)}$ from the canonical height. In positive rank put $\lambda=\min_{0\ne u\in\Lambda}\|u\|$. A common scaling has no effect. For $m=\prod\ell^{a_\ell}$ take the product of $G_\ell[\ell^{a_\ell}]$ over primes dividing $m$. Identify the quotient with $\mathbf Z/m$ by sending $1$ to the tuple of $1/\ell^{a_\ell}$, and the kernel with $A[m]$ by the isomorphism $T\mapsto([m/\ell^{a_\ell}]T)_\ell$ from $A[m]$ to the product. Let $c_m\in H^1_{\rm fppf}(S,A[m])$ be the class of the fiber over 1. Define
$$
 d_m=\min\{\|U\|:U\in\Gamma,\ \delta_m U=c_m\},\qquad \min\varnothing=+\infty, \tag{2}
$$
where $\delta_m$ is flat Kummer. Each finite test may use a different $U$. The minimum, when finite, is attained by discreteness. The proposed **global condition** in positive rank is
$$
                  \boxed{\quad\limsup_{m\to\infty}d_m/m < \lambda/2.\quad} \tag{3}
$$
In rank zero require $d_m<\infty$ for all $m$. This uses the actual Mordell–Weil lattice and its real metric. It is an exact characterization, with no assertion that this lattice or the infinite test is easy to compute.

**Recognition theorem.** The objects satisfying the definition are precisely the systems of the marked 1-motives $[\mathbf Z\xrightarrow{1\mapsto Q}A]$ for unique $Q\in A(F)$, up to unique isomorphism fixing the ends. Arrows are precisely the pairs $(f,r)$ with $f(Q)=rQ'$. The threshold is sharp in every positive rank. A nongeometric system can attain the boundary in (3).

### What finite levels determine

An extension of the constant $\mathbf Z/m$ by $A[m]$ in sheaves of $\mathbf Z/m$-modules is classified by its torsor above 1. Indeed after choosing a section above 1 flat locally, the extension splits uniquely with that section. Changes of section are exactly translations by $A[m]$. Conversely the resulting descent data are effective on finite locally free group schemes. For $U\in A(S)$ the torsor of solutions of $[m]X=U$ realizes $\delta_m U$. The indicated kernel projection in (2) gives these torsors from the $\ell$-power division towers. For $m\mid m'$ drop the new primary factors and multiply by $\ell^{v_\ell(m')-v_\ell(m)}$ on retained factors. This takes quotient generator to generator and induces $[m'/m]$ under the kernel identifications.

By Kummer exactness the preimage in (2), if nonempty, is a single coset of $m\Gamma$. If one level fails, all its multiples fail. If they all succeed, the cosets give one element
$$
                 x\in\widehat\Gamma=\varprojlim_m\Gamma/m\Gamma. \tag{4}
$$

Conversely any such element gives systems (1). Choose representatives $U_j$ at $\ell^j$ and $V_j$ with $U_{j+1}-U_j=[\ell^j]V_j$. At level $j$ the division extension consists locally of pairs $(a,X)$ with $[\ell^j]X=aU_j$, modulo $(a,X)\sim(a+\ell^j,X+U_j)$. Identify this extension with the one for $U_{j+1}$ at the same level by $(a,X)\mapsto(a,X+aV_j)$, then include into level $j+1$ by $(a,X')\mapsto(\ell a,X')$. This identifies the smaller group with the indicated torsion subgroup. Surjectivity of multiplication by $\ell$ between successive levels holds flat locally by division on the curve.

Equal finite classes suffice for an isomorphism of towers. The nonempty finite sets of isomorphisms fixing the ends, with restriction as transition maps, have a nonempty inverse limit by compactness. Their ambiguity in the limit is $\varprojlim_j A(S)[\ell^j]=0$ under multiplication by $\ell$, by finiteness of torsion. This also shows independence of choices in constructing (1). No conjecture on Tate–Shafarevich groups is required. If the class of a torsor fails the Kummer test, it is excluded explicitly.

### Why one half is the sharp threshold

For a geometric system $d_m\le\|Q\|$ for every $m$. For the converse, assume (3) and work first with the image of (4) in the completion of the free lattice. Choose representatives $u_m\in\Lambda$ of minimum length. For $m\mid m'$ they satisfy $u_{m'}-u_m\in m\Lambda$. Fix $0<r<\lambda/2$ with $\|u_m\|\le rm$ for every $m\ge m_0$.

**One third would be easy.** If $\|u_t\|<\lambda t/3$ and $\|u_{2t}\|<2\lambda t/3$, their difference has length below $\lambda t$ and lies in $t\Lambda$. Thus $u_t=u_{2t}$. We will force this smaller bound on all sufficiently large multiples of one fixed integer.

**Short differences.** In the closed radius-$r$ ball of $\Lambda\otimes\mathbf R$, any $J+1$ points include two at distance $<\lambda-2r$ for a fixed $J\ge1$, by compactness. Put $D=J!$. For $t$ sufficiently large and divisible by $(2D)!$, set $m=Dt$. Form
$$
          x_0=0,\qquad x_i=\frac{u_{m/i}}{m/i}\quad(1\le i\le2D).
$$
All these points lie in the ball since $m/i\ge t/2$. We have $x_i\equiv i x_1\bmod\Lambda$ by compatibility. Choose $0\le a<b\le J$ with $v=x_b-x_a$ of length $<\lambda-2r$ and put $j=b-a$. Each successive difference $x_{hj}-x_{(h-1)j}$ for $hj\le2D$ is congruent to $v$ and has length at most $2r$. Its difference from $v$ is a lattice vector of length $<\lambda$, hence zero. Since $j\mid D$ this gives $x_{2D}=2x_D$. Consequently
$$
                \|u_t\|/t=\|x_D\|\le r/2<\lambda/3.
$$

**Descent to every modulus.** For each such $t$, $u_{2^a t}=u_t$ for all $a\ge0$. If $t'$ is a multiple of $t$, then $u_{t'}-u_t=u_{2^a t'}-u_{2^a t}\in2^a t\Lambda$ for all $a$, so $u_{t'}=u_t$. Compare through a common multiple. These $t$ are cofinal under divisibility, so a single lattice vector represents the free part at every level. Finally the torsion subgroup is finite and its own profinite completion. Subtract a lift of the common free vector, then add the unique torsion correction. This works directly in rank zero as well. Uniqueness follows from $\bigcap_m m\Gamma=0$. The [Lean calculation](../../formal/MarkThreshold.lean) checks the stabilization argument with the indicated length and divisibility hypotheses.

**Sharpness.** In any positive rank take a shortest vector, necessarily primitive, lift it to $H$, and take the coefficient $2$ at 2 and $0$ at every odd prime in (4). An integer vanishing at all odd primes in their completions would be zero, inconsistent with the 2-component. Yet centered coefficients modulo $m$ give $d_m/m\le\lambda/2$. Equality holds at every $m=4b$ for odd $b$. The coefficient $2b$ is 2 modulo 4 and 0 modulo $b$, so the class is represented by $m/2$ times the shortest vector. Any other free representative differs by a vector of length at least $m\lambda$. The triangle inequality gives the matching lower bound, in every rank. The true $2H$ instead has $d_m/(m\lambda)=2/m$ for $m\ge4$. This example applies literally to [the curve of the orbit](../marks/RANK-CERTIFICATES.md#checking-the-generator). Testing only prime powers would miss the disagreement because the normalized readings on those tend to zero in both examples.

## Morphisms and descent

A map inducing $(f,r)$ forces $\delta_m(fQ)=\delta_m(rQ')$ for every $m$, by pushout and pullback of torsors. Hence $fQ=rQ'$ by separation of the finitely generated group. Conversely $(a,X)\mapsto(ra,fX)$ gives the required maps. The difference of two such maps factors from the quotient into the target kernel and vanishes on the tower by the inverse-limit argument above. This proves the arrow assertion.

The recognized systems therefore descend with **pointed** isomorphisms ($r=1$) along finite Galois extensions by ordinary descent of elliptic curves with section, taking a common good open. The quotient condition matters. Even for $Q=0$ a quadratic cocycle with $(f,r)=(\mathrm{id},-1)$ on the nonidentity element would descend the quotient with the sign character, outside our definition. For a fixed $A/F$ even a **trial** system that becomes geometric after such an extension was already geometric over $F$. Indeed uniqueness makes the recovered point invariant. The unique isomorphism upstairs fixing the ends descends. At a ramified overlap one can first descend on generic fibers, then extend equality of the finite flat torsor classes over $S$. This last step follows because a torsor under a finite flat group that has a generic section has a section on the normal integral base, by finiteness and normality. All identifications respect intermediate fields by uniqueness. One need not assume that the shortest representatives over different fields are equal.

## Why the local test cannot suffice

Let $R$ be the integers of any finite extension $L/\mathbf Q_p$ with good reduction, or a finite residue field. For every $\ell$ there is a natural identification of extension classes with fixed ends
$$
 \operatorname{Ext}^1_{\ell\text{-div}/R}
     (\mathbf Q_\ell/\mathbf Z_\ell,A[\ell^\infty])
     \simeq\varprojlim_j A(R)/\ell^j A(R).
$$
In fact $H^1_{\rm fppf}(R,A)=0$ by Lang's theorem on the special fiber and smooth Hensel lifting of a torsor. Kummer therefore realizes every finite class. The finite-level classification, compatible construction and uniqueness arguments above apply because $A(R)$ has finite torsion. Taking the product over all $\ell$ gives **exactly $A(R)$**. Indeed it is finite over a finite field and in the local case has an open finite-index subgroup isomorphic by the logarithm to $\mathbf Z_p^{[L:\mathbf Q_p]}$. These identifications commute with base change and with the sum of conjugates for points. In particular even at wildly ramified good places the trial object determines an actual local mark. The example above shows why that conclusion at every place does not suffice.

At an unramified place with $p\ge5$ one can calculate the $p$-part [entirely with the plane and Frobenius](../deformation/LOCAL-EXTENSIONS.md). The other primary factors give the prime-to-$p$ part of the reduced mark. Passing to rational isocrystals or forgetting which integral extension was used can lose this information.

## Scope of the reconstruction

On recognized objects the old [de Rham and Betti comparisons](RECONSTRUCTION.md) can be built from the recovered mark. The trial input above does not include a preassigned family of global de Rham splittings. If those are prescribed, they must still match the recovered object, including [the full vector condition](RECONSTRUCTION.md#a-condition-on-the-whole-vector). The local comparisons do not determine such splittings up to a single diagonal shear.

The test (3) uses the height of candidate lifts of finite division data. The equivalent projective test can distinguish [a mixed system from zero even when their reductions agree at 80% of primes](../marks/MIXED-DENSITY.md). Once a mark exists its length alone bounds (2). In particular it gives no estimate on the sum of excess depths of its multiples. We still lack a global geometry with arithmetic differentials and the corresponding analytic bound. See [the flow test](FROBENIUS-FLOW.md) for what periodic comparisons can recover.
