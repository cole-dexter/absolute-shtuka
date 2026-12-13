# A rational height argument from modular geometry

[Input theorems](PLANAR-INPUT.md) · [Grid estimates](SQUARE-GRID.md) · [Deterministic trace](DIGIT-TRACE.md) · [From height to the orbit](WIRE-CHAINS.md)

**Source and status.** This is a conditional paper proof for review. It adapts [OpenAI, *Adelic comparison for tensors and Hodge filtrations*, §§A.2–A.6](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex#L504-L1502). The square amplification, separation on the retained sites and simulation by blocks are the manuscript's methods. We use a simpler real norm, a digit construction for the trace and a restricted comparison at finite primes. We take the [geometric results listed here](PLANAR-INPUT.md#what-we-import) as inputs, especially the existence of a **rational modular spectral plane**. That is still a major external dependency. No claim is made to have independently discovered the proof of abc.

## Result and norms

For the [minimal homogeneous plane](PLANAR-INPUT.md#midpoints-and-a-minimal-plane) $H$, a fixed nonzero rational tensor $X$ and a finite set $\Sigma$ of places containing $2,\infty$ and its denominator primes, take $\delta>0$ and $\sum_{v\in\Sigma}a_v<0$. Use the maximum entry norm at finite primes and the **sum of absolute entries** at infinity. We prove that the following data cannot exist simultaneously for all $v\in\Sigma$ at arbitrarily large powers $m$,
$$
 X^m=E_v+Z_v,\qquad
     H(Z_v)\le m(H(X)-\delta),\qquad
     \log F_v(E_v)\le m a_v.                                           \tag{1}
$$
The pieces are rational and may depend on $m,v$. Powers mean tensor powers. At zero use $-\infty$ for the log norm and the spectral value. As explained [below](#the-application-to-nilradicals), this version of the height hypothesis suffices for the two-slot proof.

## Preparing one tile

Suppose otherwise. Approximate the finitely many positions by rational ones, losing at most a constant times $m$ times their maximum displacement on either side of the spectral inequality by the movement estimate. Keep a strictly positive gap per copy. Use homogeneity and translation invariance to arrange integral offsets $S$ including zero. Let $W_*=1+4l$ where $l$ is a fixed tree length joining the offsets.

Scale each decomposition at power $m$ by the **same** rational $\Sigma$-unit. More precisely take $2\eta=-\sum a_v/|\Sigma|$, prescribe log sizes $-m(a_v+2\eta)$, and round the exponents of the finite primes to nearest integers. At infinity the log error is bounded as well by the product formula. Call the scaled power $T$ and keep the notation $E_v,Z_v$ for its pieces. Thus $T$ is integral outside $\Sigma$, $\log F_v(E_v)\le-\eta m$ and $\log F_v(Z_v)\le O(m)$ by the triangle inequality. The ordinary sum bound gives $H(E_v)\le H(T)+W(S)\log 2$ and $H(Z_v)\le H(T)-m\delta'$ for a fixed $\delta'>0$. Choose a fixed small rational $0<\alpha<1$, then fix $m$ sufficiently large along the assumed sequence so that
$$
 \begin{array}{ll}
 (1-u)\log F_v(E_v)+u\log F_v(Z_v)\le -100,
                                              &0\le u\le\alpha,\\
 (1-u)H(E_v)+uH(Z_v)\le H(T)-100W_*,             &\alpha\le u\le1 .
 \end{array}                                                            \tag{2}
$$
Only factors with positive frequency are counted. A zero product can just be omitted.

## Two comparisons on a fixed list of sites

Use [the grid estimates](SQUARE-GRID.md#statement) with the finite menu of all nonzero $E_v,Z_v$. Keep their $A,N,B,\mathcal U,G_J$ fixed except for the grid size $J$, taking $N>2$. Normalize on $B$ by its reference width. We will obtain three fixed nonzero integral tensors $C,D,Y$ on the retained sites and an integer $m_0\ge1$ such that for all large $J$
$$
 H(Y)<H(D),\qquad D^J\preceq R,\qquad R=G_J^{m_0} C^J.                   \tag{3}
$$
Here the right comparison is the [blocked order](PLANAR-INPUT.md#keeping-the-blocks-bounded) on the whole list, adding trivial legs to the demand. We also need the following property of $Y$.

At a fixed place expand $R^k$ in its tile factors. For each tile factor of $R$, take the sum of all words with a specified number $i$ of $Z_v$ factors in its $k$ copies. Keep the other factors unchanged. Call this array a chunk of length $k$, with weight $\sum(i-\alpha k)$ summed over all tile factors of $R$. A closure means any rational restriction leaving only retained sites. We require that every product of closures of chunks at the same place, of total length $K>0$ and nonnegative total weight, have value strictly less than $p(Y^{JK})$ at **every ordinary** functional on $B$.

For $p\in\mathcal U$ choose the ordinary extension of the upper grid estimate. A type sum of length $k$ costs at most $(W_*/J)k\log2$ above the sum of the selected values by folding. Each occurrence of the tile adds at most $e_x/J$ in the upper estimate, with the average of $e_x$ at most one. By (2) the reference mean is at most $H(T)-100W_*$. With $J^2+O(J)$ tiles and label cost $\le(2A+1)J$, this bounds the value of the product of closures by
$$
                       JK\big(p(C)+m_0(N-10)\big).
$$
For arbitrary $p$ the analogous bound $JK(p(C)+m_0 M)$ holds for some fixed $M>N$ independent of $C,m_0,J$. First contract the hidden sites. Apart from $C$, the retained ends have total log dimension $O(JKm_0)$. Bound the remaining contribution by width times log tensor rank, before applying the retained site maps.

On the ordinary spectrum on $B$, choose continuous functions interpolating between $(-1,M+1)$ off $\mathcal U$ and $(N-2,N-5)$ at $H|_B$ along the straight segment. Approximate these two functions uniformly to within $1/4$ by
$$
          (p(D)-p(C))/m_0,\qquad(p(Y)-p(C))/m_0 .
$$
Indeed differences of spectral values divided by positive integers form a rational vector lattice after taking uniform closure. Products give sums, positive integers give a dense set of constant differences after division, and direct sums of high powers approximate maxima after division by the power. The functions separate points. Apply lattice Stone–Weierstrass, take a common denominator and multiply into a common subtracted tensor. Scalar rescaling gives integral representatives. This ensures the strict upper comparison for closures and $H(Y)<H(D)$.

For a blocked full functional with retained sites of positive width, normalize its restriction to $B$. In $\mathcal U$ the lower grid estimate bounds $p(G_J)\ge(N-1)J$, sufficient for $p(D^J)\le p(R)$. Outside $\mathcal U$ the $C^J$ factor alone suffices. If the retained sites coincide in the spectral metric then the demand has value zero. Thus the [duality test](PLANAR-INPUT.md#keeping-the-blocks-bounded) proves (3).

## Simulating the large-weight terms

For any **fixed finite list** of chunk closures with outputs in the corresponding formats of $D^{Jk}$ at a fixed $J,v$, products with nonnegative total weight can be produced from $Y^{JK}$ with at most $C_\tau e^{\tau K}$ summands, for any prescribed $\tau>0$. Each summand has integral site maps from a fixed finite list acting on bounded blocks made of whole chunks, and a rational scalar of at most exponential size and denominator dividing a fixed integer to power $O(K)$.

To see this, the nonnegative multiplicity vectors satisfying the one rational weight inequality form a finitely generated monoid by Gordan's lemma. For each generator use the strict comparison proved above and ordinary Strassen duality. There is a sufficiently large fixed batch size at which the log copy count per total length is less than $\tau$. Use these batches and only bounded remainders, reordering the chunks as needed. Remainders use elementary exact restrictions of a finite sum of copies from the nonzero supply, and zero products need no terms. Only finitely many maps occur. Clear denominators into the scalar.

Write $R^n=\mathcal F_v+\mathcal C_v$ according as the total weight is negative or nonnegative. This division is independent of how the $n$ positions are partitioned into chunks because it uses only the total count of the $Z_v$ occurrences. For large $J$,
$$
                             F_v(\mathcal F_v)\le e^{-10 J^2 n}.          \tag{4}
$$
Indeed the first bound of (2) gives log cost at most $-100$ per occurrence on average, the word count costs at most $\log 2$ per occurrence, the shared labels cost $o(J^2)m_0 n$ and the fixed $C$ costs $O(J)n$. The norms are multiplicative on tensor products.

## The contradiction

We prove $D\preceq Y$, contradicting (3). Fix a requested accuracy $c\ge1$, a rate $0<\epsilon<1$ and a bound on the initial groups. Put $\tau=\epsilon/100$. Choose $J$ large, put $H_0=(c+4)J$ and require $100H_0<J^2$. By batching as in the [blocked comparison](PLANAR-INPUT.md#keeping-the-blocks-bounded) it suffices to obtain the tests in units of $D^J,Y^J$ at accuracy $(c+1)J$ with any prescribed bound on the initial groups in those units.

Use (3) at accuracy $2H_0$, rate $\tau$ to write
$$
                (D^J)^n=P+G+L
$$
with $P$ formed from $R^n$ by the allowed terms. For this use clear a fixed denominator of $R$ and absorb its power into the scalar. The resulting scalar is at most exponential in size. The maps on hidden sites have no output legs left. Apply [the deterministic trace construction](DIGIT-TRACE.md#applying-the-lift-to-many-blocks) with $H_0$ in place of the precision integer there. Let $U$ be the entrywise trace of the resulting $P'$ over the finite free ring of that construction. It is rational and integral outside $\Sigma$.

At each finite $v\in\Sigma$, replace $R^n$ in that trace by $\mathcal C_v$ to obtain $V_v$. By (4) and integrality the error is at most $e^{-10J^2 n}$ at $v$. At infinity the distinguished root contributes $P$ within $2^{-2H_0 n}$ per entry. At the other roots the sum of the contributions of $\mathcal F_\infty$ is at most $e^{-8J^2 n}$ per entry. Writing $A_\infty$ for the sum of the contributions of $\mathcal C_\infty$ at those roots gives
$$
                 U=P+A_\infty+O(2^{-H_0 n}).
$$
All real errors here are entrywise. The sum $A_\infty$ is real by conjugation.

To express $V_v,A_\infty$ using the smaller supply $Y$, expand their maps on each chunk in the power basis of the fixed ring. Keep the basis factors in the scalar. If the chunk sizes lie in $[D_*,3D_*]$ and there are $a$ tiles per $R$, the expansion of $\mathcal C_v$ has at most $(3D_*+1)^a$ choices per chunk. Nonnegative weight is imposed on the **whole** selection. The number of choices over all chunks is at most $e^{\tau n}$ for sufficiently large $D_*$, chosen after the grid, maps and trace ring. The power basis expansion also costs at most $e^{\tau n}$. The choices give a fixed finite list of rational chunk closures. Apply the preceding simulation at rate $\tau$. All new blocks coarsen whole chunks and hence the initial groups. In the trace the remaining scalars are rational with the denominator and size bounds of the simulation. At infinity take real parts on the scalars of the real arrays. The number of terms is at most a constant times $e^{5\tau n}$ per place, including the initial $P$ and the correction expansion.

Combine the $V_v$ by the Chinese remainder theorem **on the scalars**. For each scalar in the expression for $V_v$ require approximation at $v$ within $2^{-2H_0n}$ and approximation to zero at the other finite places in $\Sigma$ to that accuracy. Require integrality outside $\Sigma$. This is possible by clearing the common denominator and imposing congruences on its other prime factors as well. The total modulus divides a fixed integer to power $O(n)$, so representatives have at most exponential archimedean size. The maps on $Y$ and $Y$ itself are integral. Thus the combined rational array $V$ satisfies the same finite error bounds by ultrametricity.

It follows that $U-V$ is integral everywhere finite and has entries in $2^{H_0 n}\mathbf Z$ by the estimate at two. At infinity
$$
              P=(U-V)+(V-A_\infty)+O(2^{-H_0n}).
$$
Keep the first term as the additional divisible error. Round the scalars in $V-A_\infty$ to dyadic ones with $O(n)$ fractional bits and error at most $2^{-H_0n}$ in the resulting entries, possible since the maps come from a bounded list on bounded blocks. This changes no divisible error. The rate is below $\epsilon$ for large $n$, and the combined high and low errors have the required slack, including $G,L$. This completes the contradiction and proves (1).

## The application to nilradicals

Use (1) in [the wire-chain proof](WIRE-CHAINS.md). There are just two norm adjustments.

* In a chain the log cost of one long wire in the sum norm is $\log d_i$ instead of $\tfrac12\log d_i$. It still vanishes per cell. All finite-place regularization is unchanged.
* In the [decoded finite problem](DECODED-COMPARISON.md#the-finite-problem) replace the half-logarithm in (2) by the full logarithm to pay for the entrywise sum bound. For fixed list and other constants this is still $O(\log q)$ in the final transport precision $q$, and the available log height is at least a positive multiple of $q$. Thus the [two-slot construction](TWO-SLOT-BOUND.md#one-transport-shared-by-all-labels) supplies the stronger hypothesis.

Consequently the [conditional bound for the whole orbit](TWO-SLOT-BOUND.md) follows using the [listed geometric inputs](PLANAR-INPUT.md#what-we-import) and classical mathematics, without taking a separate adelic height result as an axiom. This derivation uses substantial parts of OpenAI's manuscripts, including the idea of encoding digits in simultaneous probes. It has not been checked in a proof assistant. Its last geometric input concerns arbitrary networks of wires, and we have not derived it intrinsically from the arithmetic jet diagram.
