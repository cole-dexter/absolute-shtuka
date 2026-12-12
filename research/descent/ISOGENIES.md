# How far does the isogeny comparison extend?

**11 December 2026** · [Try the four maps](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies) · [Original degree-three experiment](../RESEARCH.md#why-the-tangent-and-area-ratios-agree-for-a-whole-family)

An isogeny is a map of elliptic curves that respects addition and has finite kernel. It lets us measure a change in two ways. We can move the parameter of the curve a little, or pull a differential from the target curve back to the source. The first measurement involves a choice of what to count at a prime. The second uses the integral geometry of the curves.

**Result of this test.** The two measurements agree prime by prime for every odd degree with the marking below, even at wildly ramified primes. The agreement alone cannot pick out the radical. A degree-two quotient illustrates exactly what can go wrong once the map destroys part of the marking. These are project calculations using classical elliptic curves. They do not identify Alpöge’s proposed definition or supply a height inequality. No claim of priority is intended.

| Map | Prime | Absolute ramification index | Source → target contact depth | Tangent exponent | Differential exponent |
| --- | ---: | ---: | ---: | ---: | ---: |
| Degree 3, original pair | 2 | 1 | 7 → 5 | 0 | 0 |
| Degree 5 | 5 | 2 | 5 → 1 | −2 | −2 |
| Degree 5, further extension | 5 | 10 | 25 → 5 | −10 | −10 |
| Degree 7 | 7 | 3 | 0 → 0 | 3 | 3 |
| Degree 7, further extension | 7 | 21 | 0 → 0 | 21 | 21 |
| Degree 2, new marking | 2 | 1 | 0 → 2 | 0 | −1 |
| Degree 2, new marking after adjoining √2 | 2 | 2 | 0 → 4 | −1 | 0 |

Each entry is an exponent in units of a local uniformizer, with one count per positive contact. A negative exponent means a denominator. For instance, when $v(5)=2$, the number $1/5$ has exponent $-2$.

## The comparison over a number field

Let $q:E\to E'$ be an isogeny of odd degree $n$ over a number field $K$. Order the three nonzero points of $E[2]$ over $K$, enlarging the field first if necessary. Use their images as the order on $E'[2]$. At a finite place $v$ use integral minimal Weierstrass equations, with invariant differentials $\nu=dX/(2Y+a_1X+a_3)$ and $\nu'$. Write $q^*\nu'=\kappa_v\nu$. Normalize $v(\pi)=1$.

For the three marked abscissas $x_i$ set

$$
a=x_1-x_0,\quad \lambda=\frac{x_2-x_0}{a},\quad
m=\min_{i<j}v(x_i-x_j),\quad h=\max_{i<j}v(x_i-x_j)-m.
$$

Define $r=\max(0,-v(\lambda))$ and $s=[h>0]$. The three valuations are $m,m,m+h$ in some order. Thus $v(a)=m+r$. The spread $h$ is the depth of contact of $\lambda$ with $0,1,\infty$ on the integral parameter line. This explains why either a zero or a pole counts. Define the local tangent lattice

$$
M_\lambda=\mathcal O_v\,\pi^{r-s}\lambda(1-\lambda)\partial_\lambda .
$$

Here $\pi^r$ accounts for the chart at infinity and $\pi^{-s}$ allows one denominator at a contact. Use primes on symbols for the target. Let $D$ be the derivative on the branch of the marked isogeny correspondence through $q$. We deform the curve and its kernel in characteristic zero. We are never differentiating isolated algebraic numbers. Locally over the complex numbers one can hold the finite subgroup constant in period coordinates, then quotient. The dual gives the inverse branch on the moduli parameters.

**Claim.** At every finite place,

$$
D M_\lambda = \frac{\kappa_v^2}{n} M_{\lambda'}.
$$

Equivalently the fractional ideal of the map of tangent lattices is $\mathfrak d(q)^2/(n)$, where $\mathfrak d(q)$ is the image ideal of pullback on the Néron differential lines. Its local exponents are $v(\kappa_v)$. No principal ideal hypothesis is needed. The dual has opposite comparison exponents.

### Separating the differential from the integral correction

After completing the square and dividing the translated coordinates by $a$ and $a^{3/2}$, the Legendre form $\omega=dz/y$ equals $2\sqrt a\,\nu$. Write $q^*\omega'=u\omega$. Then $u^2=\kappa_v^2 a'/a$. For $\eta=z\omega$, the cup product of $\omega,\eta$ is constant in Legendre coordinates, as can also be seen from the principal part at infinity. Pullback multiplies the pairing by $n$. Consequently $q^*[\eta']=(n/u)[\eta]$ modulo the holomorphic line.

Apply the [Legendre Kodaira–Spencer calculation](../RESEARCH.md#a-global-comparison-we-can-recover-on-the-legendre-family) to both sides of $q^*\omega'=u\omega$. Pullback commutes with the Gauss–Manin connection. The derivative of $u$ contributes only to the holomorphic line. Modulo that line we find

$$
J=\frac{d\lambda'}{d\lambda}\frac{\lambda(1-\lambda)}{\lambda'(1-\lambda')}
=\frac{u^2}{n}=\frac{a'}{a}\frac{\kappa_v^2}{n}.
$$

This identity also holds with independent orderings on a local branch. Including the two lattices gives an exact formula valid in **any** degree with those choices,

$$
T_v=v(J)+r-r'-s+s'
=2v(\kappa_v)-v(n)+(m'-m)+(s'-s).
$$

So there are precisely two corrections to check. They measure the minimum spacing and whether there is any contact.

### Why the two corrections vanish in odd degree

**Reduction type.** The isogeny and its dual extend to Néron models. After passing to the geometric residue field, the connected groups are elliptic, multiplicative or additive. If either is semistable, multiplication by $n$ on that group is nonconstant, even in residue characteristic dividing $n$. Both maps on connected groups must then be nonconstant. Distinct types on this list admit no such group homomorphisms between them. Hence the types agree, including after any finite extension. This also preserves potential good reduction, equivalently $v(j)\ge0$. For the integral multiplier argument see [Dokchitser and Dokchitser, §4](https://arxiv.org/pdf/1208.5519#page=8). Their duality argument works for composite degree as well.

**Odd residue characteristic.** Completing the square preserves integrality. The three roots of the monic cubic are integral. If $m\ge2$, translating by $x_0$ and dividing coordinates by $\pi^2,\pi^3$ would give a smaller integral equation. Thus $m=0$ or $1$, and $m=1$ exactly when all three roots coincide in the residue field, the additive case. For $h>0$ the formula

$$
j=2^8\frac{(1-\lambda+\lambda^2)^3}{\lambda^2(1-\lambda)^2}
$$

gives $v(j)=8v(2)-2h$ after permuting the marks to make $\lambda$ small. For $h=0$ it gives $v(j)\ge 8v(2)$. At odd primes $s=1$ exactly when $v(j)<0$. Both corrections vanish. This part of the proof also works for even degree.

**Residue characteristic two.** Pass to a common finite extension with semistable reduction. Both before and after extension the two pullback multipliers are integral and their product is the unit $n$. They are units. Write $X_{\rm old}=b^2 X_{\rm new}+c$ for the change to a minimal equation upstairs. Since $\nu_{\rm old}=b^{-1}\nu_{\rm new}$, the two scaling factors $b,b'$ have equal valuations upstairs. Thus both minima undergo the same shift, and the spreads simply multiply by the relative ramification index. It suffices to prove the assertions upstairs.

Write $d=v(2)$ there. The invariants of a minimal equation satisfy

$$
v(\Delta)=4d+6m+2h,\qquad c_4=16(a^2-ab_0+b_0^2),\quad b_0=x_2-x_0 .
$$

For multiplicative reduction $v(j)<0$ forces $h>0$. Relabel the roots so $v(a)=m$ and $v(b_0)>m$. Then $v(c_4)=4d+2m=0$, hence $m=-2d$ on both sides.

For good reduction $v(\Delta)=0$, so $m<0$. Some marked point reduces to the origin. Give such a point $P$ depth $d_P=v(t(P))$ in the formal parameter $t=-X/Y$, and give other points depth zero. Formal group maps with unit linear coefficient preserve these depths. The dual carries each image back to its original point since $[n]$ acts identically on $E[2]$. Thus the depth lists agree in both directions.

Put $D_0=\max d_P$. We have $m=-2D_0$. Indeed $X=t^{-2}+O(t^{-1})$ near the origin and $X$ is integral elsewhere. If the depths differ, taking a deepest point and a shallower one attains this minimum. If all depths are $D_0>0$, the difference of two distinct points is the third and also has depth $D_0$. Formal subtraction implies $v(t(P)-t(Q))=D_0$. The leading residues of the scaled parameters are distinct, so their inverse squares remain distinct in characteristic two. The same minimum follows. The discriminant identity now gives $h'=h$ in the good case. This finishes the proof, with no tameness assumption.

### What survives globally

For global rational forms $\xi,\xi'$ with $q^*\xi'=\kappa\xi$, write the integral differential modules as $I\xi,I'\xi'$. Then $\mathfrak d(q)=(\kappa)I'/I$. At a complex embedding $\sigma$, integration over the covering gives $A_{E'}(\xi')/A_E(\xi)=|\sigma(\kappa)|^2/n$, where $A(\xi)=\frac i2\int\xi\wedge\bar\xi$. Thus

$$
\mathrm N\!\left(\mathfrak d(q)^2/(n)\right)
=\left(\frac{\mathrm N I'}{\mathrm N I}\right)^2
\prod_{\sigma:K\hookrightarrow\mathbf C}
\frac{A_{E'_\sigma}(\xi'_\sigma)}{A_{E_\sigma}(\xi_\sigma)} .
$$

Count conjugate embeddings separately. An arbitrary unit can change a single real measurement without changing the finite ideals. Over $\mathbf Q$ the only units are signs, which hides this distinction. Also, in an extension of relative index $e$, $v(J)$ and $r,r'$ scale by $e$ while $s'=s$ cancels. The comparison implies that the Néron image ideal itself extends in this marked odd-degree setting, even where the individual minimal equations change.

## Independent quotient calculations

These calculations differentiate explicit maps without invoking the general comparison. Run [check_five.py](../../scripts/check_five.py) and [check_seven.py](../../scripts/check_seven.py) with Python 3. They use only rational operations. For $f(x)=x^3+Ax^2+Bx+C$ the normalized [Vélu quotient](https://www.ams.org/mcom/2008-77-263/S0025-5718-08-02066-8/S0025-5718-08-02066-8.pdf#page=9) has the form

$$
H(x)=x+\sum_u\left(\frac{2f'(u)}{x-u}+\frac{4f(u)}{(x-u)^2}\right),
\qquad (x,y)\longmapsto(H(x),H'(x)y).
$$

Use one abscissa $u$ for each pair of opposite nonzero kernel points. Both scripts check the order of a kernel generator and prove $H'(x)^2 f(x)=g(H(x))$ by clearing denominators and using more exact evaluations than the degree bound. This proves an identity of rational functions on each specified curve. The scripts do not formally verify the general proof.

### Five at a ramified contact

[Open the example](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies?map=five)

Use $y^2+(1-b)xy-by=x^3-bx^2$ at $b=45/4$ with kernel generated by $(0,0)$. After completing the square the kernel abscissas are $0,b$. Set $w=\sqrt{145}$. The source roots are $-9,(-385\pm25w)/128$. Their images are $-231/4,(2735\pm841w)/128$, preserving signs. Taking the plus sign second in each ordering gives

$$
c=\frac{767+25w}{2},\qquad c'=\frac{10127+841w}{2},\qquad
\lambda=\bar c/c,\quad \lambda'=\bar c'/c'.
$$

Put $u=(157+13w)/72$. Direct differentiation with respect to $b$ gives $\dot\lambda/\lambda=50w/261$ and $\dot\lambda'/\lambda'=58w/45$. Hence $J=u^2/5$ and $c'/c=u^2$. The integral denominators are primitive. Their norms are $2^9 3^5$ and $2^5 3$. The differences from their conjugates are $25w$ and $841w$. This accounts for all contacts.

| Places of $\mathbf Q(w)$ | Boundary | Depth on source | Depth on target |
| --- | --- | ---: | ---: |
| Two above 2 | Pole at one, zero at the other | 9 | 5 |
| Two above 3 | Pole at one, zero at the other | 5 | 1 |
| One above 5 | 1 | 5 | 1 |
| One above 29 | 1 | 1 | 5 |

At 5 the two Legendre models have discriminant valuations 10 and 2 with unit $c_4$. This gives multiplicative reduction and a nonintegral $j$, excluding complex multiplication. The spacing ratio is the square $u^2$, so the normalized Legendre map has differential multiplier $\pm u$, a unit at 5. At every other prime the dual composite is a unit. In these tangent generators the comparison is $1/5$, of absolute norm $1/25$. Replacing $c'$ by $(12+w)c'$ changes the pointwise magnitudes since $12+w$ is a unit of norm $-1$. The ideal stays fixed.

Adjoin a fifth root of $w$, a uniformizer at 5. The polynomial is Eisenstein and the relative different exponent from its derivative is $10+4=14$. The models remain minimal by unit $c_4$. Now $v(5)=10$, giving exponent $-10$ on both sides.

### Seven at an additive prime

[Open the wild extension](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies?map=seven&extend=1)

Use $y^2+(1-c)xy-by=x^3-bx^2$ with $c=t(t-1)$, $b=tc$ at $t=-2$. The point $(0,0)$ has order seven. The three abscissas are $0,b,c$. Completing the square and taking the quotient gives the two cubics

$$
f=x^3+\tfrac{73}{4}x^2-30x+36,\qquad
g=x^3+\tfrac{73}{4}x^2-2340x-122394.
$$

For each moving root $r$, solve $f_x D_f+\dot f=0\bmod f$ for a quadratic polynomial with $\dot r=D_f(r)$. Likewise for $g$. The two polynomials are

$$
D_f=x^2/21-47x/84-1/7,\qquad
D_g=x^2/147-719x/588-456/49 .
$$

Subtracting the logarithmic derivatives of $x_2-x_0$ and $x_1-x_2$ gives $\dot\lambda/(\lambda(1-\lambda))=D_{f,2}(x_0-x_1)$, using the quadratic coefficient $D_{f,2}$. The ratio of quadratic coefficients is $1/7$. Thus $J=(a'/a)/7$ in the raw coordinates.

Remove the quadratic terms by translation. At 7 the valuations of the linear coefficient, constant term and discriminant are $(1,1,2)$ and $(6,7,14)$. Divide the target coordinates by $7^2,7^3$, respectively. The resulting two cubics are Eisenstein. Their discriminants are squares in $\mathbf Q_7$, since each cubic discriminant after these changes divided by 49 has residue 4 modulo 7. Thus their local splitting field is totally ramified of degree three. The fields coincide since the map identifies the two sets of marked points. Take the global splitting field of $f$ as $K$.

In local units with $v(7)=3$, the scaled roots have valuation one. All differences have valuation at least one, and the discriminant forces all three valuations to equal one. On the raw equations the spacings therefore have valuations 1 and 7. Both contact depths vanish. We get $v(J)=7-1-3=3$. Independently the raw map preserves the differential, and rescaling the target multiplies its differential by 7. The minimal discriminant valuations are both 6, giving $2v(\kappa_v)-v(7)=3$.

Adjoin a seventh root of one translated source root. This is a totally ramified extension of relative degree 7 with different exponent $21+6=27$. The raw spacings now have valuations 7 and 49. Both already scaled equations need the same further change $X=\pi^6 X_1,\ Y=\pi^9Y_1$ to bring the discriminant valuation from 42 to 6. The coefficients remain integral, and these two extra changes cancel. The two exponents are $49-7-21=21$ and $2\cdot21-21=21$. This example tests a genuine change of minimal equation.

### Two breaks the extension to arbitrary markings

[Before](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies?map=two) · [After adjoining √2](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies?map=two&extend=1) · [Run the checks for both degree-two examples](../../scripts/check_two.py)

Take $\lambda=t^2$ and quotient by $(0,0)$. For $A=-(1+t^2)$ and $B=t^2$, the map $X=x+A+B/x,\ Y=y(1-B/x^2)$ has target cubic $X(X+(1+t)^2)(X+(1-t)^2)$. The map kills one of the three marked points, so choose a new order on the target, starting with $-(1+t)^2,0$. Legendre normalization gives

$$
\lambda'=\frac{4t}{(1+t)^2},\qquad J=\frac{(1+t)^2}{2},\qquad q^*\nu'=\pm(1+t)\nu
$$

in the original Legendre equations. Specialize to a primitive cube root $t=\zeta_3$. Then $\lambda'=4$. At the unique prime above 2 in $\mathbf Q(\zeta_3)$, $2$ is unramified and both equations are minimal since their discriminant valuations are 4 and 8. The source avoids the boundary and the target meets 0 to depth two. We get $T_v=-1+1=0$ while the differential exponent is $-1$. No positive weight on that new contact can make this instance agree.

After adjoining $\pi=\sqrt2$, the two original discriminant valuations become 8 and 16. The source stays minimal. For the target $y^2=x^3-5x^2+4x$, substitute $x=\pi^2X,\ y=\pi^3Y+\pi^2X$ to get

$$
Y^2+\pi XY=X^3-3X^2+X.
$$

The valuation is now 4. The minimal target differential acquires a factor $\pi$, so $v(\kappa_v)=1$. The tangent gives $-2+1=-1$ and the differential gives $2-2=0$. The discrepancy changes sign. In the general formula $m'-m$ changes from 0 to $-2$ while $s'-s$ stays 1. The extension has relative different exponent 3.

This is a counterexample to dropping the marking hypothesis. It leaves the odd-degree result intact.

## Why counting each prime once still needs an assumption

The [earlier uniqueness proof](../RESEARCH.md#when-two-tests-force-one-count-per-prime) assumes a positive integral weight depending only on the rational prime and contact depth, **the same function over every extension**. Here is a counterexample if the field can enter the rule. Use one count for all positive contacts away from 2. At $v\mid 2$ take

$$
w_v(h)=\min(h,v(2)).
$$

This agrees with one count on every rational point over $\mathbf Q$, and even over every field unramified at 2. It is positive on contacts, is at most the depth, and assigns one to depth one. Yet at $3/128$ over $\mathbf Q(\sqrt2)$ it counts two. [Switch between the rules](https://cole-dexter.github.io/absolute-shtuka/#research/isogenies?map=three&extend=1&rule=cap).

It passes every marked odd-degree comparison above. In the potentially good dyadic case the good-reduction proof shows the spreads are equal after extension, hence before extension. In the potentially multiplicative case both spreads exceed $4v(2)$ by the $j$ formula. Either way the weights agree. Under a relative extension of index $e$ the dyadic weight scales exactly by $e$. Thus the loss $e w_v(h)-w_w(eh)$ is zero at 2 and is $e-1$ at other contacts. Both are permitted by the trace bound $0\le\mathrm{loss}\le\delta$, where $\delta$ is the relative different exponent.

There is also a quantitative limit on what this ambiguity can change. In a normalized log radical the excess from this particular alternative is at most

$$
\frac{1}{[K:\mathbf Q]}\sum_{v\mid2}(v(2)-1)\log\mathrm N v < \log 2 .
$$

The bound follows by factoring $(2)$ in $K$. The ambiguity matters for exact lattices even though a bounded additive error can absorb it in a height estimate.

### A sharper test from the discriminant

For a fixed point $x\in K\setminus\{0,1\}$ let $S$ be its finite contacts and put

$$
B_K(x)=\frac{\log|D_K|+\sum_{v\in S}\log\mathrm N v}{[K:\mathbf Q]}.
$$

This is the combination of terms in the first relative abc statement in [Waterloo’s catalogue, §6](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/). For a finite extension $F/K$ and $w\mid v$, write $e_w$ and $\delta_w$ for the relative ramification index and different exponent. Then

$$
B_F(x)-B_K(x)=\frac{1}{[F:\mathbf Q]}
\sum_{w\mid v}\big(\delta_w-[v\in S](e_w-1)\big)\log\mathrm N w ,
$$

where the sum ranges over all finite places upstairs. This is the [logarithmic different calculation in Brox, L3](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/a8adec04d058dcc97df31891845b288eeced5bef/manuscript/02-logarithmic.md#l3-logarithmic-different-in-towers). The discriminant tower formula contributes $\delta_w$. A contact counted once upstairs replaces an exponent $e_w$ from extending its original ideal. See [Sutherland, Theorem 12.25 and Proposition 12.26](https://math.mit.edu/classes/18.785/2017fa/LectureNotes12.pdf#page=9) and [Temkin, §3.1.3](https://arxiv.org/pdf/1509.06063#page=5).

For the cotangent lattice $N=M^\vee$ in the earlier trace test, the length of the upper quotient $\mathfrak D^{-1}(N_K\otimes\mathcal O_{F,w})/N_F$ is exactly $\delta_w-\mathrm{loss}$. With one count it recovers the displayed summand. The capped rule leaves a larger quotient at ramified dyadic contacts. Requiring the *exact* logarithmic different would distinguish these two rules. That extra requirement needs a geometric justification if the goal is to derive the rule from scratch.

For $x=3/128$, the contacts are $2,3,5$. Each quadratic example has just one ramified rational prime.

| Extension of $\mathbf Q$ | Field discriminant | Ramified place | Change in $B$ |
| --- | ---: | --- | ---: |
| $\mathbf Q(\sqrt{-3})$ | −3 | Tame contact at 3 | $0$ |
| $\mathbf Q(\sqrt{2})$ | 8 | Wild contact at 2 | $\log 2$ |
| $\mathbf Q(\sqrt{-7})$ | −7 | Tame noncontact at 7 | $\tfrac12\log 7$ |

The capped rule would give $\tfrac32\log 2$ in the middle row. One can even separate them with tame ramification at 2. Over $\mathbf Q(\sqrt[3]{2})$ the prime 2 has $e=3,\delta=2$. The ordinary rule leaves zero local remainder at 2, the capped rule leaves two. This last comparison is local, since 3 also ramifies in that field.

## A separate test of the nearest integral lift

The [node experiment](../RESEARCH.md#one-condition-per-prime) asks for a small representative of an integral class. It is a different question from transporting the tangent line. A [December 11 draft by José Brox, AHE27](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/3185b14c88e6aaf33e7a283df496f46a78d64ef6/research/arithmetic-hodge-extension/14-three-isogeny-dyadic-transport.md) studies three possible order-two kernels and a parity obstruction. Here is a check on the viewer’s own curves, followed by a field extension.

Call the two twisted curves in the node experiment $E_0,E_1$ in order. Quotient $E_1$ by the point with $X=27/4$. With $z=4X-27,\ W=8(Y+X/2)$, the equation is $W^2=z(z^2+22z-135)$. The map

$$
16X_2=z+22-135/z,\qquad 64(Y_2+X_2/2)=W(1+135/z^2)
$$

gives $E_2:Y_2^2+X_2Y_2=X_2^3-3X_2^2+4X_2$. It has $c_4=-71$ and $\Delta=-2160$. Its node abscissas at $2,3,5$ are $0,1,2$. Thus its shifts are $8+30\mathbf Z$.

Write $v_i=[X_i\omega_i]$ as in the node experiment. Direct substitution and $d(W/z)=(z+135/z)dz/(2W)$ give $q^*\omega_2=2\omega_1$ and $q^*v_2=v_1-4\omega_1$. Together with the first map this gives

$$
m_0=12+3m_1,\qquad m_1=-4+2m_2,\qquad m_0=6m_2 .
$$

The translations cancel. The holomorphic coefficients satisfy $\gamma_1=(\gamma_0+12)/3\in(4,6)$ and $\gamma_2=(\gamma_1-4)/2=\gamma_0/6\in(0,1)$. The nearest shift on $E_2$ is 8. It maps to 12 on $E_1$, one step from the closest shift $-18$. Reaching $-18$ would require $m_2=-7$, excluded by parity.

Now extend to $K=\mathbf Q(\sqrt3)$, keep **one condition per bad place**, and measure the root mean square of $|\gamma_i+\sigma(m)|$ over the two real embeddings. This is a specified choice of metric. The models remain minimal with multiplicative reduction at all three bad primes by unit $c_4$. Each extended plane node gives the same residue condition at each place above it. The primes 2 and 3 ramify and 5 is inert. The shift ideal is

$$
J=\mathfrak p_2\mathfrak p_3(5)
=\{15a+5\sqrt3\,b: a,b\in\mathbf Z,\ a\equiv b\bmod 2\}.
$$

Indeed reduction at 3 requires the rational coefficient to vanish modulo 3 and reduction at 2 requires matching parity. The norm is 150, so $[J:30\mathcal O_K]=6$. For a rational representative $m_*$ the squared distance is $(\gamma_i+m_*+15a)^2+75b^2$. With even $a$ the best $b$ is zero. With odd $a$ it is $\pm1$. This reduces the entire lattice search to the two nearest real progressions.

| Curve | Shifts over $K$ | Nearest over $\mathbf Q$ | All nearest over $K$ |
| --- | --- | ---: | --- |
| $E_0$ | $-12+J$ | −12 | $-12$ |
| $E_1$ | $12+J$ | −18 | $-3\pm5\sqrt3$ |
| $E_2$ | $8+J$ | 8 | $8$ |

On $E_1$ the new squared distance is between 76 and 84, beating the old value above 144. Neither new minimizer pulls back from an integral $m_2$, since $(1\pm5\sqrt3)/2$ is nonintegral. On $E_2$ the even choice gives less than 81 and the odd one more than 111. On $E_0$ the odd choice exceeds the even one by $30\gamma_0-60>0$. For the last inequality use the [period bounds](../RESEARCH.md#one-condition-per-prime) with $D\ge (3/128)^{1/4}>0.38$ and $M>0.98$, giving $\gamma_0>\pi/A=32MD/\pi>2$.

This phenomenon requires ramification at a bad place in this example. If every bad prime stays unramified, the ideal is $30\mathcal O_K$. Any nonzero shift in it has root mean square at least 30 by the norm and the arithmetic–geometric mean inequality. A rational optimum of distance strictly below 15 stays uniquely closest by the triangle inequality. More generally the same argument uses $(\mathrm N J)^{1/[K:\mathbf Q]}$ in place of 30.

## Follow-up calculations

On good models, [finite flat subgroup lengths](RAMIFICATION.md#two-different-lattices-at-2) recover the differential reading at 2. The [reduced residue calculation](../orbits/CONTACTS.md) instead explains the logarithmic trace length. The two extension laws conflict if imposed on the same contact lattice in the degree-two example. For nearest shifts, [the complete quadratic classification](QUADRATIC.md) and [a family with unbounded improvement factors](RAMIFICATION.md#same-product-arbitrarily-different-minima) separate an upper bound on distances from preservation of the minimizing shifts.
