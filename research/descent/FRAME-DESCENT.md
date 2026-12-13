# Can one differential detect a change of mark at a single prime?

[Local comparisons](WITT-FRAMES.md) · [The proposed definition](../foundations/ABSOLUTE-CANDIDATE.md) · [Exact checks](../../scripts/check_frame_descent.py)

Replace the rational mark $P=(-15/4,183/8)$ on $E:Y^2=X^3+576$ by $[31]P$ at just one good prime. At 5 the [third order comparison](WITT-FRAMES.md#one-false-mark-on-the-original-curve) detects it. At 7 **the same change passes every local order and precision**. It even gives an isomorphism of the full local systems under the equivalence used there.

We propose one extra requirement on how the local isomorphisms fit together. Their derivatives should come from a common automorphism of the integral tangent line over $\mathbf Z[1/6]$. We let that automorphism vary between finite tests. We prove that already this weaker compatibility excludes **every** change of the local mark at 7 if the other marks stay fixed. The compatibility requirement is a hypothesis of this test. The [simultaneous quotient](../jets/MIXED-QUOTIENT.md) explains how it arises for integral morphisms. Its consequences below are project derivations for review.

## Why the substitution at 7 works locally

The reduction of $P$ at 7 is $(5,1)$ of order three. The curve has nine points and trace $-1$. It is ordinary. Frobenius lifts on this curve over $\mathbf Z_7$ by the [split CM calculation](../foundations/FROBENIUS.md#full-frobenius-on-the-untwisted-cover). Directly, the order-three automorphism is defined over $\mathbf Z_7$ and generates the full Eisenstein order. Its reduction embeds that maximal order in the ordinary endomorphism ring, so the special Frobenius belongs to the order and lifts. Consequently the [finite characters](../jets/JET-PUSHOUT.md#data-and-statement) vanish at every order.

The special jets thus split as $E_0\times W[j]$ over their base $E_0$ by the pushout formula with zero character. The splitting is a homomorphism, so it takes the order-three reduction to its unique order-three lift. Multiplication by 31 on the second factor is an automorphism, is compatible with truncation and lifts on all recurrence targets with Frobenius to every precision. Since $31\equiv1\bmod 3$, it carries the jets of $P$ to those of $[31]P$. The argument works for any integer $k\equiv1\bmod 3$ prime to 7, including 22.

Keeping $P$ everywhere else makes either substitution impossible for a single rational point on this fixed curve. Agreement of reductions with $P$ at infinitely many primes forces equality with $P$. The two new marks differ from $P$ already locally, as the next calculation shows.

## The proposed compatibility

The length-one recurrence target comes from the [dilatation at the reduced identity](../jets/JET-TRANSFER.md#a-smooth-integral-recurrence). Its tangent line maps onto $p\operatorname{Lie}(E)$ inside $\operatorname{Lie}(E)$, as one sees from $z=pX$ on the completion. Dividing this inclusion by $p$ identifies the tangent line with the localization of a single line over $\mathbf Z[1/6]$. Use the same differential $dX/(2Y)$ on the original cubic at all good primes. The divided logarithm has linear coefficient one in the dilatation coordinate.

Compare two systems on this fixed curve with the identity on the special curve at each prime. For any finite list of primes, orders $m_p$ and precisions $N_p$, use the [local equivalence test with marks](WITT-FRAMES.md#adding-a-marked-point). Additionally require the derivative of the lifted length-one target map to be
$$
                c_p\equiv u\bmod p^{N_p},\qquad
                u\in\mathbf Z[1/6]^\times=\{\pm2^a3^b:a,b\in\mathbf Z\}
$$
for the **same** $u$ on the list. Equivalently the maps on these tangent lines extend together to an automorphism of the indicated global line. In the dual convention one can invert every scalar. The line is present on the original curve. Requiring the local maps to respect its global model is additional structure. We have no theorem that an arbitrary collection of local target maps must respect it.

This condition concerns the tangent maps only. We do not require a single global algebraic map of all the elliptic jet spaces. We also do not fix $u$ before choosing the list. If $u$ were fixed for all lists, the infinitely many unchanged supersingular reductions would force $u=1$ immediately.

### What the mark forces

At 7 the exact chord law gives, with $T=-X/Y$,
$$
                 T([3]P)\equiv21\bmod49 .
$$
Thus $w=\ell_E([3]P)/7$ is a unit in $\mathbf Z_7$. For any substitute $Q\in E(\mathbf Z_7)$ passing the base comparison, $Q$ has the same order-three reduction and $w'=\ell_E([3]Q)/7$ is defined. The formal logarithm is injective on this disk, and $[3]$ is invertible on the formal group. Equality $w=w'$ forces $Q=P$.

At length $m$ take $N\ge m+1$. The [initial-slot argument](WITT-FRAMES.md#what-frobenius-forces-modulo-a-prime-power) makes the reduced automorphism of **all** $W[m]$ multiplication by $c_7$. This part of the argument only uses the additive targets and their two shifts, so it holds at ordinary primes too. By (2) of that note the same automorphism acts on the vertical kernel. Apply it to $[3]P$, already vertical, to obtain
$$
                   u\equiv w'/w\bmod 7^m .                               \tag{1}
$$
For $Q=[k]P$ the ratio is $k$. At length one even $N=1$ suffices, as an additive group automorphism of the line over a field is scalar. The same reasoning at other primes can use any multiple reducing to the identity whose divided logarithm is a unit.

## Three first-order tests

At a supersingular prime with the curve fixed, the nonzero first character forces $c_p\equiv1\bmod p$. This applies to 5 and 11 since cubing permutes both residue fields. At 37 we have $\#E(\mathbf F_{37})=27$ and the unchanged mark satisfies $T([27]P)\equiv999\bmod37^2$, with $999=27\cdot37$. Thus at length and precision one these three primes force
$$
                    u\equiv1\bmod 5,\ 11,\ 37 .
$$

* **Quadratic characters.** For each generator $-1,2,3$ the product of Legendre symbols at $5,7,11$ is $+1$, by direct evaluation. The conditions at 5 and 11 force $u$ to be a square modulo 7. Already this excludes $31\equiv3\bmod7$.
* **Cubic characters.** On the same generators the characters $t\mapsto t^2\bmod7$ and $t\mapsto t^{12}\bmod37$ agree after identifying the two cyclic order-three groups by the images of 2. The images of 3 are the respective inverses and $-1$ maps to one. The condition at 37 forces $u$ to be a cube modulo 7.

Being both a square and a cube in the order-six group gives $u\equiv1\bmod7$. This still allows $k=22$. In fact multiplication by 22 at 7 induces the identity on every reduced Witt tangent space, since the differential of integer multiplication on an additive group is that integer times the identity.

## One more prime for any desired precision

Fix $r\ge1$ and put $n=7^r$. We will choose one auxiliary supersingular prime $q$, depending only on $r$, so that every $u=\pm2^a3^b$ satisfies
$$
              u\equiv1\bmod q\quad\Longrightarrow\quad
              u^6\equiv1\bmod 7^{r+1}.                                  \tag{2}
$$
The order of 8 modulo $7^{r+1}$ is $n$, since $v_7(8^{7^i}-1)=i+1$ by binomial expansion. Define $A,B\bmod n$ by
$$
                   2^6=8^A,\qquad 3^6=8^B \pmod{7^{r+1}} .
$$
Here $A$ is a unit modulo 7 since $2^6=64\not\equiv1\bmod49$. Put $h=B/A\bmod n$. We seek
$$
 \begin{gathered}
      q\equiv1\bmod n,\qquad q\equiv2\bmod3,\qquad
      g=2^{(q-1)/n}\bmod q\ \text{of order }n,\\
                     3^{(q-1)/n}\equiv g^h\bmod q .                       \tag{3}
 \end{gathered}
$$
Raise $u\bmod q$ to the power $(q-1)/n$. This kills the sign, and if $u\equiv1$ we get $a+hb\equiv0\bmod n$. Hence $Aa+Bb\equiv0\bmod n$, proving (2).

**Existence by classical Kummer theory and Chebotarev.** Over $K=\mathbf Q(\mu_n)$ the classes of 2 and 3 generate a copy of $(\mathbf Z/n)^2$ modulo $n$th powers, by their valuations at primes above 2 and 3, both unramified. In $L=K(2^{1/n},3^{1/n})$ choose an automorphism over $K$ multiplying those roots by $\zeta_n$ and $\zeta_n^h$. The field $L$ is Galois over $\mathbf Q$. It does not contain $\mathbf Q(\zeta_3)$ since $K$ is unramified at 3 and $[L:K]=n^2$ is odd. We can therefore require conjugation on $\mathbf Q(\zeta_3)$ simultaneously. Chebotarev gives unramified primes with this conjugacy class in the compositum. They satisfy the two residue conditions. Choosing a prime above $q$ with the indicated arithmetic Frobenius, the Frobenius ratios on the two roots reduce to $\zeta_n$ and $\zeta_n^h$ there. They are exactly the two powers in (3). This proves existence without an effective size estimate.

The [integer checks](../../scripts/check_frame_descent.py) verify primality by trial division, the characters and the following witnesses.

| $r$ | Precision at 7 | $q$ | $h$ | $g$ |
| ---: | ---: | ---: | ---: | ---: |
| 1 | $7^2$ | 113 | 3 | 109 |
| 2 | $7^3$ | 1,373 | 24 | 226 |
| 3 | $7^4$ | 530,279 | 73 | 139,968 |
| 4 | $7^5$ | 728,045,627 | 73 | 100,196,289 |
| 5 | $7^6$ | 13,992,600,623 | 12,078 | 10,877,101,346 |

For example $22^6\equiv29\bmod49$. Taking $q=113$ at order and precision one forces (2), contradicting (1) at 7 with $m=2,N=3$ for $Q=[22]P$. Thus a first-order comparison at one prime tests a higher digit at a different prime under the common-line hypothesis. No high-order elliptic computations at 113 are required.

## Consequence and limits

Combine the tests at $5,11,37,q$ at order and precision one with the test at 7 at $m=r+1,N=r+2$. Any admissible $u$ satisfies $u\equiv1\bmod7$ and $u^6\equiv1\bmod 7^{r+1}$. The factor $1+u+\cdots+u^5$ is a unit at 7, so $u\equiv1\bmod 7^{r+1}$. By (1) this forces $w'=w\bmod 7^{r+1}$. If all finite tests pass, $Q=P$ follows. Each test uses **at most five primes**, even though $u$ may vary and the auxiliary prime may grow.

The hypotheses matter. We fixed the curve, specified the integral line and held the mark fixed away from 7. Allowing arbitrary rational scalars that are units only at the tested primes would let the Chinese remainder theorem interpolate the local scalars in the examples. In detail, ask for one integer congruent to $22$ modulo $7^{m_7+N_7}$ and to $1$ modulo $p^{m_p+N_p}$ for every other tested prime $p$. This realizes the exact specified actions on all finite Witt targets there, since length $m$ over a $\mathbf Z/p^N$-algebra is killed by $p^{m+N-1}$. It is an automorphism on these targets. It need not be a unit over the entire good base. The argument gives no control on the sizes of the auxiliary primes or on the [total depth in the height problem](../orbits/FIXED-ORBIT.md).

**Follow-up.** The [simultaneous quotient](../jets/MIXED-QUOTIENT.md) constructs the common line from the integral transfer arrows, and the same note gives the $[22]$ counterexample on the separate fibres. [Lean checks](../../formal/FrameDescent.lean) the arithmetic obstructions at 37 and 113 and the higher-order implication given an auxiliary character certificate. We [generalize finite substitutions to number fields](UNIT-DETECTION.md), [measure the degree needed to pass a test](FIELD-COST.md), and [classify the remaining infinite families](PROFINITE-FRAMES.md).
