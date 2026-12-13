# From power flags to a simultaneous list of probes

[Bound at fixed length](EXPONENT-FLAGS.md) · [Polynomial sections](PROJECTIVE-FLAGS.md) · [Packet transport](MOMENT-GROUP.md)

**Project derivation for review.** The zero estimate and translation argument below specialize [OpenAI, *The abc conjecture*, §3](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1194-L1435). The probe argument uses the method of §4 with separate costs for different powers. The external hypotheses enter at the comparison. We give the details needed to use a single distribution of normalized *projective* coordinates in the section count.

## From nonzero to nonzero at a specified input

Write $P=p^{s-1}$. For a Witt polynomial $f$ at a point $z$ let its index be the minimum weight in $f(z+\Xi)$ with Witt addition, infinite for zero. An invariant derivative is extraction of an increment coefficient. Taking one of weight $r$ costs at most $r$ in index, by associativity and homogeneity of addition, and lowers weight by at least $r$. Ring substitutions preserve agreement through a joint index cutoff. In fact each term of the Witt difference of a polynomial at $z+\Xi$ and at $z$ has an increment factor. By bihomogeneity the $j$th slot of the difference has minimum increment weight $p^j$.

Here is the univariate zero estimate we need. For fixed $A,\delta>0$ and $s$, at all sufficiently large $p$, any nonzero polynomial on $W_s$ of weight at most $AP$ has index $\ge\delta P$ only over a bounded number of bases. The bound is independent of $p$. At length one this is the ordinary multiplicity bound. At larger length eliminate the last slot $Y$ as follows.

* Let $l=\deg_Y f\le A$ and let $L$ be the invariant derivative in the penultimate slot, of weight $P/p$. It preserves the fraction field of the lower coordinates and maps $Y$ into that field. Further, $L^p=\partial_Y$. Indeed the last two increments form the additive subgroup $V^{s-2}W_2$. On it the derivative is $\partial_x-x^{p-1}\partial_Y$, whose $p$th power is the last-slot derivative by the [first jet calculation](LINE-JETS.md#a-bounded-exceptional-set-of-targets). Translation gives the assertion on every coset.
* For $p>l$ the coefficient determinant of the rows $f,Lf,\ldots,L^l f$ in $1,Y,\ldots,Y^l$ is nonzero. A first dependence would give a space stable under $L$ and therefore containing all $\partial_Y^j f$, $0\le j\le l$. Their degrees force dimension $l+1$. Replace the constant column by the row evaluations, adding multiples of the other columns. Thus the determinant is independent of $Y$, has weight $\le (l+1)AP$, and at the projected points has index at least $(\delta-l/p)P\ge\delta P/2$ for large $p$.
* Raise the determinant to $h=\lceil4/\delta\rceil$ to obtain a shorter polynomial $H$ of index at least $2P$. Write $H(U)=\sum_{0\le I_j<p} U^I H_I(U)^p$ in the shorter slots. Translate by $\Xi$ and work modulo the individual $\Xi_j^p$. Every translated $p$th power there is constant in $\Xi$. The translated monomials $(U+\Xi)^I$ are a basis over the polynomial ring in $U$. Indeed the ordinary differences of slots after Witt translation give a triangular substitution with diagonal one and no constant terms in the increments. It and its inverse preserve this ideal by Frobenius. Ordinary shifts then give the asserted basis. Thus each $H_I^p$ is a polynomial combination of invariant derivatives of weight at most $\sum_{j=0}^{s-2}(p-1)p^j=P-1$. Each has index at least $P$, and some $H_I$ is nonzero of weight $\le h(l+1)AP/p$ and index $\ge P/p$ there. Induct at the shorter length with fixed larger degree constant and index parameter one.

Use the [nonzero projective section](PROJECTIVE-FLAGS.md#limit-of-the-count) and its chart $f(t)=F(t,1)$. It is nonzero since it determines the section. Work with labels whose second input is a unit and whose base ratios are distinct. Apply the estimate with $A=bM$, $\delta=\rho bM$ for a fixed $\rho>0$. All but a bounded number of labels have a nonzero derivative of $f$ of weight at most $\rho bMP$. In the two original Witt variables one may instead take an invariant derivative of $F$ in the first variable of at most this weight. Indeed the chart increment is then divided by the fixed second unit, an invertible homogeneous change in the increments, and the factor $V_0^d$ is nonzero. The resulting polynomial $F_1$ works at that target. The choice of target can be made separately at each prime.

## What survives the translations

For $1\le e\le E<p$ suppose $G_0^h\mid F(G^e Z,Y)$, with $h$ an integer. Then in $F(G^e Z+\Xi,Y)$ the coefficient of increment weight $r$ has $G_0$-order at least $h-(e+s-1)r$. First put $Z=1$. Write $G=[G_0]+N$ with $N^s=0$. The binomial expansion of $(G-N)^{e+s-1}$ gives $[G_0]^{e+s-1}=G^e B$ with $B$ polynomial. Truncating at any finite weight of the increments makes $B\Xi$ nilpotent by bihomogeneity. Since $e$ is a unit one can solve $R^e=1+B\Xi$ with $R$ polynomial in the truncation, by successive correction in the powers of $B\Xi$. Then
$$
               G^e+[G_0]^{e+s-1}\Xi=(GR)^e .
$$
Extract coefficients and use the effect of Teichmüller scaling. For variable $Z$, absorb an $e$th root at each fixed unit and use density as in the [section proof](PROJECTIVE-FLAGS.md#counting-the-requirements-in-one-direction). Translation in the other variable is independent of $G$ and costs nothing.

Set $T_0=bM$, take $T$ a large multiple of $T_0$ and let $F_*=F_1^{T/T_0}$. Use the parameters of [the height test](EXPONENT-FLAGS.md#why-1-follows). Its weight is at most $\mu TP$. Its directional weight in each $U_i$ is at least $(\lambda_{i\infty}-\rho)TP$. For each $e$, after $U_i=G^e Z+\Xi$ the coefficients through increment weight $\rho TP$ have $G_0$-order at least
$$
                           eTP(\lambda_{ie}-2s\rho).                     \tag{1}
$$
Indeed $D=MP$, and the starting orders are $eD-Dt_{ie}=eT_0P\lambda_{ie}$. In the product use separate derivative increments and a common residual increment. The total weight of both kinds extracted is at most $2\rho TP$. Original increments become fixed linear multiples in either direction. The bound follows from $e+s-1\le es$ and homogeneity of Witt addition. The same argument for directional weight counts only the derivative increments.

## Matrix parameters and content

We include the details where higher length changes a bound. Write $g=2\Delta/(3b)>0$ for the margin in [the limiting identity (3)](EXPONENT-FLAGS.md#why-1-follows). Fix $0<\rho<g/(100bs)$ and $\zeta=g/2$. First choose $M$ for the section. Use the [digit polynomials and parameters](LINE-PROBES.md#one-list-of-digit-polynomials) at a sufficiently large $k$ with the fixed alphabet used to obtain (3). The entries of the digit array are bounded by $\exp(2H/k)$ for large heights. All but the first form have limiting mass zero at infinity by the choice of smallest entry. Use $w_{ie}^{(z)}$ for the actual split masses at a label $z$ before taking the limit. After discarding a finite initial segment,
$$
      \sum_{i,e\le E} w_{ie}^{(z)}\lambda_{ie}
                        + w_{1\infty}^{(z)} / b\ \ge\ \mu+9g/10 .          \tag{2}
$$
Use the same coordinate systems in constructing the section. Form $\Phi_i$ by the [truncated residual substitution](LINE-PROBES.md#representative-in-each-direction) through weight $\rho TP$ in length $s$. All representatives agree to this order at the labels, including matching to the value of $F_*$ there. Set $W=Z_0^P$ componentwise for the Witt digit variables and put
$$
 \begin{split}
 b_{ie}&=\lfloor eT(\lambda_{ie}-2s\rho)_+\rfloor,\quad
 J=\lfloor\rho T\rfloor,\quad B_i(W)=\prod_e g_{ie}(W)^{b_{ie}},\\
 H_i(t)&=\prod_e g_{ie}(t)^{(b_{ie}-2J)_+},\\
 \mu_1&=k_*\mu-(k_*-k_1)(1/b-\rho),\qquad \mu_i=k_*\mu\ (i\ne1),\\
 L_i&=\lceil\mu_i T\rceil+J-\deg H_i .
 \end{split}
$$
Then $B_i\mid\Phi_i$ by (1), coprimality of the digit polynomials in the polynomial ring and Frobenius. Total weight is at most $\mu_i TP$, and weight in positive slots at most $(s-1)\mu TP$ by energy. The first total bound uses the directional weight in the first system, where the residual is identically zero. Also $L_i\ge J$ because $\deg H_i\le k_i T/b\le\mu_i T$.

Use [the same integral matrices](LINE-PROBES.md#the-matrices) with these $H_i,L_i,J$. All the matrices are independent of the auxiliary prime and of the target section. They have separate row blocks, full column rank, bounded aspect ratio after the digits are fixed and polynomial growth in $T$. The finite saving, divided by $TH$, is at least
$$
    \sum_{i,e\le E} w_{ie}^{(z)}\lambda_{ie}
              - b\big((2s+3)\rho+1/T\big)-O(1/H).
$$
Indeed the exponent of $G_{ie}$ in the content lower bound is $(b_{ie}-3J)_+$. Overlaps between directions cost at most $O(T)$ in the logarithm by the fixed determinant bound. At infinity the [degree estimate](LINE-PROBES.md#the-matrices) gives, after increasing $k$ sufficiently then the lower height, a cost at most $\mu+g/10$ on every block and $\mu-w_{1\infty}^{(z)}/b+g/10$ on the first. Here the $\rho$ loss is absorbed since $k_*-k_1\ge k w_{1\infty}^{(z)}$. Thus (2) gives a sum of placewise minima at most $-\zeta TH$ for all sufficiently large $T,H$. Each individual archimedean log norm is below $3TH$.

## Certificate and order of choices

After dividing by $B_i$ and collecting multiples of $P$ from the base exponents as in [the coefficient pairing](LINE-PROBES.md#pairing-with-the-certificate), the remaining Witt monomials have weight at most $(s-1)\mu TP+f(P-1)$, where $f$ is the number of digit inputs. Division by a base polynomial does not change the upper bound on positive weight. In the ordinary Taylor expansion at $t$ through order $2J$ the difference $W-t$ becomes $\Xi_0^P-w$, using that all base inputs lie in $\mathbf F_p$. A discarded term has either Witt weight $>\rho TP$ or ordinary degree $>J$. The polynomial thus obtained is divisible by $H_i(t)$, has ordinary degree $\le \mu_i T$ and has Witt weight at most $(s-1)\mu TP+f(P-1)+2JP$. Multiplication by an inverse representative of the common target unit times $w^K$ in this product jet adds at most $\rho TP,J$ to the two bounds. Such representatives are available by translating back, since Witt translation by constants does not increase weight. Coefficient pairing therefore gives a matrix $G$ of weight at most $(s+4)TP$ for $T\ge f$. At every selected label all products $GS_i$ agree through weight $\rho TP$, and at the target all equal the identity to that precision.

Fix $s,\zeta,\rho,T_0$ and the exponent alphabet first. The [transport argument](MOMENT-GROUP.md#using-these-packets) chooses the mask scales before $k$, then the channel count and list length after the digits. Add the bounded number of exceptional labels from the zero estimate to the requested length. For any finite list, all sufficiently large primes separate the base ratios and keep every entry nonzero. By taking an infinite subsequence of primes one can use the same surviving labels at every prime. The section and derivative are chosen **before** taking powers, so this subsequence can be fixed before $T$. One can then choose the transport precision and $T$ after the labels and use arbitrarily large primes for the finite comparisons. This supplies the input for the [fixed-length contradiction](MOMENT-GROUP.md#using-these-packets).

[Tests of content, rounding and the tail count](../../scripts/check_exponent_flags.py)
