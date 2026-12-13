# A cubic field and a zero sum at one exact rank

**Spectral checks.** [A uniform positive range](CONDUCTOR-MOMENTS.md) for the moment matrices applies to this entire cubic quotient. [Lean](../../formal/LogarithmicMark.lean) verifies the local integer inequalities in (3) given the elementary divisors.

**Project derivation for review.** A single degree-three field encodes a
useful part of the distinct-prime weight on the [fixed orbit](../orbits/FIXED-ORBIT.md).
The gap between its field discriminant and the discriminant of a specified
order measures the excess within a factor of $3/2$ in logarithms. We also
give a positive sum over nontrivial zeros that recovers the field
discriminant exactly. The analytic ingredients are classical and the
identities are unconditional. The lower bound needed for the height
inequality remains open.

## From abscissas to a cubic field

On $E:Y^2=X^3+576$ take $P=(-15/4,183/8)$ and $x_n=X([n]P)$. For
$p\ge5$ let $r_p$ be the order of $\bar P$ modulo the subgroup
$B=\{O,(0,\pm24)\}$ and $m_p=1+k_p=v_p(\ell_E P)$ in the frame
$dX/(2Y)$. Write
$$
 M_n=\prod_{r_p=n}p^{m_p},\qquad W_n=\log M_n,\qquad
 E_n=\sum_{r_p=n}(m_p-1)\log p,\qquad
 J_n=\prod_{\substack{r_p=n\\3\nmid m_p}}p .
$$
The following construction of the field uses only rational abscissas
at divisors of $n$ and reductions at primes dividing $n$. Put
$$
 \begin{aligned}
 z_n&=\prod_{d\mid n} x_d^{\mu(n/d)},\\
 z_n^*&=\frac{6z_n}{2^{v_2(z_n)}3^{v_3(z_n)}}
      \prod_{\substack{p\mid n,\ p\ge5\\r_p=n/p^{v_p(n)}}}p^{-1},\\
 F_n&=\mathbf Q(\sqrt[3]{z_n^*})=\mathbf Q(\sqrt[3]{6M_n}).
 \end{aligned} \tag{1}
$$
Use real cube roots. In particular forming $F_n$ this way requires no
factorization of the large first-contact product.

**Proof of the cube class.** The divisor of $X$ is
$[(0,24)]+[(0,-24)]-2[O]$. All three coefficients equal $1$ modulo 3.
By [the formal logarithm calculation](../orbits/DIVISION-DEPTH.md#an-exact-local-formula)
the local depth at any of these points when $r_p\mid d$ is
$m_p+v_p(d)$. Thus
$$
 v_p(x_d)\equiv \mathbf 1_{\{r_p\mid d\}}\big(m_p+v_p(d)\big)\pmod3 .
$$
As $p\nmid r_p$, Möbius inversion leaves $m_p$ at $n=r_p$ and one
at every $n=r_pp^a$, $a\ge1$, with zero elsewhere modulo 3. Indeed
$v_p(d)=\sum_{a\ge1}\mathbf 1_{\{p^a\mid d\}}$. This explains the
return correction in (1). The exponents at 2 and 3 are reset to one.
All valuations of $z_n^*/(6M_n)$ are now divisible by three and either
sign is a rational cube.

## The order, its index and its conductor

Factor $6M_n=c^3ab^2$ with $a,b$ positive, squarefree and coprime.
Thus $6\mid a$ and $ab=6J_n$. Put $u=\sqrt[3]{ab^2}$,
$v=u^2/b=\sqrt[3]{a^2b}$, $\theta=cu$ and $A_n=\mathbf Z[\theta]$.
Then
$$
 \boxed{\begin{aligned}
 \mathcal O_{F_n}&=\mathbf Z+\mathbf Z u+\mathbf Z v,\\
 D_n=\operatorname{disc}(F_n)&=-27a^2b^2=-4\cdot3^5 J_n^2,\\
 \operatorname{disc}(A_n)&=-4\cdot3^5 M_n^2,\qquad
 I_n=[\mathcal O_{F_n}:A_n]=c^3 b=M_n/J_n .
 \end{aligned}} \tag{2}
$$
Indeed $u^2=bv$, $v^2=au$, $uv=ab$. The displayed basis gives an order
with trace determinant $-27a^2b^2$. It is maximal locally at primes
dividing $a$ by the Eisenstein equation for $u$, including at 3. At primes
dividing $b$ use $v$ instead. No other prime divides the discriminant.
The basis of $A_n$ is $1,cu,c^2bv$, giving both index and discriminant.

The conductor $\mathfrak f_n=\{x\in\mathcal O_{F_n}:x\mathcal O_{F_n}\subseteq A_n\}$
satisfies
$$
 \mathfrak f_n=c^2(b\mathbf Z+\mathbf Z u+b\mathbf Z v),\qquad
 N\mathfrak f_n=I_n^2,\qquad \mathfrak f_n\cap\mathbf Z=c^2 b\mathbf Z .
$$
In fact for $x=x_0+x_1u+x_2v\in A_n$ membership of $xu,xv$ in $A_n$
further requires $c^2\mid x_1$ and $c^2b\mid x_0$, which suffice by the
multiplication table. The scalar $c^2b$ is also the additive exponent
of $\mathcal O_{F_n}/A_n$.

In particular
$$
 \boxed{\quad
 \tfrac23 E_n\le \log(c^2b)\le E_n\le
 \log I_n=W_n-\log J_n\le\tfrac32 E_n .\quad} \tag{3}
$$
The scalar exponent at $p$ is $\lfloor 2m_p/3\rfloor$. The index has
exponent $m_p-1+\mathbf1_{\{3\mid m_p\}}$, and when the last term is
one we have $m_p-1\ge2$. These local comparisons prove (3).
Equivalently
$$
       2W_n-3E_n\le\log(|D_n|/972)\le 2W_n-2E_n .
$$
Thus $\log I_n$ is comparable to the logarithm of the
[largest Smith factor of the division order](../division/DIVISION-ORDER.md#the-global-statements),
even though the division algebra has rank $M_n^2$.

The field misses **every prime of depth divisible by three**. At the
other primes it records ramification without the full multiplicity.
For example at rank 21 the [depths at 163 and 181](../orbits/DIVISION-DEPTH.md#an-exact-local-formula)
are 1 and 2. Both give discriminant exponent two, while only 181
contributes to the index among these two primes. Without the correction
in (1) one would also charge the old prime 7.

## A positive sum over zeros

Write $L_n(s)=\zeta_{F_n}(s)/\zeta(s)$. Its completed function is
$$
 \Lambda_n(s)=|D_n|^{s/2}\Gamma_{\mathbf C}(s)L_n(s),\qquad
 \Gamma_{\mathbf C}(s)=2(2\pi)^{-s}\Gamma(s).
$$
Throughout, $\rho$ runs over the zeros of $\Lambda_n$ with multiplicity,
equivalently the **nontrivial** zeros of the continued quotient. Including
the trivial zeros in the next sum would cause divergence.

Here are the classical inputs. The normal closure is
$K(\sqrt[3]{6M_n})$, $K=\mathbf Q(\zeta_3)$, with group $S_3$. The
permutation representation on the three roots is the trivial representation
plus the induction of either nontrivial character of the cyclic subgroup of
order three. By Artin formalism and class field theory the quotient is the
Hecke $L$-function of this character over $K$, with the ramified Euler
factors included. Its completion is entire of order one with zeros in
$0<\Re s<1$ by [Hecke theory, as recalled by Thorner–Zaman, §3.3](https://arxiv.org/pdf/1606.09238#page=12).
The conductor-discriminant formula for the permutation representation
gives conductor $|D_n|$ over $\mathbf Q$. Equivalently the displayed
completion is the quotient of completed Dedekind zeta functions since
$F_n$ has signature $(1,1)$. Thus $\Lambda_n(s)=\Lambda_n(1-s)$ with
sign $+1$, and it is real on the real axis.

With $\psi=\Gamma'/\Gamma$, Hadamard factorization gives
$$
 \sum_\rho \Re\frac1{2-\rho}
   =\tfrac12\log |D_n|+\psi(2)-\log(2\pi)+\frac{L_n'}{L_n}(2)
   =\log J_n+O(1). \tag{4}
$$
Indeed in the variable $s-1/2$ pair opposite zeros of the even entire
function, separating any central zero. The paired factors converge
because the order is one, and evenness kills the linear exponential.
Logarithmic differentiation proves (4). The same real-part identity
holds at $2+it$, taking real parts on the right as well. The real parts
of the zero terms are positive and summable. The Euler term on that line
is bounded absolutely by $2\sum_{m\ge2}\Lambda_{\rm vM}(m)/m^2$ where
$\Lambda_{\rm vM}$ denotes the von Mangoldt function, by the degree-two
local factors. The error in (4) is uniform in the rank.

### Removing the bounded error

One can remove every Euler term with a fixed test function. Put
$$
 \begin{aligned}
 h(z)&=\frac{\cosh 1-\cos(z/2)}{z^2+4},\\
 C_h&=\frac1\pi\int_{\mathbf R}h(t)
     \big(\Re\psi(1/2+it)-\log(2\pi)\big)\,dt,\\
 Z_n&=\sum_\rho \Re h\big((\rho-1/2)/i\big).
 \end{aligned}
$$
The singularities at $\pm2i$ are removable. For $z=x+iy$ with
$|y|\le1/2$,
$$
 \Re h(z)\asymp (1+x^2)^{-1}>0 .
$$
Indeed $|\cos(z/2)|\le\cosh(1/4)$ and
$|z^2+4|/\Re(z^2+4)\le4/\sqrt{15}$ by maximizing
$2|xy|/(x^2+4-y^2)$ in $x$. Hence the constant term in the numerator
dominates after taking real parts since
$(4/\sqrt{15})\cosh(1/4)<\cosh 1$. No condition on the horizontal
positions of the zeros inside the strip is needed.

The exact result is
$$
 \boxed{\quad Z_n=\frac{\sinh 1}{4}\log |D_n|+C_h,\qquad
 \frac{2}{\sinh 1}(Z_n-C_h)-\tfrac12\log 972=\log J_n .\quad} \tag{5}
$$
**Proof.** With $\widehat h(\xi)=\int_{\mathbf R}h(t)e^{-it\xi}\,dt$,
the Fourier transform of $(t^2+4)^{-1}$ and the two cosine shifts give
$$
 \widehat h(\xi)=\frac\pi2\left(\cosh(1)e^{-2|\xi|}
     -\frac{e^{-2|\xi-1/2|}+e^{-2|\xi+1/2|}}2\right).
$$
It vanishes for $|\xi|\ge1/2$ and $\widehat h(0)=(\pi/2)\sinh 1$.
Integrate $h((s-1/2)/i)\Lambda'_n(s)/\Lambda_n(s)$ on the upward
line $\Re s=2$ and shift to $\Re s=-1$. The functional equation
negates the logarithmic derivative under $s\mapsto1-s$, and $h$ is
even. Thus the upward left integral equals the negative of the upward
right integral. Taking real parts of the residue formula gives
$$
 Z_n=\frac1\pi\Re\int_{\mathbf R}
        h(t-3i/2)\frac{\Lambda_n'}{\Lambda_n}(2+it)\,dt.
$$
For the constant and gamma terms shift back to $\Re s=1/2$, crossing
no gamma pole. They give $\widehat h(0)\log|D_n|/(2\pi)+C_h$.
Expand $L_n'/L_n$ on the original line by absolute convergence. The
integral against $m^{-it}$ in each term is
$m^{3/2}\widehat h(\log m)$ by shifting the test function contour.
It vanishes since $m\ge2$ and $1/2<\log 2$. This proves (5).

For the contour justification, (4) at $2+it$ and Stirling's estimate
bound the number of zeros with $|\Im\rho-t|\le1$ by
$O(\log|D_n|+\log(2+|t|))$. For fixed $n$ choose heights $T\to\infty$
at distance $\gg_n1/\log T$ from every zero ordinate, by excluding short
intervals in each unit interval. The same holds at $-T$ by conjugation.
On $-1\le\sigma\le2$ subtract the Hadamard logarithmic derivative at
$2+iT$ from that at $\sigma+iT$. Nearby zeros cost $O_n(\log^2 T)$,
and the others cost $O_n(\log T)$ by summing the reciprocal squared
distances over unit intervals. Since $h$ is $O(T^{-2})$ there the
horizontal sides tend to zero. The same local zero count gives, uniformly
for $T\ge2$, a tail
$$
 \sum_{|\Im\rho|>T}\Re h\big((\rho-1/2)/i\big)
     \ll \frac{\log|D_n|+\log(2T)}{T}.
$$
This estimate also holds for the sum in (4). For either test one may
truncate at any $T=T_n\to\infty$ at a cost $o(n^2)$ since
$\log|D_n|\le\log972+2W_n=O(n^2)$.

## What growth is known?

By (3) and (5), the [missing estimate](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem)
is equivalent to
$$
       Z_n=\tfrac12(\sinh 1)\, W_n+o(n^2).
$$
This restates the problem as a lower bound for a positive zero sum in
a family of fixed degree. It does not supply the bound. In particular
putting every nontrivial zero on the critical line would still leave
the growth of the conductor to establish.

There are unconditional lower bounds on smaller scales.

* By [the Faltings argument](../ranks/SPLIT-COUNT.md#fixing-the-exact-division-ideal)
  with modulus three, for every fixed $m$ and all sufficiently large
  primes $\ell$ there is a contributing prime at each of the three
  labels of rank $n=m\ell$. Hence $\log J_n\ge3\log n$ since $p>n$.
  At large ranks supported on a [fixed finite set of primes](../ranks/SPLIT-COUNT.md#all-ranks-supported-on-a-fixed-set-of-primes)
  the argument works at every CM ideal of additive exponent $n$. In
  particular $\log J_n\ge\frac12\#\mathcal I_n\log n$ for the
  [list of those ideals](../ranks/IDEAL-MASS.md#how-many-new-primes-are-forced),
  since each rational prime accounts for at most two places.
* By [the exact-rank count](../ranks/ALL-MODULI.md#what-the-tests-give) with
  modulus three, for every $\varepsilon>0$,
  $$
    \sum_{Y/2<n\le Y}\log J_n
       \gg_\varepsilon Y(\log Y)^{2-\varepsilon}.
  $$
  The corresponding sum of $W_n$ has order $Y^3$.

**Repeated fields and auxiliary Frobenius tests.** Distinct ranks have
disjoint prime supports in $J_n$. Thus two ranks give isomorphic fields
exactly when both have $J_n=1$, in which case both fields are
$\mathbf Q(\sqrt[3]6)$. This includes the possibility that every
depth at such a rank is divisible by three. The preceding bounds exclude
this possibility on the indicated fixed families beyond finitely many
exceptions.

For any finite list of distinct ranks with $J_n>1$, the classes of
$6M_n$ in $K^\times/K^{\times3}$ are independent. At a prime above any
$p\mid J_n$, just that rank has nonzero valuation modulo three.
Kummer theory therefore gives a product of cyclic groups of order three
over $K$. At rational primes split in $K$ outside the finite exceptional
support, the tests for splitting completely in each cubic field have
independent densities $1/3$ conditional on splitting in $K$. Indeed
Chebotarev gives uniform counting in the product group for these
conditions, which are invariant under simultaneous inversion by complex
conjugation. These densities alone are the same for every list of this
length. They impose no quantitative lower bound on the individual $J_n$.

## Checks

Run the [rational check](../../scripts/check_cubic_discriminants.py) and
[field check](../../scripts/verify_cubic_discriminants.gp) from the repository root.

    python3 scripts/check_cubic_discriminants.py
    gp -fq scripts/verify_cubic_discriminants.gp

The former compares (1) through rank 60 with the independent ordinate
calculation. The latter computes complete field discriminants
at ranks 1–16 and 18 and checks specified local factors at ranks 17 and 19–21.
The remaining cofactors there are not certified by those local tests.
The checks concern the arithmetic formulas. The zero identities follow
from the analytic argument above.
