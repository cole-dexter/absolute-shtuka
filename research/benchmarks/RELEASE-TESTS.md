# What would the announced inequalities actually force?

**Reading the statements, then deriving consequences.** The source is [Alpöge's statements archive](https://alpo.ge/statements_only.tar.gz), with [audit instructions](BENCHMARKS.md#results-against-the-actual-statements). These are implications and tests. None of the three unproved final statements is assumed in the unconditional results. The order of the announcement does not establish a mathematical dependence.

## Reading the eight items

The [December 7 post](https://x.com/__alpoge__/status/2130080183470411888) credits work with a colleague and extensive use of Claude. Its eight entries combine claims, a proposed object and possible further directions. [Source checks and Scholze’s qualification](../RESEARCH.md#what-is-public) explain the limits of the attribution. The file names below are examples from the [statements archive](https://alpo.ge/statements_only.tar.gz).

| Item | Announced subject | A test of a reconstruction |
| --- | --- | --- |
| 1 | Uniform number-field abc, first-order optimality, Szpiro | Recover the slope with the discriminant term. We can treat [Szpiro on specific twists](SZPIRO-TEST.md). The fixed-orbit abc estimate below remains open. |
| 2 | Effective Roth and subspace results | `EffectiveRoth.lean` demands a threshold for **every** denominator beyond it, with explicit dependence on the input polynomial. A finiteness argument loses the threshold. |
| 3 | Effective Mordell and Shafarevich | Test the local and archimedean norms from `SharpMordellConjecture.lean`. A [one-form shortcut](BENCHMARKS.md#a-test-the-simplest-metric-fails) fails. |
| 4 | Vojta and Bombieri–Lang | Recover truncation and control exceptional sets. The line and elliptic comparisons below test the constants. |
| 5 | Effective Zilber–Pink for all mixed Shimura varieties | Compare the scope of `ZilberPinkConjecture.lean` and `ZilberPinkHeights.lean`. We have no general construction covering these inputs. |
| 6 | Candidate absolute shtuki | Seek a public definition or a distinguishing computation. There is no matching definition in these files. |
| 7 | New ERH argument, Artin and Dedekind | Test a [Stepanov multiplicity mechanism](../jets/STEPANOV-JETS.md) and separately the [exact spectral targets](../spectral/SPECTRAL-TEST.md). The post treats motives and expected automorphy more tentatively. |
| 8 | Further consequences including Skolem decidability | `SkolemProblem.lean` includes a computable description of the zero set of an integer linear recurrence. An ineffective periodicity theorem would leave a gap. |

The post supplies a reason to search for a common construction. Even success on all eight tests would need an independent identification of the object. In particular, it would be circular to put any of the missing global inequalities into its definition and then count that inequality as a prediction.

Three more discriminating tests use different parts of this list. The [pointed jet diagram](../jets/JET-RIGIDITY.md) forces the field and the orbit once the category is chosen. The [four-term octic calculation](OCTIC-TEST.md) shows why one must respect the explicit exclusion in the archive, even over quadratic fields with prescribed local data. The [signed spectral comparison](../spectral/SPECTRAL-RESTORATION.md) fails positivity even after adding back the trivial character in a specified example.

## Vojta on the line, including the exceptional set

Take `VojtaConjecture.lean`, the definitions `Data`, `VojtaExplicitWith` and `VojtaBothDegrees`. Use the projective line over $\mathbf Q$, with $K=-2[\infty]$, $D=[0]+[1]+[\infty]$, $A=[\infty]$. Here $\infty$ in a divisor denotes a geometric point. In the set $S$ below it denotes the real place. Write $x$ for the finite coordinate and $u=1/x$. Use the atlas of the two affine lines. A small presentation in the conventions of the file has $q=s=1$, $g=3$, $\tau=x$, $\varphi=1$ for the differential $dx$, $m=1$ and sections $(1,x)$ of $A$. The chart equations are
$$
 \begin{array}{c|cc}
 &x&u\\\hline
 K&1&x^2\\
 D&x(x-1)&u(u-1)\\
 A&1&u
 \end{array}
$$
Each relation over $x$ has total degree at most three and coefficient sum at most $2^3$. For example $x^2 h_1-1+x=0$ for the second equation of $D$. The coordinate $x$ is transcendental and generates the function field. For a place with the absolute values as in the file, take
$$
 l_A=\log\max(1,|x|),\qquad l_K=-2l_A,\qquad
 l_D=3l_A-\log|x(x-1)|.
$$
At zero use the usual values of $l_A,l_K$. Values on each divisor's own support are immaterial. In each chart with coordinate $z$, the absolute discrepancies from minus the log absolute value of the respective equations are bounded by $3\log\max(1,|z|)$. Thus with the functions $G,T$ defined in the explicit statement its modulus condition holds with $N=((G(3))!)^3$. Here $h_A\ge0$ as well. At $S=\{\infty\}$ the truncated count is exactly $R_F(x)$ in [the three-field formula](../spectral/SPECTRAL-CONTACTS.md), and the left side of the inequality is $h(x)$ by the product formula.

Consequently **if** the bounded-degree explicit clause holds, then for $\varepsilon=1/(t+2)$, degree at most $r$, $B=T(3+r,t+2)$ and $e=\max(G(3),B)$,
$$
 (1-\varepsilon)h(x)\le R_F(x)+d(F)+
       \max\{e\log 2,\ B+(8+\varepsilon)\log N+2\log2\}.                \tag{1}
$$
Here $d(F)=\log|\operatorname{disc}F|/[F:\mathbf Q]$. Indeed outside $0,1,\infty$ every exceptional point in this presentation is a root of an integral polynomial of coefficient sum at most $2^e$. Its absolute log height is at most $e\log 2$ by the Mahler measure bound applied to its primitive minimal polynomial, using multiplicativity and measure at least 1 for the other integral factor. This also covers exceptions in (1). Dividing by $1-\varepsilon$ gives the abc slope $1+1/(t+1)$. The constants obtained this way do not match the much smaller ones in the separate abc release.

## A test on the same elliptic curve in every degree

For $E:Y^2=X^3+576$, take the rational order-three divisor $B_0=[O]+[(0,24)]+[(0,-24)]$ and $K=0$, $D=A=B_0$. Let $t=(1-Y/24)/2$. As in [the log comparison](../foundations/LOGARITHMIC-MARK.md), $t^*D_{\mathbf P^1}=3B_0$ and $h_{B_0}=h(t)+O(1)$. Use $S=\{\infty,2,3\}$. At every remaining prime the truncated count on $E$ is the same as on the line at $t$.

The following qualitative estimates, taken over **all fixed degree bounds** separately, are equivalent.

1. Bounded-degree abc with arbitrarily small slope loss on $R_F+d(F)$.
2. The bounded-degree Vojta inequality for this one pair with error $d(F)+O(1)$ and arbitrarily small loss $\varepsilon h_{B_0}$.

The first implies the second by applying it to $t$ and absorbing the two finite primes. For the reverse direction a point $x\ne0,1$ over $F$ lifts over
$$
 L=F(\sqrt[3]{x(1-x)/6}),\qquad
    (X,Y)=(-24\sqrt[3]{x(1-x)/6},24(1-2x)).
$$
Outside $6$ a contact order $a$ gives a radicand order $a$ or $-2a$. The extension is unramified when $3\mid a$ and totally tamely ramified of degree three otherwise. Noncontacts are unramified. Thus [the change-of-field formula](../foundations/LOGARITHMIC-MARK.md#why-the-same-mark-gives-both-sides-of-abc) yields
$$
 N_{B_0}^{(1)}(P_L;S)+d(L)
   =R_{F,\mathrm{off}\ 6}(x)+d(F)+\delta_{2,3},
 \qquad 0\le\delta_{2,3}\le\tfrac23\log 2+\tfrac53\log 3 .
$$
At 2 the extension is tame, since the roots of unity of order three are unramified and the remaining Kummer extension has degree dividing three. At 3 use the general different bound $d_{w/v}\le e-1+e\operatorname{ord}_v(e)$ for $e\le3$. Now apply the second estimate in degree at most $3[F:\mathbf Q]$. The excluded set on a curve is finite and its images have bounded height. This proves the implication. The separate all-degree Vojta clause with an extra degree-dependent multiplier on $1+d(L)$ cannot be substituted into this argument while retaining the same coefficient on the ramification cost.

## A quantitative prediction for the fixed orbit

In `AbcInequalityRationals.lean` the asserted constant for exponent $1+1/(t+1)$ is $K_t=2^{2^{2^{12t+90}}}$. It would force
$$
 \boxed{\quad \limsup_{n\to\infty}
       \frac{E_n\log\log n}{n^2}\ \le\ 36\,\hat h(P)\log 2 .\quad}          \tag{2}
$$
Here $P=(-15/4,183/8)$ and $\hat h$ uses half the $X$-height. By the [ideal calculation before inversion](../ranks/IDEAL-MASS.md#the-exact-ideal-and-the-estimate) at $I=(n)$, $\sum_{r\mid n}W_r=3\hat h(P)n^2+O(\log^2(2n))$. The [height and radical formulas](../orbits/DIVISION-DEPTH.md) therefore give
$$
 E_n\le \sum_{r\mid n}E_r
      =\log H_n-\log R_n+O(\log^2(2n))
      \le\frac{\log H_n}{t+2}+\log K_t+O(\log^2(2n))
$$
where the last inequality alone assumes the release. Take $t=\lfloor(\log_2\log_2 n-90)/12\rfloor$ for sufficiently large $n$. Then $\log K_t\le n\log2$ and $(\log\log n)/(t+2)\to12\log2$. This proves the conditional prediction. It gives a stronger quantitative target than qualitative abc, still far beyond the current bounds.

## The spectral claim has different quantifiers

`ExtendedRiemannHypothesis.lean` concerns the nontrivial zeros of Dedekind zeta functions over **all number fields**. It specifies no map from the points in (1) to a field. Our [cubic fields](../spectral/CUBIC-SPECTRUM.md) and [finite covers](../spectral/SPECTRAL-CONTACTS.md) give concrete choices for comparison. Changing the marked point in the [toric model](../foundations/LOGARITHMIC-MARK.md) does not change the zeros in the open strip after removing the Tate factors. The released ERH assertion imposes a horizontal location. The cubic-field calculation needs a lower bound on a weighted **number** of zeros. No implication from their locations to that bound has been established.
