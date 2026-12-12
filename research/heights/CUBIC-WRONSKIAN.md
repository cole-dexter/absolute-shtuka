# A Wronskian on the cubic keeps every target

[Two Witt slots](CUBIC-JETS.md) · [The additive torsor](CUBIC-TORSOR.md) · [Integral probes and heights](SQUARE-PROBES.md)

**Project derivation for review.** A determinant taken on the cubic itself gives a more precise version of the [two-slot lemma](CUBIC-JETS.md#statement). A single auxiliary section works at **every** target, after taking a possibly different coefficient at each target. No bound on the number of points and no separation of their reductions are needed here. Moreover, the polynomial that remains on the cubic uses the full degree in the first elliptic displacement. This second assertion concerns the construction below. Neither assertion supplies the independent global height obstruction.

The derivative argument is related to [OpenAI, *The abc conjecture*, Lemma 3.4, December 11 edition](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1256-L1346). We keep the divisor of the determinant on the curve. Its three prescribed zeros use almost all the available degree.

## Strengthened two-slot lemma

Fix even integers $M,N\ge2$, a prime $p>1000M^3$, and three integers $c_i$ prime to $p$. Work over $k=\overline{\mathbf F}_p$. Write
$$
 T=MN,\quad h=(p-1)/2,\quad \rho=\frac1{100M^2},\quad L=\lfloor\rho Tp\rfloor,\quad
 d=\left\lfloor\frac h{M+1}\right\rfloor+1 .
$$
For length-two Witt vectors $U_i=(u_i,v_i)$ put
$$
 \mathcal F(U)=\sum_i c_i U_i^3,\qquad F(u)=\sum_i c_i u_i^3,\qquad C=\{F=0\}\subset\mathbf P^2_k.
$$
The first sum uses the Witt ring and its integer map. Call the locus $\mathcal F=0$, $u_1u_2u_3\ne0$ the open Witt cubic.

**Conclusion for both residue classes modulo 3.** For **any** target on this locus there are three scalar polynomials $\Psi_i$ in the six ambient slots such that

1. Each has weighted degree at most $(3+4/M^2)Tp$ with slot weights $1,p$.
2. Their expansions by Witt addition agree through weight $L$ at **all** points of the open Witt cubic, even for ambient increments. Their common value at the target is nonzero.
3. Each $\Psi_i$ is divisible by $u_i^{Tp}$ in the polynomial ring, and $\Psi_2\in u_2^{Tp}(u_2^h,v_2)^N$.
4. The common restriction has degree exactly $T$ in any local affine fibre coordinate over the function field of $C$. At a split prime one such coordinate is the scalar displacement $D$. This is the degree of a formal polynomial, even if the coefficients and the points are defined over a finite field.

The improved auxiliary degree $d$ still permits the three prescribed slice conditions. The [numerical estimates](#numerical-margins) explain the stronger prime threshold for the bare coefficient. A [modified extraction](#the-original-prime-threshold-with-a-modified-extraction) gives all four conclusions already for $p>1000M^2$. In particular, the list selection for the [integral matrices](SQUARE-PROBES.md#the-common-digit-array) can use all the targets at once at each sufficiently large auxiliary prime away from the coefficients. A different polynomial matrix is allowed for each target.

The determinant and coefficient arguments below use only local affine coordinates on the fibres. The [torsor construction](CUBIC-TORSOR.md) supplies the initial auxiliary section and its polynomial representatives in both residue classes. For split primes the original formulas also suffice.

## A horizontal derivation

Use the projective Witt cubic, obtained by normalizing one unit coordinate to $(1,0)$ on each affine chart of $\mathcal F=0$. Projection to its base slots gives a map to $C$. For cyclic $(i,j,l)$ use
$$
 \omega=\frac{u_j\,du_l-u_l\,du_j}{3c_i u_i^2},
 \qquad
 Z_i=\frac{u_j^p v_l-u_l^p v_j}{3c_i u_i^{2p}}\quad(u_i\ne0).
$$
The form $\omega$ is nowhere zero on $C$ and agrees on overlaps by $F=dF=0$. The expression $Z_i$ is unchanged by multiplying all $U_i$ by a Witt unit. Where $u_j$ is a unit normalize $U_j=(1,0)$. Then $u_l$ is an étale parameter and the second equation determines $v_i$ from $v_l$, as $3c_i u_i^{2p}$ is a unit. In this chart $Z_i=v_l/(3c_i u_i^{2p})$.

Where $u_l$ is a unit one may instead normalize $U_l=(1,0)$ and use $-u_j,-v_j$ in place of $u_l,v_l$. On overlaps $Z_i$ changes by a regular base translation. Indeed at fixed base the difference $\delta v$ of any two lifts is orthogonal to the vector $(3c_i u_i^{2p})_i$, as is $(u_i^p)_i$. The cross product of $u^p$ and $\delta v$ is therefore proportional to that vector, so the changes $\delta Z_i$ agree. Evaluating a change of chart at the local lift with $Z_i=0$ shows that the translation is regular. These $Z_i$ are the coordinates called $T_i$ in the [additive torsor calculation](CUBIC-TORSOR.md#the-space-of-lifts). At a split prime $D$ in [the original calculation](CUBIC-JETS.md#a-scalar-coordinate-along-the-cubic) differs from $Z_i$ by a regular base translation too.

For $X=(x,x')$ write
$$
 \theta(X)=dx'+x^{p-1}dx .
$$
The Witt formulas give
$$
 \theta(X+Y)=\theta(X)+\theta(Y),\qquad
 \theta(XY)=x^p\theta(Y)+y^p\theta(X).
$$
Indeed differentiating the carry in addition gives coefficients $x^{p-1}-(x+y)^{p-1}$ and $y^{p-1}-(x+y)^{p-1}$, and the product has second slot $x^p y'+y^p x'$.

Lift the vector field dual to $\omega$ to a derivation $\nabla$ by requiring $\theta(U_s)(\nabla)=0$ for all the normalized coordinates. The base velocity is fixed and these equations determine each remaining slot velocity. They respect the cubic because $\theta(\mathcal F)=\sum_s 3c_s u_s^{2p}\theta(U_s)$ and $dF$ vanishes along the curve. Renormalizing by any unit coordinate preserves the equations by the product rule. This constructs a regular global lift. In particular $\nabla Z_i$ depends only on the base, as the $p$th powers in the formula have derivative zero. Thus $\nabla$ preserves the filtration by fibre degree.

## A nonzero determinant with known degree

Let $f$ be a nonzero section of the pullback of $\mathcal O_C(b)$, polynomial of fibre degree $m<p$ at the generic point. Choose a local base frame and write $H$ for the scalar representing $f$. In the basis $1,Z_i,\ldots,Z_i^m$ form the matrix with coefficient rows
$$
                  H,\ \nabla H,\ \ldots,\ \nabla^m H .
$$
Its determinant $W$ is a regular section of $\mathcal O_C(b(m+1))$. In fact, changing fibre coordinate by a translation changes the coefficient matrix on the right by a unitriangular matrix, since each row is a function already differentiated intrinsically. Multiplying $H$ by a base unit $q$ changes the matrix on the left by a lower triangular matrix with diagonal $q$, by Leibniz's rule. This is the required transition for $W$. No connection on the line bundle is needed.

To see that $W\ne0$ use $U_1=(1,0)$, $U_2=(x,x')$, $u_3=w$ at the generic point. Put $\beta=3c_3w^2$. Then
$$
 Z_3=x'/\beta^p,\quad \omega=dx/\beta,\quad
 \nabla=\beta\mathcal L,\qquad
 \mathcal L=\partial_x-x^{p-1}\partial_{x'}.
$$
Here $\partial_x$ extends uniquely to the separable function field $k(C)/k(x)$. In characteristic $p$, $\mathcal L^p$ is a derivation. It kills $x$, hence all of $k(C)$, and sends $x'$ to $-(p-1)!=1$. Thus
$$
            \mathcal L^p=\partial_{x'}=\beta^{-p}\partial_{Z_3}.
$$
If the rows were dependent over $k(C)$, the span ending just before the first dependent row would be stable under $\nabla$, by Leibniz's rule. It would then be stable under $\mathcal L$, its $p$th iterate and $\partial_{Z_3}$. This span has dimension at most $m$ but would contain the $m+1$ independent derivatives $\partial_{Z_3}^j H$, $0\le j\le m$, whose degrees are $m-j$ because $m<p$. This proves nonvanishing. The zero divisor consequently has degree $3b(m+1)$.

## Counting the prescribed zeros

Let $\gamma(z)$ be an arc whose base is a local parameter at $P\in C$, with the normalized slot forms $\theta(U_s)$ on the arc all in $z^{p-1}k[[z]]\,dz$. Then $\lambda(z)=\omega(\gamma'(z))$ is a unit and for every regular local function $H$
$$
 \frac{d}{dz}H(\gamma(z))=\lambda(z)(\nabla H)(\gamma(z))+O(z^{p-1}).
$$
Indeed the base velocities agree exactly, and the difference for each remaining velocity is the corresponding $\theta$ evaluated on the arc. If $H(\gamma)$ has order at least $q\le p$, induction gives order at least $q-j$ for $(\nabla^j H)(\gamma)$ when $0\le j\le\min(m,q)$. In the matrix for $W$ along the base arc, add the other columns to the first with coefficients $Z_i(\gamma)^j$ for $1\le j\le m$. The new first column consists of the row evaluations. The determinant is unchanged and the base parameter has order one. Thus
$$
              \operatorname{ord}_P W\ \ge\ \max(0,q-m).
$$

We use two kinds of arcs.

* At each of the three points of $u_2=0$, take $U_1=(1,0), U_2=(x,0)$ and solve the Witt equation for $U_3$ on the chosen branch. These are the prescribed slices. Here $x$ is a parameter, $\theta(U_2)=x^{p-1}dx$, and the equation for $\theta(\mathcal F)$ gives the same order bound for $\theta(U_3)$ since $u_3$ is a unit.
* At any target on the open Witt cubic use $U_1^*=U_1+(z,0)$, $U_2^*=U_2$ and solve for $U_3^*$ with initial value $U_3$. Again the first two forms are $z^{p-1}dz,0$ and the last has the required order. Normalizing by the constant $U_2$ preserves this property. The base parameter $u_1/u_2$ has increment $z/u_2$.

Both formal solutions exist uniquely by successively solving the base and second equation, with unit derivatives $3c_3u_3^2,3c_3u_3^{2p}$.

Take a nonzero $f$ of base degree $d$ and fibre degree at most $M$ vanishing to order at least $h$ on each prescribed slice. At a split prime write $f=\sum_{j=0}^M A_jD^j$ with $A_j$ homogeneous classes of degree $d$ on $C$. There are $3d(M+1)>3h$ coefficients by the Hilbert function of a plane cubic, and at most $3h$ linear conditions. The [torsor construction](CUBIC-TORSOR.md#constructing-the-section-without-choosing-a-zero) supplies the same dimension and section for the other primes.

In general for a nonzero section of base degree $b$ and fibre degree $m\le M$ satisfying the three slice conditions, the determinant gives
$$
              3(h-m)\le 3b(m+1).
$$
Thus $h>Mb+M-1$ forces $m=M$. For $b=d$ this inequality holds by the estimates below. The remaining zero degree of $W$ away from $u_2=0$ is at most
$$
    3\big(d(M+1)-h+M\big)\le 6M+3 .
$$
If the target arc had order at least $7M+4$, the determinant would have multiplicity at least $6M+4$ at the target base point, a contradiction. Thus **every target has a successful order**
$$
        0\le A=\operatorname{ord}_z f(U^*(z))\le 7M+3 .
$$
We evaluate $f$ homogeneously on the cone, using the base coordinates to trivialize the line bundle. This changes the local representative by a unit along the arc.

## Why extracting a coefficient keeps the full degree

Fix the successful order $A$ for one target. Over $u_3\ne0$ on the Witt cubic define
$$
          g(U)=u_3^{3A}[z^A] f(U^*(z)).
$$
We show this is a global polynomial section of base degree $b=d+2A$ and fibre degree at most $M$, still satisfying the three slice conditions. It is nonzero by the choice of target.

**Slot calculation.** On the Witt cubic use
$$
 \Delta=-\frac{c_1\big((U_1+(z,0))^3-U_1^3\big)}{c_3 U_3^3},
 \qquad U_3^*=U_3(1+\Delta)^{1/3}.
$$
The root is taken in the Witt ring near $(1,0)$. We have
$$
 \Delta_0=-\frac{c_1\big((u_1+z)^3-u_1^3\big)}{c_3 u_3^3},
 \qquad \Delta_1=O(z^p).
$$
Indeed after expanding the Witt difference every term has a factor $(z,0)$, also after division by the unit. Write the two slots of $(1+\Delta)^{1/3}$ modulo $z^p$ as $R_0(\Delta_0),R_1(\Delta_0)$, with $R_0(0)=1,R_1(0)=0$. These are universal power series by formal solution with unit derivatives. The second series includes the carry from adding $1$. Hence modulo $z^p$
$$
 u_3^*=u_3 R_0(\Delta_0),\qquad
 v_3^*=v_3+u_3^p R_1(\Delta_0).
$$
Also $v_1^*-v_1$ is a carry depending only on $u_1,z$, and $U_2$ is unchanged. Since all $p$th powers of the base coordinates are unchanged modulo $z^p$, on each unit chart
$$
                 Z_i(U^*)=Z_i(U)+B_i(u,z)\pmod{z^p}
$$
with $B_i$ independent of the fibre. In particular substitution cannot increase fibre degree through order $A<p$.

**Scaling and regularity.** Multiplication of the input by the Witt scalar $(s,0)$ and of $z$ by $s$ scales the corrected triple by $(s,0)$ by uniqueness. Thus extracting $[z^A]$ lowers base degree by $A$. Multiplication by $(1,s')$ has no effect on this coefficient, since on scaling back the increment becomes $(z,-s'z^p)$, unchanged modulo $z^p$. This proves the transformation rule for $g$ with degree $d+2A$.

It remains to check extension at $u_3=0$, where $u_1$ is a unit. In the chart $u_1\ne0$ write
$$
 f=u_1^d\sum_{j=0}^M H_j(u_2/u_1,u_3/u_1)\,Z_1^j
$$
with polynomial $H_j$, since the coefficients are regular on this affine chart of $C$. Substituting the slot calculation leaves powers of $u_1+z$ and $u_1$ invertible. All possible poles at $u_3=0$ come from $\Delta_0$. Its $n$th power starts in order $n$ in $z$ and costs at most $3n$ powers of $u_3$ in the denominator. Thus in the entire product the coefficient of $z^A$ has pole order at most $3A$ term by term, even before using the cubic equation. The prefactor of $g$ clears these poles. We have regular coefficients in $Z_1$ there and the stated degree in every fibre chart.

**Preservation of the slices.** On the slice $U_1=(1,0),U_2=(x,0)$ normalize $U^*$ by its first coordinate. The new second coordinate has base $x/(1+z)$ and second slot divisible by $x^p$. Modulo $x^h$ this is the prescribed slice at $x/(1+z)$, including the third coordinate by uniqueness of the formal branch at $(x,z)=(0,0)$. The homogeneous scaling factor is a unit. It follows that $f(U^*(z))$ vanishes modulo $x^h$ coefficient by coefficient, so $g$ satisfies all three conditions. Since $h>M(d+2A)+M-1$, the determinant count applied to $g$ now forces fibre degree **exactly $M$**.

## Back to ambient polynomials

Use [the polynomial representatives](CUBIC-JETS.md#vanishing-on-the-chosen-slice) for $f$ with the present value of $d$, or [their torsor version](CUBIC-TORSOR.md#clearing-denominators-in-three-different-ways). They have weight $3Mp+d$, restrict to $(u_1u_2u_3)^{Mp} f$, and satisfy $P_i\in (u_i^{Mp})$ and $P_2\in u_2^{Mp}(u_2^h,v_2)$. Apply [joint truncation](CUBIC-JETS.md#agreement-on-ambient-jets) with
$$
           a=\lfloor p/(100M)\rfloor,\qquad r=Na+L,\qquad a_*=A .
$$
In particular use the **full** ambient residual $-\mathcal F(U_1^*,U_2,U_3)/(c_3 U_3^3)$ for $\Delta$ there. Its slots have joint orders at least $1,p$ in the ambient increments and parameter at any open Witt cubic point. This gives agreement through weight $L$ everywhere on that locus, with the asserted divisibility and degree bounds.

On the Witt cubic itself the truncation has no effect on the coefficient of $\prod_{j=1}^N z_j^A$ because $NA\le r$. In each factor the base prefactor $(u_1^*u_2^*u_3^*)^{Mp}$ is constant modulo $z_j^p$. Including the clearing factor, all three restrictions are therefore
$$
       u_3^{4r-3AN}u_1^r(u_1u_2u_3)^{Tp}\,g^N .
$$
The prefactor is a unit on the open cone and the restriction is nonzero at the target. Its generic fibre degree is $MN=T$, unchanged by any translation of the local fibre coordinate. This is a statement about polynomials before evaluation. In particular it need not imply distinct values at two given marks.

## Numerical margins

For $M\ge2$ and a prime $p>1000M^3$ we have $h\ge500M^3$, $7M+4<p$ and $a\ge10M^2>7M+3$. The degree condition for the original and extracted sections follows from
$$
 \begin{aligned}
 M(d+2A)+M-1
 &\le \frac{Mh}{M+1}+14M^2+8M-1 < h,\\
 \frac{h}{M+1}&\ge \frac{500M^3}{M+1}>14M^2+8M .
 \end{aligned}
$$
Also $0<d(M+1)-h\le M+1$, giving the claimed remainder of at most $6M+3$ zeros. For the ambient degree, $d\le2p/M$ and both $Na$ and $L$ are at most $Tp/(100M^2)$. Hence
$$
 (3Mp+d)N+5r-NA
 \ \le\ \left(3+\frac{2+1/10}{M^2}\right)Tp
 \ <\ (3+4/M^2)Tp .
$$

[Exact examples](../../scripts/check_cubic_wronskian.py) test the determinant at smaller primes outside the sufficient range. At $p=139,M=4,d=14$ the three prescribed zeros have orders $65,65,65$ out of degree $210$. For the computed section all $108$ open rational base points have nonzero determinant. Of the $15{,}012$ pairs of such a point and a rational displacement, $14{,}914$ give a nonzero value directly and the other $98$ use the first derivative. Here even the extracted sections with $A=1$ satisfy $h=69>4(14+2)+3=67$. These finite tests cover only the indicated inputs.

## The original prime threshold with a modified extraction

All four conclusions of the strengthened lemma hold already at $p>1000M^2$ if we allow a small change of coefficient. Indeed $h\ge500M^2$, so
$$
 \frac h{M+1}>2M-1,\qquad
 h>Md+M-1,\qquad a\ge10M>7M+3,\qquad p>7M+4 .
$$
This suffices to force the **initial** section $f$ to have degree $M$ and to give a successful order $A\le7M+3$ at every target. The extension and slice arguments for $g$ apply as before, although the numerical argument forcing degree $M$ for $g$ need no longer apply.

If $A=0$ keep the construction as it stands. If $A>0$ multiply each factor in the product before joint truncation by
$$
                          u_1^A+\lambda z_j^A
$$
using the original input $u_1$. The corresponding section in the restriction formula is now
$$
               g_\lambda=u_1^A g+\lambda u_3^{3A} f .
$$
It is regular, has base degree $d+3A$ and preserves the slice conditions. Since $A$ is the **least** successful order, $f$ vanishes at the target, so $g_\lambda$ remains nonzero there. Its degree-$M$ coefficient over $k(C)$ is nonzero for all but at most one $\lambda$, since the coefficient of $\lambda$ there is nonzero. One can even fix $\lambda\in\mathbf F_p$ simultaneously for every positive order used, as there are at most $7M+3<p$ of them.

The factors added are scalar polynomials independent of the residual, so all truncation, agreement and divisibility arguments apply unchanged. The extra weight $NA$ cancels the subtraction $-NA$ in the degree formula and leaves the same required upper bound. This proves the four conclusions with a choice of coefficient that guarantees the top degree. The stronger threshold in the main argument guarantees that even the unmodified coefficient already has this degree.
