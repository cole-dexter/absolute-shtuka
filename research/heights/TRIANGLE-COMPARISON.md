# What the adelic scores forget about a twisted triangle

[The orbit tensor](../foundations/ORBIT-BOX.md) · [Coupled contact windows](COUPLED-TENSORS.md) · [The decoded equations](DECODED-COMPARISON.md)

**Project derivation for review.** We use the local and geometric rules of [OpenAI, adelic comparison theorem A.1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf#page=5). The product inequality itself will be a consequence on the line. The argument also identifies a substantial complexity-theoretic requirement for the same test to provide any extra restriction in the plane.

Take the binary three-site tensor
$$
 T(w)=\sum_{i,j,k\in\{0,1\}}w_{ijk}\, e_{ij}\otimes e_{jk}\otimes e_{ki},
 \qquad q=\frac{\prod_{\rm odd} w_{ijk}}{\prod_{\rm even} w_{ijk}},
$$
where parity is that of $i+j+k$ and all entries displayed are nonzero. Use the given bases with the usual local norms, three distinct sites with half-perimeter $W$, natural logarithms and price parameter $\lambda>0$. At a finite place $v$ put $W_v=W$ and at infinity $W_v=W+\lambda/2$.

## A consequence for every first-contact scheme at once

Use $w_{ijk}=d_{n-1+i+j+k}$ for $n\ge2$, with $d_l$ the size of the nilradical of the first-contact scheme of rank $l$. These positive integers have disjoint prime supports. For **any three collinear sites** we obtain
$$
 \boxed{\quad H(T)=W\log4,\qquad P_v(T)=W\log4\quad(v\text{ finite}).\quad}       \tag{1}
$$
This holds for every supported local functional, at every positive parameter. The coefficient norm at a finite place is one, so **the finite gap is zero**. The statement applies unchanged to arbitrary positive integers with disjoint prime supports. For example, the tensor of rank 21 has $v_{181}(q)=3$. Replacing $d_{21}$ by $181^{1000}d_{21}$ would change the isomorphism class, with no change in (1) at any rank or finite place. This is a control on the measurement, without a claim that the altered data come from a curve.

For the [raw division polynomial weights](../foundations/ORBIT-BOX.md#the-weights-supplied-by-the-group-law), at a first contact of rank $l\ge4$ the same vanishing applies to the tensor of index $l-2$ in good local Weierstrass coordinates. The section $Z$ has nonidentity reduction there, and only $\psi_l(Z)$ among these four consecutive values vanishes on reduction. One can use the division-polynomial divisor, or the abscissa formula and the fact that the adjacent division polynomials are units. In particular it is possible to reconstruct the curve from a list of **classes** while these local **numbers** are insensitive to the first depth.

## A matching lower bound

For any placement we will use
$$
 \begin{split}
 H(T)&\ge W\log4,\\
 P_v(T)&\ge W_v\log4+\frac{\lambda}{8}\sum_{i,j,k}\log |w_{ijk}|_v .          \tag{2}
 \end{split}
$$
We include the familiar progression-free-set proof of the matching estimate for the matrix multiplication support. It uses only coordinate projections, so arbitrary nonzero weights are allowed. This is the tight-support method of Strassen, in this case with a direct random choice of labels.

In the $m$th power let $I,J,K$ each range over $L=2^m$ binary words. Assign mutually independent uniform labels $\alpha_I,\beta_J,\gamma_K$ in $\mathbf Z/M$ for $M=6L+1$. Retain pairs at the three sites if respectively
$$
   \alpha_I-\beta_J,\quad \beta_J-\gamma_K,\quad
                 (\alpha_I-\gamma_K)/2
$$
belong to a set $D$ without nonconstant three-term arithmetic progressions modulo $M$. Take $|D|=M^{1-o(1)}$. For completeness, choose $h=\lfloor\sqrt{\log M}\rfloor$, $b=\lfloor (M/4)^{1/h}/2\rfloor$ for large $M$ and use the digit vectors of length $h$ in base $2b$ with digits $0,\ldots,b-1$. Take a largest class of equal squared Euclidean length. Its cardinality is at least $b^h/(1+h b^2)$. No carries or modular wraparound occur in the progression equation, and strict convexity on the sphere excludes nonconstant progressions.

A surviving triple must have all three labels equal, an event of probability $|D|/M^2$. Given its three original labels, each different triple sharing a pair survives with probability $1/M$. Thus with conditional probability at least $1-3(L-1)/M>1/2$ there is no such triple. The expected number of isolated edges is at least $L^3 |D|/(2M^2)=4^{m-o(m)}$. Project further onto the pairs belonging to those edges. No other edge is left. This is a diagonal of that size up to permutations.

Geometrically this proves the first lower bound. For the second, relabel the binary indices by independent bit flips, consistently on the two sites carrying each bit. This gives another such matching. Averaged over the flips, its mean log coefficient norm is $m/8$ times the indicated sum, so take a relabeling attaining at least that much. The diagonal direct sum rule and the arithmetic-geometric mean inequality give (2) after division by $m$ and passage to the limit.

On a line, moving the two outer legs to the middle gives $H\le W\log4$ by the leg dimensions. The same geometric upper bound holds for any tensor of these dimensions on this line. Thus (2) and the ordinary product formula imply the global adelic inequality for every $T(w)$ on a line, including weights with denominators. No geometric origin of the entries is needed. To prove (1) we need a sharper **local** argument.

## Suppressing all off-diagonal entries by a code

Suppose the entries are integral at $v$ and every entry of one parity is a unit. If every entry is a unit, (2) and $P_v\le H+\lambda\log F_v$ already give (1) on a line. Otherwise, interchange one bit if necessary to make the even entries units. Set
$$
                     \eta=-\sum_{\rm odd}\log|w_{ijk}|_v>0 .
$$
Use powers of length $m$ divisible by four. A word of even triples is specified by its first pair $I,J$ since $K=I\mathbin{\rm xor}J$. Each of the three pair projections induces a bijection from the four even symbols onto its four symbols. In particular it preserves Hamming distance between words.

Take only even words using each of the four symbols $m/4$ times. From these choose a code $\mathcal C$ of minimum distance $h=\lceil\sqrt m\rceil$. The largest type has at least $4^m/(m+1)^4$ words and each removal in a greedy packing discards at most $\sum_{j<h}\binom mj3^j=\exp(o(m))$ words, so $D_m=|\mathcal C|=4^{m-o(m)}$. Retain at each site just its projections of the code and use the corresponding codewords as labels there.

Any surviving triple of words has all three pair marginals uniform. Its eight counts must be **constant within each parity**. Indeed moving across an edge of the binary cube replaces a count $a$ by $m/4-a$ by the two-symbol marginal. In particular there are $b$ occurrences of each odd symbol. The even-only terms now form a diagonal of size $D_m$, with all weights units. In a nondiagonal term at least two site labels differ. At every position of even parity all three labels agree. Thus $4b\ge h$. Every such coefficient has norm at most $\exp(-\eta h/4)$.

Write the restricted tensor as $U=D+E$ with $D$ this diagonal. Since each site now has dimension $D_m$, collinearity gives $H(E)\le W\log D_m$ even if its coefficients are arbitrary. It is important to use the reduced dimensions here. The upper bound on local prices and the direct sum and folding rules at $v$ give
$$
 \begin{aligned}
  P_v(E)&\le W\log D_m-\lambda\eta h/4,\\
  D_m=e^{P_v(D)/W}
     &\le e^{P_v(U)/W}+e^{P_v(E)/W}
       \le e^{mP_v(T)/W}+D_m\exp(-\lambda\eta h/(4W)).
 \end{aligned}
$$
The sign on $E$ is harmless. Taking logarithms and dividing by $m$ proves $P_v(T)\ge W\log4$. The opposite inequality follows from the norm-one upper bound. For first-contact sizes each prime can divide entries of only **one Hamming weight**, hence of only one parity. This proves (1).

The same proof, allowing arbitrary valuations for both parities and interchanging the roles to keep the larger product, gives a strengthened lower bound on a line,
$$
 P_v(T)\ge W\log4+\frac{\lambda}{4}
         \max_{\sigma\in\{\rm even,odd\}}\sum_{\sigma}\log|w_{ijk}|_v .
$$
Indeed the diagonal weight is common, and dividing by it leaves the ratio between the parity products raised to $b$. Equality of the two products in norm is covered by (2).

## What could genuinely change in the plane?

The estimate (2) holds off a line as well. Therefore **if** $H(T)=W\log4$ then the global product inequality for this tensor again follows from the scalar product formula. Any extra force from that single product inequality would require
$$
                    H(T)>W\log4 .
$$
This would imply $\widetilde R_K(T)>4$, where $\widetilde R_K(T)=\lim_m \operatorname{rank}_K(T^{\otimes m})^{1/m}$ is asymptotic tensor rank. In fact a rank decomposition is a restriction of a diagonal, so $mH(T)\le W\log\operatorname{rank}_K(T^{\otimes m})$. The limit exists by submultiplicativity. The same argument bounds $H$ by asymptotic rank over the algebraic closure. For a tensor power and a decomposition there, take a finite extension of degree $e$ containing its entries. Each product of any number of copies of this decomposition descends with a rank overhead at most $e^3$ by expanding three vectors in a field basis and projecting scalars back to $K$ by a linear retraction. The overhead disappears on taking roots.

Such a strict inequality would thus give a counterexample to the asymptotic rank conjecture already for a concise $4\times4\times4$ tensor. We use no conjecture in (1) or (2). We do not assert that strict inequality is possible or that it would suffice. This test concerns the single product inequality. The [choice of different representatives at different places](DECODED-COMPARISON.md) uses additional operations and a different geometry.

[Exact finite checks of the code and the matching](../../scripts/check_triangle_comparison.py)
