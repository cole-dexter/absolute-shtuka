# Rational Taylor matrices for local frames

[The common formal point](WITT-RETRACTION.md) · [Cost at a crossing](CONTACT-FRAMES.md) · [Global comparison](LOG-HEIGHT.md)

**Project argument for review.** We adapt [the polynomial coefficient pairing](FLAG-PROBES.md#certificate-and-order-of-choices) to rational representatives. It is essential to keep a potentially small numerator in the matrix and to pay for poles only at the places where that representative is chosen. The underlying two-jet comparison method comes from [OpenAI, *The abc conjecture*, §4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1435-L1862).

## Degree and weight

Write the fixed list of nonzero integer inputs as $b_l$, $1\le l\le h$, with $\log |b_l|\le C H$. Constants below may depend on the fixed data including $M,s,T_0$. All are independent of the digit parameter $k$ unless marked. Include in $b_l$ the numerator and denominator $a_r,b_r$ of each frame function. In each direction $U$ choose common denominator exponents for the part other than the frame as in [the local calculation](CONTACT-FRAMES.md#the-resulting-charge). Denote these by $c_{Ul}d$ with $c_{Ul}$ fixed nonnegative **integers**. In the finite roles keep the required sharp exponents 1 at the specified variables. In the archimedean role use zero on the numerators of ordinary coordinate fractions. The multiplier in [the retraction](WITT-RETRACTION.md#cost-of-the-corrections) is then
$$
           C_U(Z_0)=(b_{r,0}/a_{r,0})^{d/a}
                         \prod_l Z_{l,0}^{-c_{Ul}d}.
$$

Take $k$ large and base $B_*=\lceil e^{H/k}\rceil$. Write $b_l$ as a digit polynomial $g_l$ of degree $n_l$ in the base and its own signed digits, as in [the line construction](LINE-PROBES.md#one-list-of-digit-polynomials). Thus
$$
        \log |b_l|\le n_l(H/k+O(1)),\qquad
                 n_l H/k\le\log |b_l|+H/k.
$$
Pass to a subsequence with all lengths fixed and the same selected archimedean direction $U_*$. Let $z$ denote all the ordinary inputs, the common base and digits, and $f$ their number. Each input has absolute value $\le 2e^{H/k}$ for sufficiently large $H$. Use $\mathcal Z$ for their Witt variables, $W=\mathcal Z_0^P$ componentwise. For evaluations at ordinary variables $t$ put
$$
             A_U(t)=(g_{b_r}(t)/g_{a_r}(t))^{T/a}
                                  \prod_l g_l(t)^{-c_{Ul}T}.
$$
The subscripts on $g$ denote the corresponding integer inputs. Let $D(t)$ be the product of the $g_l(t)$ and the finitely many fixed correction denominator polynomials evaluated at the $g_l(t)$, clearing fixed integer denominators. Repeat factors if necessary. Its degree is $O(k)$, its coefficient sum in absolute value $O_k(1)$, and $D(z)$ is a nonzero integer of log size $O(H)$ at all labels. These assertions on $D(z)$ use the actual input integers.

For $T$ a sufficiently large multiple of $T_0$ form $\Phi_U$ as in [the retraction](WITT-RETRACTION.md#finding-a-derivative-at-one-target), now substituting the digit polynomials in Witt arithmetic. With a sufficiently large fixed integer $C_1$, put
$$
                   L=\lceil C_1\rho T\rceil,\qquad J=\lfloor\rho T\rfloor .
$$
Clearing a common correction denominator and reducing the base exponents modulo $P$ gives a sum of terms
$$
             m(\mathcal Z)\,Q_U(W),\qquad
             Q_U(t)= A_U(t)\, t^I / D(t)^L ,                            \tag{1}
$$
with scalar coefficients in $\mathbf F_p$. Indeed the cost of the retained corrections is $O(\rho TP)$ in raw weight and denominator exponents. Pad to the denominator $D(\mathcal Z_0)^{LP}=D(W)^L$. The multiplier is exactly $A_U(W)$, since $a\mid T_0$ and the coefficients of the bases are in the prime field. The rest is polynomial. In every term $\mathrm{wt}(m)\le C_2TP$ for $T\ge f$. Each digit polynomial, whatever its ordinary degree, uses at most $jp^j$ energy in slot $j$ by the [ring rule](PROJECTIVE-FLAGS.md#two-filtrations-on-the-same-polynomials). Before this substitution the weighted polynomial bound was $O(TP)$ and hence the energy was $O(TP)$ for fixed $s$. Thus the positive digit weight is $O(TP)$. The free base remainders add at most $f(P-1)$.

Every $|I|$ is $O(kT)$ since $n_l=O(k)$. For $U_*$ there is a better bound
$$
            |I|\le T\sum_l c_{U_*l} n_l + C_3(T+\rho kT+k).               \tag{2}
$$
In fact a raw monomial of separate weights $w_l$ costs at most $\sum_l n_l w_l$ after digit substitution. Apart from the denominator clearing weights $c_{U_*l}TP$, the old monomials have zero separate weights for normalized variables, and opposite weights $w,-w$ for an ordinary ratio of numerator $b$ and denominator $c$, with $0\le w\le O(TP)$. Since $|b|\le C|c|$ on the compact portion, $n_b-n_c\le O(1)$ after $H$ is sufficiently large for this $k$. These are the [archimedean homogeneities](CONTACT-FRAMES.md#writing-one-expression-for-each-direction), retained under multiplicative correction. The extra weights including padding cost $O(k(\rho T+1)P)$. Divide by $P$ to get (2).

## The ordinary coefficients

Set $H_U(t)=A_U(t)D(t)^{-L-2J}$. Replace $Q_U(W)$ in (1) by its ordinary Taylor sum around $t$ through total order $2J$. At any label put $t=\bar z+w$, $\mathcal Z=z+\Xi$ with Witt addition in the latter. Outside a finite set of primes, denominators are units. Since $W-t=\Xi_0^P-w$, discarded terms vanish in the product jet of ordinary degree $\le J$ and Witt weight $\le\rho TP$. This also holds for negative powers by the inverse series in the nilpotent ideal.

After factoring off $H_U(t)$ the Taylor sum is polynomial in $t,W$. Indeed for any factor $D_i^b$ of (1), with $b$ signed, expand
$$
  D_i(W)^b=D_i(t)^b\sum_{j=0}^{2J}
                \binom bj\left(\frac{D_i(W)-D_i(t)}{D_i(t)}\right)^j
$$
to the prescribed order in $W-t$. Each occurrence of an inverse here consumes at least one order. Hence $D^{2J}$ clears all extra denominators, **including those from the frame numerator**. Taylor coefficients of $t^I$ itself are polynomials. The resulting $t$-degree is at most $|I|+O(kJ)$ and the degree in $W$ at most $2J$. To see the latter bound, first take only terms of joint order $\le2J$ in the formal difference, then substitute $W-t$. The added Witt weight is at most $2JP$.

Take one common row bound $B_U$ within each direction, large enough for these degrees plus $J$ and at least $J$. It can be fixed before $p$, independently of the section, with
$$
            B_U=O(kT),\qquad
            B_{U_*}\le T\sum_l c_{U_*l}n_l+C_4(T+\rho kT+k).
$$
At the label use a rational matrix on its own row block
$$
             S_U[(U,I),K]=[w^K] H_U(z+w)(z+w)^I,
                   \qquad |I|\le B_U,\quad |K|\le J .                    \tag{3}
$$
Each matrix has full column rank by invertible translation and multiplication by a unit through degree $J$. The aspect ratio is bounded for fixed digits and the dimensions grow polynomially in $T$.

For precision, the replaced expression is $H_U(t)P_U(\mathcal Z,t)$ with common product jet $\Omega_z$, invertible at the target. Choose for each $K$ a polynomial representative of $w^K/\Omega_{z_*}$ at the target of respective weight and degree at most $\rho TP,J$ by translating back from that point. Multiply $P_U$ by this representative and take the coefficients of $t^I$ as the decoder entries in the block $U$. Pairing with (3) gives the same jet for every direction at every label and the identity at the target. The polynomial matrix has weight $\le C_5 TP$ with $C_5$ independent of $k$. This last independence is needed in [the transport](MOMENT-GROUP.md#using-these-packets).

## Placewise cost

At every finite place $q$,
$$
              |S_U|_q \le |A_U(z)|_q |D(z)|_q^{-L-3J}.                  \tag{4}
$$
Use the same binomial expansion through order $J$ for (3). Integer polynomials have integral Taylor coefficients at the inputs, including for signed digits. Generalized binomial coefficients with negative integral exponents are integers as well. Each inverse of an extra base value divides the inverse of the product in the sense of this bound. Summing the common error in (4) costs at most $O((\rho T+1)H)$.

At infinity the expansion likewise gives
$$
          \log |S_U|_\infty\le
            \log |A_U(z)|_\infty+B_U H/k+O(\rho TH)+O_k(T).               \tag{5}
$$
Indeed the extra denominators have absolute value at least one, as does $|D(z)|$. Each of at most $J$ Taylor factors costs $O(H)+O_k(1)$ because the fixed polynomials in the digits have degree $O(k)$. Coefficient sums and the binomial coefficients for exponents $O(T)$ cost at most $\exp(O_k(T))$ in total. The translated monomial costs at most $(3e^{H/k})^{B_U}$ in coefficient sum. For $U_*$ the term $T\sum_l c_{U_*l} n_l H/k$ cancels $-T\sum_l c_{U_*l}\log|b_l|$ to within $O(TH/k)$ by the digit bound. Only the frame scalar and the stated errors remain, including $O(H)$ for rounding in (2).

Let $g$ be the sum over all rational places of the **minimum** log maximum-entry norm of (3) over the menu. Choose the assigned representative in [each finite and infinite role](CONTACT-FRAMES.md#the-resulting-charge). Equations (4)–(5) give
$$
  \boxed{\displaystyle
    \frac gT\le h_L(x)+N^{(1)}(D,x)+C_0 H/M
        +C_6(\rho+1/k+1/T)H+O_k(1).}                                   \tag{6}
$$
Here $D$ in $N^{(1)}$ is the geometric boundary, distinct from the polynomial $D(t)$. The constant $C_0$ is independent of $M,s$. The other constants can be fixed **after** $M,s$ and before $\rho,k$. Moreover the sum over places of the maximum positive log norms of all probes is $\le C_7TH$, independently of $k$ for sufficiently large $H$ after $k$. Use (4) with the total log sizes of the integer inputs, and (5) with $B_U=O(kT)$.

For the integral convention in [the decoded comparison](DECODED-COMPARISON.md#the-finite-problem) multiply all directions at any label by the least common denominator of the entries at that label. Its log is the sum of the finite positive log maxima. The product formula preserves $g$. The prime-field tests avoid this finite list of denominators and renormalize the target by the inverse scalar. This leaves the weight bound unchanged. Thus the rational matrices give ordinary integral probes with the same margin and an archimedean bound $\le C_7TH$.

[Exact rational coefficient pairing and a failed shorter cutoff](../../scripts/check_rational_probes.py)
