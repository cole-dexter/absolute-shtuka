# Four halves and two integral lines

**Project derivation.** We give a fixed-size comparison for every primitive integer triple $a+b=c$ with $abc\ne0$. At a prime of contact, one of the four halves of an elliptic point meets the origin. The other three meet nonzero points of order two. Their projections give a quartic and a scalar. Measuring the two lines with the [logarithmic Euler length](../deformation/EULER-LENGTH.md#comparison-with-the-euler-vector) gives a ratio comparable to
$$
 \left(\frac{H}{R_\theta}\right)^2,\qquad
 H=\max(|a|,|b|,|c|),\qquad
 R_\theta=\prod_{\substack{p\mid abc\\p\nmid v_p(abc)}}p .
$$
On the [marked orbit](../jets/CONTACT-ATLAS.md#what-is-being-compared) the change from ordinary to Euler lengths counts **all** returns to the boundary. This complements the [matrix test for first contacts](MATRIX-PROFILE.md). The comparison is an identity with chosen metrics. Bounding it uniformly remains a separate question.

## From the cubic cover to a quartic

Choose $u^3=abc/6$, with $u$ real for definiteness, and put $K=\mathbf Q(u)$. On $E:Y^2=X^3+576$ the mark
$$
 M=\left(-24u/c,\ 24(b-a)/c\right)
$$
maps to $t=a/c$ by $t=(24-Y)/48$. Apply the [quotient isogeny](../ranks/CM-CUTOFF.md#the-division-ideal) with kernel $\{O,(0,\pm24)\}$. Write $B=-27\cdot576=-15552$, $E':y^2=x^3+B$ and $Q=\phi(M)$. Direct substitution gives
$$
 x=x(Q)=\frac{X(M)^3+2304}{X(M)^2}=\frac{4S}{u^2},
 \qquad S=a^2+ab+b^2 .
$$
Here $Q\ne O$. Take a finite splitting field over $K$ of the four distinct solutions $[2]R=Q$. Each half is affine with nonzero ordinate. In projective coordinates $(X_R:Y_R:Z_R)$ on $E'$ project its line to the linear form $Z_R U-X_R V$ and to the scalar $Y_R$. Multiply each type of projection over the four halves.

The horizontal product spans the line of
$$
 F(U,V)=\prod_{[2]R=Q}(U-x(R)V)
 =U^4-4xU^3V-8BUV^3-4BxV^4.                                      \tag{1}
$$
Indeed $x([2]R)=(x(R)^4-8Bx(R))/(4(x(R)^3+B))$. Distinct halves have distinct abscissas unless $[2]Q=O$. In that case $x^3=-B$, the quartic is $(U^2-2xUV-2x^2V^2)^2$, and opposite halves have equal abscissas. The vertical product spans the scalar line. Both lines are defined over $K$, since the product is insensitive to permutations of the halves.

## One horizontal contact and three vertical contacts

At a place $w$ of the splitting field above $p\ge5$, use the valuation with value one on a uniformizer, $e_w=v_w(p)$ and $m=v_p(abc)$. Choose each projective representative primitive locally. The exponent of a projected line is the minimum valuation of its projected coordinates, equivalently its index length in the saturated line.

If $m=0$, $x$ is integral at $w$, so $Q$ stays affine. No half reduces to a point killed by two. All projections are primitive. If $m>0$, pairwise coprimality gives $p\nmid S$, hence $v_w(x)=-2e_wm/3$. The depth of $Q$ at $O$ is $d_w=e_wm/3$. Multiplication by two is étale on the good model. Consequently the halves reduce bijectively to the four points of $E'[2]$ and each meets its torsion section to depth $d_w$.

| Reduction of $R$ | Number of halves | Horizontal exponent | Vertical exponent |
|---|---:|---:|---:|
| Origin | 1 | $d_w$ | 0 |
| Nonzero two-torsion | 3 | 0 | $d_w$ |

At the origin the parameter $-X_R/Y_R$ has order one and $Z_R/Y_R$ has order three. At each nonzero point of order two, $Y_R/Z_R$ is a parameter and $Z_R$ is a unit. The exponents add on multiplication, since products of primitive polynomials stay primitive after reduction.

**Euler replacement.** In each positive slot put the image length of the logarithmic differential at that branch. It is
$$
 \lambda_w=e_w\mathbf1_{p\nmid m}.                                      \tag{2}
$$
To see this, use the correspondence $\phi(M)=[2]R$. Both projections are étale at $p\ge5$. After unramified extension, at the indicated torsion sections a parameter $\tau$ on the half therefore gives a parameter upstairs. A boundary coordinate $z$ at $0,1$ or $\infty$ on the $t$-line pulls back to $\tau^3 h(\tau)$ for a power series unit over the unramified integers, by the [cubic ramification](../jets/CONTACT-ATLAS.md#what-is-being-compared). Thus $d\log z=(3+\tau h'/h)d\log\tau$ with unit coefficient at contact. The two images have equal length. Downstairs the rational section gives $m\,d\log p$ over $\mathbf Z_p$, of length $\mathbf1_{p\nmid m}$. The [base change formula](../deformation/EULER-LENGTH.md#exact-compatibility-through-intermediate-fields) multiplies this by $e_w$, including in wild extensions.

This replacement can increase the exponent. At $1+5=6$ one has $u^3=5$. At 5 the cubic field has $e_w=3$, and the halves split after at most unramified extension by étaleness. Here $d_w=1$ and $\lambda_w=3$. On the other hand a positive $m$ divisible by $p$ gives $\lambda_w=0$.

## Descent and the exact size

At 2 and 3 use the saturated lines throughout. At every other finite place the ordinary and Euler pairs of product lattices have exponents $(d_w,3d_w)$ and $(\lambda_w,3\lambda_w)$ at contact, zero elsewhere. Both pairs descend to $K$ because the same formulas there extend by multiplication by the relative ramification index. For the ordinary pair, $e_wm/3=v_w(u)$ is already integral over $K$ at good primes. For the Euler pair the two factors multiplying the saturated lattices are precisely $D,D^3$, where $D$ is the part of $R_\theta$ prime to 6. This calculation commutes with every intermediate field containing $K$.

Give the quartic coefficients and the scalar the sup norm at infinity. Use the normalized logarithmic size of a line with lattice exponents $j_w$ relative to saturation,
$$
 \ell=h(\text{line})+\frac{1}{[K:\mathbf Q]}\sum_{w\text{ finite}}j_w\log Nw ,
$$
where $h$ is absolute projective height with sup norms, and the scalar line has height zero. Equivalently use the local lattice norms at finite places on any nonzero vector of the line and sum its weighted log norms everywhere. The product formula removes the choice of vector, even for nonprincipal lattices. Write $\Delta=\ell_{\rm horizontal}-\ell_{\rm vertical}$.

In the chosen frame even the cubic choice can be removed. Tensor each line with itself three times and on quartics project to the five pure coordinate cubes. This cubes the sup norm at every place and takes primitive vectors to primitive vectors, so lattice exponents triple. By (1) the projected line is rational since $x^3\in\mathbf Q$. The ordinary good exponents become $(e_wm,3e_wm)$ and the Euler factors become $D^3,D^9$. These are scalar extensions from $\mathbf Q$. The projected comparison thus recovers $\Delta$ by dividing its logarithmic size difference by three. This is descent of the specified measurement in the monomial frame.

**Exact formula.** Put $\delta=\gcd(147456,(abc)^2)$. Then
$$
 \boxed{\displaystyle
 \exp(\Delta_\theta)=\frac{|B|S}{D^2}
                 \left(\frac{147456}{\delta}\right)^{1/3}
 \asymp \left(\frac{H}{R_\theta}\right)^2 .}                            \tag{3}
$$
Indeed $S=(a^2+b^2+c^2)/2$ lies between $3H^2/4$ and $H^2$, since the largest absolute entry is the sum of the other two. Also $\gcd(S,abc)=1$. At finite places the coefficient maximum of (1) equals $\max(1,|4x|_w)$. At every archimedean place it is $|B||4x|_w$, since $(4x)^3=147456 S^3/(abc)^2$ gives $|4x|_w>2$. Thus $h(F)=\log|B|+h(4x)$, and cubing $4x$ gives $h(4x)=\log S+\tfrac13\log(147456/\delta)$. Finally $\Delta_\theta=h(F)-2\log D$ and $1\le R_\theta/D\le6$.

## All returns in a single comparison

The metric cancels in the difference, giving
$$
 \Delta_\theta-\Delta_{\rm ord}
 =2\sum_{\substack{p\ge5\\p\mid abc}}
   \left(\frac{v_p(abc)}3-\mathbf1_{p\nmid v_p(abc)}\right)\log p .       \tag{4}
$$
The sum can have either sign for general triples. For $M=[n](-15/4,183/8)$ on $E$ each $m=v_p(abc)>0$ at $p\ge5$ equals $3(1+k_p+v_p(n))$ by the [local depth formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Hence (4) is exactly $2\log\#\mathcal D_n$ for the [contact module](../jets/CONTACT-ATLAS.md#what-is-being-compared). At $n=21$ the contributions from 163 and 181 are $0$ and $2\log181$. At $n=625$ the return at 5 contributes $10\log5$.

By (3), an upper bound $\Delta_\theta\le\varepsilon\log H+O_\varepsilon(1)$ for every $\varepsilon>0$ over these primitive triples is equivalent to qualitative rational abc. Indeed [the suppressed primes](../deformation/EULER-LENGTH.md#what-the-height-theorem-would-give) change the log radical by $O(\sqrt{\log H})$. The construction identifies a fixed pair of lines to compare and does not prove that upper bound.
