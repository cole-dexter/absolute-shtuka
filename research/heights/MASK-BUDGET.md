# How many decoding rules can a determinant afford?

[Square probes](SQUARE-PROBES.md) · [Second-slot degree](WITT-DEGREE.md) · [Height comparisons](README.md)

**Project derivation for review.** We prove a restricted version of the comparison in the [transport stage of OpenAI's abc manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3107-L3244). It uses ordinary determinants, a common kernel over one finite field and the product formula. It succeeds when the output rows use few different decoding rules. The bound below also quantifies why it misses the range of the manuscript. We do not assume its tensor comparison in this calculation.

## A finite statement over the rationals

Take $N$ labels. For each $i$ we have the three nonzero integral $r\times d$ probe matrices $S_{i\ell}$ and an invertible rational $P\times P$ matrix $R_i$. Set $H_i=Th_i$ in the [notation of the probes](SQUARE-PROBES.md#what-the-finite-obstruction-tests), or take arbitrary positive $H_i$. Use the maximum entry norm and the standard absolute values on $\mathbf Q$. Assume
$$
 \begin{gathered}
 0<\zeta\le1,\qquad H_1\ge (4/\zeta)\log(2Pr),\qquad H_{i+1}\ge 2H_i,\\
 \log\max_\ell\|S_{i\ell}\|_\infty\le 3H_i,\qquad
 \sum_v\min_\ell\log\|S_{i\ell}\|_v\le-\zeta H_i,\qquad
 \sum_v\log^+\|R_i\|_v\le \zeta H_i/4 .
 \end{gathered}                                                         \tag{1}
$$
Partition the output rows $y=1,\ldots,P$ into $L$ classes, called masks, by a fixed function $\delta(y)$. A decoder can depend on the class of the output row, the input column $x$ and the chosen target. It has to work across the entire preceding list.

For a sufficiently large prime $p$ write $B=\mathbf F_p^b$ with $b\ge1$. Suppose for each target $i$ there is a subspace $U\subset B^P$ with $\dim U\ge (1-\epsilon)Pb$, $0\le\epsilon<1$, and maps
$$
 K_{\delta,x}: B\otimes\mathbf F_p^r\longrightarrow B\otimes\mathbf F_p^d.
$$
Use bars implicitly for reduction. For every $u\in U$, output row $y$ and $a\in\mathbf F_p^d$, require
$$
\begin{aligned}
 \sum_x R_{j,yx}K_{\delta(y),x}(u_x\otimes (S_{j1}-S_{j\ell})a)&=0
                      &&(j\le i,\ \ell=2,3),\\
 \sum_x R_{i,yx}K_{\delta(y),x}(u_x\otimes S_{i1}a)&=(R_i u)_y\otimes a .
\end{aligned}                                                          \tag{2}
$$
Here $U$ and the maps may change with $i$. Sufficiently large means only that denominators and finitely many rational ranks fixed below survive reduction.

**Claim.** The number of masks must satisfy
$$
                  \boxed{\displaystyle
                  \zeta N(1-\epsilon)d\le14 Lr .}                         \tag{3}
$$

## Why enough independent columns survive

For each mask $\delta$ form an increasing sequence $W_{i,\delta}\subset\mathbf Q^P\otimes\mathbf Q^r$, starting at zero. At step $i$ adjoin all vectors
$$
       R_{i,y*}\otimes (S_{i1}-S_{i\ell}) e_h
       \qquad(\delta(y)=\delta,\ 1\le h\le d,\ \ell=2,3)
$$
with the row read as a column. Write $s_{i,\delta}$ for the dimension increase. Let $t_{i,\delta}$ be the rank **modulo this enlarged space** of the vectors
$$
                  R_{i,y*}\otimes S_{i1}e_h\qquad(\delta(y)=\delta).
$$
These target columns are used only for testing and do not enter the next step. All ranks here are ranks of finite rational matrices or differences of such ranks. Avoiding the primes dividing a chosen nonzero maximal minor per matrix after clearing denominators suffices.

Sum over masks to obtain $s_i,t_i$. We have
$$
       \sum_i s_i\le LPr,\qquad t_i\ge(1-\epsilon)Pd.                     \tag{4}
$$
The first inequality sums the dimensions of the ambient spaces. For the other, send $z\otimes v$ over the residue field to the linear map
$$
               u\longmapsto\sum_x z_x K_{\delta,x}(u_x\otimes v)
               \qquad(u\in U).
$$
It kills $W_{i,\delta}$ by (2) and sends the target vectors to $u\mapsto (R_i u)_y\otimes e_h$. Across **all** rows the maps $u\mapsto(R_i u)_y$ span a space of dimension at least $\dim U/b$. Indeed a basis of these maps determines $R_i u$, hence $u$, by invertibility. Tensoring with the $d$ distinct basis vectors multiplies the dimension by $d$. Summing the dimensions of the separate spans over masks can only increase the dimension of their combined span. This proves (4) with no loss proportional to the packet size $b$.

## A determinant that stays the same at every place

For one mask keep a nested basis of difference columns, appending $s_{j,\delta}$ columns at each step $j$. At step $i$ take the resulting basis together with $t_{i,\delta}$ independent target columns modulo it. Choose a nonzero square minor of this combined matrix. If there are no columns the determinant is one.

At each place replace the first probe in each target column by a probe of smallest norm there. **The determinant is unchanged.** Each replacement differs from its original by a combination of the retained difference columns. This is why the current differences are added before computing the target rank.

A retained difference column from step $j$ costs at most $(3+\zeta/4)H_j+\log 2$ in the sum of local log bounds, by integrality of the probes and (1). A replaced target costs at most $-3\zeta H_i/4$. The nonarchimedean determinant bound has no factorial loss. At infinity the factorial costs at most $\log(Pr)$ per column. Charge $\log(2Pr)\le \zeta H_j/4$ to each column at its own step, so each difference costs at most $7H_j/2$ and each target saves at least $\zeta H_i/2$. Apply the product formula to the same nonzero rational determinant and sum over masks to get
$$
       \frac{\zeta}{2}t_i H_i\le \frac72\sum_{j\le i}s_j H_j .
$$
Divide by $H_i$ and sum. Each difference column costs at most twice its first charge because the heights at least double. Thus $\zeta\sum_i t_i\le14\sum_i s_i$, proving (3) by (4). [Lean verifies this finite summation](../../formal/MaskBudget.lean) given the rank and determinant inequalities.

## How this applies to the manuscript

Here we use the hypotheses of [transport data and assembly](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3107-L3405) for rational probe matrices. We do not rederive the construction of those data from Witt certificates. Denote its large scale by $B_0$ and its packet dimension by $b_0$ here. Take
$$
 R_i=\bigotimes_{j=1}^n R_{ij},\quad P=D^n,\quad b=b_0^n,\quad L=m_+^n .
$$
The height bound follows by multiplying entry norms in tensor products. The hypothesis on $H_1$ follows if $H_1/(1+\log(rD))$ is large enough for fixed $n,\zeta$. The mask of $y$ is its tuple of output symbols. Compose the tensor of the input sections indexed by $x$ with the target decoder indexed by $\delta$, carrying the probe input unchanged to the decoder. This gives $K_{\delta,x}$.

To see (2), expand the transported input map in each channel as the ideal output section after $R_{ij}$ plus its discrepancy. At most $\beta n$ discrepancy factors are allowed by the stated decoder identities. On the target, a term with at least one such factor has zero projected output since both sections project to the identity. The term with no such factors gives $R_i u$. For more than $\beta n$ discrepancies split each one as $E+E'$ and take the intersection of the kernels of these bad terms over all labels, **before** attaching the probes or applying any decoder.

For a fixed pattern with $a\ge\beta n/2$ factors $E$, every bad map factors through the product of the corresponding common input quotients, retaining the entire input elsewhere. The relative codimension needed for this pattern is at most $e^{-\lambda B_0 a}$. Otherwise there are more than $\beta n/2$ factors $E'$, so even summing the ranks over labels costs at most $N e^{-\kappa B_0\beta n/2}$ in relative dimension. There are at most $3^n$ patterns. Thus the common kernel gives (2) with
$$
 \epsilon\le3^n\big(e^{-\lambda B_0\beta n/2}
                    +N e^{-\kappa B_0\beta n/2}\big) .
$$
This tends to zero for the stated scales, with no factor for the number of masks. This part follows the manuscript's discrepancy estimate.

**Where the proof stops.** We can therefore exclude any such assembly with $m_+^n<\zeta N(1-\epsilon)d/(14r)$. For instance, $m_+\le\exp(B_0)$ would suffice at large scale because $r/d\le e^n$ and $N=\lceil\exp(1000 n B_0)\rceil$. The manuscript has this small bound on the **input** alphabet. Its output alphabet for two Witt slots is the box at scale $v B_0/8$. The three integer coordinates have weights $1,1,2$, so $\log m_+\ge v B_0/2$. Here $\lambda=1/1024$ and $v\lambda\ge\kappa+1$ with $\kappa=10000/\beta$. Thus the raw number of output tuples is far larger than $N$. Interchanging input and output would move the simultaneous small-kernel condition to the wrong side of (2). The [input determinant](INPUT-MASKS.md) gives an interchange for smaller or more structured errors. The constructed common subspace fails that test.

## Why the mask cost matters

A family satisfying (1)–(2) can have $N=L$ at fixed aspect ratio, even with $\epsilon=0$. Take $P=N$, $b=d=1$, $r=3$, $\zeta=1$. Index rows and columns cyclically and let label $i$ act by the permutation $y=x+i\bmod P$. Give each output row its own mask. Take sufficiently large doubling integer heights and probes
$$
                 2^{H_i}e_1,\qquad3^{H_i}e_2,\qquad5^{H_i}e_3 .
$$
They satisfy (1), since the saving is $H_i\log 15$. For each $(y,x)$ there is just one relevant label. For primes above five use the row of the three reciprocal coefficients at that label as $K_{y,x}$. This decodes all labels at once with full input space. The example only concerns (1)–(2). It has no requirement of a small input alphabet or the manuscript's section factorization.

When two output rows are merged, at a fixed $x$ they now contribute two distinct planes of differences in $\mathbf Q^3$ over the full list. The normals are the two nonproportional reciprocal rows. Their planes span the entire space, leaving no target contribution there. A singleton contributes its plane and retains one independent target direction. [The exact check](../../scripts/check_mask_budget.py) runs through all 15 partitions of four outputs and also tests the determinant replacement on dense rational transports. The example shows why a proof that discards the structure of the input sections cannot simply remove $L$ from (3).
