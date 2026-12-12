# Two Witt slots suffice for a family of cubic probes

**Stronger version.** The [intrinsic determinant](CUBIC-WRONSKIAN.md) removes every target exclusion in the lemma below. The [two-chart argument](CUBIC-TORSOR.md) also treats inert primes, where the first jet has no global origin. The original split proof is retained here for its explicit CM section and its elementary norm argument.

The [marked orbit](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) gives primitive triples with $|ABC|=6u^3$. Thus we can write their signed equation on a fixed smooth cubic after choosing the distribution of the factors 2 and 3. Each cubic variable can itself have a large square factor. The construction below gives three polynomial representatives for one measurement and gains an extra power of a chosen square root in one representative.

**Status.** This is a project derivation for review. We use the conventions of [OpenAI, *The abc conjecture*, sections 2–4, December 11 edition](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L724-L760). The target selection adapts the [invariant derivative argument of Lemma 3.4](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L1256-L1346). We prove the auxiliary construction here without assuming a height bound, an adelic tensor comparison or the manuscript's simultaneous vanishing proposition. [Deriving a global estimate from the resulting matrices](SQUARE-PROBES.md) is a separate step.

## Statement

Let $M\ge2$ be even and $p>1000M^2$ a prime congruent to 1 modulo 3. In this note $p$ is an **auxiliary prime**, chosen after the integer inputs. It need not divide any of them. Put $k=\overline{\mathbf F}_p$ and use Witt vectors $U_i=(u_i,v_i)$ of length two. Let $c_1,c_2,c_3$ be integers prime to $p$ and put
$$
 \mathcal F(U)=\sum_{i=1}^3 c_i U_i^3,\qquad
 F(u)=\sum_{i=1}^3 c_i u_i^3,\qquad C=\{F=0\}\subset\mathbf P^2_k .
$$
In $\mathcal F$ use Witt ring operations and the integer map. Give $u_i,v_i$ weights $1,p$. Equality of two scalar polynomials **through weight $L$ at $U$** means that their expansions at $U+\Xi$, using Witt addition, agree on every monomial in the six increment slots of weight at most $L$. These are polynomial identities, even for points defined over a finite field. The scalar polynomials used below belong to a polynomial ring in individual slots.

Take any list of points $U$ over $k$ with $\mathcal F(U)=0$, $u_1u_2u_3\ne0$, and distinct ratios $u_1/u_2$. Set
$$
 h=\lfloor p/2\rfloor,\qquad \rho=1/(100M^2).
$$
**Claim.** After excluding at most $6000M^3$ target ratios, each remaining point can serve as a target for every $T=MN$ with $N>0$ even. For that target and $T$ there exist three scalar polynomials $\Psi_i$ in the six free slots with the following properties.

1. Each has weighted degree at most $(3+4/M^2)Tp$.
2. They agree through weight $L=\lfloor \rho Tp\rfloor$ at **every** point of the list, including excluded targets, with nonzero constant term at the chosen target.
3. In the **ambient polynomial ring**, $u_i^{Tp}$ divides $\Psi_i$, and
   $$
         \Psi_2\in u_2^{Tp}(u_2^h,v_2)^N .
   $$
   The distinguished index 2 can be chosen beforehand by permuting the variables, using distinct ratios in the new order.

In particular substitute $U_i=X_i Y_i^2$ in the Witt ring, where $X_i=(x_i,x'_i)$ and $Y_i=(y_i,y'_i)$. Each representative acquires $x_i^{Tp} y_i^{2Tp}$. In the second representative the **additional** power of $y_2$ is at least $(p-1)N$, since
$$
 u_2=x_2 y_2^2,\qquad v_2=x'_2 y_2^{2p}+2x_2^p y_2^p y'_2 .
$$
Thus at least $N/2$ additional groups of $p$ powers are available. The second-slot weight alone (the energy at length two) is bounded by the original total weighted degree even after Witt polynomial substitutions. Indeed in a sum the only nonlinear terms in slot one involve base slots alone, and a product has second slot $x^p y'+y^p x'$. Induction gives this assertion for every ring polynomial.

## A scalar coordinate along the cubic

The two equations for $\mathcal F(U)=0$ are $F=0$ and
$$
 \sum_i d_i v_i+B(u)=0,\qquad d_i=3c_i u_i^{2p}.
$$
Here $B$ is homogeneous of degree $p$ in $a_i=c_i u_i^3$. Indeed the second slot on setting all $v_i=0$ is the reduction of
$$
 \frac{\sum_i c_i u_i^{3p}-(\sum_i c_i u_i^3)^p}{p}.
$$
The numerator has coefficients divisible by $p$. We first construct homogeneous polynomials $V_i(u)$ of degree $p$ satisfying $\sum d_i V_i+B=0$ modulo $F$.

Write $p=3b+1$. On eliminating $a_3$ by $F=0$, each degree-$p$ form in $x=a_1$ and $y=a_2$ belongs to
$$
 (x^{2b+1},y^{2b+1},(x+y)^{2b+1}).
$$
Indeed modulo the first two powers the remaining monomials have $x$-exponents $l=b+1,\ldots,2b$. Use the $b$ multiples $(x+y)^{p-1-j}x^j y$ of the last power, for $0\le j<b$. Their coefficients in these rows are
$$
 \binom{p-1-j}{l-j}=(-1)^{l-j}\binom lj\quad\text{in }k.
$$
After changing signs this is evaluation of a polynomial basis of degrees $0,\ldots,b-1$ at $b$ distinct points, hence invertible. Since $3(2b+1)=2p+1$, each $a_i^{2b+1}$ is divisible by $u_i^{2p}$. This constructs the required $V_i$ by homogeneous division and scaling by $3c_i$.

For cyclic $(i,j,l)$ define the rational expression
$$
 D_i=\frac{u_j^p(v_l-V_l)-u_l^p(v_j-V_j)}{d_i}.
$$
These expressions have weight zero. On the Witt cubic, the cross product of $(u_i^p)_i$ with $(v_i-V_i)_i$ is proportional to $(d_i)_i$. Both factors are orthogonal to $(d_i)_i$, by $F=0$ and the second equation. Equivalently the cross-multiplied identities follow directly from these two equations, so they remain valid in formal families where the denominators are units. Write $D$ for the common scalar. It is invariant under multiplying the triple by any Witt unit $(s,s')$, since $v_i$ then changes to $s^p v_i+s'u_i^p$ and $V_i$ scales by $s^p$.

On $u_2\ne0$ divide by $U_2$ and write
$$
 U_1/U_2=(t,t'),\quad U_3/U_2=(w,w'),\quad
 c_1t^3+c_2+c_3w^3=0 .
$$
For $w\ne0$ the second equation determines $w'$ from any $t'$ and
$$
 D_3=\frac{V_1(t,1,w)-t^p V_2(t,1,w)-t'}{3c_3 w^{2p}} .
$$
In particular $D$ is an unrestricted affine coordinate on that fibre. The choice of $V_i$ need not be canonical.

### Why restrict the auxiliary prime?

The polynomial section just used cannot exist at primes $p=3b+2\ge5$. Indeed it would force $B\in(F,u_1^{2p},u_2^{2p},u_3^{2p})$. Keep only monomials whose three exponents are multiples of three. Multiplication by $F$ preserves these residue classes of exponents, and each surviving multiple of $u_i^{2p}$ is divisible by $a_i^{2b+2}$. Setting $a_1=x$, $a_2=y$, $a_3=-x-y$ as before, reduce modulo $(x^{2b+2},y^{2b+2})$. The remaining rows have $x$-exponents $l=b+1,\ldots,2b+1$.

Up to multiples of $a_i^p$, the carry $B$ is the reduction of $(\sum_i a_i^p-(\sum_i a_i)^p)/p$, with division before reduction. After the substitution its coefficient in row $l$ is $-\binom pl/p=(-1)^l/l$ in $k$. Multiply each row by $(-1)^l$. The possible multiples of $(x+y)^{2b+2}$ are spanned by $(x+y)^{p-j}x^j$ for $0\le j\le b$ (use $x,x+y$ as variables). The first gives zero in these rows, and for $j\ge1$ the signed coefficients are $(-1)^j\binom{l-1}{j-1}$. They span only polynomials in $l$ of degree at most $b-1$. No such polynomial $P$ takes the values $1/l$ at these $b+1$ points, since $lP(l)-1$ would then vanish identically. This rules out this particular section, leaving other possible constructions open.

## Vanishing on the chosen slice

Put $d=\lceil p/M\rceil$. Choose
$$
 f=\sum_{j=0}^M A_j(u)D^j,\qquad A_j\in(k[u_1,u_2,u_3]/(F))_d .
$$
These are degree-$d$ homogeneous classes, represented by homogeneous polynomials. There are $3d(M+1)$ independent coefficients, since subtracting the dimension of forms divisible by $F$ gives $3d$ for $d\ge1$ and $D$ is free. At each of the three distinct points $u_2=0$ on $C$ we use $U_1=(1,0)$, $U_2=(x,0)$ and solve for $U_3$ formally. Both equations solve successively since $3c_3u_3^2$ and $d_3$ are units. Require $f$ to vanish modulo $x^h$ on these three slices. The total cost is at most $3h<3d(M+1)$ linear conditions. Fix a nonzero solution.

We want three **polynomials** representing
$$
             (u_1u_2u_3)^{Mp}f
$$
on the open Witt cubic. For representative $i$ let $j,l$ be the other two indices. Replace $D^b$ by $D_j^{\lceil b/2\rceil}D_l^{\lfloor b/2\rfloor}$. As $M$ is even, the displayed prefactor clears both denominators and leaves the entire power of $u_i$. The result $P_i$ is homogeneous of weight $3Mp+d$.

For $i=2$ we can improve the representative so that
$$
                 P_2\in u_2^{Mp}(u_2^h,v_2).
$$
Indeed put $Q=P_2/u_2^{Mp}$. Modulo $(u_2^h,v_2)$ the numerator expressions in $D_1,D_3$ lose all the slot-one variables, since their terms in $v_1,v_3$ contain $u_2^p$. Thus $Q$ reduces to an ordinary homogeneous polynomial in $u$. Modulo $F$ it vanishes to order at least $h$ along $u_2=0$ by our three slice conditions. To verify membership in the affine polynomial ideal, first invert $u_1$ and dehomogenize. The algebra in $u_3/u_1$ over $k[x]/(x^h)$ with $x=u_2/u_1$ splits as the three branches above, so the three tests suffice. Before localization, $k[u]/(F,u_2^h)$ is free over $k[u_1]$, by the monic cubic relation in $u_3$ after scaling. Hence the localized test loses nothing. We have proved $Q\in(F,u_2^h,v_2)$ even at the vertex. Subtracting the homogeneous $F$-multiple from $Q$ gives the promised representative without changing it on the cubic.

## Nonvanishing at a prescribed target

Set $a=\lfloor p/(100M)\rfloor$. At a point of the list replace $U_1$ by $U_1+(z,0)$ and keep $U_2$ fixed. Solve $\mathcal F=0$ for $U_3$ on the same branch. We will show that except at a bounded number of ratios, the common value of the $P_i$ along this arc has order **less than $a$** in $z$. The unit prefactor and normalization by $U_2$ do not affect orders.

On the chart $U_2=(1,0)$ form the polynomial
$$
 G(t,t')=\operatorname{Norm}_{w^3=-(c_1t^3+c_2)/c_3}
       \left((3c_3w^{2p})^M f(t,1,w,D_3)\right).
$$
Here the norm is the product over the three choices of $w$. The cubic is irreducible over $k(t)$ since its right side has simple zeros and hence is not a cube. The norm is nonzero by freeness of $t'$ and our nonzero choice of $f$. Its weighted degree is at most $B_*=3(2Mp+d)$, since the three factors are polynomial after clearing denominators, and substituting for $w^3$ does not increase weight. Write $m=\deg_{t'}G\le3M$.

Along the target arc, $(t,t')$ changes by Witt addition of $(z,0)/U_2$. Its base is $z/u_2$ and its other slot is a multiple of $z^p$. If the selected branch of $f$ vanishes modulo $z^a$, the other branches are regular, so $G$ also vanishes to that order. As $a<p$, the same holds in an increment $(z,0)$ of the normalized pair after rescaling $z$. In orders less than $p$ we can use the invariant derivation
$$
 \mathcal L=\partial_t-t^{p-1}\partial_{t'} .
$$
Indeed this is the linear coefficient of Witt translation. Along the arc $(t,t')+(z,0)$ the derivative of the second slot is $-(t+z)^{p-1}+z^{p-1}$ by the addition polynomial. For derivatives of order less than $p$ at zero the last term drops out. Hence $\mathcal L^jG$ on the arc has order at least $a-j$ for $0\le j\le m$ whenever $G$ vanishes to order at least $a$ there.

Use the determinant $W(t)$ of the coefficients of $G,\mathcal L G,\ldots,\mathcal L^mG$ in $1,t',\ldots,(t')^m$. This is nonzero. In fact $\mathcal L^p$ is a derivation, with values $0, -(p-1)!=1$ on $t,t'$ respectively. Thus $\mathcal L^p=\partial_{t'}$. A first dependence over $k(t)$ would make the span of the preceding rows stable under $\mathcal L$ by the product rule. It would then contain all $\partial_{t'}^jG$, $0\le j\le m$, which are independent since $m<p$. This is the length-two instance of the zero estimate cited above.

The degree of $W$ is at most $(m+1)B_*$. At a bad ratio add to its constant column the other columns multiplied by the corresponding powers of the second slot on the arc. The resulting column has order at least $a-m$. As the determinant is unchanged and only depends on the first slot, this gives root multiplicity at least $a-m$ at that ratio. Thus the number of excluded ratios is at most
$$
 \frac{(m+1)B_*}{a-m}\le6000M^3 ,
$$
using $a-3M\ge p/(200M)$ and $d\le2p/M$. For each remaining target choose $a_*<a$ with nonzero coefficient of $z^{a_*}$ on its arc. This choice is independent of $N$.

## Agreement on ambient jets

The $P_i$ agree on the Witt cubic. We need agreement also in directions leaving it. The following common correction keeps both the distinguished variable and its excess power fixed. For a free input $U$ near the list and a parameter $z$ of weight one put
$$
 \begin{aligned}
 U_1^*&=U_1+(z,0),\qquad U_2^*=U_2,\\
 \Delta&=-\mathcal F(U_1^*,U_2,U_3)/(c_3U_3^3),\\
 U_3^*&=U_3(1+\Delta)^{1/3}.
 \end{aligned}
$$
This uses the Witt cube root near 1, obtained as a pair of formal series in $\Delta_0,\Delta_1$ with constant $(1,0)$. Existence follows by first solving the base equation and then solving the linear equation in the second slot with unit coefficient. The corrected input lies exactly on the Witt cubic. At any point of the list the two slots of $\Delta$ have orders at least $1,p$ in the input increments and $z$. Indeed the residual is a Witt polynomial with zero value there. Expanding in the Witt ring gives a sum of terms each containing an increment. Its base has order at least one and its second slot order at least $p$ by the product and carry rules. Division by the Witt unit preserves these lower bounds.

Use $N$ independent parameters $z_j$ for the $N$ factors in
$$
                   \prod_{j=1}^N P_i(U^*(z_j)).
$$
First keep the $\Delta(z_j)$ as independent formal vectors. Truncate the entire product **jointly** through total weight
$$
                       r=Na+L
$$
in their slots alone. Now substitute the displayed rational expressions for $\Delta(z_j)$, multiply by $u_3^{4r}u_1^r$, and extract the coefficient of $\prod_j z_j^{a_*}$. Call this $\Psi_i$. At every point of the list a discarded term has joint order greater than $r$ in increments and parameters. Extraction uses at most $Na$ of that order. This proves agreement through $L$, since before truncation all three products agree exactly. At the target the constant term is the $N$th power of the successful coefficient times a unit.

The cost of clearing denominators must stay bounded per unit of weight. The following estimates give that control.

* **Clearing.** In $\Delta$ the denominator of slot zero divides $u_3^3$ and that of slot one divides $u_3^{4p}$ up to units. Indeed the inverse of $(x,y)$ has second slot $-y/x^{2p}$, so $U_3^{-3}$ has second slot $-3v_3/u_3^{4p}$. Thus $u_3^{4r}$ suffices for all terms together.
* **Powers.** In representative 3 the base of $U_3^*$ retains the factor $u_3$ before substitution, so after clearing all denominators $u_3^{Tp}$ still divides. In representative 1 the factor $(u_1+z_j)^{Mp}$ loses at most $a_*$ powers in the $j$th extraction, and $u_1^r$ compensates for all these losses. In representative 2 the factors from $u_2^{Mp}(u_2^h,v_2)$ remain intact throughout.
* **Degree.** Under homogeneous scaling including $z_j$, the slots of $\Delta$ have weight zero. This follows from Witt multiplication by the Teichmüller scalar $(s,0)$, which scales a vector's slots by $s,s^p$. Both numerator and denominator in $\Delta$ scale by the same Witt scalar. Thus after clearing and extraction the weighted degree is bounded by
  $$
    (3Mp+d)N+5r\le (3+4/M^2)Tp .
  $$
  Here $d\le 2p/M$, $Na\le Tp/(100M^2)$ and $L\le Tp/(100M^2)$.

This completes the claim. The construction uses exactly two Witt slots at the auxiliary prime while the [number of digits needed at a contact prime](../jets/CONTACT-ATLAS.md#no-fixed-number-of-digits-can-determine-the-euler-image) is unbounded. They serve different purposes.

[Finite arithmetic checks](../../scripts/check_cubic_jets.py) · [From cubic jets to integral probes](SQUARE-PROBES.md)

## Return to the original elliptic curve

**A check on the reconstruction.** There is a direct identification of $D$ with the [first arithmetic comparison of the marked elliptic curve](../jets/WITT-COMPARISON.md#reading-a-mark). This uses the special polynomial choice $V_i$ from the division above. In each summand take $V_i$ divisible by $u_i$, possible since $3(2b+1)=2p+1$. Suppose $c_1c_2c_3=6\sigma$, $\sigma=\pm1$, as in the orbit. Work over $\mathbf Z_p$ for a split $p\ge7$.

The smooth projective diagonal cubic maps to $E:Y^2=X^3+576$ by
$$
 t=-\frac{c_1u_1^3}{c_3u_3^3},\qquad
 X=-\frac{24\sigma u_1u_2}{c_3u_3^2},\qquad Y=24(1-2t).
$$
Indeed $t(1-t)=6(-X/24)^3$. In plane projective coordinates, clearing with $c_3u_3^3$ gives three cubics without common zero, sending $u_3=0$ to $O$. Thus the degree is three, since $t$ has degree nine on the source and three on $E$. With $\eta=dX/(2Y)$ and cyclic indices $(i,j,l)$, write
$$
 \omega=\frac{u_j\,du_l-u_l\,du_j}{3c_i u_i^2}.
$$
The three expressions agree by $F=dF=0$ and define a nowhere zero differential on the cubic. On $u_3=1$ compute using $\eta=dY/(3X^2)$ to get
$$
 \phi^*\eta=\frac{c_1c_2c_3}{4}\,\omega .
$$
This is a unit multiple even on the special fibre, so the map $\phi$ is étale. For the unpermuted signed entries $(A,B,-C)$ the image is the original mark. Reordering the entries permutes the three labels on the line.

**Why this polynomial section is the right one.** The homogeneous lifts $(u_i,V_i(u))$ define a section of the length-two jet projection on the projective cubic. Under scalar multiplication of $u$ by $s$ they scale by the Witt unit $(s,0)$. They solve the equations on the entire special fibre, and at $u_3=0$ the third Witt coordinate is identically zero in both slots. Consequently their image in the elliptic jet space lies over $\phi$ and equals the zero jet of $O$ on that divisor.

Compare this image with the section of the elliptic jet space given by the [CM Frobenius lift](../jets/FROBENIUS-SHIFT.md#which-frobenius), pulled back along $\phi$. The difference of two lifts is a section of the pullback of the Frobenius twist of the tangent line of $E$, trivialized by $\eta$. It is therefore a regular scalar function on a geometrically connected proper curve. It is constant and vanishes at $u_3=0$, so it is zero everywhere. This argument allows choices of polynomial representatives without changing the projective comparison.

For a general jet on the cubic the difference from the chosen section has tangent coordinates $v_i-V_i$ in the Frobenius twist, modulo radial motion. Pairing with $\omega$ in that twist gives exactly $D_i$. Indeed the ideal of vectors $(0,w)$ is square-zero, and multiplication on it by a Witt scalar of base $s$ acts by $s^p$. Thus coefficients of the ordinary differential enter to the $p$th power. Pairing the image difference with $\eta$ consequently gives
$$
 \boxed{\quad y_0=\frac{c_1c_2c_3}{4}\,D \quad\text{in the residue field}.\quad}
$$
Here $y_0$ is the divided displacement from the Frobenius lift in the elliptic frame. In particular for a rational mark $Q$ and its constant jet, $y_0=\ell_\eta(Q)/p\bmod p$ by the [constant-jet formula](../jets/WITT-COMPARISON.md#reading-a-mark), since the differential of the Frobenius lift is divisible by $p$. The formula holds on every chart with a unit denominator. It does not imply that all the auxiliary polynomials $A_j$ descend to $E$.

**Exact checks.** The [reproduction script](../../scripts/check_cubic_jets.py) constructs the polynomial section and tests the equation modulo $p^2$ at 11,198 cone points for four twists and five split primes. Independently it computes the formal parameter of the first return to the origin by the chord law. It checks the displayed identification for all 441 pairs of the first 21 multiples and split primes below 200, including the vanishing at 181.

At the auxiliary prime 139, multiples 3, 6 and 21 lie on the same twist $-u_1^3+u_2^3-6u_3^3=0$. Their $D$ values are respectively 101, 63 and 12. With the factor $3/2$ these become 82, 25 and 18, exactly the multiples of the initial digit 120. For $M=4,d=35$ the script solves for 525 coefficients with 207 vanishing conditions and value one at all three marks. This last experiment is below the sufficient prime threshold of the theorem. It checks the slice construction at that prime directly. It does not run the full high-order transport or the global matrix obstruction.

## Why the displacement cannot be discarded

There is a minimality test **within this construction**. For $M\ge10$ the common restriction of the three constructed $\Psi_i$ to the open Witt cubic is genuinely nonconstant in $D$ over the generic point of $C$. Keeping the base point alone would make the required divisors too large for the degree.

First, the restrictions agree *on the whole open Witt cubic*. In the correction argument, at any point of that cubic the two slots of $\Delta(z)$ vanish to orders at least $1,p$ in $z$ alone. Hence the joint truncation does not change the extracted coefficient there. The exact corrected products agree. They give a common, nonzero restriction by the test at the target. All three polynomials have the same homogeneous weight
$$
 e=(3Mp+d)N+5r-Na_*\le(3+4/M^2)Tp .
$$

This common restriction is invariant under the radial change $U_i\mapsto(1,s')U_i$ for all three coordinates together. Indeed one can use the exact corrected product on the cubic. After scaling back by the inverse unit, the first increment $(z,0)$ becomes $(z,-s'z^p)$. This has no effect through order $a_*<p$ on the unique formal branch. The $P_i$ on the corrected cubic are invariant under that radial change, since the base slots and $D$ are unchanged. The clearing factors involve only base slots. This proves the assertion by extracting in each independent $z_j$. For fixed base the space of second slots is an affine plane and quotienting by this radial direction leaves precisely $D$.

Suppose the common restriction were independent of $D$. Evaluating at $v_i=V_i(u)$ would give a nonzero section $A$ of $\mathcal O_C(e)$ agreeing with it everywhere on the open cubic. Each representative gives divisibility by $u_i^{Tp}$, hence $A$ has at least that order at the three points of each coordinate divisor. At $u_2=0$ evaluate instead along the formal slices $v_2=0$, with $u_1=1$ and $v_1=0$. Their punctured branches are in the open cubic and the enhanced ideal forces at least $Tp+hN$ there. The three coordinate divisors are disjoint and reduced. Counting zeros on $C$ gives
$$
 3e\ \ge\ 9Tp+3hN .
$$
This is impossible since $h/p=(p-1)/(2p)>4/M$ and $T=MN$. Thus a nontrivial use of the very first elliptic displacement is forced. The [Lean check of the numerical contradiction](../../formal/SquareContact.lean) assumes the degree bound and this geometric count of zeros. This argument concerns the stated homogeneous representatives and their common restriction. It makes no uniqueness claim among arbitrary approaches to height inequalities.
