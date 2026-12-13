# The conic hides an entire abc problem

[The first example](HIDDEN-EQUATIONS.md) · [The finite criterion](FINITE-CRITERION.md) · [A curve calculation](LOG-GAUSS.md)

**Unconditional project calculation.** Start with any coprime integers $u,v$ with $uv(u-v)\ne0$. Take
$$
     a=(u^2,v^2,-2uv),\qquad x=a/(u-v)^2,\qquad z_0=(1,1,-2).
$$
Thus $\sum x_i=1$ and $x^{z_0}=1/4$. Write $D=D(x)$ for the integer lattice in [the rational test](FINITE-CRITERION.md#the-test). There are two geometrically specified subspaces
$$
            C=\mathbf Q a,\qquad C'=\mathbf Q a+\mathbf Q z_0 .
$$
They are the log gradients of the sum relation, then of both the sum relation and $4XY-Z^2=0$. The latter row can already be produced with coefficients bounded by two [as above](HIDDEN-EQUATIONS.md#the-first-example). For any fixed complexity bound $\ge2$, $C'$ is the entire space of bounded relations at all but finitely many parameter ratios, since the conic is irreducible and parametrized nontrivially. $C_1=C$ with the same finite-exception convention. The formulas below use $C,C'$ themselves and hold for **every** such pair, even when the individual point has further equations.

Put
$$
 \begin{split}
       w&=(2v,2u,u+v),\qquad a\times z_0=(u-v)w,\\
       R&=2^{\mathbf 1_{2\mid v_2(uv)}}\!
                \prod_{\substack{p\ \mathrm{odd},\ p\mid uv(u-v)\\
                       p\nmid v_p(uv(u-v))}}p .
 \end{split}
$$
The exponent of 2 in this formula is 1 when $u,v$ are both odd, since then $v_2(uv)=0$. We obtain
$$
 \begin{aligned}
   \min_{z\in(D\cap C')\setminus C}\operatorname{dist}(z,C)
                   &=\frac{\|w\|}{\|a\|},\\[2mm]
   \min_{z\in D\setminus C'}\operatorname{dist}(z,C')
                   &=\frac{R}{\|w\|}.                                  \tag{1}
 \end{aligned}
$$
The first distance is always of order $1/\max(|u|,|v|)$ regardless of the radical. The second is comparable to the distance for the [three-marked line](FINITE-CRITERION.md#exactly-abc-in-one-special-case) at $u+(v-u)=v$, up to absolute factors. Thus retaining only the first equation will report arbitrarily small gaps even when the original triple has very large radical.

## The missing factor at 2

For each odd prime with a nonzero valuation vector $u_p\bmod p$, that vector is proportional to $w\bmod p$. At a prime dividing $u,v,u-v$ respectively it is a nonzero multiple of
$$
                      (2,0,1),\qquad (0,2,1),\qquad (1,1,1).
$$
These are exactly the odd primes in $R$. At 2 the vector modulo 2 is
$$
                         (0,0,1+v_2(uv)).
$$
Thus the 2-part of $D$ is the requirement that $z_3$ be even if $v_2(uv)$ is even, with no requirement otherwise. In particular $[\mathbf Z^3:D]=R$ by the Chinese remainder theorem. If $u,v$ have opposite parity, $w$ is primitive and reduces at 2 to $(0,0,1)$. We then have $D=\{z:R\mid w\cdot z\}$. If both are odd, $w$ has content 2 and the condition at 2 still concerns $z_3$, even though $w$ vanishes modulo 2.

In either case $w\cdot D=R\mathbf Z$. To check the exceptional case, on the sublattice $z_3$ even the content of the pairing is $\gcd(2v,2u,2(u+v))=2$. Intersecting with the odd conditions means taking the preimage of multiples of the odd part of $R$. This proves the identity including the even prime. Since $C'=w^\perp$, the second formula of (1) follows.

## The first minimum and the residual gap

The vector $a$ is primitive in $\mathbf Z^3$ and belongs to $D$, since $w\cdot a=0$ and its third entry is even. The lattice $D\cap C'$ has area $\|w\|$. Indeed choose in $D$ a vector mapping to $R$ under $w\cdot{}$. Its perpendicular height above $C'$ is $R/\|w\|$, and it completes a basis of the kernel lattice to one of $D$, of volume $R$. Projecting the two-dimensional lattice along its primitive vector $a$ gives spacing $\|w\|/\|a\|$, as claimed. In particular the familiar vector $z_0$ is $|u-v|$ times the shortest projected vector up to sign. It need not itself give the true first spacing.

If we allow the extra equation as an exception but still measure closeness to the first line, the exact bounds are
$$
 \frac{R^2}{\|w\|^2}
       \le \min_{z\in D\setminus C'}\operatorname{dist}(z,C)^2
       \le \frac{R^2}{\|w\|^2}+\frac{\|w\|^2}{4\|a\|^2}.                 \tag{2}
$$
Choose an input mapping to $R$ and subtract the nearest multiple of the first spacing in the other perpendicular direction. Orthogonality gives (2). This distinguishes the two distances in the finite criterion even at small height.

## Example

Take $u=3,v=128$. The original positive triple is $3+125=128$. Its three-mark Euler radical is 30. On the conic $v_2(uv)=7$ is odd, so $R=15$. The line and the conic have different local measurements. Here $w=(256,6,131)$ and $a=(9,16384,-768)$. The two spacings are approximately $0.01754$ and $0.05215$. Both follow from the same integer lattice. Their product is $15/\|a\|$, the area of the lattice projected perpendicular to $a$. The [general curve formula](LOG-GAUSS.md) recovers the analogous residual spacing for all the higher-degree examples.

[Integer lattice and projection checks](../../scripts/check_finite_criterion.py) · [Lean algebra and parity checks](../../formal/ConicDistance.lean)
