# An input determinant and why splitting the error space fails

[Output masks](MASK-BUDGET.md) · [The two-slot proof](TWO-SLOT-BOUND.md) · [Adelic comparison](DECODED-COMPARISON.md)

**Project derivation for review.** Ordinary determinants can use the **smaller** alphabet in the two-slot comparison when the error is sufficiently small or sufficiently compatible with that alphabet. This does not remove the adelic hypothesis. We show why the common input subspace in the actual transport fails the new test by an exponential margin. The obstruction applies even before any label-dependent translation.

## Quantitative test

Assume the integral bounds (1) in [the output calculation](MASK-BUDGET.md#a-finite-statement-over-the-rationals). Use $N$ labels, three integral $r\times d$ probes per label, $P\times P$ invertible rational transports $R_i$, and decoding over $\mathbf F_p$ for sufficiently large $p$. Use (2) there, **including the differences at the target**. Require a single common input subspace $U\subset B^P$ for all targets, $B=\mathbf F_p^b$. Allow the decoders to vary with the target. Suppose their input index $x$ is read only through $\alpha(x)$ with $M_-$ possible symbols, so the decoder is $K_{\delta(y),\alpha(x)}$. Output symbols $\delta(y)$ can be arbitrary. We need no equal-fibre assumption.

Let $U_\alpha$ consist of the vectors in $U$ supported on columns with input symbol $\alpha$. Write
$$
       E=1-\frac{\sum_\alpha\dim U_\alpha}{Pb},\qquad
       \epsilon=1-\frac{\dim U}{Pb}.
$$
Then $\epsilon\le E\le \min(1,M_-\epsilon)$ by restricting the quotient map to each column block. We prove
$$
       \boxed{\qquad
       \zeta N\left(\sqrt{d(1-E)}-\sqrt{r E}\right)_+^2
                     \ \le\ 14 M_- r .\qquad}                          \tag{1}
$$
In particular, for exact decoding the smaller of the two alphabet sizes suffices in the determinant bound. More generally the input bound has content for $E<d/(d+r)$. The product $M_-\epsilon$ is only a convenient upper bound. If $U$ is itself a direct sum across the symbols, $E=\epsilon$.

### Restricting a label to one symbol

Fix a pair $(\alpha,\delta)$. For each $i$ let $B_i\subset B$ span the images of
$$
                 U_\alpha\longrightarrow B,\quad u\longmapsto(R_i u)_y
                 \quad\text{for all }y\text{ of symbol }\delta .
$$
At target $i$, linearity makes $K_{\delta,\alpha}$ kill $B_j\otimes\operatorname{im}(S_{j1}-S_{ja})$ for all $j\le i$, $a=2,3$. On $B_i\otimes\operatorname{im} S_{i1}$ it sends $w\otimes S_{i1}z$ to $w\otimes z$.

Fix $0<\kappa<d/(d+r)$ and retain only labels with $\dim B_i\ge(1-\kappa)b$ for this pair. For a retained target $i$ take the span of the **ordinary probe differences** through $i$ among the retained labels. Let $s$ be its dimension and $t_i$ the extra dimension of the target columns modulo this span. These are the same ranks in the rational and residue fields after excluding finitely many primes for the finitely many sublists. No basis of $U$ has to lift.

For a basis of $s$ actual difference columns the decoder at $i$, with the first input running over $B$, has image of dimension at most $\kappa b$ per column. Indeed it kills the corresponding $B_j$. Each of the $t_i$ further basis columns costs at most $b$. The target output contains $B_i\otimes\mathbf F_p^d$. Hence
$$
       d(1-\kappa)\le t_i+\kappa s\le t_i+\kappa(r-t_i),
       \qquad t_i\ge d-\frac{r\kappa}{1-\kappa}.
$$
Now use the [determinant replacement argument](MASK-BUDGET.md#a-determinant-that-stays-the-same-at-every-place) on the retained probes with no transport, that is, $P=1$ and one mask there. It gives $\zeta\sum_i t_i\le14r$ for this pair. The determinant proof uses only the ranks at that point. The heights still at least double on the sublist.

### How many pairs are retained?

For each $i,\alpha$, write $I_\alpha=\{x:\alpha(x)=\alpha\}$. Choose $|I_\alpha|$ output rows giving a basis on the input columns of symbol $\alpha$, possible by invertibility. The ranks of the maps $U_\alpha\to B$ at these rows sum to at least $\dim U_\alpha$ because their joint map is injective. There are $P$ chosen incidences per label counting all input symbols, with total deficit at most $EPb$ from the maximum $Pb$. Consequently at least $P(1-E/\kappa)$ incidences per label belong to retained pairs, counting the chosen rows. A pair with output symbol $\delta$ is used at most $|\{y:\delta(y)=\delta\}|$ times for this label. Weighting the pair inequalities by these row counts and summing gives
$$
         \zeta N(1-E/\kappa)\left(d-\frac{r\kappa}{1-\kappa}\right)
                      \le 14 M_- r .
$$
For $0<E<d/(d+r)$ take $\kappa/(1-\kappa)=\sqrt{dE/(r(1-E))}$. This gives (1). Take a limit at $E=0$, and use the trivial bound for larger $E$. An elementary alternative is $\kappa=d/(2r+d)$, giving a target rank of at least $d/2$.

## What actually happens in the Heisenberg boxes

Take the initial transport $P_0$ of the [two-slot argument](TWO-SLOT-BOUND.md#one-transport-shared-by-all-labels) from a list of length $D$ with $m_-$ distinct input centres to one with $m_+$ distinct output centres, each uniform. We now write $b$ for the **one-channel** packet dimension. For sufficiently large $p$ distinct integer centres in this finite union have distinct normal representatives. The three ordinary coordinates $(x_0,y_0,z_0)$ already separate them.

Packets of aperture $a<1/2$ at any such two different centres are disjoint. Choose a first-slot coordinate separating the centres. At either packet the corresponding linear difference from the centre is an increment of positive jet weight. Its power $h=\lfloor aqp\rfloor+1$ kills the jet. A polynomial in this coordinate of degree $<2h$ can be chosen equal to one modulo the first power ideal $(X-c)^h$ and zero modulo the second $(X-c')^h$ by ordinary interpolation. Multiplying by any of the tests of jet weight at most $aqp$ costs first-row degree at most $2(2h-1)+2aqp\le6qp$ for the stated parameters. Thus all tests can be read on one packet while annihilating the other. The [isomorphism on the tests](HEISENBERG-TRANSPORT.md#four-coordinates) proves disjointness. In particular $F_\alpha-F_\delta$ is injective for distinct symbols representing different centres.

Let $\partial=\partial(P_0)$ and
$$
             l=\lfloor\beta n/2\rfloor+1.
$$
Any common subspace constructed by the [subset conditions](TWO-SLOT-BOUND.md#a-common-input-subspace) lies in the kernels of applying $\partial$ in each subset of $l$ coordinates and identity elsewhere. Even **one** such condition forces
$$
       \epsilon\ge(1/m_- -1/m_+)^l .
$$
In fact restricting one input channel to a fixed letter gives $Db/m_-$ dimensions. After $P_0$ the rows with a different centre must vanish in the kernel, by injectivity of the difference of sections. The matching rows have dimension at most $Db/m_+$. Take the product of the resulting rank lower bounds over the subset.

The sharper obstruction concerns $E$. Fix an input **tuple** of letters. On that block, after $P_0^{\otimes n}$, an output row with at least $l$ mismatches must vanish. Indeed apply the subset condition on any $l$ mismatches and apply $P_0$ also to the row indices on the other coordinates. At this output the map following $P_0^{\otimes n}$ is the tensor product of the $l$ injective differences of sections and identities elsewhere. It is injective. Thus the surviving output rows must match at least $n-l+1$ specified positions for some choice of these positions. By uniformity and the union bound, summing across all $m_-^n$ input tuples gives
$$
       \boxed{\qquad 1-E\le m_-^n\binom n{l-1}\,m_+^{-(n-l+1)} .\qquad}    \tag{2}
$$
Here the definition of $E$ uses $P=D^n$ and packet dimension $b^n$. The two boxes have $\log m_-=4L_-+O(1)$, $\log m_+=4vL_-+O(1)$ with $v>4$ and $l-1\le n/2$. The right side decays exponentially in $nL_-$. This is compatible with $\epsilon$ tending to zero. A high-dimensional subspace can lose almost every direction when required to split across the input letters.

This proves a limitation of the **specified** common subspace. It does not rule out a different decoder or an argument using the joint action of the symbols. In particular the [adelic proof](DECODED-COMPARISON.md#extracting-the-two-ranks-directly-from-the-decoded-equations) works with the unseparated subspace throughout.

[Exact rank checks](../../scripts/check_input_masks.py) · [Lean inequalities](../../formal/InputMasks.lean)
