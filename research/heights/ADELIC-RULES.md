# Which parts of the adelic theorem enter the orbit bound?

[Decoded comparison](DECODED-COMPARISON.md) · [The two-slot bound](TWO-SLOT-BOUND.md)

**Source and status.** This is an exposition and dependency check of [OpenAI, *The abc conjecture*, §§9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L3412-L4133), specialized to the input used in our project. The exterior construction and the integral copying device are from those sections and their references. We assume [OpenAI, *Adelic comparison for tensors and Hodge filtrations*, Theorem A.1, parts 1–3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf#page=5). We do not verify the construction of its functionals here.

## Input

Fix a totally imaginary number field, for us $\mathbf Q(\sqrt{-3})$. Place the grouped tensor legs at finitely many points in the plane. The width $w$ of a finite set is half the perimeter of its convex hull, length on a segment and zero at a point. Use natural logs. With absolute values extending the standard ones and weights $n_v=[K_v:\mathbf Q_{v_0}]/[K:\mathbf Q]$, the assumptions used are as follows.

* A common real value $H$ on nonzero tensors is invariant under nonzero scalars, additive on tensor products and nonincreasing under separate linear maps at the sites. A direct sum with a separate block label at **all sites** has value $w\log\sum_i\exp(H_i/w)$, with maximum at width zero.
* For each $\lambda>0$ and each place there are probability measures on local values $P_v$. These add on products, take the value $\lambda\log|c|_v$ on scalars and do not increase under contractions at individual sites. The direct sum rule uses the same $w$ at finite places, and $w+\lambda/2$ at infinity. Tensor norms $F_v$ use maximum at finite places and Euclidean at infinity.
* With value $-\infty$ at zero, for nonzero rational or $K$-tensors the supported local values satisfy
$$
           P_v(X)\le H(X)+\lambda\log F_v(X),\qquad
           \sum_v n_v(\mathbf E P_v(X)-H(X))\ge0 .                        \tag{1}
$$
  The same $H$ works for all $\lambda$. This last point allows us to use one comparison at a small scale and another at a large scale.

Write $J$ for $H$ or for a supported local value at a **finite** place. Folding a direct sum at all the sites gives the ordinary-sum upper bound
$$
                        e^{J(\sum X_i)/w}\le\sum_i e^{J(X_i)/w}
$$
for $w>0$. The maximum rule holds at zero width. A shared label of size $d$ costs $w\log d$. In particular a wire between two points costs their distance times $\log d$. Contracting one end of a wire with an existing leg moves that leg to the other end, with the same upper bound on the cost. Both maps use integral entries. Over the generic field a nonzero matrix has value distance times log rank by reduction to a wire.

## Different choices at different places

Suppose $X=E_v+Y_v$, $E_v\ne0$, with a finite menu of such decompositions over $K$, and
$$
 \sum_v n_v\log F_v(E_v)\le-\sigma h,\quad
 \sum_v n_v\log^+ F_v(E_v),\ \sum_v n_v\log^+ F_v(Y_v)\le10h ,
 \qquad \sigma>0,\quad h>2\log(2)/\sigma .
$$
Take $\log^+0=0$ and $w>0$. Put $\theta=\sigma/(2(\sigma+20))$. Then
$$
                   H(X)\le\max_v H(Y_v)+w\log\frac3{2^\theta-1}.         \tag{2}
$$
Here and below the value of $X$ is finite. Choose one finite set of places including infinity outside which all the nonzero tensors in the menu and $X$ have norm one. In the $k$th power at each selected place collect the terms with at most $\theta k$ factors $Y_v$ in a sum $U_v$, and the rest in $Z_v$. Write $e_v=\log F_v(E_v)$, $y_v=\log^+ F_v(Y_v)$. Then
$$
  \log F_v(U_v)\le k a_v,\qquad
  a_v=(1-\theta)e_v+\theta\max(e_v,y_v)+\mathbf1_{v\mid\infty}\log2 .
$$
The weighted sum of $a_v$ on the selected set is at most $-\sigma h/2+\log 2<0$.

If (2) fails, put $u=\exp((\max_v H(Y_v)-H(X))/w)$. The ordinary sum bound on $X-Y_v$ gives $\exp((H(E_v)-H(X))/w)\le1+u$. In the sum for $Z_v$ multiply the terms with $j$ factors $Y_v$ by the upper weight $2^{j-\theta k}\ge1$. The binomial theorem yields
$$
          \exp((H(Z_v)-kH(X))/w)\le ((1+3u)/2^\theta)^k .
$$
Thus $H(Z_v)\le k(H(X)-\delta)$ for one $\delta>0$, while $H(U_v)\le kH(X)+w\log2$ by subtraction. Also $\log F_v(Z_v)\le k\max(a_v,\log F_v(X))+\log2$. Choose $\lambda>0$ small enough that $\lambda(\max(a_v,\log F_v(X))-a_v)<\delta/2$ at all selected places. By (1) both local summands now have value at most $k(H(X)+\lambda a_v)+O(1)$. Their sum costs an additional bounded amount even at infinity, since the two-block folding maps have norm $\sqrt2$ there. Divide by $k$ and take the limit. Outside the selected set $P_v(X)\le H(X)$ already. The negative sum contradicts (1), proving (2).

## Using a common residue comparison

Fix a finite list of nonzero tensors and bounds $W_0,D_0$ for widths and the exponents in a size bound of $p^{D_0}$ entries. The list is fixed before $p$ grows. Choose $\lambda>W_0D_0+1$ and take $p$ tending to infinity along split primes. For each fixed tensor the gaps $H-\mathbf E P_v$ are nonnegative at almost every place and summable there by (1), since the exceptional positive contributions are bounded. The weights are bounded below for this fixed field. Consequently at each sufficiently large $p$ a single supported functional at a place over $p$ can be chosen whose gaps for the whole list are $o(1)$. Use the sum of the nonnegative gaps and twice its expectation, or almost sure equality when that expectation is zero.

For a nonzero residue tensor define $H_p$ by taking the chosen functional on any integral lift. A unit entry gives a lower bound zero by extraction. Two lifts differ by entries divisible by $p$. The coordinate tensor expansion gives that difference value at most $(-\lambda+W_0D_0)\log p\le-\log p$. The ordinary sum bound in both directions shows the values of the lifts differ by at most $W_0\log(1+p^{-1/W_0})=o(1)$, uniformly, with equality of values at zero width. Set $H_p(0)=-\infty$.

Lift any fixed number of integral operations, using zero lifts at zero. Products, the direct sum rule, restrictions and the ordinary sum upper bound therefore hold for $H_p$ up to $o(1)$ within the chosen formats. A zero output is handled directly in any upper bound. A matrix can be converted to a wire of its **residue rank** and back by maps over $\mathbf F_p$, which can then be lifted. There is no inference that its original rank survived reduction. The same lift at several placements allows the next two comparisons to pass to $H_p$. Their proofs use unrestricted tensor powers at a fixed $p$ **before** taking the residue comparison.

## Convexity of joint motion

Here is the argument for $J$ used to pass from four positions to two ranks. It uses exterior multiplication and contraction as in [OpenAI, *Euclidean geometry in the asymptotic spectrum of tensors*, §3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf). For fixed legs and tensor, $J$ is jointly convex in all positions.

Move one leg of dimension $q>1$ from $a$ to $b$ at distance $d>0$. Let the two costs be $N_a,N_b$. Take $k$ copies with this leg grouped into size $Q=q^k$, and let $X_j$ be its slices. On exterior degree $l$, with $R=\binom Ql$ and $R_\pm=\binom Q{l\pm1}$, use exterior multiplication $L_i$ by $e_i$ and contraction $D_j$ by the dual basis. Then
$$
      X_i\otimes I_R=\sum_j X_j\otimes D_jL_i+\sum_j X_j\otimes L_iD_j .
$$
The identity wire has ends at $a,b$. At $z=(1-u)a+ub$ put the new free index $i$. In the first sum place the old index $j$ at $b$ and the operation $L_i$ at $z$. This uses wires of dimensions $R,R_+$ on $az,zb$. In the second use the old index at $a$ and wires $R_-,R$. The matrix products give the contractions, all with integral entries. Subtract $d\log R$ and divide by $k$. The two bounds are
$$
               N_b+(1-u)c+o(1),\qquad N_a-u c+o(1)
$$
whenever $d\log(R_\pm/R)/k\to\pm c$. Every $|c|\le d\log q$ is available. For $c>0$ take $l=\lfloor Q^{1-c/(d\log q)}\rfloor$, for negative $c$ take the complement of that level for $-c$, and at zero take a middle level. These limits follow from $R_+/R=(Q-l)/(l+1)$ and $R_-/R=l/(Q-l+1)$. The wire moving bound permits $c=N_a-N_b$. The two upper bounds agree and the ordinary sum costs only $O(1/k)$ after normalization, proving convexity in one leg.

For joint motion induct on the moving legs, separating one as above. Make a table $N$ with rows $j=0,1$ for all remaining legs at their joint start or end, columns $a,b$ for this leg. Set $\delta_j=N_{ja}-N_{jb}$. Separate interpolation from the induction hypothesis gives the desired diagonal bound plus a correction,
$$
       F_\eta(N)=(1-u)N_{0a}+uN_{1b}+\eta(\delta_1-\delta_0),
                  \qquad \eta=u(1-u).
$$
The four weights are nonnegative through this range and sum to one. If this bound holds universally at $\eta$, use the exterior identity with the wire stationary and $c=(\delta_0+\delta_1)/2$. For each exterior summand, at the endpoints both operations can also be applied entirely at the old site, using the local end of the identity wire and its free matrix indices. Hence in the same normalization the upper tables have rows
$$
   (\min(N_{ja},N_{jb}+c), N_{jb}),\qquad
   (N_{ja},\min(N_{jb},N_{ja}-c))
$$
up to $o(1)$. Their column differences are $\min(\delta_j,c)$ and $\max(\delta_j,c)$. For both tables the signed change in this difference is half the original change. Neither diagonal entry increased. Apply the universal bound at $\eta$ to each summand, substitute its upper table by nonnegativity, combine and let $k$ grow. This gives $F_{\eta/2}(N)$. Iteration proves the diagonal bound, as claimed.

For a rectangle $[0,\ell]\times[0,t]$, each corner $(x,y)$ is the midpoint of $(2x,0)$ and $(0,2y)$. Use a common lift and the preceding residue argument. If the two ranks are respectively across columns and across rows,
$$
                      H_p\le \ell\log r_h+t\log r_v+o(1).                \tag{3}
$$

## Copying an already shared index

If two legs at $a,b$ are supported on equal letters $x\in\{1,\ldots,M\}$, copying that letter to $z$ costs at most
$$
                   (|az|+|zb|-|ab|)\log M .                              \tag{4}
$$
Use the integral quadratic selection of [the abc manuscript, §10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L4028-L4093). Keep $x$ in both old legs. Supply a wire $i$ of size $M$ on $az$ and $j$ of size $2M$ on $zb$. At $a$ output $i$, at $z$ output $y=j-i$, and at $b$ output $j-x$, omitting out-of-range outputs. Select $x=y$ by assigning integer weights $x^2+2xi$ at $a$, $y^2$ at $z$ and $-2xj$ at $b$. Their sum is $(x-y)^2$. In $k$ copies sum over all choices of three total weights adding to zero. Each individual total can be imposed at its own site, with integral maps. There are polynomially many choices in $k$ at fixed $M$, and a sum of squares vanishes only if each position matched. There is then a unique $j=i+x$, so the output includes an independent $M$-wire on $ab$. Subtract its cost, divide by $k$ and take the limit to remove the polynomial number of summands. Applying the resulting inequality to grouped powers of the original label removes the extra $|zb|\log2$ by a second limit. This proves (4). For residue tensors choose a lift supported on equal letters before applying the argument.

Equations (2)–(4) and the elementary operations above are precisely the consequences required in [the comparison of the decoded equations](DECODED-COMPARISON.md). The large-prime limit for a fixed list does not give an effective starting prime.
