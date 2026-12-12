# Reading the split excess from Katz values

**Established input and project deduction.** On $E:y^2=x^3+576$ with
$P=(-15/4,183/8)$, put $k_p=v_p(\log_E P)-1$ in the frame $dx/(2y)$.
Fix a split prime $p\ge 5$ in $K=\mathbf Q(\zeta_3)$, so $p\equiv1\bmod3$.
Use $v_p(p)=1$ throughout. The rank-one case of a theorem of Rubin and
Agboola gives
$$
 \boxed{\quad v_p\big(\mathcal L_{\mathfrak p}(\psi^*)\big)=2k_p .\quad} \tag{1}
$$
The argument $\psi^*$ is **outside** the interpolation range. Below we
recover the left side to precision $m$ from $m$ values **inside** the
range, of weights growing linearly in $m$. This gives a test for the
[class group maps](../orbits/FIXED-ORBIT.md#a-class-group-test-independent-of-the-division-point) at every level.

## Conventions and proof of (1)

Write $p\mathcal O=\mathfrak p\mathfrak p^*$ in the ring of integers
$\mathcal O$ of $K$. Let $\psi,\psi^*$ be
the $\mathbf Z_p^\times$-valued characters on the $\mathfrak p$- and
$\mathfrak p^*$-power torsion, respectively. Use the integral two-variable
Katz measure on $G=\operatorname{Gal}(K(E[p^\infty])/K)$ in
[Agboola, *Compositio Math.* **143** (2007), §1 and §2 before (2.6)](https://doi.org/10.1112/S0010437X07002904).
Its coefficient ring is the completed ring of integers of the maximal
unramified extension of $\mathbf Q_p$. In his notation
$L_{\mathfrak p}^*(1)=\mathcal L_{\mathfrak p}(\psi^*)$.

The curve has CM by $\mathcal O$ and
good ordinary reduction at $p$. The [generator and BSD calculations](../orbits/FIXED-ORBIT.md#why-the-class-group-formula-is-exact)
give $E(K)\otimes\mathbf Z_p=(\mathcal O\otimes\mathbf Z_p)P$ free of rank
one over $\mathcal O\otimes\mathbf Z_p$, and
$\mathrm{Sha}(E/K)[p^\infty]=0$. In particular the rational rank is one.
By [Agboola, Proposition 6.5](https://arxiv.org/pdf/math/0602192#page=20)
and its conjugate, both compact restricted Selmer groups have rank zero.
They are free, so the restricted pairing is nondegenerate with regulator
one. No nonvanishing assumption on the ordinary height of $P$ is needed.

Now apply [Agboola, Theorem B, (1.2)](https://arxiv.org/pdf/math/0602192#page=4)
([proof in §8](https://arxiv.org/pdf/math/0602192#page=26), compare
[Rubin, Corollary 11.3](https://doi.org/10.1007/BF01231893)).
The order at $s=1$ is zero and the factor
$[\log_p(\psi^*(\gamma))]^{r-1}$ from the choice of Galois generator
drops out. Up to a $p$-adic unit the value is
$$
 p^{-2}\log_{E,\mathfrak p}(P)\log_{E,\mathfrak p^*}(P).
$$
Indeed $P$ generates both completed global lines. At either place the
local logarithm identifies the formal kernel with $p\mathbf Z_p$ and the
[reduction order](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) is prime to
$p$. Thus each localization index has valuation $k_p$, exactly as in
Proposition 8.1. The chosen differential differs from the minimal one
by a unit at $p$, and the two logarithms have the same valuation because
the point and differential are rational. This proves (1). For instance
the valuations at $7$ and $181$ are $0$ and $2$ respectively, by the
local calculations. We have used the formula to predict these valuations
and have not independently evaluated the measure.

## Finite interpolation at all depths

Let $\omega$ be the Teichmüller character on $\mathbf Z_p^\times$.
Set $\rho=\psi^3/\psi^*$, $\alpha=\rho/\omega(\rho)$ and
$$
 A_i=\mathcal L_{\mathfrak p}(\psi^*\alpha^i),\qquad
 S_m=\sum_{i=1}^m(-1)^{i-1}\binom mi A_i .
$$
For $i\ge1$ the argument is
$\psi^{3i}(\psi^*)^{1-i}\omega(\rho)^{-i}$.
The finite character factors through $K(E[p])$ and the exponents satisfy
$0\le i-1<3i$, so [interpolation (1.1)](https://arxiv.org/pdf/math/0602192#page=2)
applies. In fact the corresponding complex Hecke series at zero converges
absolutely, since the terms away from the conductor have absolute value
$(N\mathfrak a)^{-i-1/2}$. The $A_i$ include **all** interpolation factors
with a common choice of measure. Separate unit ambiguities in different
samples would invalidate the next subtraction.

By integrality of the measure,
$$
 A_0-S_m=\int_G\psi^*(g)(1-\alpha(g))^m\,d\mathcal L_{\mathfrak p}(g)
 \equiv0\pmod{p^m}.
$$
Consequently $\min(m,v_p(S_m))=\min(m,2k_p)$, with $v_p(0)=+\infty$.
For $a\ge1$ the [prime-power class group formula](../orbits/FIXED-ORBIT.md#a-class-group-test-independent-of-the-division-point)
becomes
$$
 \#\mathcal H(p,a)=p^{\min(2a,v_p(S_{2a}))}.
$$
Even a single sample $A_i$ with $i\ge1$ is a unit exactly when $k_p=0$,
because $\alpha\equiv1\bmod p$. One can avoid all finite twists by
replacing $\alpha$ throughout by $\rho^{p-1}$ at the expense of larger
exponents.

## What an average would have to see

For the [first ranks](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank),
the split contribution to the excess is exactly
$$
 E_n^{\rm split}=\tfrac12\sum_{\substack{r_p=n\\p\equiv1\bmod3}}
   v_p(\mathcal L_{\mathfrak p}(\psi^*))\log p .
$$
Information about the growth of a power series on nontrivial finite
characters can miss the summand. To see the limitation, take the
one-variable restriction obtained by integrating
$\psi^*(g)(1+T)^{\log_p\alpha(g)/\log_p(1+p)}$.
Its required value is the constant term. For general integral power
series even the full list of valuations at nontrivial finite characters,
together with the Iwasawa invariants $\mu,\lambda$, does not bound the
valuation there. For each $d\ge1$ the series
$$
 F_d(T)=p^{2d}+\frac{T^2}{1+T}
$$
has $\mu=0,\lambda=2$, is invariant under $1+T\mapsto(1+T)^{-1}$,
and has $v_p(F_d(\xi-1))=2/\varphi(p^j)$ for every primitive $p^j$-th
root $\xi$, $j\ge1$. Yet $v_p(F_d(0))=2d$. This example concerns power
series only. A bound using further arithmetic of the actual Katz measures
remains possible. We have no $o(n^2)$ estimate from this argument and
the ordinary formula does not cover inert primes.
