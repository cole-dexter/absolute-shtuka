# Recovering a marked point from order parity

**The difference between recording an image and recording an action.** On the curve
$$
 E:y^2+y=x^3-445x,\qquad U=(0,0),\quad V=(-17,51)
$$
all marks $P_j=U+[2j]V$ have the [same full affine image](AFFINE-DIVISION.md#can-the-image-determine-the-height) at all levels, while their heights grow without bound. Here is an observation that distinguishes them. At each good odd prime $q$ keep just one bit
$$
 b_q(P)=\mathbf 1_{\{\operatorname{ord}(\bar P)\text{ is odd}\}} .
$$
Keep the name of the prime next to its bit. In the [test below](#a-reproducible-recovery-test) this recovers $j=13$ among 32 candidates. In fact **every two distinct members of the infinite family disagree on a positive density of primes**. They all have the same individual density of ones.

## A determination theorem for primitive marks

Let $E_A:y^2+y=x^3+Ax$ with $A\in\mathbf Z$, $3\nmid A$. Fix a single prime $p$ and use the more general bit testing if the reduced order is prime to $p$. A primitive point is a nonzero rational point indivisible in $E_A(\mathbf Q)$ by every integer greater than 1. For two such points $P,Q$,
$$
 \boxed{\quad b_q(P)=b_q(Q)\ \text{outside a set of density zero}
 \quad\Longleftrightarrow\quad Q=\pm P .\quad}
$$
Here and below omit bad primes and $p$ itself. In particular, for $p=2$ the parity data determine the canonical height on primitive marks. This is uniqueness given infinite data, with no algorithmic bound on how many primes to inspect.

**Status and context.** This is our derivation for the stated family. Classical work on the support problem studies detection of relations between global points from the orders of their reductions, beginning with Corrales-Rodrigáñez and Schoof, *The support problem and its elliptic analogue*, J. Number Theory 64 (1997), 276–290. We give the precise conditional density used in this test. We make no novelty claim.

### How often two answers disagree

By Mordell–Weil and [absence of rational torsion](../benchmarks/NONCM-IMAGE.md#no-invariant-line-at-any-prime), $E_A(\mathbf Q)$ is free of finite rank. Use a basis starting with $P$ and write
$$
 Q=[a]P+[b_2]P_2+\cdots+[b_s]P_s,\qquad
 r=\min_{i\ge2} v_p(b_i).
$$
Use $r=\infty$ for no nonzero $b_i$. Equivalently, $r$ measures how long the images of $P,Q$ generate the same line modulo successive powers of $p$. For $n\ge1$ consider primes in the set
$$
 S_n=\{q:E_A(\mathbf F_q)[p^\infty]\simeq\mathbf Z/p^n\}.
$$
These sets have positive density. The exact disagreement rate **among primes in $S_n$** is
$$
 \boxed{\quad
 \frac{2}{p^n}\left(1-p^{-\max(0,n-r)}\right).
 \quad} \tag{1}
$$
This vanishes for $n\le r$, including all $n$ if $r=\infty$.

**Proof.** Fix the linear Frobenius matrix $g$ on $T_p E_A$. The finite group of rational $p$-power torsion on the reduction is the kernel of $1-g$ on $(\mathbf Q_p/\mathbf Z_p)^2$. It has the same invariant factors as the cokernel of $1-g$ on the lattice, by Smith normal form. Thus $S_n$ requires exactly one fixed direction modulo $p$ and $v_p(\det(1-g))=n$. Both are conditions modulo $p^{n+1}$. The [linear image](../benchmarks/NONCM-IMAGE.md) at $p$ is full. Using the [line count](AFFINE-TESTS.md#predictions-at-the-first-level), the density of $S_n$ is
$$
 \frac{(p+1)(p(p-1)-1)}{(p^2-1)(p^2-p)}
 \frac{p-1}{p^n}.
$$
Indeed at a fixed such matrix modulo $p$, one entry of $1-g$ is a unit. With this entry as pivot, the determinant is uniform in $p\mathbf Z_p$ as the opposite entry varies. For $p=2$ the displayed density is $2^{-n-1}$.

On $S_n$ the bit is 1 exactly when the point is divisible by $p^n$ in the reduced group. Indeed this multiplication kills its entire $p$-primary part and is bijective on the remaining part. The division fiber is finite étale at $q$ by good reduction and $q\ne p$. It has a rational point exactly when its Frobenius action $x\mapsto gx+t$ has a fixed point. This asks whether the translation $t$ maps to zero in
$$
 D=(\mathbf Z/p^n)^2/(1-g)(\mathbf Z/p^n)^2\simeq\mathbf Z/p^n.
$$

Conditional on $g$ modulo $p^{n+1}$, the translations of **all basis points** modulo $p^n$ are independent uniform columns by the [joint translation result over the torsion field](AFFINE-DIVISION.md#a-correction-when-two-marks-are-divided-together). We are counting primes of $\mathbf Q$ here. Their projections to $D$ are independent and uniform as well. These are exact finite proportions in the Galois group. The conditions being counted are conjugacy invariant, so finite Chebotarev gives the stated densities.

The class of $P$ vanishes with probability $1/p^n$, as does that of $Q$ by primitivity. Given that of $P$ vanishes, the class of $Q$ is uniform in $p^rD$. This subgroup has order $p^{\max(0,n-r)}$. Subtract twice the probability of simultaneous vanishing from the sum of the two marginal probabilities to get (1). If $Q\ne\pm P$, primitivity forces $r<\infty$ and $S_{r+1}$ gives a positive density of disagreements. Conversely negatives always have the same order.

**Why primitivity matters.** For $p=2$, multiplying any point by an odd integer preserves every bit, yet multiplies its canonical height by the square of that integer. Even for primitive marks, finitely many labeled primes cannot bound the height in this family. Add to $j$ a multiple of all the orders of $\bar V$ at those primes. This keeps the reductions themselves identical. Thus neither marginal densities nor a finite table of bits supplies the missing [global estimate](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem).

## A reproducible recovery test

On $A=-445$ the pair $U,V$ extends to a basis by [saturation](AFFINE-DIVISION.md#can-the-image-determine-the-height). For two distinct indices $j,k$, $r=1+v_2(j-k)$ at $p=2$. In particular the first possible disagreement for $P_0$ and $P_1$ occurs at $n=2$. We reused the 9,585 primes in the [division experiment](AFFINE-TESTS.md). This is a follow-up computation on the same sample. The last column uses only the primes in that row and the parity data for a synthetic target $P_{13}$, searching $0\le j<32$.

| Order of cyclic 2-part | Primes | Rate (1) × row size for $P_0,P_1$ | Actual disagreements | Candidates left for the target |
| ---: | ---: | ---: | ---: | ---: |
| 2 | 2,396 | 0 | 0 | 32 |
| 4 | 1,188 | 297 | 295 | 16 |
| 8 | 626 | 117.38 | 119 | 8 |
| 16 | 296 | 32.38 | 30 | 4 |
| 32 | 142 | 8.32 | 11 | 2 |
| 64 | 74 | 2.24 | 2 | 1 |

The [PARI/GP program](../../scripts/verify_order_bits.gp) computes the target bits using point orders. The decoder receives only pairs $(q,b_q)$ and projects candidate points to the 2-primary part by multiplying by the odd part of the group size. With primes in increasing order the first unique answer comes at **66,239**. This prime by itself suffices within the list. Here is the certificate
$$
 \#E(\mathbf F_{66239})=65856,\quad
 \operatorname{ord}(\bar V)=21952=64\cdot343,\quad
 \operatorname{ord}(\bar P_{13})=1029.
$$
Thus $P_j=P_{13}+[2(j-13)]V$ reduces to a point of odd order exactly for $j\equiv13\bmod32$. The [plain Python check](../../scripts/check_affine.py) verifies the orders directly by repeated addition. **Did every target work?** No. Repeating the comparison across the entire list gave only **31 distinct profiles** through 100,000. The pair $P_{12},P_{28}$ remained indistinguishable. Their difference is $[32]V$, so only primes with $64\mid\#E(\mathbf F_q)$ could separate them. In a follow-up search up to one million, the first separating prime was $220147$. The two orders there are $130$ and $3445$, independently verified by repeated addition. Thus the extended range separates the entire list. The theorem with all primes is what separates arbitrary primitive marks up to sign.

These bits only use the ordinary Kummer action of the mark. Any proposed absolute construction retaining that information can reproduce the test. An identification of the unpublished definition would need evidence specific to its comparison or base.

## How many primes do we need?

There is an optimal finite version of the recovery test. One query names a good odd prime and returns the parity bit of one unknown $P_j$. Precomputations with the known curve, basis and candidates are allowed. For $0\le j<32$, exactly **31 fixed queries** are needed to identify every candidate. If the next prime can depend on earlier answers, **five queries** suffice and are optimal. Try **Research notes → Finding a mark** at `#research/parity?j=12&step=4` in a local build.

The general statement uses one prime $p$ to test coprimality of the reduced order. On the same curve take $P_j=U+[pj]V$, $0\le j<p^d$. Then the optimal numbers of queries are
$$
 \boxed{\qquad p^d-1\text{ fixed},\qquad (p-1)d\text{ adaptive in the worst case}.\qquad}
$$
This counts queries to the unknown mark. It gives no uniform bound on the size of the primes in an optimal tree.

**Which questions are available?** Project $U,V$ onto the $p$-primary part of the reduced group at $q$. The bit is 1 precisely when $U+[j]\,([p]V)=0$ in that part. If there is any solution in $j$, all solutions form one congruence class modulo the order of $[p]V$ there, a power of $p$. Thus any two yes sets on the list are either disjoint or nested.

Conversely every class $j\equiv a\bmod p^t$, $1\le t\le d$, occurs for infinitely many primes. Use the cyclic stratum $S_{t+1}$ in the proof of (1), and prescribe the images of $V,U$ in the cyclic quotient $D$ to be a generator and $-pa$ times it, respectively. Joint uniformity makes this event positive in density. The condition of being a generator with this relation is independent of the chosen cyclic coordinate. This uses the proved saturation of $U,V$.

**Lower bounds.** Among nested or disjoint yes sets, each of $m$ queries can add at most one distinct answer pattern. Indeed, the smallest yes set containing an index determines its whole pattern, including a separate pattern for no such set. Hence $m+1\ge p^d$. For the adaptive bound consider the $p$ classes modulo $p$. Ignore queries whose answer is already forced. Each proper query affects only one of the $p$ classes. An adversary can answer no for $p-1$ queries, leaving at least one entire class untouched. Restrict to it and repeat on the next digit. This forces $(p-1)d$ queries.

**Attainment.** Test all but one singleton in the fixed case. In the adaptive case test the next digit within the current class, using at most $p-1$ tests. For the concrete example the [PARI search](../../scripts/order_probes.gp) supplies both sets of 31 primes in the [viewer records](../../docs/order-witnesses.js). The fixed list keeps only the first primes that refine the partition in increasing order. The adaptive tree uses a separate prime at each internal node. The paths for indices 12 and 28 visit
$$
 43,\quad137,\quad5333,\quad7643,\quad220147.
$$
Only the last answer differs. The [viewer tests](../../tests/order-probe.test.mjs) compute the point orders independently and check all 32 paths. [Lean](../../formal/OrderBits.lean) verifies the abstract kernel, disagreement and single-prime decoding identities under explicit arithmetic inputs.

## Arbitrary primitive marks with a size bound

Suppose a saturated sublattice with basis $P_1,\ldots,P_s$ is given, and the unknown point has primitive coefficient vector $a$ with $|a_i|\le H$, $H\ge1$. Choose $2^n>2H^2$. The same argument on $S_n$ realizes the zero test of **any** linear form on $a$ modulo $2^n$ by a positive density of primes. The target sign cannot be recovered, but at most $(s-1)(n+1)$ adaptive parity queries determine the point up to sign.

Find an odd pivot $a_i$ with at most $s-1$ queries modulo two. Such a pivot exists by primitivity. For each other coordinate, determine $a_j/a_i\bmod2^n$ one digit at a time. Given a possible lift $r$ of the previous answer modulo $2^t$, test $2^{n-t}(a_j-r a_i)=0\bmod2^n$ to decide between the two lifts. Once all ratios agree for two candidates, every pivot minor $a_i a'_j-a'_i a_j$ is a multiple of $2^n$ of absolute value at most $2H^2$, hence zero. The two primitive integer vectors are equal up to sign.

A known canonical height bound $B$ supplies such an $H$ if the smallest eigenvalue of the height pairing in this basis has a known positive lower bound $\lambda$, by $H\ge\sqrt{B/\lambda}$. The height bound is an input here. The argument does not infer it from finitely many parity bits.
