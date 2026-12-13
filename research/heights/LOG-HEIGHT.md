# A direct route from logarithmic Witt jets to a truncated height

[Global pole conditions](TOROIDAL-ORDERS.md) · [Local cost](CONTACT-FRAMES.md) · [Common moving point](WITT-RETRACTION.md) · [Matrix calculation](RATIONAL-PROBES.md)

**Conditional project derivation for review.** Let $X/\mathbf Q$ be smooth, geometrically integral and projective with a reduced strict normal crossings divisor $D$ and very ample $A$. For each $\eta>0$ our argument gives a proper closed subset $Z$ and a constant such that
$$
              h_{K_X+D}(x)
                 \le N^{(1)}(D,x)+\eta h_A(x)+O_\eta(1),
             \qquad x\in(X\setminus (Z\cup D))(\mathbf Q).                 \tag{1}
$$
The count is the sum of $\log q$ over good primes where the reduction lies on **any** component of $D$. The choice of a fixed good model or finite exceptional set changes the count by $O(1)$. The conclusion is qualitative.

The [geometric hypotheses](PLANAR-INPUT.md#what-we-import) include the external modular spectral plane theorem. One can instead start at the [adelic comparison](ADELIC-RULES.md). The rational statements here and in the linked notes are paper arguments, open to correction. We use substantial arguments from both [*The abc conjecture*](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) and [*Vojta's conjecture and strong Bombieri–Lang*](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf). In particular the logarithmic jets and the twist by a determinant come from §§12–14 of the latter. The direct route here combines those sections with simultaneous pole conditions on modifications, formal correction of independent factors, and rational matrices at different places. It does not assume the rational-point inequality of that paper or its change-of-variables step.

## Proof and order of choices

Dimension zero is immediate. Otherwise let $H=h_A$. Failure of (1) for $0<\eta\le1$ gives a sequence with $H\to\infty$ eventually avoiding each fixed proper closed subset over $\overline{\mathbf Q}$ and with
$$
                   h_{K_X+D}(x)-N^{(1)}(D,x)>\eta H.
$$
Indeed enumerate the proper closed subsets, taking the unions of Galois conjugates and then increasing finite unions. Failure for each such union gives arbitrarily large excess, hence unbounded height by Northcott. This use of genericity permits every later fixed open, even those chosen after the sequence.

Choose rational $0<\epsilon<\eta/8$ and put $L=\epsilon A-K_X-D$. The logical order is as follows.

1. Choose the original charts and take $M$ so large that $C_0/M<\eta/8$ in [the local bound (4)](CONTACT-FRAMES.md#the-resulting-charge). For orders at most $M^2$ we use one common factor for the entire vector. Larger orders cost only the displayed error. These choices determine a finite list of modifications and power conditions.
2. Choose the length $s$ and the initial twist multiplier $T_0$ by [the simultaneous section count](TOROIDAL-ORDERS.md). Fix the generic presentation of [the retraction](WITT-RETRACTION.md). The constants in [the probe estimate (6)](RATIONAL-PROBES.md#placewise-cost) can now be fixed. Take $\rho>0$ small enough for its $C_6\rho$ cost to be less than $\eta/8$.
3. For all sufficiently large digit counts $k$ and then sufficiently large heights $H$ and multipliers $T$ divisible by $T_0$, the sum of the log minima over places is $\le-\eta TH/2$. Indeed $h_L=\epsilon H-h_{K_X+D}+O(1)$ and the rounding, digit and bounded errors together may be taken below $\eta H/8$ in (6). The integral matrices there have log norm at infinity $\le C_7 TH$. Thus use $h_i=C_* T H_i$ at label $i$, $C_*=\max(1,C_7)$ and $\zeta=\eta/(2C_*)$. These fixed numbers are known **before** making the digit choice.
4. Apply [the moment transport](MOMENT-GROUP.md#using-these-packets). Use $C'=\max(C_5,s+4)$ in place of $s+4$ in $\gamma=1/(128C')$ to cover the decoder weight $C_5TP$. All other constants in that step are fixed from $s,\gamma,\rho,\zeta$ and the menu size. In particular one can fix the initial box size before $k$. Take $k$ large enough for both the digit error and the row-height inequality. The latter only becomes easier with $C_*\ge1$ in the height scale.
5. Freeze digit lengths and the archimedean chart on an infinite subsequence. The number of variables and the aspect bound are now fixed. Choose the channel count and label count as in [the separated list](TWO-SLOT-BOUND.md#constants-and-quantifiers). Allow the additional bounded number of targets in [the norm argument](WITT-RETRACTION.md#finding-a-derivative-at-one-target). Choose the separated heights and the independent monomial rows there. Choose a surviving list at an unbounded set of primes, taking primes split in the required fixed field from the start. This can precede the choice of transport precision and $T$, since only the section at $T_0$ and derivatives at that scale enter selection.
6. Now increase the transport precision and take $T$ in the specified interval, then use arbitrarily large primes from that set. The integer inputs are bounded by $\exp(2H_i/k)$ as required. We have a common decoder for every target, full column ranks and disjoint row supports. The number of directions is fixed. Use the [stack with all differences](LINE-PROBES.md#using-the-two-slot-comparison). If using [the sum-norm comparison](RATIONAL-HEIGHT.md#the-application-to-nilradicals), increase the precision to pay its dimension allowance as well. All mask inequalities and the [final contradiction](TWO-SLOT-BOUND.md#the-contradiction) then apply.

This proves (1) under the listed dependencies. In particular taking $X=\mathbf P^1$ with any reduced divisor of degree $b$ gives the coefficient $b-2$ on the rational line, including irreducible closed points. The [separate flag argument](EXPONENT-FLAGS.md) gives additional information on the intermediate finite lengths for rational marks.

## What the construction uses

A single local operator does not supply the global inequality. The geometric conditions concern a whole menu of possible contact directions **before** a list of points or testing primes is chosen. The local frames can then differ from one place to another, while one formal displacement and a single matrix rule compare them at every point of the list. The determinant line enters twice. It cancels the mean of the symbol weights in the section count, and its frame changes supply the height in the norm calculation.

This is one possible mechanism linking simultaneous arithmetic jets to height. Neither the auxiliary prime, the flags on modifications nor the modular spectral plane has been derived uniquely from a marked object. A match to the rational inequality would not identify an unpublished definition. In particular (1) alone does not give the discriminant coefficient at points in varying extensions.
