# Independent Taylor variables for algebraic roots

[Moving fields](MOVING-FIELDS.md) · [Section and selection](MOVING-SECTIONS.md) · [Rational comparison](FIELD-BLOCKS.md)

**Project argument for review.** This uses the method of [OpenAI, *The abc conjecture*, §§15–16](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L5783-L6290). Our probe includes each algebraic root as an independent variable of the ordinary Taylor expansion. We still need its étale lift on the Witt side. On the ordinary side there are no Taylor coefficients of the roots to compute and no derivative denominators to clear. We keep the full basis of the field by restriction of scalars. All coefficient estimates below have constants independent of the digit parameter $k$ unless indicated.

## Notation

Use [the factorizations and sizes](MOVING-FIELDS.md#factors-at-all-places) and the [polynomial $F_*$](MOVING-SECTIONS.md#movement-of-the-slopes-during-extraction). For a label the free integer inputs are the parameters $z$, base $B_*$ of the digit expansions and all integer digits. Denote their number by $f$. Use $\mathcal Z$ for the free Witt variables, $Z$ its parameter subtuple, and $y$ for the small integral elements with their [Witt roots](MOVING-SECTIONS.md#witt-roots) over $\mathcal B$. Denote the ordinary base roots by $Y$. Write $B(Z_0)$ for the parameter denominator there. The symbol $P$ here means $p^{s-1}$.

For the ordinary coefficients take $f'=f+\#y$ variables $t$, with **one extra variable for each of the roots**. Their central values at label $i$ are denoted collectively by $a_i$, in the field of that label. In this note $j$ indexes the $b$ directions. In each direction and exponent take the digit polynomial
$$
      g_{je}(t)=\sum_{l=0}^{l_{je}-1}\sum_{h=0}^{d_0-1}
                  t_{jehl}\,t_{B_*}^{\,l}t_\alpha^h,\qquad
                 k_j=\sum_{e=1}^E e l_{je}.
$$
We use it both in ordinary arithmetic and in the Witt ring, in the latter case with the lifted $\alpha$. Its degree in the free digits and base is at most $l_{je}$, in the root at most $d_0-1$. In Witt arithmetic write $A_j(\mathcal Z,y)=c_j\prod_e g_{je}^e$. At the input attached to a label the chosen roots reduce to the actual elements of $K$ in every split completion. Indeed these elements satisfy the defining equations and the root lift is unique with the specified base. Thus the relations between the $A_j$ hold in every such branch there.

Use
$$
 \begin{split}
  J&=\lfloor\rho T\rfloor,\quad b_e=\lfloor T(e-1-2es\rho)_+\rfloor,\qquad
    b'_e=(b_e-2J)_+,\\
  H_j(t)&=\prod_e g_{je}(t)^{b'_e},\qquad
    k_*=k+C_0,\quad
    \mu_j=k_*\mu-(k_*-k_j)(1-2\rho).
 \end{split}                                                           \tag{1}
$$
Take $C_0$ fixed large enough for $k_j\le k_*$ at all sufficiently large labels. This is possible by (4) of [the field estimates](MOVING-FIELDS.md#factors-at-all-places) after first fixing $k$. In particular $k_j H/k=M_j+O(H/k)+o(H)$, with fixed constants for the first error.

## The polynomial before ordinary truncation

In direction $j$ express $F_*$ using $X=A_1+u_j A_2$ and $A_2$ when $j\ge3$, using the first two original or reversed directions for $j=1,2$. For the moment regard the main arguments as variables. Replace $X$ by $c_j\prod_e G_e^e+\Delta$ using independent Witt variables $G_e$, and retain terms through weight $\rho TP$ in $\Delta$. Later substitute $G_e=g_{je}$, the corresponding complementary input, and
$$
             \Delta=A_1+u_j A_2-A_j\quad(j\ge3)
$$
with zero for the first two directions. Denote the result by $\Phi_j$. On the Witt jets at each label and every actual embedding through weight $\rho TP$ all the $\Phi_j$ agree with $F_*(A_1,A_2,Z)$. The discarded terms vanish to that precision by the increment estimate for the roots, since the residual is zero at the centre.

Before substituting the $G_e$ the factor $\prod_e (G_e)_0^{P b_e}$ can be removed from the retained polynomial by [the power estimates](MOVING-SECTIONS.md#movement-of-the-slopes-during-extraction). Each estimate applies with all other factors in $Z'$ of (2) there. The simultaneous divisibility is in independent variables. Thus, with $W=\mathcal Z_0^P$ and $\widehat Y=Y^P$ componentwise,
$$
               \Phi_j=\left(\prod_e g_{je}(W,\widehat Y)^{b_e}\right)R_j.   \tag{2}
$$
Here $R_j$ has the following bounds.

1. The weight in the free digit and base variables is at most
$(\mu_j T-\sum_e l_{je} b_e)P$. Indeed the original directional weight was at least $(1-\rho)TP$, and taking the residual terms leaves at least $(1-2\rho)TP$ on the product of the $G_e$. Charge $k_j$ per unit of this weight, $k_*$ on all remaining main weight, including any $\Delta$ used. In slot $l$ of the product one can charge $e p^l$ to each $G_e$ by bihomogeneity. Removing the base factors before evaluation therefore saves exactly the indicated bound in this accounting, even if further cancellations occur.
2. Weight in the **positive** free digit slots is $O(TP)$ by the energy estimate on the original main degree $\mu TP$. The polynomial degrees of the digit substitutions do not enter this bound. Deleting base powers costs no energy. The coefficients and roots have no free digit variables.
3. The parameter and root weights before root reduction are $O(TP)$. Indeed the digit polynomials have bounded degree in the root even though their degree in the base grows with $k$. The other coefficients occur with fixed ring degrees, and the original section has parameter weight at most $LTP$. Applying the root estimates and reducing to the fixed basis costs a denominator $B(Z_0)^{O(TP)}$ and parameter numerator weight $O(TP)$.

These estimates count the digit base $B_*$ among the free digit variables. Constants and slopes are included in the parameter and root count.

## Replacing base roots by Frobenius powers

In the localized family use the basis $\widehat Y^I$ instead of $Y^I$, with exponents in the original bounded ranges. This costs a denominator $B^{O(P)}$ and numerator degree $O(P)$. To check this for one simple equation of degree $d$, the columns of the change-of-basis matrix are reductions of $Y^{Pj}$, $0\le j<d$. The multiplication table gives those bounds. On splitting the equation the determinant is the ratio of the two Vandermonde determinants, hence the $(P-1)$st power of the first Vandermonde. Its inverse has the required bound since the squared Vandermonde is a unit after localizing at $B$, with bounded numerator and denominator. The adjugate formula and tensor products of these fixed-size matrices prove the claim. In particular we do not identify a formal root with its Frobenius power as a polynomial.

Multiply **every** $\Phi_j$ by $B(Z_0)^{C TP}$ for a common sufficiently large integer $C$. Apply this basis change only to $R_j$ in (2), then reduce all base exponents of the free variables modulo $P$, putting multiples into $W$. The resulting expressions are sums of
$$
             m(\mathcal Z)\, Q(W,\widehat Y)
$$
where $Q$ contains the product factor in (2). The monomial $m$ has weight $O(TP)$ for $T\ge f$ by the positive-weight bound and the free base remainder $f(P-1)$. The ordinary degree of $Q$ is at most $\mu_j T+C_1 T$ for a fixed $C_1$. Indeed the parameter terms and the clearing factor give $O(T)$ after collecting multiples of $P$. Restoring the factors of (2) costs at most $\sum l_{je} b_e+O(T)$ since the root degrees in the $g_{je}$ are bounded. The $\widehat Y$ basis itself has fixed degree.

## Why the extra Taylor variables work

Replace $Q(W,\widehat Y)$ by its ordinary Taylor sum at $t$ through total order $2J$. At a split label take the Witt increments of the free inputs and set $t=a_i+w$ with $w$ **unrestricted** through ordinary total degree $J$. At the centre,
$$
       W=\text{free inputs}\pmod{\text{Witt weight }\ge P},\qquad
       \widehat Y=\text{actual roots}\pmod{\text{Witt weight }\ge P}.
$$
Indeed the residue field is $\mathbf F_p$ and the base root varies by terms of positive order, raised here to the $P$th power. Thus a discarded factor product of length $>2J$ in $(W,\widehat Y)-t$ has either more than $J$ ordinary increments or at least $J+1$ factors of Witt weight $\ge P$. It vanishes in the product of the two truncated jet rings. This does **not** require $t$ to satisfy any of the algebraic equations. In particular no derivatives of an ordinary algebraic branch enter the coefficients.

Each retained Taylor coefficient contains $H_j(t)$ by the product rule. The result is $H_j(t)D_j(\mathcal Z,t)$, with ordinary degree in $t$ of the product at most $(\mu_j+C_1)T$ and free Witt weight $O(TP)$ **except** for the apparent remaining powers of $\widehat Y$ in the differences. To remove those powers completely, use the following additional step.

### Moving the differences involving roots

In a difference $\widehat Y-t_y$ the Witt order is only $P$ when $w=0$. It cannot simply be set to zero in a jet of weight $\rho TP$. Use the simple equation to express $\widehat Y$ around the ordinary root variable. More precisely lift $f_j(W_z,V)=0$ at $V=t_{y_j}$ with initial error $f_j(W_z,t_{y_j})$, where $W_z$ refers to the parameter part of $W$. Solve by the truncated series in this error modulo products of more than $2J$ small factors. The linear coefficient is $f'_j(W_z,t_{y_j})$, a unit at every centre and in the truncated rings. Replace its inverse as well by its expansion at $t_z$ through order $2J$. The only denominators needed are ordinary derivatives $f'_j(t_z,t_{y_j})$ to exponents $O(J)$. Here is a direct verification with joint degree bounds.

Write $d_j(t)=f'_j(t_z,t_{y_j})$ for each **root** index and let $U=W_z-t_z$, $V_j=f_j(t_z,t_{y_j})$. Expanding the root equation for $t_{y_j}+h_j$ gives
$$
       d_j(t) h_j=-V_j-\sum_{(\alpha,l)\ne(0,0),(0,1)}
                              c_{\alpha l}(t)U^\alpha h_j^l
$$
with bounded-degree integral polynomials $c_{\alpha l}$. Regard the $V_j$ as small independent errors on the right, setting them to their polynomial values afterwards. Recursion through degree $2J$ in $U,V_j$ uses at most $2u-1$ derivative denominators for terms of degree $u>0$. In fact each use of the recursion either spends at least one small factor or joins at least two earlier terms. Thus numerator degree and the number of factors of $U$ are $O(u)$. At a centre $V_j$ has ordinary order at least one and $U$ is the sum of an ordinary increment and a term of Witt weight at least $P$. The ideal of these small factors has $(2J+1)$st power zero in the product jet. By uniqueness of the simple root in this nilpotent ideal the recurrence gives exactly $\widehat Y_j-t_{y_j}$ there.

Use these expansions for every occurrence of a root difference in the Taylor polynomial, discarding terms of total small-factor degree $>2J$, counting also the differences for all free inputs. Clear a **common** factor $\prod_j d_j(t)^{4J}$ in all directions, meaning multiply all representatives by this product. This gives honest polynomials $H_j D'_j$ of ordinary degree at most $(\mu_j+C_2)T$ and Witt weight $\le C_3 TP$ for constants independent of $k$. The factors $H_j$ remain intact. The ordinary multiplier is a unit at the label in every embedding. This step replaces a Taylor expansion of the integral roots at individual labels by one universal polynomial with a common multiplier. Omitting this step would leave coefficients depending on a branch outside the ordinary inputs.

## Pairing and matrix normalization

Use rows of degrees up to
$$
         L'_j=\lceil(\mu_j+C_2)T\rceil+J-\deg H_j
$$
in each block, enlarging $C_2$ so that $L'_j\ge J$ by (1). Over the field of each label take the matrices
$$
        S_j[(j,I),K]=[w^K]H_j(a_i+w)(a_i+w)^I,
                  \qquad |I|\le L'_j,\quad |K|\le J .
$$
They have integral entries, full column rank by the translated unit and disjoint row supports. The aspect bound is fixed after $k$ and the digit pattern, with dimensions polynomial in $T$.

On all the actual branches at a label the $H_jD'_j$ agree in the product jet, giving a common element $\Omega_i$, a unit at the target. Implement $\rho_i(S_j)$ by multiplication in the residue algebra $\mathcal O_{K_i}/p$ in its chosen basis, with each dimension multiplied by $d_0$. In this algebra $\Omega_i$ means the element combining all split branches. Take as target multiplier in row $K$ the matrix of multiplication by $w^K/\Omega_{\rm target}$ in the target product jet. Represent it by an ordinary degree $\le J$ polynomial in $t$ with matrices of free Witt weight $\le\rho TP$, by translating back from both centres. There is a subtlety if $t$ includes algebraic centre coordinates. Choose the representative first **over the target algebra**, and replace every coefficient by its regular multiplication matrix. At another label these fixed coefficient matrices need not commute with the new field. Always apply them on the left.

Take the coefficients of $t^I$ in the product of this matrix multiplier and the **scalar polynomial** $D'_j$ as decoder blocks. In the pairing at any label $i$ the output on column $K'$ is the sum of the fixed coefficient matrices of the multiplier times the matrices of the coefficients of $t^I$ shifted against the common $\Omega_i$. Explicitly, for multiplier $\sum A_U(\mathcal Z)t^U$, it is
$$
             \sum_U A_U(\mathcal Z)\,\rho_i\!\left(
                          [w^{K'}](a_i+w)^U\Omega_i\right) .
$$
The display uses the ordinary product jet and is independent of direction. At the target the coefficient matrices are in the image of $\rho_{\rm target}$ and the result is the identity in the jet. This proves the simultaneous certificate, with Witt weight $\le(C_3+1)TP$. The [rational scaling of the field probes](FIELD-BLOCKS.md#why-every-split-branch-matters) can now be applied.

## Cost at the finite and infinite places

Suppress the label. Finite content includes $\prod_e I_{je}^{(b_e-3J)_+}$ at direction $j$. By the overlap estimate (2) in [the normalization](MOVING-FIELDS.md#target-and-normalization), the negative finite log minimum, divided by $T$, is at least
$$
      \sum_j L_j - R -
         \left(b/E + b((2s+3)\rho+1/T)\right)H-o(H).
$$
Indeed each exponent loss is at most $eT((2s+3)\rho+1/T)$ beyond the loss of $T$ per original exponent group. Pairwise overlaps cost $o(TH)$ even for repeated primes in the same direction, by the bound from $(A_i,A_j)$.

At an infinite place $w$, count the degree of each monomial of $H_j(t)t^I$ at $H/k$ per ordinary variable, allowing the small $o(H)$ sizes of the roots and parameters. In every coefficient through order $J$ at least $(b_e-3J)_+$ factors of $g_{je}$ remain undifferentiated. Estimate those at their actual sizes. Expanding the other factors costs at most $\exp(O_k(T))$ in coefficient sums by the binomial theorem with $k$ and the format fixed. With constants independent of $k$ in the $O(H/k)$ term this gives
$$
 \frac{\log |S_j|_w}{T}\le
    \frac{\mu_j H}k+O(H/k)+o(H)
       -\sum_e\frac{(b_e-3J)_+}{T}
                    (l_{je}H/k-\log|G_{je}|_w).
$$
The $o(H)$ is for fixed $k$, uniform for large $T$. The additional $O(T)$ root and parameter degrees have been absorbed in the two errors. For $e<E$ the parenthesis is bounded below by $-O(H/k)-o(H)$ by (3) of [the factorization](MOVING-FIELDS.md#factors-at-all-places). For $e=E$ it is $(M_j-x_{jw})/E+O(H/k)+o(H)$. Consequently
$$
 \frac{\log |S_j|_w}{T}\le
     (\mu-1)H+x_{jw}
       +2\rho(H-M_j)
       +(1/E+(2s+3)\rho+1/T)(M_j-x_{jw})
       +O(H/k)+o(H).                                                     \tag{3}
$$
The last difference is $\le d_0 H+o(H)$ by $L_j\ge0$ and the other upper bounds. One may and does take $\rho<\eta/(1000 b s d_0)$ in [the section proof](MOVING-SECTIONS.md#choosing-points-in-every-embedding). With the choices of $E,\epsilon,\rho$, and then sufficiently large $k,H,T$, the errors in (3) cost less than $\eta H/10$ and those in the finite estimate less than $\eta H/10$. Every infinite cost is below $3H$ after division by $T$. Taking a minimum in (3) separately at each infinite place and using (2) of [the normalization](MOVING-FIELDS.md#target-and-normalization), the total log minimum divided by $T$ is at most
$$
                  (\mu-b)H+R+\eta H/5\ \le\ -\eta H/2.
$$
This supplies exactly [the rational comparison](FIELD-BLOCKS.md). The argument uses the full actual set of conjugates at a target, regardless of other formal branches of the parameter equations.

[Checks of the universal root expansion](../../scripts/check_branch_probes.py)
