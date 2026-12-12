# The leading cost of the split ideals

**Further refinement.** Separating [the three cube roots](CUBIC-SECTORS.md) raises the split prime coefficient below from 9 to 11. [The calculation at exact ranks](EXACT-SECTORS.md) also treats products and powers.

**Project derivation for independent review.** At every sufficiently large split prime index $n$, we get
$$
              \boxed{\quad\log R_n\ge(9-o(1))(2\log n)\log(2\log n).\quad}
$$
The corresponding coefficient from [the rational determinant](../heights/SPACED-RESIDUES.md#results) is 6 at arbitrary prime indices. The extra 3 comes from smaller complex multiplication ideals. Their contribution to the usual height is negligible compared with the full rank. Looking at the height of the corresponding CM multiple on its own scale recovers their contribution to the radical.

This argument uses a finite-place version of the spaced determinant over the **fixed** field $\mathbf Q(\zeta_3)$. We prove the extension for the inputs used here. It needs neither a number-field abc bound nor an analogue over number fields of Pasten's bound on the product of exponents. The leading constants are project calculations. The [full excess estimate](../orbits/FIXED-ORBIT.md#what-remains-to-bound) remains open.

## A formula for all index factorizations

Let $K=\mathbf Q(\zeta)$, $\zeta^2+\zeta+1=0$, $\mathcal O=\mathbf Z[\zeta]$, $\lambda=1-\zeta$. Write $N$ for absolute ideal norm. Use the same [orbit](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) in rescaled coordinates
$$
 E:y^2=x^3+9,\quad H_0=(3,6),\quad P=2H_0,\quad
 B_0=\{O,T,-T\},\quad T=(0,3),\quad t=(1-y/3)/2 .
$$
Set $W_n=\log R_n$ for the log radical of the **full** triple at $t([n]P)$, $L_n=2\log n$, $J_n=\log L_n$. This $W_n$ counts primes once, unlike the weighted first-rank sum in the linked orbit note.

Define weights on prime ideals and on rational primes by
$$
 \eta_{\mathfrak q}=
 \begin{cases}
 1 &\mathfrak q=(2),\\
 2/3 &\mathfrak q=(\lambda),\\
 1-1/N\mathfrak q &\text{otherwise},
 \end{cases}
 \qquad
 \eta_\ell=\prod_{\mathfrak q\mid(\ell)}\eta_{\mathfrak q}.
$$
Each product uses distinct prime ideals. Thus $\eta_\ell=(1-1/\ell)^2$ at a split prime and $1-1/\ell^2$ at an inert prime other than 2. For a positive integer $M$ put
$$
 \mathcal P_K(M)=\prod_{\mathfrak q^a\parallel(M)}(1+a\eta_{\mathfrak q}),
       \qquad
 \mathcal P_{\mathbf Q}(M)=\prod_{\ell^a\parallel M}(1+a\eta_\ell).
$$
The first product uses the ideal $(M)$, in particular twice the rational exponent at 3.

**Result.** Along every sequence with $W_n=o(L_n^2/J_n)$,
$$
 \boxed{\qquad W_n\ge(3/4-o(1))
            \big(\mathcal P_K(2n)+\mathcal P_{\mathbf Q}(2n)\big)L_nJ_n .\qquad} \tag{1}
$$
The error here is relative to the displayed product sum. A version without this hypothesis is given below. The main finite-place argument only needs $W_n$ small for constructing simultaneous approximations.

In the following examples each lower bound is unconditional, with an $o(1)$ loss in its coefficient. Indeed the product sum stays bounded for each family with fixed parameters, so a violating sequence would satisfy the small-radical hypothesis automatically.

| Index $n$ as the indicated primes tend to infinity | Lower coefficient of $L_nJ_n$ |
| --- | ---: |
| Inert prime | $6$ |
| Split prime | $9$ |
| $n=\ell^a$, fixed $a\ge1$, inert $\ell$ | $3(a+1)$ |
| $n=\ell^a$, fixed $a\ge1$, split $\ell$ | $\tfrac32(a+1)(a+2)$ |
| Product of $u$ distinct split and $v$ distinct inert primes, $u,v$ fixed | $\tfrac32\,2^{u+v}(2^u+1)$ |

We first prove a local estimate, then give the precise comparison that allows both products in (1) to enter without counting a prime twice.

## A finite-place estimate in the Eisenstein field

For $z\in K^\times\setminus\{1\}$ set $H=h(z)$, the absolute logarithmic height, $L=\log H$, $J=\log L$. Normalize finite valuations by $\operatorname{ord}_{\mathfrak p}\mathfrak p=1$. At a finite place $\mathfrak p$ set $\ell_{\mathfrak p}(x)=-\operatorname{ord}_{\mathfrak p}(x)\log N\mathfrak p$ and at the complex place set $\ell_\infty(x)=2\log|x|$. Thus $\sum_v\ell_v(x)=0$ and $\sum_v\max(0,\ell_v(x))=2h(x)$.

Let $\mathcal D$ be the support of the finite divisor of $z$. Suppose as $H\to\infty$ that
$$
  \sum_{\mathfrak p\in\mathcal D}\log N\mathfrak p=o(L^2/J), \qquad
  |\operatorname{ord}_{\mathfrak p}(z)|\log N\mathfrak p
                \ll p^2+L \quad(\mathfrak p\mid p,\ p\ge5).
 \tag{2}
$$
The finitely many places over $2,3$ have no exponent restriction. For every fixed $\epsilon>0$ we claim
$$
 \boxed{\qquad b_w=\operatorname{ord}_w(z-1)
          \le(2+o(1))\frac{H}{LJ}
                 \quad\text{if }\log Nw\ge\epsilon L .\qquad} \tag{3}
$$
The error is uniform under these hypotheses, with the constant in the second estimate fixed. The factor 2 comes from the field degree. The argument specializes [the determinant over a varying field](SECTOR-DEPTH.md#a-determinant-over-a-varying-number-field) and uses [Pasten's arc lemma 4.1](https://arxiv.org/pdf/2612.02284v1#page=4).

### The common approximation construction

We can suppose $b_w\ge H/(LJ)$, so $\log Nw\le 3LJ$ by $b_w\log Nw\le 2h(z-1)\le2(H+\log2)$. Fix $0<\delta<1/8$. Take
$$
   A=\lceil H\rceil,\quad \xi=L^{-6},\quad
   1\le j\le A^{1-\delta/2},\qquad s_j=j/A .
$$
Retain the primes in $\mathcal D$ over $2,3$ and those over $p>H^{\delta/20}$, calling the set $\mathcal D_1$. The first estimate of (2) gives $\#\mathcal D_1=o_\delta(L/J)$. For the other primes the second estimate of (2) gives
$$
     \sum_{\mathcal D\setminus\mathcal D_1}
       |\operatorname{ord}_{\mathfrak p}(z)|\log N\mathfrak p
             \ll H^{3\delta/20}+L H^{\delta/20}.
$$
Round $s_j\operatorname{ord}_{\mathfrak p}(z)$ down at every retained prime, and use zero at the others. As $\mathcal O$ is principal, choose $U_j\in K^\times$ whose divisor has precisely the prescribed finite orders. Group the rounding errors at the retained primes in intervals of width $\xi$. The log number of boxes is $O(\#\mathcal D_1\log L)=o_\delta(L)$.

For any two indices in one box we have
$$
 \sum_v\left|\ell_v(U_i/U_j)-(s_i-s_j)\ell_v(z)\right|
                         \ll_\delta L^{-4}. \tag{4}
$$
Indeed the finite errors cost at most $\xi\,o(L^2/J)$ plus $A^{-\delta/2}$ times the discarded sum above. There is only one complex place, so its error is bounded by the same amount by the product formula. This is the benefit of using $K$ here. All $U_j$ are units at $w$ since $b_w>0$.

Set
$$
    2G=\min(\log Nw,(1-\delta)L),\qquad
    t_0=\tfrac12\log Nw-G.
$$
There are $\gg e^{2t_0}$ nonzero $\rho\in\mathcal O$ with $|\rho|\le e^{t_0}$ by the planar lattice count, including the case $t_0=0$. They are units at $w$ and distinct modulo $w$ since any nonzero difference, also allowing comparison with zero, has norm at most $4e^{2t_0}<Nw$ for large $L$. Group $(j,\rho)$ by box and by $\rho U_j\bmod w$. Some group has at least
$$
           \exp((1-\delta/2)L-2G-o_\delta(L))
                     \ge\exp(\delta L/3)
$$
members. Its indices are distinct modulo $A$.

There is a prime $q$ in $((1-\delta)b_w,b_w]$ for which the classes $qs_j$ from this group meet every arc of radius $\xi$ modulo one. The exceptional count in $(b_w/2,b_w]$ by the arc lemma is
$$
 O\big((b_w+A)e^{-\delta L/3}\xi^{-3}\big)
                   =o_\delta(b_w/\log b_w),
$$
using $A/b_w=O(LJ)$ and $b_w=O_\epsilon(H)$. Apply the prime number theorem in the fixed interval. Fix a pair $(j_*,\rho_*)$ in the group. For any of the required residues modulo $m$ choose a pair $(j_i,\rho_i)$ and an integer lift $v_i$ of that residue such that
$$
 \lambda_i=s_{j_i}-s_{j_*},\qquad
 |\lambda_i-v_i/(mq)|\le\xi/q,\qquad
 w_i=U_{j_i}/U_{j_*},\qquad \rho_i w_i\equiv\rho_*\pmod w .
$$
In particular $|v_i|\le mq/2$ for large $H$ since $|\lambda_i|\le A^{-\delta/2}$.

### Determinant and height costs

Let $D=mq$, $K_1=D+q$. Use one of these interpolation regions, specifying the upper bound $Y$ on $|y|$ and the width parameter $s$.
$$
 \mathcal V=\{(x,y)\in\mathbf Z\times\mathbf Z_{\ge0}^k:
       |y|\le Y,\quad 0\le Dx+v\cdot y<sK_1\},\qquad
 \mathcal U=\mathcal V\cup(\mathcal V+(1,0)).
$$

* In the [spaced region](../heights/SPACED-RESIDUES.md#interpolation-lemma) take $m=ks$, $v_i\equiv si\bmod m$ for $0\le i<k$, and $Y=K_1$.
* In the [one-variable region](../orbits/DEPTH-BOUNDS.md#interpolation-with-fewer-variables) take $k=s=1$ with $m$ independent, the single residue 1 modulo $m$, and $Y=mK_1$.

In both, polynomials of weighted degree $<D$ for weights $q,1,\ldots,1$ inject on $\mathcal V$. This carries over from $\mathbf Q$ to $K$ by matrix rank. Write $\mathcal H$ for the absolute projective height of the monomial coordinates $(z^x w^y)_{\mathcal U}$, where $w^y$ denotes the product of the $w_i^{y_i}$. For $0<u<1$ and the choices below we have
$$
 (1-u)G\le\frac{\mathcal H}{D}
         +\left(\frac YD-1\right)t_0
         +O\big(m u^{-k}\log(2Y/D)\big). \tag{5}
$$

Here are the normalization details. In [the two families of rows](../heights/SPACED-RESIDUES.md#the-finite-and-real-determinant-estimates) use $j=x+\lceil Y/2\rceil$ and take the raw monomial $z^j w^y$ in the additional rows, with the factors $\binom y\beta\rho_*^{Y-|y|}\rho^{y-\beta}$ for $|\beta|<uD$, zero unless $y\ge\beta$. The same comparison between shifts proves row independence. At $w$ the binomial expansion after subtraction gives valuation at least $D-|\beta|$ for each additional row since $b_w\ge q$. At the other finite places all factors outside the raw monomial are integral. At the complex place the extra correction cost before doubling the log absolute value is at most $(Y-|\beta|)t_0$ per additional row. Each binomial product has log size $O(D\log(2Y/D))$, since $0\le j\le Y+sK_1/D+2=O(Y)$ and the sum of lower indices in each row is at most $D$. The log row count is $O(D)$ since $k\le D$. Applying the product formula to a nonzero minor and dividing by 2 gives the monomial cost $\mathcal H$ per additional row. Its local maximum at $w$ is zero and rescaling by $z^{\lceil Y/2\rceil}$ does not change its height. Each divisibility term pays $(D-|\beta|)(\log Nw)/2$. The ratio of first to additional row counts is at most $m u^{-k}$. Subtracting the cost and dividing by $D$ times the additional row count proves (5).

The range of $x+\lambda\cdot y$ lies in an interval of length at most
$$
                \Delta=sK_1/D+1+2Y\xi/q.
$$
By (4) the sum over places of the maximum absolute error in replacing the coordinate logarithm by $(x+\lambda\cdot y)\ell_v(z)$ is $O_\delta(Y L^{-4})$. To see the uniform maximum directly, the finite errors at each retained prime are bounded by $\xi\log N\mathfrak p$ per factor and the discarded errors by $A^{-\delta/2}|\ell_{\mathfrak p}(z)|$, independently of $i$. Sum these bounds and use the product formula at the complex place. If the interval starts at $a$, the positive logarithms of $z$ cost at most $(a+\Delta)2H$ and the negative ones contribute at most $-a\,2H$ to the sum of local maxima before division by 2. Thus
$$
                \mathcal H\le\Delta H+O_\delta(Y L^{-4}). \tag{6}
$$
Only one copy of the width is charged.

### The two size ranges

If $\log Nw\le(1-\delta)L$, take the one-variable region, $m=\lfloor J^2\rfloor$, $u=1/2$. Then $t_0=0$, $G\gg_\epsilon L$ and $\Delta=O(1)$ since $Y\xi/q=O(m^2L^{-6})$. The errors in (5) and (6) after division by $D$ in the height term cost $O_\delta(m\log m+m L^{-4})=o(L)$. Hence $b_w\ll_{\epsilon,\delta} H/(m L)=o(H/(LJ))$, contradicting the assumed lower bound on $b_w$.

Otherwise take the spaced region with
$$
   k=\lfloor(1-\delta)J^2\rfloor,\qquad
   s=\lceil J\rceil,\qquad m=ks,\qquad u=1-1/J.
$$
Now $G=(1-\delta)L/2$, $\Delta=s+O(1)$, $Y/D-1=1/m$ and $t_0/m\ll L/J^2$. The determinant error is
$$
       O(m u^{-k})=\exp((1-\delta)J+O_\delta(\log J))=o(L/J).
$$
Equations (5) and (6) give
$$
       ((1-\delta)/2+o(1))L/J\le(1+o(1))H/(kq).
$$
Since $q>(1-\delta)b_w$, this bounds $b_w$ by $(2/(1-\delta)^3+o(1))H/(LJ)$. Letting $\delta$ decrease to zero proves (3).

## Charging each ideal separately

Work with the mark $H_0$ and the quotient $\phi:E\to E/B_0$. The CM action is $[\zeta](x,y)=(\zeta x,y)$, so $B_0=E[\lambda]$. At a prime $w$ of $K$ over $p\ge5$ put
$$
 I_w=\operatorname{Ann}_{\mathcal O}(\overline{\phi(H_0)}),\qquad
 m_p=v_p(\ell_E(H_0)),
$$
where $\ell_E$ is the elliptic logarithm for $dx/(2y)$ extended to the local group. Its valuation here equals that for $P$ since 2 is a unit. For $I=(g)$ let $r=r(I)$ be the additive exponent of $\mathcal O/I$. We have $I\mid(r)$ and $r\le NI\le r^2$. In particular $r(I_w)$ is the order of $\bar H_0$ modulo $B_0$ and is strictly less than $p$ by Hasse and $\#B_0=3$. Good primes of the full radical are exactly those for which $I_w\mid(2n)$, since $[n]P=[2n]H_0$. Hence
$$
          W_n=\log 6+\tfrac12\sum_{\substack{w\mid p,\ p\ge5\\ I_w\mid(2n)}}\log Nw
$$
by [the full radical identity](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth).

Choose one generator $g$ per ideal, using $g=r$ for $I=(r)$ a rational integer ideal. Fix a label $U=[g]\bar H_0$ at places with $I_w=I$. All labels in $B_0$ are allowed unless $(\lambda)\mid I$, in which case only $\pm T$ are allowed. Put $c_I=1/3$ or $1/2$ respectively, $h_0=\hat h(H_0)>0$ and $\Phi(I)=\#(\mathcal O/I)^\times$. By [the three-label ideal calculation](IDEAL-MASS.md#the-three-labels-within-one-ideal), for each allowed label and every $\alpha>0$,
$$
 \sum_{\substack{I_w=I\\ [g]\bar H_0=U}}m_p\log Nw
                =6h_0 c_I\Phi(I)+O_\alpha((NI)^\alpha). \tag{7}
$$
Indeed replace the fixed nontorsion mark and its quotient there by $H_0$ and $\phi(H_0)$, with quotient canonical height $3h_0$. The factors are unchanged in the local logarithm argument and the action on $B_0$ is unchanged in the ideal Möbius inversion. The sum here omits the degree normalization $1/2$ used there. The error in (7) is relatively $o(1)$ uniformly as $NI\to\infty$, by taking $\alpha=1/4$ and using $\Phi(I)\gg\sqrt{NI}$.

### A parameter for one ideal and one label

We use [the half-point construction](ALL-SECTORS.md#a-triple-for-each-set) over $K$. For odd $r$ take $X=t([g]H_0)$ and
$$
 z=\begin{cases}
 1-X & U=T,\\
 X   & U=-T,\\
 X/(X-1) & U=O.
 \end{cases}
$$
For even $r$ we have $(2)\mid I$ since 2 is inert. Take
$$
 A=[g/2]H_0-[2]U,\qquad z=-x(A)^3/9,\qquad 1-z=y(A)^2/9 .
$$
In both cases the parameter is different from $0,1,\infty$ since the mark is nontorsion. Write $H_I=h(z)$, suppressing the bounded dependence on $U$. Then
$$
 \begin{array}{c|cc}
       &H_I & \operatorname{ord}_w(z-1)\ \text{at }I_w=I,\ [g]\bar H_0=U\\ \hline
 r\text{ odd} & 3h_0 NI+O(1)&3m_p\\
 r\text{ even}&(3/2)h_0 NI+O(1)&2m_p .
 \end{array}
$$
For height use the pole orders 3 and 6, invariance of canonical height under torsion translation, and degrees $NI$ and $NI/4$ of the respective multipliers. For the odd local order, $t$ has ramification index 3 with unit leading coefficients at the three branch points over every good prime. For the even order we have $[2]\bar A=U-[4]U=O$. If $\bar A=O$ then $I_w\mid (g/2)$, contrary to $I_w=I$. Thus $y$ has a simple zero with unit differential at the nonzero two-torsion reduction. In either case subtract the corresponding torsion lift. The formal logarithm is isometric over the unramified local field and sends multiplication by $g$ to multiplication by $g$ on the tangent space. At a target place $p>r$ so $g$ is a unit, giving the listed orders.

At any good place where $z$ or $1-z$ is a nonunit, $[g]\bar H_0\in B_0$. Indeed for odd $r$ the Möbius transformation permutes the three branch values. For even $r$, $\bar A$ lies in $B_0$ or is a nonzero two-torsion point. At these places the same local calculation gives
$$
         |\operatorname{ord}_w z|\le6(m_p+\operatorname{ord}_w g).
$$
For even $r$, the zeros of $x$ at $\pm T$ are simple and the pole of $x$ at $O$ is double. We also have $m_p\log p\ll p^2$ by applying the [first-contact formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) at the rank of $P$, which is less than $p$, and using the quadratic height bound there. Finally $\operatorname{ord}_w(g)\log Nw\le\log NI$.

### From weighted mass to a distinct-prime bound

Suppose $W_n=o(L_n^2/J_n)$ and fix $0<\epsilon<1/2$. Use all $I\mid(2n)$ with $r\ge n^\epsilon$. The preceding observations prove (2) uniformly for these parameters. The log norm of the finite support is at most $2 W_n$, $\log H_I=\log NI+O(1)\asymp_\epsilon L_n$ and $\log\log H_I=J_n+O_\epsilon(1)$. Every target place has $\log Nw\ge\log p>\log r\ge(\log H_I)/3$ for large $n$.

Put $a_r=3$ for odd $r$ and $a_r=2$ for even $r$. By (7),
$$
 \sum_{\substack{I_w=I\\ [g]\bar H_0=U}}
       \frac{a_r m_p\log Nw}{2H_I}
       =(1+o(1))\psi(I),\qquad
 \psi(I)=\prod_{\substack{\mathfrak q\mid I\\ \mathfrak q\nmid(6)}}
                     (1-1/N\mathfrak q).
$$
The factor $3c_I$ cancels the totient factor at $\lambda$ whenever present, and for even $r$ the additional factor $4/3$ cancels that at $(2)$. Consequently (3) gives
$$
 \sum_{\substack{I_w=I\\ [g]\bar H_0=U}}\log Nw
        \ge (1-o(1))\psi(I)\log NI\cdot J_n .
$$
At $I=(r)$ we can **double** this right side. Here $z$ is rational, and the positive primitive triple made from the numerator, denominator and their difference has log height $H_I+O(1)$ and log radical $\le W_n$. At each target place its exponent at $p$ is $a_r m_p$, since the extension is unramified there. Apply [the rational estimate (2)](../heights/SPACED-RESIDUES.md#results) instead of (3), improving the upper bound on the exponent by a factor of two. This replacement works for every target place, including those of residue degree two.

Write $\eta(I)=\prod_{\mathfrak q\mid I}\eta_{\mathfrak q}$. The number of allowed labels times $\psi(I)$ is $3\eta(I)$. Summing over all ideals and labels, and including the extra copy for the rational integer ideals, gives
$$
 W_n\ge(3/2-o(1))J_n
   \left(\sum_{\substack{I\mid(2n)\\r(I)\ge n^\epsilon}}\eta(I)\log NI
       +\sum_{\substack{r\mid 2n\\r\ge n^\epsilon}}\eta((r))\,2\log r\right).
 \tag{8}
$$
The places in the first sum before grouping belong to disjoint sets indexed by ideal and label. The second sum expresses the stronger bound on some of these sets. The field-degree normalization still counts each rational prime just once.

## The two weighted divisor sums

Without the cutoff, the total weights of the two sums in (8) are $\mathcal P_K(2n)$ and $\mathcal P_{\mathbf Q}(2n)$. In each weighted distribution the exponents are independent. For a prime or prime ideal with maximum exponent $a$ and weight $\eta$ at each positive exponent, its mean exponent is
$$
 \frac{\eta a(a+1)}{2(1+a\eta)}
         =\frac a2-\frac{a(1-\eta)}{2(1+a\eta)} .
$$
Thus both the mean of $\log NI$ in the first sum and that of $2\log r$ in the second are $\log(2n)+O(\log\log n)$. Indeed the loss is
$$
       O\left(1+\sum_{\ell\mid 2n,\ \ell\ {\rm prime}}
                                      \frac{\log\ell}{\ell}\right)
                         =O(\log\log n)
$$
by splitting at $\log n$, using the Chebyshev bound below the cutoff and $\sum_{\ell\mid 2n}\log\ell\le\log(2n)$ over distinct primes above it. The deleted terms in (8) cost at most $2\epsilon\log n$ times the respective total weights since $NI\le r^2$. Letting $\epsilon$ decrease to zero after taking the lower limit proves (1).

For every fixed $0<\gamma<3/4$ there exists $c_\gamma>0$ such that for all sufficiently large $n$,
$$
  W_n\ge\min\left\{(3/4-\gamma)
      \big(\mathcal P_K(2n)+\mathcal P_{\mathbf Q}(2n)\big)L_nJ_n,
                          \quad c_\gamma L_n^2/J_n\right\}.
$$
Otherwise choosing successive failures with $c_\gamma\to0$ and $n\to\infty$ contradicts (1).

For a split prime index $n$, the two rational ideals $(n),(2n)$ supply coefficient 6. Each of the four additional ideals $\mathfrak l,\overline{\mathfrak l},(2)\mathfrak l,(2)\overline{\mathfrak l}$ for $(n)=\mathfrak l\overline{\mathfrak l}$ supplies $3/4$ since its log norm is asymptotic to $\log n$. This accounts for the extra 3. The displayed products also show the limitation at inert prime indices. They give no gain there over the coefficient 6. In particular these estimates leave open whether $W_n/(L_nJ_n)$ tends to infinity along all indices.

## Comparison and first ranks

The coefficient in (1) always dominates the [rational divisor coefficient](../heights/SPACED-RESIDUES.md#on-the-fixed-orbit). To see this, group each product by rational primes. For $\ell^a\parallel 2n$ let $A_\ell$ be the average of the two local factors, $D_\ell$ half the first minus half the second. Always $D_\ell\ge0$, so expanding the average of the two products leaves $\prod A_\ell$ plus nonnegative terms containing even numbers of $D_\ell$'s. At inert primes $A_\ell$ equals the rational divisor factor $1+a(1-1/\ell^2)$, with $1+a$ at 2. At 3 we get $A_3=1+a$. At split primes, writing $b=1-1/\ell$ gives
$$
        2A_\ell-2(1+a(1-1/\ell^2))
                 =ab\big(a+1-(a+5)/\ell\big)>0
$$
since $\ell\ge7$.

Under the same small **full** radical hypothesis as (1) there is also a bound counting only good primes of exact rank $n$ for the mark $P$. Put $\mathcal T_n=\{2n\}$ for even $n$ and $\mathcal T_n=\{n,2n\}$ for odd $n$. The order of $\bar P$ modulo $B_0$ is $r(I_w)/\gcd(2,r(I_w))$. Thus restricting the very same disjoint sums in (8) gives
$$
 \sum_{r_p(P)=n}\log p
   \ \ge\ (3/2-o(1))J_n
      \sum_{r\in\mathcal T_n}
      \left(\sum_{r(I)=r}\eta(I)\log NI+\eta((r))\,2\log r\right).
$$
For instance, let $n=\ell^a$ for fixed $a$ and growing split primes $\ell$. Each $r$ in $\mathcal T_n$ has one choice at 2 and two exponents at $\ell$ with maximum $a$. Their pairwise sums total $2a+2\sum_{j=0}^{a-1}(a+j)=3a^2+a$. Since all weights tend to 1, the first-rank coefficient of $L_n J_n$ is at least $\tfrac92(a+1)-o(1)$. At a prime index itself the only omitted good primes have rank one and are fixed. Hence the first-rank coefficient 9 at split prime indices holds unconditionally as well.
