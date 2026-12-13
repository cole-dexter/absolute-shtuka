# Measuring the coordinates before computing the contact ideal

[Window test](COUPLED-TENSORS.md) · [Evaluation matrices](MATRIX-PROFILE.md) · [Adelic comparison](DECODED-COMPARISON.md)

**Project derivation for review.** Assume the rules of [OpenAI's adelic tensor theorem A.1, §A1](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf#page=5). We do not assume its global product inequality in the proof below. We obtain an exact finite-place formula for a tensor with an arbitrary list of vector coefficients, including dependent vectors. On a line the resulting product inequality follows already from the product formula on minors. This narrows the search for a useful comparison even when the tensor is built from the orbit **before** computing any ideal.

## A collision

Put the sites $A,B,C$ in this order on a line with $|AB|=x>0$ and $|BC|=y>0$. Use the same letter $A$ for the coefficient site throughout. For a matrix $M$ of nonzero columns $v_1,\ldots,v_N$ let
$$
                   X(M)=\sum_i v_i^A\otimes e_i^B\otimes e_i^C .
$$
At a finite place take two independent primitive integral columns $v_1,v_2$, each of maximum norm one. Let $\delta=\|v_1\wedge v_2\|$, the maximum absolute value of their two-row minors. Then
$$
 \boxed{\quad H(X)=(x+y)\log2,\qquad
         P_v(X)=y\log2+x\log(1+\delta^{\lambda/x}).\quad}                \tag{1}
$$
Here $H$ uses the original field, and $\lambda>0$ scales the coefficient cost for $P_v$. The statement about $H$ assumes independence also on the generic fibre, which follows for columns defined there. For projective sections of a separated scheme with a common closed immersion, those minors cut out their coincidence. Indeed the diagonal of projective space is cut out by them, and the immersion is a monomorphism. In the quotient elliptic model take the columns of $O,[j]Z$. At a good prime $p$ this gives $\delta=p^{-v_p(J_j)}$, using the primitive local coordinates. Thus $2(H-P_v)'(0^+)$ reads exactly $v_p(J_j)\log p$. A first contact of depth two at 181 can be read directly from the coordinates.

This uses the lattice and metric of the chosen presentation. Multiplying one input column by a local nonunit without changing its lattice changes the reading. A common extension of the model to a number field preserves the normalized answer. Renormalizing the first layer after ramification has the [different effect](../foundations/INTRINSIC-TENSOR.md#the-tensor-of-first-contacts) already discussed for ideals.

## The general formula

Use natural logs. A matrix $D$ of rank $r$ has positive local sizes $s_1\ge\cdots\ge s_r$. These are the absolute values of the Smith entries over a finite completion, or the positive singular values at infinity. Set
$$
            L_v(D)=x\log\sum_{j=1}^r s_j^{\lambda/x},\qquad
            L_0(D)=x\log\operatorname{rank}D .
$$
At infinity $L_v$ deliberately uses $x$, **without** the added $\lambda/2$ of the archimedean wire. Our result there is a lower bound.

For $k\ge1$ let $\tau$ run over the possible counts of the $N$ symbols in a word of length $k$. Restrict $M^{\otimes k}$ to the $K_\tau$ columns of that type and denote the matrix by $M_\tau$. Then
$$
 \begin{aligned}
 H(X)&=\lim_{k\to\infty}\frac1k\max_\tau\big(L_0(M_\tau)+y\log K_\tau\big),\\
 P_v(X)&=\lim_{k\to\infty}\frac1k\max_\tau\big(L_v(M_\tau)+y\log K_\tau\big)
                                      &&(v\text{ finite}),\\
 P_v(X)&\ge\sup_{k,\tau}\frac1k\big(L_v(M_\tau)+y\log K_\tau\big)
                                      &&(v\text{ archimedean}).           \tag{2}
 \end{aligned}
$$
These conclusions hold separately for each supported functional. There is no choice of maximizing type required to work at several places.

## Removing the limit at a transitive list

First suppose the list has $K$ columns and a group permutes them transitively, with each permutation implemented by an isometry on the coefficient space. A common example is a single type, with simultaneous permutation of tensor positions. We claim the exact finite value $y\log K+L_v(M)$, the analogous geometric equality and the archimedean lower bound at this one list.

**Upper bounds.** Move $C$ to $B$ at cost $y\log K$. Grouping the two labels there gives the matrix $M$ up to zero columns. Matrix reduction by integral isometries at a finite place and the direct sum rule give $L_v(M)$. The geometric bound uses rank. This step would give the larger archimedean scale at infinity.

**A finite place.** Choose a positive size $s$ and let $d$ count the entries of size at least $s$. By integral row operations, projection and scaling down the larger entries, produce $\xi D$ with $|\xi|=s$, $D$ integral of full row rank $d$ modulo the maximal ideal. Its reduced row space is invariant under the transitive column permutations. In detail, if $\mathcal L$ is the integral row span of $M$, that space is the reduction of
$$
                  (\xi^{-1}\mathcal L)\cap\mathcal O_v^K .
$$
Smith form proves the assertion and the isometries preserve $\mathcal L$. Only row operations are applied to the tensor at this stage. The column operations of a Smith decomposition are used to prove existence and describe the row space.

A basis of the reduced column matroid has size $d$. A uniformly permuted copy under this group meets any set of at least $K/2$ remaining columns in at least $d/2$ elements **on average**. Thus one can remove disjoint independent groups, each of size at least $d/2$, until their union covers $K'\ge K/2$ columns. There are at most $2K/d$ groups.

Restrict to the selected columns and at $B$ replace each symbol by its group index. This is a contraction at a finite place, since each entry is integral. Move that index to $A$ at cost at most $x\log(2K/d)$. The resulting matrix from $C$ now has $K'$ independent columns modulo the maximal ideal after removing $\xi$. Within one group this was the selection rule and different groups have disjoint rows. Thus
$$
 P_v(X)\ge (x+y)\log(K/2)+\lambda\log s-x\log(2K/d)
          = y\log K+x\log d+\lambda\log s-O_{x,y}(1).                    \tag{3}
$$
Over the generic field the same proof with an ordinary column basis and no scaling gives the geometric lower bound with $d=\operatorname{rank}M$.

**At infinity.** Truncate the singular value decomposition at the same threshold and scale down as above to get $sD$, where $D$ has orthonormal rows. The spectral projector $D^*D$ is invariant under column permutations because $M^*M$ is. All columns of $D$ have squared norm $d/K$. From at least $K/2$ remaining columns form the $d$-row matrix $D'$. The eigenvalues of $D'D'^*$ are at most one and sum to at least $d/2$. At least $l=\lceil d/4\rceil$ of them are at least $1/4$.

Choose $l$ remaining columns forming a block $D_I$ with
$$
        \det(D_I^*D_I)\ge 4^{-l}/\binom K l\ge(l/(4eK))^l .
$$
Indeed the sum of these principal minors is the $l$th elementary symmetric function of the eigenvalues, and $\binom K l\le(eK/l)^l$. Iterate up to coverage $K'\ge K/2$ by disjoint blocks of exactly this size. The group-index map at $B$ now costs a factor $1/\sqrt l$ to make it a contraction. After moving that index to $A$ the resulting full-column-rank matrix has geometric mean singular value at least $s/\sqrt{4eK}$, by the determinant bound for the separate blocks. The archimedean direct sum rule and arithmetic-geometric mean give
$$
 \begin{aligned}
 P_v(X)&\ge(x+y+\lambda/2)\log K'
               +\lambda\log(s/\sqrt{4eK})-x\log(K/l)\\
       &\ge y\log K+x\log d+\lambda\log s-O_{x,y,\lambda}(1).
 \end{aligned}
$$
The extra archimedean half in the wire scale is needed here. The occurrence of $e$ in this estimate denotes the base of natural logs.

**Removing the constants.** For any decreasing sequence of $r$ positive sizes,
$$
       \sum_j s_j^{\lambda/x}
           \le (1+\log r)\max_j j\,s_j^{\lambda/x}.
$$
Use the maximizing size in (3) or its archimedean version. Apply the estimate to the $h$th tensor power of the **whole transitive list**. It is still transitive, all the sizes multiply, and so $L_v$ adds exactly. The loss is at most $O(1)+x\log(1+h\log r)$. Divide by $h$ and let $h$ tend to infinity. This proves the claim.

## Arbitrary lists and the two-column case

Every type is transitive as above. Projecting onto it is a contraction at one of the two label sites, so (2) follows in the lower direction. Conversely, the sum over the at most $(k+1)^N$ types costs at most $O(\log(k+1))$ above the maximum by the direct sum and folding rules for $H$ and at a finite place. This proves both asserted limits.

For two independent primitive columns over a discrete valuation ring, an integral isometry interchanges them after unit rescaling of one column. In suitable integral coordinates the two columns are $e_1$ and $a e_1+t e_2$ with $|t|=\delta$. For $|t|<1$ the coefficient $a$ is a unit. One can **first rescale the second column by a unit**, compensated on the label leg, so it is $e_1+t'e_2$. Now $e_1\mapsto e_1+t'e_2$, $e_2\mapsto-e_2$ is the required involution. For $|t|=1$ use the two columns as part of an integral basis. The singular sizes are $1,\delta$. The transitive result gives (1). The geometric answer follows from independence.

## The product comparison follows from minors

Fix any finite set $\Sigma$ containing the infinite places and the places of denominators of $M$. For each $k$ choose a type maximizing the **geometric** expression in (2). Put $D=M_\tau$, $r=\operatorname{rank}D$, $K=K_\tau$. Let $V_v(D)$ be the norm of the vector of all $r$-minors, Euclidean at infinity and maximum at finite places. It equals the product of the nonzero local sizes by the exterior power. For every $v$ the lower bounds above give
$$
      kP_v(X)\ge y\log K+x\log r+(\lambda/r)\log V_v(D).
$$
The last term has nonnegative weighted sum over $\Sigma$ by the product formula on any one nonzero minor. Outside $\Sigma$ all minors are integral. Summing, dividing by $k$, and using the geometric limit in (2) yields
$$
                    \sum_{v\in\Sigma} n_v(P_v(X)-H(X))\ge0 .
$$
This order of limits avoids summing a per-place error over infinitely many primes. The rule $P_v\le H+\lambda\log F_v$ gives nonpositive summands outside the fixed denominator set. Let $\Sigma$ increase to all places. Thus even before expectation, the global bound on every such tensor follows from the elementary minor inequalities and the local rules.

**Scope.** The conclusion uses collinearity with the coefficient site at an endpoint. It does not treat arbitrary placements, operations involving different tensors at different places, or the [twisted triangle based on the addition law](../foundations/ORBIT-BOX.md). The collision formula uses the actual point. The negative result is about what the product comparison can add on this format by itself.

[Finite tests of the packing, sizes and collisions](../../scripts/check_shared_columns.py)
