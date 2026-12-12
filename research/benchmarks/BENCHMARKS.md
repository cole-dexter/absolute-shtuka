# Can the reconstruction solve problems in the release?

**Restricted tests.** We obtain restricted conclusions for Szpiro, torsion, Lang–Silverman and Serre uniformity. Each of these tests can be passed without the marked coordinate. A separate experiment that requires the mark recovers a point up to sign. The global upper bound needed for abc remains open.

The [author's archive](https://alpo.ge/statements_only.tar.gz) supplies statements. It does not tell us which claims need the proposed definition, or provide proofs to compare. We selected the elliptic and height questions with the clearest overlap with our model. This is a targeted test on CM curves and a specific family of non-CM curves. We have tested a subset of the 41 claims. The [three-target comparison](RELEASE-TESTS.md) distinguishes conditional consequences from results we can prove using established mathematics.

**What the announcement adds.** The [eight entries](RELEASE-TESTS.md#reading-the-eight-items) supply a second kind of benchmark. Can a reconstruction reproduce a mathematical step suggested by the author? For the earlier CM derivative estimate we obtain an [exact analogue on integral germs](../jets/STEPANOV-JETS.md) and test how many independent conditions remain in a determinant. Identifying the actual theta sections and producing the global bound are still open.

**Follow-up tests.** The [independent definition](../foundations/RECONSTRUCTION.md) now makes predictions beyond CM. On a [non-CM curve](../orbits/NON-CM.md), the logarithm still predicts contact depths after a denominator correction. At 53 the [pointed Frobenius test](../deformation/NORMAL-FORM.md) distinguishes two lifts with identical answers to the separate order and curve questions. On the CM orbit we can sharpen the total-weight estimate to [one for each annihilator ideal](../ranks/IDEAL-MASS.md). These results give additional ways to falsify the model. The release contains no corresponding local test vector against which to identify it.

## Testing the extra coordinate

On $E_A:y^2+y=x^3+Ax$ with $3\nmid A$ consider the mark $U=(0,0)$. For [a relative density-one set of integer coefficients](../marks/PRIMITIVE-MARK.md), every solution to $[n]X=U$ has [degree exactly $n^2$](../marks/AFFINE-DIVISION.md), even over the compositum of the full torsion field with all CM fields. This gives a sharp **lower** height bound on the divisible hull modulo torsion. With the same torsion action, changing the target to $[n]U$ gives degree one over that compositum.

* On a separate curve $A=-445$ we [tested all 9,585 eligible primes](../marks/AFFINE-TESTS.md) through 100,000. At 201 primes none of division by 2, 3 or 5 was possible for $U$. The limiting density times the sample size is 204.48. Each corresponding multiplied target was divisible everywhere.
* On that same curve, [identical affine images at all levels](../marks/AFFINE-DIVISION.md#can-the-image-determine-the-height) occur at unbounded heights. Recording **which primes** give odd order [distinguishes primitive rational marks up to sign](../marks/ORDER-BITS.md). A reproducible finite search identified one mark out of 32.
* For every prescribed precision at 53, we can also produce [two marked equations agreeing to that precision](../marks/PRIMITIVE-MARK.md#a-counterexample-in-every-disk-we-tested-at-53) such that one has a rational half and the other requires degree four.

These predictions use the integral division realization of the mark, which is classical. We have no public test where Alpöge specifies the answer and only our proposed comparison produces it.

## Results against the actual statements

| Public target | What we can prove or check | What does the work? |
| --- | --- | --- |
| `ArtinHolomorphy.lean` and `DedekindConjecture.lean` | Artin holomorphy and both entire quotient assertions on the [marked CM tower](../spectral/SPECTRAL-TEST.md) and [toric radical towers](../foundations/LOGARITHMIC-MARK.md#two-announced-spectral-conclusions-on-these-covers). | Monomial representations, Hecke's theorem and the permutation representation of a bipartite graph. |
| `ExtendedRiemannHypothesis.lean` | An [equivalent positivity test](../spectral/SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement) and an unconditional [growing finite range](../spectral/CONDUCTOR-MOMENTS.md) as root discriminant grows. | Absolute convergence and orthogonal polynomials. The test at every size remains open. |
| `VojtaConjecture.lean` | [Specialization and conditional implications](RELEASE-TESTS.md), plus an exact [truncated count](../spectral/SPECTRAL-CONTACTS.md) using finite extensions. | Tame inertia and the different. Comparing with the geometric height still requires a global inequality. |
| `SerreUniformityQuestion.lean` | [All four conclusions](NONCM-IMAGE.md) for the family above and all its twists over any degree-$d$ field. For primes $\ell>d$ the image contains $\mathrm{SL}_2(\mathbf F_\ell)$ and is full when unramified in the field. | Irreducibility, Tate inertia, and separation of the prime factors of the linear image. |
| `TorsionConjecture.lean`, lines 68–88 | [Both counts for geometric isogeny classes of rational Serre curves](NONCM-TORSION.md), with sharp growth for each fixed class. Polynomial bounds also hold for their products up to geometric isogeny. | The linear image and orbit sizes over two ground fields. |
| `LangSilvermanConjecture.lean`, lines 352–376 | [All three clauses in dimension one](NONCM-HEIGHT.md) on the twists above assuming $\log\operatorname{rad}\lvert\Delta\rvert\ge(\log\lvert\Delta\rvert)/8$. This holds for a relative density-one set of the allowed $A$. | Baker–Petsche discrepancy at bad primes and comparison of heights. |
| `SzpiroConjecture.lean`, lines 175–193 | [Both arithmetic inequalities for every twist in our cubic family](SZPIRO-TEST.md), all field degrees in the field version. The slope 4 we obtain is sharp in this family. Lean proves the entire separate [computability clause](../../formal/SzpiroConstant.lean). | A change of equation and elementary valuations. The mark can be forgotten. |
| `TorsionConjecture.lean`, lines 68–88 | [Both counts for all elliptic curves with $j=0$](CM-TORSION.md). For rational coefficients there are exactly 3, 12 or 27 torsion points over the field generated by all CM fields. We also check the auxiliary field property. | Commutation with conjugation and CM Frobenius. The mark can again be forgotten. |
| `LangSilvermanConjecture.lean`, lines 351–359 | [Both parts of the height-gap clause](../orbits/HEIGHT-GAP.md) for the same geometric class. A size lower bound for nontorsion points and a rank-dependent count. | Frobenius forces close pairs among conjugates and images. The global inequality is supplied by Baker–Petsche. |
| `SharpMordellConjecture.lean`, lines 88–105 | A simple extension of the one-form norm would [give the wrong mass](#a-test-the-simplest-metric-fails) already in genus two. | The actual integral over sheets distinguishes a product from a pure power. |
| `AbcInequalityRationals.lean`, lines 15–18 and 40 | [An exact reduction of qualitative abc on one orbit](../orbits/DIVISION-DEPTH.md), with one concrete failure of the simplest local rule. No proof of the remaining bound or of the explicit universal statement. | The extra coordinate of the pointed curve detects local division of one fixed point. |

All geometric proofs here are project derivations using established mathematics. They are not machine proofs of the public final theorems. Our [Lean checks](../../formal/README.md) document which smaller statements are formalized. The archive checksum and five definitions used by the computability proof can be checked without executing any downloaded code.

```sh
python3 scripts/verify_public_archive.py /path/to/statements_only.tar.gz
python3 scripts/check_all.py
```

## The best reason to keep the marked coordinate

On $E:Y^2=X^3+576$ take the point $P=(-15/4,183/8)$ coming from $3/128$. At each good prime record two things.

1. **When does the prime first appear?** Reduce the point and find its order modulo the three branch points. Call this $r_p$.
2. **How much weight does it bring?** Ask how many successive divisions of the original $P$ by $p$ are possible in $E(\mathbf Q_p)$. Call this $k_p$. The prime arrives with normalized weight $(1+k_p)\log p$.

We can prove the leading size and distribution of the full weight entering at every large $n$. To prove qualitative abc just on this orbit, the missing estimate is exactly
$$
 \sum_{r_p=n} k_p\log p=o(n^2).
$$
Thus a local question about divisibility of **one fixed rational point** controls a global height question about **all its multiples**. It is a reason to care about the marked extension that the first two tests could not supply.

At $p=181$ we found $r_p=21$ and $k_p=1$. This was the only positive $k_p$ among all 78,496 good primes up to one million. The computation gives no bound on unseen primes. [Proof, search and limiting shares](../orbits/DIVISION-DEPTH.md)

## What finite division data forget

Even keeping the extension at many levels does not fix the height. Fix any finite list of division levels and let $M$ be a common multiple. On the same curve take all points $P_j=[1+Mj]P$. At each chosen level $N$ the two marked Galois extensions are isomorphic with the **identity on both ends**. In the [explicit pair presentation](../deformation/MARKED-EXTENSION.md#three-coordinates-in-arithmetic), from the extension for $P$ to the one for $P_j$ use
$$
 (Q,a)\longmapsto(Q+[aMj/N]P,a).
$$
It respects the defining relation, sends $(P,N)$ to $(P_j,N)$ and has the inverse with a minus sign. The maps commute with the division transitions for every $N\mid M$. Globally the two 1-motives are also isogenous via multiplication by $1+Mj$ on the elliptic curve and the identity on the mark's copy of $\mathbf Z$.

Meanwhile $\hat h(P_j)=(1+Mj)^2\hat h(P)$. We can even force $P_j$ arbitrarily close to $P$ at any specified finite collection of places including infinity. In the compact product of the corresponding local groups, some unbounded sequence of positive multiples of $MP$ tends to zero, by taking differences along a convergent subsequence. The fractions can therefore be kept in $(0,1)$ with any fixed finite precision at those places. Their projective heights still diverge.

So a fixed collection of division levels, possibly supplemented by finitely many finite-precision observations, cannot give an upper bound on the absolute height from those data alone. The set of contact primes is free to change here. This argument in no way contradicts abc.

## A test the simplest metric fails

The archive's `HasUnitMass` integrates the $2/m$ power of a coefficient of an $m$-form over the coordinate plane, summing over sheets. A candidate extension of a Hodge norm should be tested on a product of *different* forms.

On the smooth projective genus-two curve $y^2=x^5-x$ take $\omega=dx/y$ and $\eta=x\omega$. The automorphism $(x,y)\mapsto(1/x,iy/x^3)$ exchanges them up to complex units, so their squared $L^2$ masses agree. The degree-two mass of $\omega\eta$ is strictly smaller than the geometric mean of the two masses by strict Cauchy–Schwarz, since $|x|$ is nonconstant. Also $\omega\eta$ cannot be a pure square of a holomorphic differential, since $(a+bx)^2=x$ is impossible.

For Lebesgue area $dA$ the masses of $\omega^2,\omega\eta,\eta^2$ are respectively
$$
 I_k=2\int_{\mathbf C}\frac{|x|^k}{|x^5-x|}\,dA_x,\qquad k=0,1,2 .
$$
The factor two counts the sheets. Substitution $t=x^4$ gives half the integral of $|t|^{2a-2}|1-t|^{-1}$ with $a=(k+1)/8$. The complex beta integral yields
$$
 I_k=\frac{\pi}{2}\frac{\Gamma(a)\Gamma(1/2-a)}{\Gamma(1-a)\Gamma(1/2+a)} .
$$
Equivalently insert the gamma integrals for the two inverse powers of squared distances, integrate the resulting planar Gaussian, and use the sum and ratio of the two gamma variables to separate the ordinary gamma and beta integrals. Numerically $I_0=I_2\approx17.94635$, $I_1\approx13.75037$. Dividing each quadratic differential by 15 would put the mixed product below unit mass and the two pure powers above it. Thus even the yes/no normalization can disagree with a product-of-norms rule. This is an archimedean test. We have made no finite-place integrality or Mordell claim for these forms.

## Further tests of the height mechanism

The [discriminant comparison](../division/DIVISION-DISCRIMINANT.md) makes the cost of replacing separate local lifts by one global inverse point precise. Its upper bound would settle the qualitative question on this one orbit if the difference were $o(n^2)$. We obtain an [average bound](../orbits/AVERAGE-DEPTH.md) for a different family and a [proposed bound below a prime cutoff](../orbits/DEPTH-BOUNDS.md). In an independent [q-integer construction](../jets/JET-LIMIT.md), allowing arbitrary triple-dependent operators gives an exact reformulation of abc. Restricting the Taylor order obstructs the required inequality even for easy triples.

## What would count as stronger evidence?

The large-image and height tests now extend beyond $j=0$. They show that the candidate contains useful classical data. An independent bound on **total** excess at one residue rank would be much more discriminating. It must handle arbitrarily large primes without assuming a consequence of abc. The [density calculation](../marks/AFFINE-TESTS.md) fixes the division prime $p$ and varies the reduction prime $q\ne p$. The required sum concerns division at the reduction prime itself, weighted by depth. Our experiments leave that distinction unresolved.

[Public record and limitations](../RESEARCH.md#what-is-public) · [Model on the parameter stack](../foundations/ORBIFOLD.md) · [The marked extension](../deformation/MARKED-EXTENSION.md)
