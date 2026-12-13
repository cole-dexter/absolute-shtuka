# Testing all contact lengths with one adelic comparison

[Which tensor is intrinsic?](../foundations/INTRINSIC-TENSOR.md) · [The elliptic addition law](../foundations/ORBIT-BOX.md) · [Height problems](README.md)

**Project derivation for review.** We apply [OpenAI, *Adelic comparison for tensors and Hodge filtrations*, Theorem A.1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf#page=5). All statements about its functionals are conditional on that input. We compute the readings on a three-site family and give a simultaneous test equivalent to the desired orbit bound. The product inequality on this family is automatic. A second obstruction covers arbitrary networks of shared labels with weights applied at individual sites. We give an explicit elliptic tensor that escapes this second argument.

## Every pair of points in the window

For the mark $Z$ on the quotient curve let $F_j$ be its ideal of first contacts over $R=\mathbf Z[1/6]$. Put
$$
       d_j=\#\operatorname{Nil}(R/F_j),\qquad E_j=\log d_j,\qquad d_0=1 .
$$
Thus $E_j=\sum_{r_p=j}(m_p-1)\log p$. The value $d_0$ is a convention for comparing a point with itself. For $i\ne j$, $|i-j|Z$ measures the collision of $iZ$ with $jZ$ up to sign. Apply the first-contact operation to that difference before taking the nilradical.

Choose a list $z_1,\ldots,z_m$ of nonnegative **indices**, allowing repetitions. Put $a_{ij}=d_{|z_i-z_j|}$ and place
$$
                 X=\sum_{i,j=1}^m a_{ij}\,e_{ij}^A\otimes e_{ij}^B\otimes e_i^C .
$$
The first two sites record the entire pair. The third sees its starting index only. Let $u=|AB|>0$ and $w=W(\{A,B,C\})$, the half-perimeter for a triangle. We use natural logarithms. Work over $\mathbf Q(i)$ with the standard metrics and rational entries, so places above one rational prime have total normalized weight one. Denote the local coefficient parameter by $\lambda>0$. Set $u_v=u,w_v=w$ at finite places, adding $\lambda/2$ to **each** at infinity.

**Exact formula.** For arbitrary nonzero rational entries $a_{ij}$, including nonsymmetric arrays, every supported local functional of A.1 gives
$$
 \boxed{\quad
 H(X)=(w+u)\log m,\qquad
 P_v(X)=w_v\log\sum_i
       \left(\sum_j |a_{ij}|_v^{\lambda/u_v}\right)^{u_v/w_v}.\quad}        \tag{1}
$$
In the formula for $H$, rescale the first site to remove the weights. The result is the product of a label shared among three sites and a wire between two.

**Proof of the local formula.** For fixed $i$ the inner sum is a weighted wire at $A,B$ with a unit vector at $C$. Its value is $u_v\log\sum_j |a_{ij}|_v^{\lambda/u_v}$. The outer index $i$ occurs at **every site**, so the outer sum is a direct sum at scale $w_v$. Applying its rule gives (1). Omitting $i$ from one of the first two sites changes this argument.

## How to avoid losing sparse exceptional ranks

For the contact array let $G(\lambda)=\sum_{p<\infty}(H(X)-P_p(X))$, grouping places over the same rational prime. Each finite norm is one because the diagonal entries are one. For $\lambda$ near zero the finite sums are smooth from the right. With
$L=\max_{i,j}\log a_{ij}$, (1) gives
$$
 \boxed{\quad
 G'(0^+)=\frac{1}{m^2}\sum_{i,j}E_{|z_i-z_j|},\qquad
 e^{-\lambda L/u}\lambda G'(0^+)\le G(\lambda)\le\lambda G'(0^+).\quad}    \tag{2}
$$
Indeed put $x_{ij}=v_p(a_{ij})\log p$ and $S_i=\sum_j e^{-\lambda x_{ij}/u}$. The derivative of the finite gap averages $x_{ij}$ with probability
$$
            \frac{e^{-\lambda x_{ij}/u} S_i^{u/w-1}}{\sum_h S_h^{u/w}} .
$$
Since $u\le w$ and $S_i\le m$, this is at least $e^{-\lambda L/u}/m^2$. For the upper bound apply the arithmetic-geometric mean inequality inside each inner sum and then to the outer sum. Summing over primes proves (2).

For the uniform window $0,\ldots,m-1$ we obtain
$$
           T_m:=\tfrac12 m^2 G_m'(0^+)=\sum_{j=1}^{m-1}(m-j)E_j,\qquad
           T_{m+1}-2T_m+T_{m-1}=E_m .
$$
All lengths can be recovered, but small normalized averages do not imply a pointwise bound. For a control family supported at powers of two $j\ge4$, choose a prime $j<p_j<2j$ and take $d_j=p_j^{\lfloor j^2/\log p_j\rfloor}$ there, with $d_j=1$ elsewhere. The supports are disjoint and $T_m=O(m^3)$ even though $E_j/j^2\to1$ on this subsequence. Such data are not claimed to arise from the elliptic curve.

**One positive parameter per window suffices.** At level $n$ take each interior index $1,\ldots,n-1$ once and each endpoint $0,n$ exactly $n$ times. Let $G_n^*$ be the resulting gap. Then
$$
            \boxed{\quad G_n^*(1/n^2)\longrightarrow0
                      \quad\Longleftrightarrow\quad E_n=o(n^2).\quad}       \tag{3}
$$
The derivative in (2) lies between $2n^2 E_n/(3n-1)^2$ and $\max_{j\le n} E_j$. We have $E_j\le \log\#(R/J_j)=O(j^2)$ by the ordinary abscissa height estimate on the fixed elliptic curve, with $J_j$ the entire contact ideal. Thus $L/n^2$ is bounded. If $E_j=o(j^2)$ then $\max_{j\le n}E_j=o(n^2)$ by splitting off any fixed initial interval. This proves both directions. Repetitions in the list are a choice of weighting, with no assertion that the original jets single it out.

## Why A.1 on these tensors does not prove (3)

Apply the same two arithmetic-geometric mean inequalities to (1) with **arbitrary** nonzero rational entries. They give
$$
         P_v(X)\ge(w_v+u_v)\log m+
                      \frac{\lambda}{m^2}\sum_{i,j}\log|a_{ij}|_v .
$$
The last term cancels globally by the ordinary product formula. Thus the sum of $P_v-H$ is at least $\lambda\log m$ even for the sparse control above. This particular product comparison adds no restriction on $E_n$. It also explains why detecting a positive local gap is insufficient.

## A wider obstruction for networks of labels

Begin with a product $Y$ of standard labels $D_{S_e}(q_e)$ on finitely many sites. Group all the registers present at each site $x$ into one leg of dimension $d_x$. On that leg multiply the coordinates by **any** nonzero rational weights $c_{x,i}$, and write $Y_c$ for the result. The weight at a site can depend jointly on all labels present there. For every supported functional,
$$
 P_v(Y_c)\ \ge\ P_v(Y)+\lambda\sum_x\frac1{d_x}\sum_i\log|c_{x,i}|_v .     \tag{4}
$$
Geometrically $H(Y_c)=H(Y)$. As $P_v(Y)$ is given by the shared-label rule, the global inequality again follows by the product formula for arbitrary choices of the weights.

**Proof.** The argument works for any tensor invariant under a group of coordinate permutations acting transitively on the basis at each site. The independent permutations of the labels give this symmetry for $Y$. In the $k$th power of $Y$ project at each site to the words with a prescribed count of every coordinate. The resulting tensors $Y_b$ sum to the power. The number $M$ of possible profiles is at most $(k+1)^{\sum_x d_x}$. At least one nonzero profile satisfies
$$
 P_v(Y_b)\ge k P_v(Y)-O(\log M).
$$
To see this, take the direct sum of the profiles at all sites and fold the blocks. Each folding map has norm at most one at a finite place, at most $\sqrt M$ at infinity. The direct sum costs at most $(W+\lambda/2)\log M$ above the maximum for width $W$. This bounds the implicit constant independently of $k$.

Relabel that one profile by the symmetry group of $Y$. Its local value is unchanged. For a relabeling the scalar gained on the corresponding restriction of $Y_c^{\otimes k}$ is the product of the weights with their relabeled multiplicities. Transitivity gives mean count $k/d_x$ at every coordinate, so some relabeling has log gain at least the average. Project to that profile, use the scalar rule, divide by $k$ and let $k$ tend to infinity. This proves (4) at each place separately. It does not require that the maximizing relabeling be the same everywhere.

## A way out of this obstruction

Three wires on a triangle give the tensor $\sum e_{ij}\otimes e_{jk}\otimes e_{ki}$. The weights in (4) on its eight terms for binary indices always have alternating ratio one. The [orbit tensor](../foundations/ORBIT-BOX.md) generally has a different ratio. The proof there rules out even an arbitrary change of basis reducing it to the wire product. In particular the nilradical version at rank 21 has ratio of 181-adic valuation three. The raw tensor comes directly from the elliptic addition law and determines a [finite descent test](../descent/ORBIT-DESCENT.md).

That removes a specific obstruction. The [triangle calculation](TRIANGLE-COMPARISON.md) nevertheless shows that with the nilradical weights every finite gap is zero on a line. For [shared projective columns](SHARED-COLUMNS.md) the comparison follows from the product formula on minors. A different use of the adelic theorem is to allow a choice of a small representative at each place and test **many** of those choices together. The [decoded comparison](DECODED-COMPARISON.md) applies this idea to the orbit through integral probes.

[Reproducible checks](../../scripts/check_coupled_tensors.py)
