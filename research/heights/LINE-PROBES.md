# Integral probes for any fixed set of rational marks

[Two-sample inequality](PROFILE-INEQUALITY.md) · [First jet sections](LINE-JETS.md) · [The cubic matrices](SQUARE-PROBES.md)

**Project derivation for review.** We adapt the coefficient pairing of [OpenAI, *The abc conjecture*, §4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1435-L1862) and the [cubic calculation](SQUARE-PROBES.md). We give the loss estimates for profiles that vary from one marked direction to another, including the exceptional archimedean direction. The final incompatibility uses the conditional tensor comparison.

## Freezing the exponents

Use the notation of [the profile inequality](PROFILE-INEQUALITY.md#the-distribution-attached-to-a-marked-point). Suppose $S\ge1+30\sigma$ along a sequence of unbounded heights, $0<\sigma<1/100$. The vector of form values determines the input up to scaling by taking the ratio of any two, since the forms are independent in pairs. We can arrange distinct projective inputs with increasing $H$. Pass to a subsequence with fixed signs and a fixed smallest entry in absolute value, called the first. The forms are fixed so $|A_i|\gg e^H$ for every $i\ne1$, since the first and $i$th form span the dual and $|A_1|\le|A_i|$. Only the first entry can retain positive limiting mass at zero.

Take an integer $E\ge b/\sigma$. Write
$$
           |A_i|=\prod_{e=1}^E G_{ie}^e .
$$
For a prime of exponent $aE+r$, $0\le r<E$, put its $a$th power into $G_{iE}$ and, if $r>0$, put one copy into $G_{ir}$. Replace the finite atoms of the $i$th law by mass $w_{ie}=e\log G_{ie}/H$ at $1/e$. Keep $w_{i\infty}=1-\log |A_i|/H$ at zero. Couple each old atom to its own replacement pieces, which all have reciprocal exponent at least the original one. The increase in the mean is at most $\log|A_i|/(EH)\le1/E$ by counting the extra prime copies. For two independent draws the expected maximum therefore increases by at most $2/E$. The decrease in $S$ is at most $b/E$.

Pass to a subsequence with all these masses converging. Use $a_i(t)=\theta l_i(t)$ from the [limiting laws](PROFILE-INEQUALITY.md#proof-of-1), of total cost $1+20\sigma$. Write
$$
     \lambda_{ie}=\min_{0\le t\le1}\{a_i(t)+(1-1/e)t\},
             \qquad \lambda_{i\infty}=a_i(0).
$$
The second equality uses that $a_i$ is 1-Lipschitz. The expected minima estimate gives, for all large labels,
$$
              \sum_{i,e\le E} w_{ie}\lambda_{ie}
                    +w_{1\infty}\lambda_{1\infty}\ge 2+39\sigma .         \tag{1}
$$
Here and below the first index in a sum over $i,e\le E$ ranges over the $b$ forms. Use
$$
     \mu=2+24\sigma,\qquad M\ge1000 b/\sigma,\qquad
     \rho=\sigma/(100b),\qquad \zeta=10\sigma .
$$

## One list of digit polynomials

Fix $k$ sufficiently large, subject to increasing its lower bound by any fixed amount before the following selections. Write the $G_{ie}$ in base $B=\lceil e^{H/k}\rceil$ with one digit for 1. Use $B$ and all digits as the input $z$. Every entry is at most $e^{2H/k}$ for large labels. Take a subsequence on which the digit counts $n_{ie}$ are fixed. The resulting $f$ input variables are a fixed number. Use the digit polynomials $g_{ie}(t)=\sum_{j=0}^{n_{ie}-1} t_{iej}t_B^j$ and the signed products $g_i=\pm\prod g_{ie}^e$. Put $U_0=E(E+1)/2$. Then
$$
       k_i=\deg g_i=\sum_e e n_{ie}
              \le k\log|A_i|/H+U_0,\qquad k_*=k+U_0.
$$
Each digit polynomial is monic in its own constant digit variable. Thus in any characteristic these factors in independent variables are pairwise nonassociate primes. We will use this when combining the several divisibilities, even when their integer values have common factors.

Choose the first two forms as coordinates. In these coordinates every other form has fixed rational coefficients. At a sufficiently large prime $p$ their denominators are units, and the changes of coordinates used below are invertible. At the integer inputs, the same linear relations hold in the Witt ring. For each direction $i$ take $U_i$ equal to that form and $V_i$ another of the first two independent of it, with $U_1,V_1$ the original first and second. For $i=2$ use the reversed pair.

Take $T$ a large multiple of $M$. For any fixed finite list take $p$ large enough to separate the first-to-second base ratios and keep every entry nonzero. At every target except at most $12M(M+1)$ choose the [section $F_h^{T/M}$](LINE-JETS.md#making-the-representative-depend-on-the-target). Call it $F_*$. All systems of coordinates in this application are over $\mathbf F_p$ on the two slots.

## Representative in each direction

In direction $i$ write $F_*$ in $U_i,V_i$. Substitute $g_i(Z)+\Delta$ for $U_i$ and the digit polynomial for the chosen $V_i$, with Witt arithmetic on the $f$ independent length-two inputs $Z$. Keep only terms through $\Delta$-weight $\rho Tp$ **before** substituting
$$
             \Delta = U_i(g_1(Z),g_2(Z))-g_i(Z),
$$
where the first expression on the right means the fixed linear form in the two original coordinates. For $i=1,2$ this is zero. Call the resulting scalar polynomial $\Phi_i(Z)$. At every label the residual has zero constant Witt vector. On expanding at that label in Witt increments, its slots have weights at least $1,p$ in those increments. Indeed expand the difference of a ring polynomial and its value as a sum of terms containing increments, then use the Witt product and carry. Thus all representatives agree through joint weight $\rho Tp$ at every label, with a nonzero value at the target.

Let $W=Z_0^p$ componentwise. Set
$$
        b_{ie}=\left\lfloor eT(\lambda_{ie}-2\rho)_+\right\rfloor .
$$
By [the translation estimate (3)](LINE-JETS.md#making-the-representative-depend-on-the-target) and $1/(2M)\le\rho$, every retained term has the required order after writing $g_i=g_{ie}^e Z'$ for each $e$. This occurs before evaluating $\Delta$. By coprimality in the polynomial ring and the prime-field coefficients,
$$
                          B_i(W)=\prod_e g_{ie}(W)^{b_{ie}}
                              \quad\text{divides }\Phi_i .
$$
All representatives have $Z$-weight at most $\mu_i Tp$ and weight contributed by the second slots at most $\mu Tp$, where
$$
      \mu_1=k_*\mu-(k_*-k_1)(\lambda_{1\infty}-\rho)_+,\qquad
      \mu_i=k_*\mu\quad(i\ne1).
$$
Indeed each substituted first slot has degree at most $k_*$ and each second slot has weight at most $pk_*$. Every second slot uses positive-slot weight at most $p$ by the multiplication and addition laws, even for the residual expression. For $i=1$ at least $(\lambda_{1\infty}-\rho)_+ Tp$ of the original weight uses the first direction, where the substitution has cost $k_1$. This is why the archimedean place receives a contribution in (1).

## The matrices

Use $J=\lfloor \rho T\rfloor$ and
$$
    H_i(t)=\prod_e g_{ie}(t)^{(b_{ie}-2J)_+},\qquad
    L_i=\lceil\mu_i T\rceil+J-\deg H_i .
$$
Then $\deg H_i\le k_i T\le\mu_i T$, so $L_i\ge J$. At a label with input $z$, the $i$th probe is supported in its own row block and has entries
$$
          S_i[(i,I),K]=[w^K]H_i(z+w)(z+w)^I,\qquad
                       |I|\le L_i,\quad |K|\le J .
$$
Its column rank is $d=\binom{J+f}f$ by translation and the nonzero value of $H_i(z)$. The row count $r=\sum_i\binom{L_i+f}f$ is polynomial in $T$ and $r/d$ is bounded in terms of the fixed parameters, by $J\ge\rho T/2$ and $L_i=O_{k,E}(T)$.

For finite primes put $c_i=\prod_e G_{ie}^{(b_{ie}-3J)_+}$. The $i$th content is divisible by $c_i$, since extracting through order $J$ uses at most $J$ further factors per power. Also $c_i\mid |A_i|^T$. For $i\ne j$ the gcd of $A_i,A_j$ divides the fixed nonzero determinant of the two integral forms, by the adjugate identity and primitivity of $(x,y)$. Hence $\log\operatorname{lcm}_i c_i\ge\sum_i\log c_i-O(T)$ by subtracting the log pairwise gcds. With maximum entry norms,
$$
   -\frac{1}{TH}\sum_{v<\infty}\min_i\log\|S_i\|_v
          \ge\sum_{i,e\le E}w_{ie}\lambda_{ie}
                         -b(5\rho+1/T)-O(1/H).
$$
Indeed $(b_{ie}-3J)_+/(eT)\ge \lambda_{ie}-5\rho-1/T$. The total loss is at most $\sigma$ on taking $T,H$ large.

At infinity the coefficient sum of $H_i(t)t^I$ is at most $(k+1)^{U_0 T}$, and translation costs at most $3e^{H/k}$ per degree. Thus
$$
     \frac{\log\|S_i\|_\infty}{TH}
         \le \frac{U_0\log(k+1)}H+(\mu_i+2)(1/k+\log(3)/H)
         \le \mu_i/k+\sigma .
$$
Take $k$ large with $\mu U_0/k\le\sigma$ and $2/k<\sigma/2$, then increase the starting height. Every bound is below 3, and the first is at most $\mu-w_{1\infty}\lambda_{1\infty}+3\sigma$ since $k_*-k_1\ge k w_{1\infty}$. In view of (1) the placewise minimum therefore has sum at most
$$
                  TH\big(\mu+4\sigma-(2+39\sigma)\big)
                        =-11\sigma TH\le-\zeta TH.                       \tag{2}
$$

## Pairing with the certificate

For completeness use the [coefficient argument](SQUARE-PROBES.md#one-polynomial-matrix-for-all-three-blocks) in each block. Divide $\Phi_i$ by $B_i(W)$ and reduce the exponents of each base variable modulo $p$ in the monomials, restoring their multiples of $p$ into $W$. Each resulting term has form $m(Z)Q(W)$ with $Q=B_i(W)W^I$,
$$
 \mathrm{wt}(m)+p\deg Q\le\mu_i Tp,\qquad
                   \mathrm{wt}(m)\le\mu Tp+f(p-1).
$$
Use ordinary variables $t$ and replace $Q(W)$ by its Taylor sum at $t$ through order $2J$. At $Z=z+\Xi$ using Witt addition and $t=\bar z+w$ using ordinary addition, $W-t=\Xi_0^p-w$. Every omitted term has either Witt weight $>\rho Tp$ or ordinary degree $>J$. Each retained Taylor coefficient contains $H_i(t)$. Thus the resulting polynomial is $H_i(t)B'_i(Z,t)$ of ordinary $t$-degree at most $\mu_i T$ and $Z$-weight at most $\mu Tp+f(p-1)+2Jp\le6Tp$ for $T\ge f$. Its product jet $\Omega_z$ is independent of $i$ at every label.

For row $K$ take a representative $V_K(Z,t)$ of $w^K/\Omega_{z_*}$ in the target product jet ring. The common value there is a unit, and translating back to the ambient variables preserves the respective upper bounds $\rho Tp,J$ for a representative. Use
$$
                        G[K,(i,I)]=[t^I]V_K B'_i .
$$
All $t$-degrees fit $L_i$. By coefficient pairing the products $GS_i$ agree through Witt weight $\rho Tp$ at each label and are the identity there at the target. The $Z$-weight is at most $8Tp$. This completes the certificate.

## Using the two-slot comparison

The [transport proof](TWO-SLOT-BOUND.md) uses $\zeta,\rho$ and $M$ fixed before its scale $B_*$. Its later choice of $k$ is permitted above. After $k$ take a digit pattern, fix the aspect ratio and input bounds, then fix the channel count and the finite label count $N$. Choose $N+12M(M+1)$ labels with the stated separation and sufficiently large starting heights. At each sufficiently large auxiliary prime all but at most $12M(M+1)$ targets work. By passing to an unbounded subsequence of primes we can use the same $N$ labels. In fact the section and the extracted orders for a given prime are independent of $T$, so the selection can precede the transport precision. This also works if we use only split primes.

The [decoded comparison](DECODED-COMPARISON.md) allows $b$ probes by stacking the $b-1$ differences with the first. The symbol $b$ there is an unrelated packet dimension. Replace the factor $2N$ in its size condition by $(b-1)N$, or enlarge further to pay the [sum norm](RATIONAL-HEIGHT.md#the-application-to-nilradicals). All probes still have disjoint row supports. The stack upper bound uses a local map for all tags, the common kernel is defined using *all* probe differences, and the projected array is formed **before** inserting the probe index. Thus the two rank estimates and the count of $2m$ terms for matches and mismatches are unchanged. There are no other changes of constants beyond increasing the lower threshold for the final degree. The contradiction applies and establishes [the profile inequality](PROFILE-INEQUALITY.md).

[Checks of the mass and norm estimates](../../scripts/check_profile_inequality.py) · [Checks of the jet construction](../../scripts/check_line_jets.py)
