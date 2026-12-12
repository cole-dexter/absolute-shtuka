# How much of the second Witt slot must a certificate use?

[Square probes](SQUARE-PROBES.md) · [Two slots on the cubic](CUBIC-JETS.md) · [Height comparisons](README.md)

**Project derivation.** The [square probes](SQUARE-PROBES.md#integral-matrices-and-the-saving) use one polynomial matrix to make three integral matrices agree near a list of points. We prove a restricted finite obstruction by ordinary lattice geometry. On a sufficiently long, separated list, the certificates cannot use just the first Witt slots. More generally, after deleting all terms of low total degree in the second slots, the remaining coefficient matrices must still have high row rank on average.

This argument is independent of the [finite obstruction theorem in OpenAI’s abc manuscript](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L769-L825). It covers only a range of second-slot degrees. The [cubic construction](CUBIC-JETS.md#statement) allows higher degrees, so the global estimate still requires another argument.

## Precise bound

Fix $0<\rho,\zeta\le1$, $k\ge100/\zeta$, a dimension $f\ge1$, and $L$ integer vectors $z_j\in\mathbf Z^f$ with real log heights satisfying
$$
 h_1\ge k\log 2,\qquad h_{j+1}\ge\Lambda h_j,\quad \Lambda>1,\qquad
 \|z_j\|_\infty\le\exp(2h_j/k).
$$
For a positive integer $T$ take three nonzero integral $r\times d$ matrices $S_{ji}$ per label $j$, with $d\le r$. Assume [the two bounds (3)](SQUARE-PROBES.md#what-the-finite-obstruction-tests) with maximum entry norms. In particular these hypotheses apply to the Taylor matrices (4) whenever the saving there holds. Put
$$
 A_j=\max_i\|S_{ji}\|_\infty,\qquad B_j=\min_i\|S_{ji}\|_\infty,\qquad
 M_j=\operatorname{lcm}_{i}\operatorname{content}(S_{ji}),
$$
where content means the positive gcd of the entries. The two bounds say exactly
$$
 \log A_j\le3Th_j,\qquad \log(M_j/B_j)\ge\zeta Th_j.                 \tag{1}
$$
Indeed, the minimum at a finite prime takes the largest of the three content valuations.

Use $f$ Witt vectors of length two, with base slots $X$ of weight one and second slots $Y$ of weight $p$. A certificate for target $j$ at prime $p$ is a $d\times r$ polynomial matrix $G_j(X,Y)$ over $\mathbf F_p$ of weight at most $8Tp$. At every label $a$, the three products $G_j S_{ai}$ must agree through weight $\rho Tp$ after Witt translation by $z_a$. At $a=j$ this common jet must be $I_d$. Polynomials here are formal, without identifying functions on finite fields.

Fix $0\le\sigma<\rho$. Delete the terms of $G_j$ of total $Y$-degree at most $\lfloor\sigma T\rfloor$. Lay out the remaining coefficients in a matrix with $d$ rows and columns indexed by the original column and monomial. Write $m_j$ for its **left nullity** over $\mathbf F_p$. Thus $m_j$ counts independent constant row combinations of $G_j$ having low second-slot degree. Set
$$
 l=\lfloor(\rho-\sigma)T\rfloor-f,\qquad D=8T+l,\qquad
 b_s=\binom{s+f}{f},\qquad N=r b_D .
$$

**Theorem.** If $l\ge0$ and $\log(2N)\le(23/100)\zeta Th_1$, then for all sufficiently large $p$, any certificates for these data satisfy
$$
 \boxed{\displaystyle
 \sum_{j=1}^L \frac{m_j}{d}
 \le \frac{7\Lambda}{\zeta(\Lambda-1)}\frac{r}{d}\frac{b_D}{b_l}.}      \tag{2}
$$
One may sum over just the available targets. The prime threshold depends on the fixed integral data, including $T$, and is independent of the certificates. Each target may use a different prime above the threshold.

In particular, suppose that along an unbounded sequence of $T$ the row counts grow at most polynomially and $r/d\le A_0$, with the heights and list fixed. If at each such $T$ every target has certificates of total second-slot degree at most $\sigma T$ at arbitrarily large primes, then
$$
 L\le\frac{7\Lambda A_0}{\zeta(\Lambda-1)}
       \left(1+\frac{8}{\rho-\sigma}\right)^f.                          \tag{3}
$$
Indeed the size conditions eventually hold, every $m_j=d$, and $b_D/b_l$ tends to the last factor. For general certificates the same upper bound applies to the limsup of the sum of nullity fractions when the primes clear the threshold for each $T$.

## Extracting an ordinary polynomial row

Fix a target $j$ and any constant row $c\in\mathbf F_p^{1\times d}$ in the nullspace above. Write $P=cG_j$. For any label $a$ use as an error either $P(S_{a1}-S_{ai})$ or, at the target, $PS_{j1}-c$. Each error $E$ has total $Y$-degree at most $\lfloor\sigma T\rfloor$. Write the Witt input at $a$ as $(x,y)$, with $x=\bar z_a$. Its translation has the triangular form
$$
 X=x+\xi,\qquad Y=y+\eta+C_x(\xi).
$$
For a coefficient of $\eta^\beta$ in the translated error, all powers of $\xi$ through total degree $\lfloor\rho Tp\rfloor-p|\beta|$ vanish. Since $|\beta|\le\sigma T$, every such coefficient vanishes through ordinary degree $\lfloor(\rho-\sigma)Tp\rfloor$. Substitution of $\eta=-y-C_x(\xi)$ preserves that ordinary vanishing, even when $y\ne0$. It gives precisely $E(x+\xi,0)$.

Write uniquely
$$
 P(X,0)=\sum_{I\in\{0,\ldots,p-1\}^f}X^I H_I(X^p),
 \qquad \deg H_I\le8T .
$$
Use the same decomposition for the error, with coefficients $E_I$. Here $E_0$ is the corresponding error for $H_0$, including the constant $-c$ when relevant. In the translated polynomial, $(x+\xi)^p=x+\xi^p$ coordinatewise. For each multi-index $K$ with $|K|\le l$, the terms of exponents $pK+J$, $0\le J_i<p$, form the block
$$
 \xi^{pK}\sum_I(x+\xi)^I\,[w^K]E_I(x+w).
$$
All its coefficients vanish because $p|K|+f(p-1)\le\lfloor(\rho-\sigma)Tp\rfloor$. No other block contributes. Translation preserves the space of polynomials of degree $<p$ in each variable and is invertible there. Thus $[w^K]E_0(x+w)=0$. The **same** row $H_0$ gives ordinary jet agreement through degree $l$ at all labels, with target jet $c$.

This step uses the bound on $Y$-degree before setting the second slots to zero. For example, at the single Witt point $(0,1)$ the polynomial $(Y-1)^{a+1}$ vanishes through weight $ap$, even though its restriction to $Y=0$ is a nonzero constant.

## From varying residue subspaces to fixed rational ranks

Let $W$ be the space of length-$r$ polynomial rows in $f$ ordinary variables of total degree at most $D$, in the monomial basis over $\mathbf Q$. Its dimension is $N$. Define the integral linear maps
$$
 T_{ji}(P)=P(z_j+w)S_{ji}\pmod{(w)^{l+1}}
 \quad\text{with target dimension }d b_l .
$$
Here $(w)$ is the ideal of all increment variables. Stack the two differences $T_{j1}-T_{ji}$, $i=2,3$, in a matrix $C_j$. Put
$$
 U_0=W,\qquad U_j=\bigcap_{a\le j}\ker C_a,\qquad
 \delta_j=\dim U_{j-1}-\dim U_j,\qquad
 \gamma_j=\operatorname{rank}(T_{j1}|_{U_j}).
$$
The last rank is the rank of the stack of $C_1,\ldots,C_j,T_{j1}$ minus the rank before appending $T_{j1}$. For each nonzero rank choose a nonzero maximal minor witnessing it. Outside the finite set of primes dividing these chosen minors the ranks are unchanged, since all larger minors are zero over the integers.

Over such a residue field take $m_j$ independent choices of $c$ and their extracted rows. Multiply each row by every $(X-\bar z_j)^K$ with $|K|\le l$. They remain in the common kernel, now in degree at most $D$. Their target jets are $w^K c$, independent over $\mathbf F_p$. Consequently
$$
                      \gamma_j\ge m_j b_l.                              \tag{4}
$$
Only the ranks of integral matrices have been transferred. No lift of the subspace of row combinations or of its coefficients is required.

## Charging the ranks to the height of the kernel

Use Euclidean norms in the specified coefficient bases. A translated monomial of degree at most $D$ has coefficient sum at most $(1+\|z_j\|_\infty)^D$. Each entry of $T_{ji}$ is such a coefficient times a single matrix entry. Both matrix dimensions are at most $N$. Thus passing to the operator norm, including a factor two for a difference, costs at most
$$
 \log(2N)+D\log(1+\|z_j\|_\infty)
 \le \log(2N)+27Th_j/k\le \zeta Th_j/2.                               \tag{5}
$$
Here $D\le9T$ and $\log(1+\exp(2h_j/k))\le3h_j/k$ because $h_j\ge k\log2$. We bound each difference separately. In particular every row of $C_j$ has log norm at most $(3+\zeta/2)Th_j$ when nonzero. The common map on $U_j$ has norm at most $B_j\exp(\zeta Th_j/2)$ by choosing the smallest block at infinity.

Write $\ell(U)=\log\operatorname{covol}(U\cap\mathbf Z^N)$, with $\ell(0)=0$. We claim
$$
 \frac{\zeta}{2}\gamma_jTh_j\le \ell(U_j)
 \le (3+\zeta/2)T\sum_{a\le j}\delta_a h_a.                            \tag{6}
$$
For the upper bound, append $\delta_a$ independent rows from each $C_a$ to span $U_j^\perp$ over $\mathbf Q$. Their volume is at most the product of their norms. Saturating only decreases the volume, and $\ell(U_j^\perp)=\ell(U_j)$ since the primitive Plücker coordinates of complementary orthogonal subspaces agree up to signs and permutation.

For the lower bound, all three integral images agree on $U_j\cap\mathbf Z^N$. Each image vector is divisible by $M_j$, so the image lattice has covolume at least $M_j^{\gamma_j}$ by Cauchy–Binet. As in the [projection argument](EXTERIOR-COST.md#a-lattice-inequality), extend a lattice basis of the kernel to a basis of the source lattice and project the additional vectors orthogonally off the kernel. Their volume is at most $\exp(\ell(U_j))$, since the kernel lattice has covolume at least one. Applying the common map therefore gives
$$
 M_j^{\gamma_j}
 \le \exp(\ell(U_j))\left(B_j\exp(\zeta Th_j/2)\right)^{\gamma_j}.
$$
Inequality (1) gives the lower bound in (6).

Finally divide (6) by $Th_j$ and sum in $j$. Each $\delta_a$ is weighted by $\sum_{j\ge a}h_a/h_j\le\Lambda/(\Lambda-1)$. Since $\sum_a\delta_a\le N$ and $6+\zeta\le7$, we obtain $\sum_j\gamma_j\le7N\Lambda/(\zeta(\Lambda-1))$. Applying (4) proves (2).

## What remains

Setting $\sigma=0$ excludes certificates in the base slots alone on lists longer than (3), regardless of how their exponents split modulo $p$. The [actual construction](SQUARE-PROBES.md#one-polynomial-matrix-for-all-three-blocks) permits second-slot degree much larger than $\rho T$. In that range a high power of the translated second slot can hide ordinary terms of very low degree. The rank estimate isolates this limitation and does not bound the height excess of the orbit.

[Run the finite checks](../../scripts/check_witt_degree.py) with `python3 scripts/check_witt_degree.py`. They test the Witt translation, the ordinary coefficient extraction, the rank comparison and the saturated lattice estimates on small examples.
