# A deterministic trace with one exceptional embedding

[The geometric height proof](RATIONAL-HEIGHT.md) · [A comparison from two slots](TWO-SLOT-BOUND.md)

**Project calculation for review.** Here is an elementary replacement for the random lifts in [OpenAI, *Adelic comparison for tensors and Hodge filtrations*, §A.6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L1302-L1502) in the rational, entrywise $\ell^1$ variant needed here. We use the manuscript's strategy of singling out one embedding, retaining corrections on short sets of blocks and taking an unnormalized trace. The $\ell^1$ norm is stronger than the Frobenius norm as an error requirement. We do not obtain the general Frobenius statement by this deterministic proof.

## One small root

For any $C,B,\xi>0$, there is one finite free ring
$$
                 A=\mathbf Z[t]/(t^d-3t+1)
$$
with a distinguished real evaluation $\theta$ as follows. For every sufficiently large integer $l$ and real $x$ with $|x|\le e^{Cl}$ we can choose $a\in A$ with
$$
  |a(\theta)-x|\le e^{-Bl},\qquad
       |a(\omega)|\le e^{\xi l}\quad\text{at every other root }\omega.    \tag{1}
$$
Its coefficients in the power basis are integers of size at most $e^{O(l)}$, and for each $l$ there is only a finite list of possible lifts.

Take $d\ge3$. On the unit circle $|3t|>|1+t^d|$, so exactly one root lies inside, by Rouché's theorem. The sign change gives $\theta\in(1/3,1/2)$. A repeated root would be $d/(3(d-1))$ by using the derivative, impossible for a monic integral polynomial since this rational number is not integral. At every other root,
$$
                       1<|\omega|,\qquad |\omega|^{d-1}\le4 .
$$
The inverse of $t$ in $A$ is $3-t^{d-1}$. Start at exponent $-m$, $m=\lceil Cl/\log2\rceil+1$, and approximate $|x|$ from below greedily with digits times $\theta^j$ for $-m\le j\le h=\lceil Bl/\log2\rceil$. At each step the remaining error is less than $\theta^j$. The first digit is zero and each later one is at most two since $1/\theta<3$. Restore the sign and use the same Laurent polynomial in $t$. At the other roots its absolute value is at most
$$
                       2(m+h+1)4^{h/(d-1)}.
$$
Choose $d$ large enough for this to be at most $e^{\xi l}$ for all large $l$. Multiplication by $t$ and its inverse uses two fixed integer matrices in the power basis, which gives the coefficient bound. This proves (1).

We use the ordinary trace of multiplication on the free module $A$. It is integral and is the sum of the evaluations at **all** the roots, each once, by diagonalizing over $\mathbf C$. In particular the chosen real value enters with coefficient one. No irreducibility test is needed. For rational inputs extend the trace by linearity.

## Applying the lift to many blocks

Here is the precision calculation used in the [height argument](RATIONAL-HEIGHT.md#the-contradiction). The constants have been made explicit to distinguish the order of choices. In this section $J$ is a large fixed grid size, $\tau<1/100$ and $H$ is a positive integer with $100 H<J^2$. Suppose a rational array $P$ is a sum of $\le e^{\tau n}$ terms. Each term is a scalar times a product of maps, one per site per block, applied to a common array $R^{\otimes n}$. The blocks have bounded sizes, possibly in a different partition in each term. The site maps are integral from a finite list and the scalar has size at most exponential in $n$. Write $s$ for the number of sites.

Regroup blocks in each term into chunks of lengths $l\in[D,3D]$ for a large integer $D$ chosen last. Accumulate until length $D$ and absorb the final remainder. There is a fixed $C$ independent of $D$ such that the entries of each product of site maps on one chunk have absolute value at most $e^{Cl}$. Use a larger $C$ also bounding the scalar by $e^{Cn}$ and $\|R^{\otimes n}\|_1\le e^{Cn}$. We may assume $C\ge1$ and that the entry bound holds on any subset of sites for the original maps.

Choose $\eta>0$ small with $C\eta<J^2/4$, then $\xi>0$ with $(s+1)\xi<J^2/4$. Choose $B$ sufficiently large that
$$
                 B\min(\eta,1)> 10(C+s+1)(H+1).
$$
Use (1) for each site entry on a chunk of length $l$ and for each scalar with $l=n$. Take $D$ large after the ring has been fixed. This changes no prescribed partitions inside chunks.

Replace the scalar by its lift. Write each original chunk map as lifted product plus the difference between original product and lifted product. Expand the product over chunks, retaining terms involving differences on chunks of combined length at most $\eta n$. Expand those differences back out into signed pairs of products. There are at most $3^{n/D}\le e^{\tau n}$ terms per original term by enlarging $D$. Every map and scalar is now over $A$. Denote the output on $R^{\otimes n}$ by $P'$.

* At $\theta$ the difference between each original and lifted product on a chunk of length $l$ has maximum entry at most $s e^{-Bl}(2e^{Cl})^{s-1}$ by telescoping the site products. The **original** product on any subset of sites costs at most $e^{Cl}$. Multilinearity also bounds a lifted product on any subset of sites by $2^s e^{Cl}$ and the difference on a chunk by $2^s e^{(C-B)l}$ by expanding in the individual entry errors. Each discarded subset therefore costs at most $2^{sn/D} e^{(C-B\eta)n}$ before the scalar and input. The scalar costs at most $2e^{Cn}$ and the input $\ell^1$ norm at most $e^{Cn}$. The loss from replacing the scalar in the untruncated expression is at most $e^{(2C-B)n}$ per original term. The number of subsets is at most $2^{n/D}$. With the stated choices, the entrywise error on summing is at most $2^{-2Hn}$ for large $n$.
* At any other root the absolute value of an entry in an expanded product of maps, including the scalar, is at most $e^{(C\eta+(s+1)\xi)n}$. Only a total length $\eta n$ may use original maps. Thus on an input of $\ell^1$ norm at most $e^{-10 J^2 n}$ the total contribution, even summing all terms and other roots, is at most $e^{-8J^2 n}$ for large $n$.
* At each finite prime a trace entry evaluated on a rational array of maximum $p$-adic norm at most $e^{-10J^2 n}$ has at most that norm. This uses integrality of the trace on $A$ and the ultrametric inequality. No bound on denominators of the coefficients before lifting enters this step.

For a fixed $D$ the maps after lifting have only finitely many possible coefficient arrays over $\mathbf Z$. Expanding them in the power basis uses at most $d^{sn/D}$ terms, since all products of basis elements and the scalar can be kept inside the final scalar. Taking $D$ sufficiently large makes this also at most $e^{\tau n}$. All resulting scalars in the rational trace have at most exponential size by the fixed multiplication table. At an individual complex root the same expansion is possible with complex scalars of at most exponential size.

## What this changes for the orbit

The [wire argument](WIRE-CHAINS.md) only needs an archimedean norm with a multiplicative tensor law, an ordinary triangle inequality and sublinear cost per copy after joining the wires. The entrywise sum norm has these three properties. In the digit argument we can pay its logarithmic dimensional cost by enlarging the auxiliary degree after fixing the list. These are the reasons that (1) can replace the higher-dimensional random lifting argument for this particular use.

[Tests of the ring trace, deterministic rounding and correction expansion](../../scripts/check_digit_trace.py)
