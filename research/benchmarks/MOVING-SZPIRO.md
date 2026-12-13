# The exact elliptic height gap

[Moving Kodaira–Spencer coefficient](../deformation/MOVING-KS.md) · [Local differential](../deformation/EULER-LENGTH.md) · [Unconditional marked cubic test](SZPIRO-TEST.md)

**Project result for review.** We obtain an exact identity over all number fields. Its local terms bound the denominators of our proposed Kodaira–Spencer comparison. **Conditionally** this gives the qualitative Szpiro bound for every elliptic curve over fields of bounded degree, with a contribution at infinity and explicit savings at some additive primes. The identity explains why this test cannot count as independent evidence for two distinct global inequalities. We obtain no effective constants of [Alpöge's released statement](https://alpo.ge/statements_only.tar.gz).

## The accounting identity

Let $E/F$ be an elliptic curve over a number field with $j\ne0,1728$. Put $x=j/1728$. Use normalized sums $\sum_w^*$ over finite places with weights $\log Nw/[F:\mathbf Q]$ and $\sum_\sigma^*$ over **all** complex embeddings with weights $1/[F:\mathbf Q]$. At each $w$ take a minimal integral Weierstrass model with
$$
       u=w(c_4),\quad v=w(c_6),\quad d=w(\Delta),\qquad
       \alpha=\min(v-u,2u-v).
$$
We normalize $w$ to take value one on a uniformizer. Write $\lambda_w=\lambda_w(x)$ for the length of the image of the log cotangent of the three-marked line in the [arithmetic target](../deformation/EULER-LENGTH.md#the-arithmetic-target). Put $\rho_w=\lambda_w+\alpha$. This is a **signed** cost. A negative value requires zeros in the differential, more than just integrality. Put
$$
 \begin{split}
     M_\sigma&=\max(|\sigma x|,|\sigma(x-1)|),\\
     L_\sigma&=2\log(M_\sigma/|\sigma x|)
                  +3\log(M_\sigma/|\sigma(x-1)|),\\
     \mathcal H(E/F)&=\sum_w^*d+\sum_\sigma^*\log(1728 M_\sigma),\\
     h_*(x)&=h([x:x-1]).
 \end{split}
$$
The archimedean contribution to $\mathcal H$ is nonnegative since $M_\sigma\ge1/2$. For a globally minimal equation over $\mathbf Q$, $\mathcal H$ is exactly $\log\max(|c_4|^3,|c_6|^2)$. The number-field definition needs no global choice of minimal equation. The height $h_*$ differs from $h(x)$ by at most $\log 2$.

Then
$$
 \boxed{\ \mathcal H(E/F)+\sum_\sigma^*L_\sigma-6\sum_w^*\rho_w
          =6\big(h_*(x)-\mathcal E_{\log}(x)\big),\qquad
                 \mathcal E_{\log}(x)=\sum_w^*\lambda_w .\ }             \tag{1}
$$
No degree restriction, height conjecture, derivative or semistability assumption enters (1).

**Finite calculation.** Write $\ell=w(1728)$, $n=(-w(x))_+$, $m_0=w(x)_+$, $m_1=w(x-1)_+$. The relation $c_4^3-c_6^2=1728\Delta$ gives
$$
     3u=d+\ell+m_0-n,\qquad 2v=d+\ell+m_1-n,\qquad
                 d-6\alpha=n+2m_0+3m_1-\ell .                          \tag{2}
$$
Indeed $m_0 m_1=0$. If $m_0>0$ then $\alpha=v-u$, and if $m_1>0$ then $\alpha=2u-v$. If both vanish these expressions agree. In particular (2) includes the primes above 2 and 3. Rescaling a frame adds $(4s,6s,12s)$ to $(u,v,d)$ and $2s$ to $\alpha$. The combination $d-6\rho_w$ is unchanged. In any local extension this combination scales exactly by the ramification index, even after re-minimizing, by [base change of $\lambda$](../deformation/EULER-LENGTH.md#exact-compatibility-through-intermediate-fields). This proves field independence of the entire left side of (1). Individual minimal discriminants need not scale this way.

**Infinity.** We have
$$
 \log(1728M_\sigma)+L_\sigma
     =\log1728+6\log M_\sigma-2\log|\sigma x|-3\log|\sigma(x-1)|.
$$
The product formula for $1728,x,x-1$ cancels $\ell,m_0,m_1$ in (2) and leaves $6n$ at each finite place. This proves (1).

## The integral map that gives these costs

For a moving sequence of bounded degree with $h(x)\to\infty$, assume the [arithmetic representation](../foundations/DERIVATION-BASE.md). Take scale $h(x)$ and a first variation. The class of $x$ is transcendental. The readings $a=\partial\log x$, $b=\partial\log(x-1)$ are nonzero together at a common outer index along the inner filter. They lie in the fields of the marks. In each minimal frame define the coefficient by
$$
                    \kappa_\nu=(c_4/c_6)a=(c_6/c_4^2)b .                 \tag{3}
$$
These are the [Kodaira–Spencer formulas](../deformation/MOVING-KS.md#the-normalized-twist-and-its-inverse). Even if the chosen models have coefficients of excessive height, (3) uses only the variation of their moduli parameter. The frame changes give a well-defined comparison on the square of the invariant line. In particular (3) does not differentiate an arbitrarily chosen number in a completion.

Both logarithmic readings have order at least $-\lambda_w$. At a good prime each evaluates an integral section of the log cotangent on the [dual kernel lattice](../heights/DIFFERENTIAL-HEIGHT.md#from-scalar-readings-to-a-basis). Any additional fixed omitted primes have integral readings by the [fixed-prime argument](../foundations/FIELD-DERIVATIONS.md#fixed-primes). Hence
$$
              w(\kappa_\nu)\ge-\rho_w,\qquad
              w(\Theta)\ge d-6\rho_w,\qquad
              \Theta=\Delta\kappa_\nu^6.
$$
The same scalar $\Theta$ works in every frame by (2) of the [variation calculation](../deformation/MOVING-KS.md). At infinity there is even equality
$$
       \log|\sigma\Theta|+\log(1728M_\sigma)+L_\sigma
              = 6\log\max(|\sigma a|,|\sigma b|).
$$
In fact $\Theta j=a^3 b^3$, $\Theta(j-1728)=a^4 b^2$ and $|a/b|=|(x-1)/x|$ at that embedding. The archimedean rule bounds the right side from above by $o(h(x))$. These estimates explain (1) via an actual nonzero comparison **on the sequence**. They do not prescribe a canonical vector at a single algebraic input.

## From signed costs to the conductor

Let $\delta_w$ be the different exponent, and $f_w$ be zero for good reduction, one for bad reduction with $u=0$, two for other bad reduction. These are the tame weights in [the statement archive](SZPIRO-TEST.md#number-fields). Away from 2 and 3 we have
$$
                             \rho_w\le\delta_w+f_w .                     \tag{4}
$$

* At good reduction, if $u=v=0$ then $x$ is off the marks and $\lambda_w\le\delta_w$. Otherwise exactly one of $u,v$ is positive, $\alpha\le-1$, and $\lambda_w\le\delta_w+1$.
* At multiplicative reduction $u=v=0$ and $\lambda_w\le\delta_w+1$.
* At additive reduction $\alpha\le1$. Indeed $\alpha\ge2$ implies $v\ge u+2$ and $v\le2u-2$, hence $u\ge4,v\ge6$. Dividing the coefficients of the short equation $A=-c_4/48,B=-c_6/864$ by the fourth and sixth powers of a uniformizer gives a smaller integral discriminant. Again $\lambda_w\le\delta_w+1$ suffices.

At **all** primes minimality gives $u<4+w(48)$ or $v<6+w(864)$ by the same short equation. Since $2\alpha\le u$ and $3\alpha\le v$, the excess in (4) at 2 and 3 is at most $3+w(48)+w(864)$, contributing only an absolute bounded amount in normalized sum. For instance at a rational additive prime $p\ge5$ with $(u,v)=(1,1)$, the signed weight is at most one, saving at least one compared with the tame weight. At a rational multiplicative prime with $p\mid w(j)$ it is zero. These savings are local identities or inequalities, independent of a global proof.

## Conditional consequence for arbitrary bounded-degree curves

Assume for each fixed degree bound the [three-marked-line estimate](../deformation/EULER-LENGTH.md#what-the-height-theorem-would-give)
$$
             h(x)-\mathcal E_{\log}(x)\le\eta h(x)+O_\eta(1)
                           \quad\text{for all }\eta>0 .
$$
This follows from the [arithmetic realization](../heights/DIFFERENTIAL-HEIGHT.md), or directly from the indicated external determinant theorem. Equation (1) and (4) give, for every $\epsilon>0$,
$$
 \boxed{\quad
      \mathcal H(E/F)+\sum_\sigma^*L_\sigma
        \le(6+\epsilon)\left(
           \operatorname{logTameCond}(E/F)+
             \frac{\log|\operatorname{disc}F|}{[F:\mathbf Q]}\right)
                      +O_{[F:\mathbf Q],\epsilon}(1).\quad}             \tag{5}
$$
Indeed $h(x)\le h(j)+O(1)\le\mathcal H(E/F)+O(1)$, since the pole order of $j$ is at most $d$. Choose $6\eta<1$ sufficiently small and absorb that term. The stronger signed estimate from (1) is available before replacing $\rho_w$.

For $j=0,1728$ omit $L_\sigma$ and define $\mathcal H$ by the same maximum as before. The archimedean term is constant. At good places $d=0$. At bad places outside 2 and 3, one of $c_4,c_6$ vanishes, the other has valuation below four or six by minimality, and $d\le10$, $f_w=2$. At 2,3 the same argument with the denominators 48 and 864 bounds $d$ by $10+3w(48)+2w(864)$. This proves (5) there unconditionally. Dropping all archimedean terms gives the qualitative minimal discriminant bound on **every** curve under the stated input.

Conversely even over $\mathbf Q$, (5) for the curves $y^2=z(z-a)(z-c)$, $a+b=c$ primitive, implies qualitative rational abc. The parameter $a/c$ maps to $j$ by the degree-six Legendre function, so $6h(a/c)=h(j)+O(1)\le\mathcal H+O(1)$. At odd primes outside $abc$ the curve has good reduction, and at odd primes dividing $abc$ the integral model has unit $c_4=16(a^2-ac+c^2)$ and positive discriminant valuation. The tame contribution of 2 is bounded. Thus $h(a/c)\le(1+\epsilon/6)\log\operatorname{rad}|abc|+O_\epsilon(1)$.

This is an equivalence of scales in that specialization. The coefficient, exact local savings and normalization can be checked separately from the missing global bound. We do not obtain the computable constants, all-degree uniformity or separate rational conductor witnesses of the full released Szpiro statement.

[Checks of the local weights and the product formula](../../scripts/check_moving_ks.py) · [Lean valuation identities](../../formal/MovingKS.lean)
