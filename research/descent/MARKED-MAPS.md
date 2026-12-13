# Recovering the maps between two elliptic tensor lists

[Five classes](ORBIT-DESCENT.md) · [Prime profiles](PRIME-PROFILE.md) · [Isogenies and differentials](ISOGENIES.md)

**Project deduction with classical inputs.** For the profiles we can test a marked map by [an inclusion of subsets of primes](PRIME-PROFILE.md). Here is a different and finite procedure when the inputs are the elliptic orbit tensors. We use the ordinary isogeny differential equation, rational interpolation and the canonical height. The same map also transports the first-contact nilradicals with a precise change of ranks.

## The map criterion

Take two lists $[R_2],\ldots,[R_6]$ known to come from elliptic curves with nontorsion marks in characteristic zero. Use [the inversion](../foundations/ORBIT-BOX.md#inverting-the-two-ratios) and [orientation test](ORBIT-DESCENT.md) to obtain the models
$$
 E:W^2=F(X),\qquad E':{W'}^2=G(X'),\qquad
 Z=Z'=(0,1)\text{ in their respective charts}.
$$
The origins are at infinity. The abscissas of the second multiples are both one. We seek a group homomorphism carrying $Z$ to $Z'$. If it exists it is unique, since its values on a dense subgroup are prescribed. Any such map over an extension descends to the common field of definition of the two marked pairs.

Write $x_i=X([i]Z), y_i=X'([i]Z')$. These numbers are computed from the two pairs of oriented ratios by the chord recurrence. Let $d\ge1$ be a degree bound.

1. Solve the linear system for polynomials $U,V$ with degrees at most $d,d-1$, $U(0)=0$, $V(0)=1$, and $U(x_i)=y_i V(x_i)$ for $2\le i\le 2d$. Failure excludes the map.
2. Take **any** solution. Cancel its common factors and normalize the denominator again at zero. Write $f=U/V$. Require $\deg U=\deg V+1$, $c=f'(0)\ne0$, and the polynomial identity
$$
         (U'V-UV')^2 F = c^2 V^4 G(U/V).                                 \tag{1}
$$
3. The marked map exists with degree at most $d$ exactly if these tests pass. It is
$$
             (X,W)\longmapsto\big(f(X),f'(X)W/c\big)                      \tag{2}
$$
on the common chart, with degree $\deg U$ after cancellation. The pullback of $dX'/W'$ is $c\,dX/W$. These are the normalized frames, which need not be integral frames.

**Why it works.** A marked homomorphism is a nonconstant isogeny. Commuting with negation makes the target abscissa a function of $X$ alone, of degree equal to that of the isogeny by the two double covers. At infinity the abscissas have double poles and the isogeny is unramified, giving a simple pole of $f$ on the projective line there. Pullback of the invariant differential is multiplication by a nonzero constant. Evaluating at the mark gives $c$ and forces the second coordinate in (2). This proves necessity of the interpolation and of (1) for an actual map.

If there is an actual map under the bound, cross multiply its fraction with any solution of the linear system. The difference has degree at most $2d-1$ and the $2d$ distinct roots $x_1,\ldots,x_{2d}$. They are distinct since the mark is nontorsion. Thus every solution reduces to that same fraction even if both polynomials vanished at some interpolation nodes. Conversely (1) makes (2) a rational map to the target cubic. It extends uniquely over the smooth complete source, sends the origin to the origin by the pole condition, and sends the mark to the mark by normalization. A morphism of elliptic curves preserving the origin is a group homomorphism. This also shows why an arbitrary good fit to a list of abscissas alone is insufficient.

For composition the fractions compose, the multipliers multiply by the chain rule, and the graph of the map agrees with the [subgroup construction](../foundations/QUOTIENT-LATTICE.md#recovering-maps-that-need-not-preserve-marks) in a product with independent marks. At good places the map extends between the abelian schemes by the Néron mapping property. It gives a single integral map on their invariant differential lines. A unit in an integral frame is guaranteed away from the degree, by composition with the dual. The normalized $c$ must be converted to these frames first.

## Getting a degree bound without assuming one

Over number fields a necessary condition is
$$
              \hat h_{E'}(Z')=(\deg f)\hat h_E(Z).
$$
We use the origin divisor convention. Both canonical heights are positive. The equality follows, for example, by evaluating $h(f(X))=(\deg f) h(X)+O_f(1)$ on the doubles and taking the limit. Certified doubling intervals eventually separate this ratio from all but at most one positive integer. We do not have to decide equality of two real heights. When one integer remains, the polynomial identity decides existence exactly.

Here are explicit rational intervals, including how to reproduce the computation without floating point. For $F(X)=a X^3+b X^2+\cdots$ the duplication fraction is
$$
              \frac{F'(X)^2-4(b+2aX)F(X)}{4aF(X)} .
$$
Clear denominators, homogenize to degree four and divide out common integer content, obtaining $A,B$. These forms have no common projective zero because $F$ is a smooth cubic with nonzero leading coefficient. Find cubic homogeneous integral forms $C_i,D_i$ and a positive integer $D$ with
$$
                 AC_i+BD_i=D X^i Y^{7-i},\qquad i=0,7 .
$$
The Sylvester matrix is invertible, so one can solve over the rationals and clear denominators. Let $R$ be the maximum of the sums of absolute coefficients of $A,B$ separately and of $C_i,D_i$ together for each $i$. For primitive integers $x,y$, evaluation of the two identities gives $\gcd(A(x,y),B(x,y))\mid D$. With $H=\max(|x|,|y|)$ the larger coordinate identity also bounds the maximum before cancellation below by $D H^4/R$. Thus the next multiplicative height $H'$ satisfies
$$
                 H^4/R\le H'\le R H^4 .
$$
For $H_j$ the height of $X([2^j]Z)$ the telescoping geometric series gives
$$
         \frac{H_j^3}{R}\le
           \exp(6\cdot4^j\hat h_E(Z))\le H_j^3 R .
$$
Test which positive integer powers of the source interval meet the target interval. Stop when the lower endpoint of the source exceeds one and at most one integer remains. This terminates by positivity and shrinking log intervals after division by $4^j$. Over a number field one may use the same homogeneous identities with local maximum norms and the local triangle inequality at infinity to get an effective log error. The finite implementation below treats rational pairs.

| Input map recovered | Degree | Doublings needed for the interval | Multiplier in the original $dx/(2y)$ frames |
|---|---:|---:|---:|
| Identity on the cubic with mark $P$ | 1 | 3 | 1 |
| $(E,P)\to(E/H,\pi P)$ | 3 | 4 | 1 |
| $(E,P)\to(E,2P)$ | 4 | 4 | 2 |
| $(E/H,\pi P)\to(E,3P)$ | 3 | 4 | 3 |

Here $H=\{O,(0,\pm24)\}$. The reverse direction with target $(E,P)$ fails the interval test. The dual has target $(E,3P)$. A degree bound of five still recovers the degree-three quotient by cancellation.

## Transport of the entire family of nilradicals

Take an isogeny $\phi:E\to E'$ of degree $D$ with $\phi Z=Z'$. Work on a common good open of a number field with $D$ invertible. For each finite place write $r,r'$ for the first orders of reduction of $Z,Z'$ and $b,b'$ for the respective intersection lengths of $[r]Z,[r']Z'$ with the origins. Then
$$
                    r'\mid r,\qquad r/r'\mid D,\qquad b=b'.              \tag{3}
$$
Indeed $\phi$ maps the cyclic group of the first reduction onto that of the second with kernel a subgroup of the isogeny kernel. On the formal groups both $\phi$ and multiplication by $r/r'$ have unit differential, so preserve the length. Apply them to $[r]Z$ and $[r']Z'$ respectively. The two resulting points coincide. This proves (3) including arbitrary absolute ramification index.

Write $F_i,F'_j$ for the first-contact ideals. Define $I_{ij}=F_i+F'_j$, the ideal gcd. Then
$$
 F_i=\prod_{a\mid\gcd(i,D)} I_{i,i/a},\qquad
 F'_j=\prod_{a\mid D} I_{aj,j}.
$$
Distinct nonunit cells have disjoint supports, and $I_{ij}$ is the unit ideal unless $j\mid i$ and $i/j\mid D$. These assertions follow prime by prime from (3). The Chinese remainder maps split the first-contact rings and their nilradicals into the **same pieces grouped in two different ways**. In particular for their log nilradical sizes $E_i,E'_j$,
$$
 E_i\le\sum_{a\mid\gcd(i,D)} E'_{i/a},\qquad
 E'_j\le\sum_{a\mid D} E_{aj}.
$$
It follows that $E_i=o(i^2)$ on one side is equivalent to the same statement on the other. Removing or restoring finitely many primes affects only finitely many first ranks. A fixed number field extension preserves this qualitative assertion as well, since outside the finitely many ramified places the lengths are unchanged and the normalized residue log weights add. This is a transfer theorem for a fixed map. It does not give constants uniform in varying degrees or fields.

In the cubic example 163 and 181 have first order **63** for $P$ on $E$, and **21** for $\pi P$ on $E/H$. The lengths are one at 163 and two at 181 on both sides. The exceptional layer moves from one rank to another without changing size. The two nilradicals need not have the same size at identically numbered ranks. Compare [the special formula for multiplying a mark](../marks/RANK-CERTIFICATES.md#changing-the-mark).

[Exact polynomial, interval and first-order checks](../../scripts/check_marked_maps.py)
