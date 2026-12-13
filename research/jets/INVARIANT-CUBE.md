# Straightening the arithmetic variations on an elliptic curve

[Successive fields](../foundations/CUBICAL-DERIVATIVES.md) · [Converse on an orbit](ELLIPTIC-REALIZATION.md) · [Integral invariant derivatives](STEPANOV-JETS.md)

**Project calculation.** For a fixed elliptic curve the algebraic heights of successive invariant derivatives measure the complete multiplicity profile of the zeros of a rational function. This part is unconditional. If we have the proposed arithmetic realizations, their higher derivatives on an orbit can be put in precisely that invariant form by a change of variables of sublinear height. This connects the ordinary invariant derivative along the curve with the first variations on the proposed base. It gives an independent way of checking the signs, orders and role of the residue table in the latter construction.

## The invariant calculation

Fix an elliptic curve $E/\mathbf Q$ with a nonzero invariant differential $\omega$, dual derivation $D$, and a nontorsion rational point $P$. Write $Q_n=[n]P$ and $L=\hat h_E(P)>0$. For a nonconstant rational function $f$ on $E$, define
$$
         j_r(f)=[f:Df:\cdots:D^r f],\qquad
         d_r=r\#\{\text{poles of } f\}
                    +\sum_{Z\text{ a zero of } f}\min(r,\operatorname{ord}_Z f).
$$
Count distinct geometric points, $d_0=0$. The rational map to projective space extends across the missing points. Its hyperplane bundle has degree $d_r$. Indeed $\omega$ has neither zeros nor poles. At a zero of order $k$ the common vanishing order of the entries is $(k-r)_+$. At a pole of order $k$ the maximum pole order is $k+r$. Away from both the first entry is a unit. Subtracting the common zeros from the polar bound proves the formula.

Consequently
$$
                         h(j_r(f)(Q_n))=d_r L n^2+O_{f,r,P}(n).         \tag{1}
$$
Use the standard height machine and the canonical pairing on $E$. After subtracting $d_r[O]$ the divisor is of degree zero, hence linearly equivalent over a fixed extension to a difference of a point and the origin. Its height along the multiples is $O(n)$ by polarization. In particular the increments $d_r-d_{r-1}$ count the poles plus the zeros of order at least $r$. Their eventual constant gives the number of poles. The negative second differences give the number of zeros of each exact order. Apply the same rule to $1/f$ for the pole multiplicities.

On $Y^2=X^3+576$, with $\omega=dX/(2Y)$, use $t=(24-Y)/48$ and
$$
           f=t(1-t)=-X^3/2304,\qquad DX=2Y,\quad DY=3X^2 .
$$
There are two zeros of order three and one pole of order six. Thus
$$
          d_r=r+2\min(r,3),\qquad
          d_0,d_1,\ldots,d_6=0,3,6,9,10,11,12 .
$$
For $1/f$ the list is $0,3,6,9,12,15,18$, then $20,22,\ldots$. The fact that the two lists agree through order three does not determine the polar order. For $f$ the first and second log derivatives alone see equal-size increments even though the zeros are triple.

For $n=32$ the [exact rational calculation](../../scripts/check_cubical_derivatives.py) uses $h([1:X(Q_n)])/2$ in the denominator as a finite approximation to $Ln^2$. The logarithms of the primitive integer sup norms give the following normalized heights.

| Function | $r=2$ | $r=3$ | $r=4$ | $r=5$ | $r=6$ | $r=7$ | $r=8$ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $f$ | 6.001 | 8.999 | 10.002 | 11.002 | 12.004 | 13.005 | 14.005 |
| $1/f$ | 6.002 | 9.001 | 12.002 | 15.003 | 18.005 | 20.007 | 22.008 |

These are ordinary geometric derivatives. This finite computation makes no choice of arithmetic variations and is not evidence of their existence on every input.

## Straightening the higher variations

Now assume the [iterated realization](../foundations/CUBICAL-DERIVATIVES.md) at scale $n^2$. In the initial field $Q=[Q_n]$ is generic on $E$. The homomorphism $T_r$ gives an infinitesimal point $T_r(Q)$ in the ring with $e_i^2=0$. Subtract $Q$ by the elliptic group law and use the formal group logarithm normalized by $\omega$:
$$
        \log_E(T_r(Q)-Q)=\sum_{\varnothing\ne I\subseteq[r]} a_I e_I .
$$
Only finitely many coefficients of a characteristic-zero power series are needed. The singleton $a_{\{i\}}=\omega(\partial_i Q)$ is nonzero for each $i$, by genericity and injectivity in that stage. Moreover
$$
        a_{\{i_1,\ldots,i_s\}}
               =\partial_{i_s}\cdots\partial_{i_2}a_{\{i_1\}}
                              \quad(i_1<\cdots<i_s).                   \tag{2}
$$
Indeed the new step sends every old coefficient to its value plus its derivative times the new variable. It moves the old constant point by an infinitesimal point with log $e_j\omega(\partial_j Q)$. The group law and logarithm are defined over the constants and the logarithm adds. This proves the recurrence.

Every $a_I$ has **height $o(n^2)$**. For a singleton use compactness at infinity, regularity of the invariant form and the size rule for the finitely many coordinates of a smooth atlas. At a good prime the point extends by properness. The first-order rule pairs integrally with ordinary regular differentials in that chart, including when a coordinate is divisible by the prime. At fixed omitted primes use [the fixed-prime estimate](../foundations/FIELD-DERIVATIONS.md#fixed-primes). Thus there is no unbounded logarithmic denominator cost. For (2) use that each operator takes sublinear-height arguments to sublinear-height outputs. We need the curve and differential to be fixed here.

Make the substitution
$$
       \eta_i=\sum_{\min I=i}a_I e_I .
$$
Each summand contains $e_i$, so $\eta_i^2=0$. This gives an automorphism of the ring of the cube over the final field. On the monomial basis the matrix is triangular by degree with diagonal entries $\prod_{i\in I}a_{\{i\}}$. At every fixed order the matrix **and its inverse** have projective height $o(n^2)$ by the ordinary rational height inequalities. The empty monomial has coefficient one. In the new variables,
$$
       T_r(Q)=Q+\exp_E\Big(\sum_i\eta_i\Big),\qquad
       T_r(f(Q))=\sum_{I\subseteq[r]}(D^{|I|}f)(Q)\ \eta_I .             \tag{3}
$$
The Taylor factorial cancels the number of orderings in the power of a sum of square-zero variables. This is a calculation on the fixed curve over characteristic zero. The change of basis need not be integral at every prime. It has sublinear total logarithmic cost and need not preserve the [largest integral divided rows](STEPANOV-JETS.md#two-exact-normalizations).

## A global identity for the active slots

Normalize projective height by the sup norm. Repeating entries does not change it. By (1), (3) and the matrix height bounds, the arithmetic cube of $x=f(Q)$ therefore has height $d_r L n^2+o(n^2)$. The [local formula for that cube](../foundations/CUBICAL-DERIVATIVES.md#an-exact-local-formula) gives
$$
         \boxed{\quad
          \sum_p \min\!\left(\overline{v_p(f(Q_n))},\,t_p\right)\log p
                     =d_r L n^2+o(n^2).\quad}                          \tag{4}
$$
Here the bar denotes the representative modulo $p$ in $[0,p-1]$, and $t_p$ counts the nonzero table entries in the $r$ stages at the common representative index. Equation (4) is along the product filter. Its left side can depend on the chosen tables. The leading term cannot.

At $r=1$, the left side is bounded by the log radical of the ordinary contact ideal with the **reduced** divisor of zeros and poles, up to a bounded contribution of omitted primes. At a good prime a nonzero valuation requires such contact. The total log order of that ideal is at most $d_1 L n^2+O(n)$ by the height machine for the reduced divisor, retaining only good finite places. Hence its full nilradical has log order $o(n^2)$. The inequality independent of the tables holds on the entire sequence by applying the argument to any hypothetical violating subsequence. This direction did not use Roth.

## Three slots on the original cubic

For the example $f=t(1-t)$ write $t(Q_n)=a_n/c_n$, $b_n=c_n-a_n$ as in the [contact calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). At a good elliptic contact of depth $m_p$, the integer $z=|a_n b_n c_n|$ has order $3m_p$. Let $G_r$ be the gcd of the $2^r$ integer cube coefficients of $z$, including $z$ itself. Put $z_{>3}$ and $(G_r)_{>3}$ for their parts away from 2 and 3. By (3) of the [local formula](../foundations/CUBICAL-DERIVATIVES.md#an-exact-local-formula),
$$
      v_p(G_r)=3m_p-\min(\overline{3m_p},t_p)
                         \quad(p\ge5\text{ on the support}).
$$
For each singleton $a_{\{i\}}$ and contact use a fixed parameter $z_B$ at the corresponding boundary point. Then
$$
  v_p(a_{\{i\}})\ge m_p-1,\qquad
  v_p(a_{\{i\}})\ge m_p\quad\text{if }c_{i,p}=0 .
$$
This follows by writing $\omega$ as a unit times $dz_B$. Hence the total log weight of inactive occurrences at any fixed number of stages is $o(n^2)$, as is the total excess $\sum(m_p-1)\log p$. At depth one, $\overline{3m_p}=3$ at every good prime. Consequently
$$
       \log (G_r)_{>3}
          = (1-\min(r,3)/3)\log z_{>3}+o(n^2).
$$
At $r=3$ there is even the exact inequality
$$
           \prod_{p\ge5,\ m_p>0}p^{3(m_p-1)}
                             \ \mid\ (G_3)_{>3}.
$$
Thus this one gcd contains the cube of the order of the entire good contact nilradical, including every [saturated first contact](../foundations/INTRINSIC-TENSOR.md#the-tensor-of-first-contacts). The exponent three comes from the actual ramification at the marks. It is unrelated to the two Witt slots used in the [conditional height argument](../heights/TWO-SLOT-BOUND.md).

[Checks of the height increments and local products](../../scripts/check_cubical_derivatives.py)
