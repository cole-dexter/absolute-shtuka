# How many derivatives give independent conditions?

**Source.** In the [December 7 announcement](../RESEARCH.md#what-is-public) Alpöge explicitly associates the newer spectral argument with Stepanov's method. In his [earlier November note, page 3, timeline item 2](https://alpo.ge/remark.pdf#page=3), he describes an invariant derivative on a CM elliptic curve at an inert prime. The divisibility exponent for a period-normalized theta derivative has the shape $a/p+a/p^3+\cdots-O(\log a)$. The earlier note discusses using successive theta lifts to gain multiplicity. The December post leaves the details of the newer construction unspecified.

**Our derivation for review.** We can reproduce the local growth rate for integral formal functions and determine how the answer changes for sections of line bundles. At 5 the 29th derivative always has at least six factors of 5. Dividing by all six makes the change of local frame nonintegral. Five factors work. With that compatible normalization, derivatives of *all* orders at one point give precisely 25 independent conditions modulo 5. With the larger individual divisors the number is 30 for a fixed frame.

The distinction matters for a proposed definition. We get a canonical integral algebra of derivatives on the elliptic fiber, compatible with extension of scalars. It recovers the connected part of the kernel of multiplication by $p$ on reduction. We have no identification of the theta trivializations, global auxiliary sections or size estimates in the announced work. These are vertical derivatives along a smooth curve. A derivative along an arithmetic base is a separate problem.

**Further tests.** The [arithmetic line](ARITHMETIC-DIGITS.md) gives the same divided functions as leading terms. The [global sections](../heights/GLOBAL-SECTIONS.md) use integrality of values on the entire curve. We can also test [evaluation on the boundary of convergence](JET-RADIUS.md), [several centers at once](../heights/MULTICENTER.md) and [a paired derivative calculation](COUPLED-DERIVATIVES.md) inspired by the earlier work on Dirichlet GRH.

## Two exact normalizations

Let $E$ have good reduction over $\mathbf Z_p$, $p\ge5$, with integral invariant differential generating the cotangent line. Take the dual invariant derivation $D$, an integral parameter $z$ at zero with $Dz(0)=1$, and $R=\mathbf Z_p[[z]]$. Write $b=p$ in the ordinary case and $b=p^2$ in the supersingular case. This is the order of the first nonzero term of $[p](z)$ modulo $p$, by the height of the formal group. On $Y^2=X^3+576$ the cases are $p\equiv1,2\bmod3$, respectively. One can check the Hasse invariant, the coefficient of $X^{p-1}$ in $(X^3+576)^{(p-1)/2}$.

For $a\ge0$ put
$$
 V(a)=v_p(a!),\qquad S_b(a)=\sum_{j\ge1}\left\lfloor a/b^j\right\rfloor,
 \qquad A(a)=V(a)-S_b(a).
$$
Thus $A=0$ at ordinary primes. At supersingular primes $A(a)$ is the sum of the **odd** floors $\lfloor a/p\rfloor+\lfloor a/p^3\rfloor+\cdots$.

1. **One row.** The largest $c(a)$ such that $D^aR\subset p^{c(a)}R$ is zero for $a=0$ or ordinary reduction. Otherwise
   $$
   \boxed{c(a)=\left\lfloor\frac{pa-1}{p^2-1}\right\rfloor.} \tag{1}
   $$
   This differs from $a/p+a/p^3+\cdots$ by at most one. The minimizing germ may depend on $a$.
2. **A change of frame.** Among free systems of rows $D^a/p^{d(a)}$ acting integrally, with all orders starting at zero and integral transition matrices for every multiplication by a unit of $R$, the componentwise greatest choice is $d=A$. This applies to every initial interval of orders. It also respects composition and the product rule.
3. **All rows together.** On $s$ coefficients of a germ, evaluate the rows of orders $0,\ldots,s-1$ at zero. For either $d=c$ or $d=A$ the elementary divisor exponents over $\mathbf Z_p$ are the multiset
   $$
      \boxed{\{V(a)-d(a):0\le a<s\}.} \tag{2}
   $$
   For $A$ these exponents are already ordered. The rank modulo $p$ is $\min(s,b)$. For $c$ at a supersingular prime the rank eventually reaches $p^2+p$.

These statements concern the free row coordinates. Integrality of each normalized evaluation on actual germs is weaker than integrality of the transition matrix on the whole free module. We only optimize among diagonal rescalings of the prescribed derivatives.

## Proof of the individual divisor

Evaluation at zero suffices. With $F$ the integral formal group law,
$$
 D^a f(z)=\left.D_w^a f(F(z,w))\right|_{w=0}.
$$
Apply a divisibility at zero separately to each coefficient of $z$. This also justifies composing the resulting integral operators.

Let $\epsilon(t)$ be the formal exponential over $\mathbf Q_p$ with derivative 1 at zero. Then $D^a f(0)=a![t^a]f(\epsilon(t))$. Write $[p](z)=pz+\sum_{j\ge2} b_jz^j$. In $\epsilon(pt)=[p](\epsilon(t))$ the coefficient of $\epsilon_n=[t^n]\epsilon(t)$ after moving the linear term to the left is $p^n-p$. For $2\le n<b$, the right side is divisible by $p$ inductively since $p\mid b_j$ for $1<j<b$. At $n=b$ the right side is a unit since $b_b$ is. Hence
$$
 \epsilon_n\in\mathbf Z_p\quad(1\le n<b),\qquad v_p(\epsilon_b)=-1.
$$

In the ordinary case $D^p$ is a derivation modulo $p$ by Leibniz and a nonzero invariant one by evaluation on $z$. Thus $D^p\equiv uD$ for a unit $u$ and all positive powers reduce to unit multiples of powers with orders $1,\ldots,p-1$. Each such power of order $r$ pairs with $z^r$ to give $r!$.

For supersingular reduction write $q=p^2$, $L=q-1$. We have $D^p\equiv0\bmod p$. The integral operator $D^q/p^p$ is a derivation modulo $p$. Indeed for $0<i<q$ the valuation of the $i$-th cross term before division is at least
$$
 2-v_p(i)+\lfloor i/p\rfloor+\lfloor(q-i)/p\rfloor=p+1.
$$
Here $v_p\binom qi=2-v_p(i)$ since $\binom{q-1}{i-1}$ is a unit. Its value on $z$ at zero after division is a unit by $V(q)=p+1$ and the exponential calculation. Invariance therefore gives
$$
 D^q=p^p(uD+pY),\qquad u\in\mathbf Z_p^\times, \tag{3}
$$
where $Y$ is an integral invariant operator commuting with $D$. It has order $q$ with unit top coefficient on $z^q$ at zero.

Here is a reduction proving exactness at every order. Put $X=D^p/p$. Then $X^p=uD+pY$ and
$$
 D=u^{-1}(X^p-pY),\qquad X^q=p u^p X+p^2 Z
$$
with $Z$ integral and commuting with $X,Y$, by the binomial theorem. Also $X^L=X^{p-1}(X^p)^{p-1}\equiv u^{p-1}D^L/p^{p-1}\bmod p$, so $(X^L(z^L))(0)$ is a unit.

Give $X$ weight 1, $p$ weight $L$ and the integral remainders weight zero. Expand $D^a$ by the first identity. The unique least-weight term is $u^{-a}X^{pa}$. Replace every $X^q$ by the second identity until all exponents are below $q$. Choosing $p u^p X$ preserves weight, while the other term strictly increases it. Write $pa=kL+r$ with $1\le r\le L$. The unique least term is now a unit times $p^kX^r$. All other terms are divisible by $p^k$ and those with the same explicit power of $p$ have $X$-exponent greater than $r$. After division by $p^k$, test on the integral germ $X^{L-r}z^L$. The higher terms vanish modulo $p$ because $X^q\equiv0$, and the least term is a unit at zero. This proves (1).

## Why a frame forces the odd floors

Multiplying a germ by a unit $g$ changes the row of order $a$ by a triangular matrix with entry in column $i$ equal to
$$
 \binom ai p^{d(i)-d(a)}(D^{a-i}g)(0). \tag{4}
$$
For $a>i$ the minimum valuation of the derivative here, even over **units**, is $c(a-i)$. Add a constant to a minimizing germ if needed. For $p=5$, $a=29$, $i=25$, $g=1+z^4$, the binomial coefficient and $4!$ are units, while $c(29)=6$ and $c(25)=5$. The matrix entry has valuation $-1$.

By Legendre's formula, $A(a)\le c(a)$, with equality at every $a=p^j$. For supersingular primes this follows by summing the odd floors. Their sum is strictly less than $pa/(p^2-1)$ for $a>0$, and at a power of $p$ the sum of the omitted fractional parts is less than 1. Both $A$ and $S_b$ are superadditive. Consequently
$$
 A(i)+A(a-i)\le A(a)
 \le A(i)+A(a-i)+v_p\binom ai.
$$
The first inequality makes compositions integral. The second gives the integral product rule in the scaled rows and proves (4) is integral for $d=A$. The inverse frame change uses $g^{-1}$.

Conversely, split off one power $p^j$ from the base-$p$ expansion of $a$ without borrowing. The binomial coefficient is a unit by Lucas's theorem. Formula (4) forces $d(a)\le d(a-p^j)+c(p^j)$. Iterate, using $d(0)\le0$. The no-carry sum of the $A(p^j)$ is exactly $A(a)$. This proves maximality.

**Intrinsic meaning and scope.** Over $\mathbf Z[1/6]$ on our curve set $g_a=\prod_{p\ge5}p^{A_p(a)}$ and use $D^a/g_a$. Only primes at most $a$ occur. The construction is independent of the formal coordinate. Changing the invariant frame by a base unit acts by unit powers. A frame of a line bundle may vary along the fiber, which is why (4) is essential. Together the rows span a filtered algebra with the integral coproduct given by Leibniz. Standard changes of scalar ring preserve its formulas. Over a finite extension of $\mathbf Q_p$ with ramification index $e$, the minimal valuations at each order in uniformizer units are multiplied by $e$, by the same test germs and integral base change. The maximal compatible exponents are $eA(a)$ by the same digit argument. This works through intermediate fields on the base-changed good model. We have made no assertion about arbitrary bad models or a semilinear twist on an absolute base.

## A definition without choosing derivative rows

There is a second way to construct the compatible lattice. It uses only the pointed smooth formal curve and the integer $b$. At any finite order $N$ work modulo $z^{N+1}$. Inside the rational truncated power series take the **smallest** $\mathbf Z_p$-algebra containing the integral functions and closed under
$$
 f\longmapsto f^b/p\qquad\text{for functions vanishing at the section.}
$$
Call it $\mathcal P_b$. This definition makes no use of an invariant vector field. The answer and its dual under evaluation at zero are
$$
 \mathcal P_b=\bigoplus_{i=0}^N\mathbf Z_p\,\frac{z^i}{p^{S_b(i)}},
 \qquad
 \mathcal P_b^\vee=\sum_{i=0}^N\mathbf Z_p\,\frac{D^i}{p^{A(i)}}. \tag{5}
$$
In particular this constructs exactly the compatible rows, including their integral structure, from a rule on functions. The truncations commute. For $b=p$ this is the usual divided power lattice. For $b=p^2$ the lattice is strictly smaller starting in degree $p$.

**Proof for functions.** The displayed lattice is a ring by superadditivity of $S_b$. For $i>0$,
$$
 S_b(bi)-b S_b(i)=i-(b-1)S_b(i)\ge1
$$
by the base-$b$ digit sum. So the $b$th power of each positive-degree basis element belongs to $p\mathcal P_b$. The same holds for sums by Frobenius modulo $p$, since $b$ is a power of $p$. Conversely the elements $U_j=z^{b^j}/p^{S_b(b^j)}$ satisfy $U_0=z$, $pU_{j+1}=U_j^b$. Their products indexed by the digits of $i$ give the displayed basis. This proves minimality and independence of coordinate.

**Proof for derivatives.** The exponential $\epsilon(t)$ belongs to the same lattice in $t$. Use the coefficient recursion from $[p](\epsilon(t))=\epsilon(pt)$. For degree $n\ge2$, use the already constructed terms of degrees less than $n$. Each nonlinear term of degree $j<b$ in $[p]$ has coefficient divisible by $p$. Terms of degree $j\ge b$ have a factor $\epsilon^b$, divisible by $p$ in the lattice by the preceding argument. Dividing by $p^n-p$ therefore gives the coefficient of degree $n$ in the lattice as required.

Substitution by $\epsilon$ preserves the lattice by its generating rule. It is triangular with diagonal 1 and hence invertible. Applying the coefficient functional $p^{S_b(i)}[t^i]$ after this substitution gives $D^i/p^{A(i)}$ up to the unit $p^{V(i)}/i!$. This proves (5) and the elementary divisors (2) for $d=A$ by the diagonal inclusion of the integral functions. It also gives a converse. Requiring preservation at every finite order, $b$ is the **largest** power of $p$ for which the exponential preserves the lattice. A larger one would require its degree-$b$ coefficient to be integral.

**Where new differential directions live.** Write $I$ for the augmentation ideal of $\mathcal P_b$. At finite order $N\ge1$,
$$
 I/I^2=\mathbf Z_p\,\bar z\ \oplus\
   \bigoplus_{j\ge1,\ b^j\le N}\mathbf F_p\,\bar U_j .
$$
Every index with digit sum at least two gives a product. At a positive power $b^j$ every split into two positive indices has a carry and hence costs at least one $p$. The relation $pU_j=U_{j-1}^b$ shows that one suffices. Replacing $z$ by $uz+O(z^2)$ multiplies the class of $U_j$ by $u^{b^j}$. In particular, at each finite order the extra directions are torsion. This computation supplies no additional characteristic-zero tangent direction for an arithmetic Kodaira–Spencer map.

### A canonical comparison on this neighborhood

On the formal group at the identity, or at a mark after translation, take the pullback by multiplication by $p$. At a mark $T$ this means using $R\mapsto T+[p](R-T)$. The comparison
$$
 \mathcal L=p^{-1}[p]^*\colon I\longrightarrow I
$$
is integral. For every finite truncation its iterates converge $p$-adically to a projector onto the formal logarithm. More precisely, with $\ell=\epsilon^{-1}$,
$$
 \mathcal L\left(\frac{\ell^i}{p^{S_b(i)}}\right)
   =p^{i-1}\frac{\ell^i}{p^{S_b(i)}}\quad(i\ge1),\qquad
 \mathcal L^a f\equiv f'(0)\ell\pmod{p^a I}.
$$
Indeed $\ell$ is an integral change of variable in (5), and $\ell([p](z))=p\ell(z)$. This is a linear comparison on the augmentation ideal. Multiplication by $p$ on the curve is generally different from a lift of the degree-$p$ Frobenius.

There is an observable correction already on $I/I^2$. If $N\ge b$ then
$$
 \mathcal L(\bar z)=\bar z+(b_b\bmod p)\bar U_1,\qquad
 \mathcal L(\bar U_j)=0\quad(j\ge1,\ b^j\le N).
$$
Here $b_b$ is the coefficient of degree $b$ in $[p](z)$. Indeed $\mathcal L(I^2)\subset pI^2$. On $z$ the coefficient at $U_j$ is $p^{S_b(b^j)-1}b_{b^j}$, which vanishes in the torsion quotient for $j\ge2$. Substituting $[p](z)=p\mathcal L(z)$ into $U_j$ gives an element of $p^{b^j}I$ by iterating the defining rule of $\mathcal P_b$. Its linear coefficient is zero. This proves the second assertion and shows that the displayed action is already idempotent on $I/I^2$.

For the rescaled parameter in [the check](#reproduction), $\ell'(z)=(1+24z^3)^{-1/2}$. At $p=5$ we find $5[z^{25}]\ell=\binom{16}8(-6)^8/5\equiv4\bmod5$, so the projector sends $\bar z$ to $\bar z+4\bar U_1$. The correction is forced by the formal group, without assuming a theta function. The coefficient check uses the independent identity
$$
 p[z^b]\ell(z)\equiv b_b\equiv -p[t^b]\epsilon(t)\pmod p,
$$
from the exponential recursion and inversion in degree $b$. The integral comparison therefore recovers a logarithm already present in our model. It supplies no bound on how often that logarithm acquires extra factors across different primes.

## Simultaneous elementary divisors for the larger individual scalings

For $d=c$ ordinary reduction is already covered by (5). For supersingular reduction we must still prove (2), since the scalings can be larger and the exponents need not be ordered.

Identify an invariant operator with its functional at zero. Composition is convolution for $F$. Let $\delta_i(f)=[z^i]f(z)$. Integral operators of order at most $m$ form a free module on $\delta_0,\ldots,\delta_m$ by translation. Over $\mathbf F_p$ one has
$$
 \delta_i^p(f)=[z^{pi}] f([p](z)).
$$
Indeed, in the sum of $p$ formal variables, after setting all variables equal, the coefficients of total degree $pi$ group into cyclic orbits. Only the diagonal multi-index survives. Consequently the $p$th power of an integral invariant operator of order $m$ has order at most $\lfloor pm/b\rfloor$ modulo $p$. The convolution ring is commutative.

We construct monic polynomials $C_i(D)$ of degree $i$ with
$$
 B_i=C_i(D)/p^{V(i)}\text{ integral},\qquad
 C_i(D)/p^{d(i)}\in\sum_{h\le i}\mathbf Z_p D^h/p^{d(h)}
 \quad(d=c). \tag{6a}
$$
Since $B_i(z^i)(0)=i!/p^{V(i)}$ is a unit, the $B_i$ on monomials give an invertible triangular matrix. Monicity makes the second change of rows unit triangular. Thus (6a) proves (2).

For supersingular reduction start with
$$
 C_0=1,\qquad C_1=D,\qquad C_p=D^p,\qquad C_q=D^q-p^puD.
$$
The integrality of $B_p$ and $B_q$ follows from (3) and its proof. For indices with several base-$p$ digits use $C_i=\prod_\ell C_{p^\ell}^{i_\ell}$ where $i=\sum i_\ell p^\ell$. Legendre's formula makes $V$ additive in this product.

For $\ell\ge2$ set $t=p^\ell$ and $m=pt$. Modulo $p$, $B_t^p$ has order at most $t/p$. Express it in the basis of $B_h$ for $h\le t/p$ and lift the coefficients $\beta_h$ integrally. Then
$$
 B_m=\frac{B_t^p-\sum_{h\le t/p}\beta_h B_h}{p},\qquad
 C_m=C_t^p-\sum_{h\le t/p}\beta_h p^{pV(t)-V(h)} C_h . \tag{6b}
$$
These are consistent since $V(m)=pV(t)+1$. They give an integral $B_m$ and monic $C_m$. It remains to check the scaled coefficients.

With $\alpha=p/(p^2-1)$, the coefficient of $D^h$ in $C_i$ has valuation at least $\alpha(i-h)$. This holds in the initial polynomials and is preserved by products. In (6b),
$$
 pV(t)-V(h)\ge\frac{m-p-h}{p-1}\ge\alpha(m-h)
$$
since $m-h\ge p(p+1)$. This proves the coefficient estimate inductively. As $c(i)-c(h)\le\lceil\alpha(i-h)\rceil$, the second condition in (6a) follows.

### What survives after reduction

For $d=A$, the first $b$ rows span the full dual of $\mathbf F_p[[z]]/(z^b)$. By (2) no later row enlarges the span. This quotient is exactly the coordinate ring of the connected kernel of $[p]$ in the special fiber, since $[p](z)$ is a unit times $z^b$. Hence the image of our algebra in the reduced distributions is canonically the distribution algebra of $E[p]^0$. It is important to take the **image**. Reduction of the free lattice itself retains many more symbols.

For $d=c$ at supersingular primes, write $i=tq+s$, $s=pu+v$ with $0\le u,v<p$. For $i>0$, (1) and Legendre give
$$
 V(i)-c(i)=t+V(t)-\left\lfloor\frac{pt+pv+u-1}{q-1}\right\rfloor .
$$
At $t=0$ all $q$ entries including $i=0$ are zero. At $t=1$ exactly $p$ entries are zero since $pv+u$ runs from 0 through $q-1$. At $t\ge2$ the floor is strictly less than $t$, since $pt+q-2<t(q-1)$. This proves the asserted eventual rank $q+p$. The first extra direction at 5 occurs at order 29.

## An exact test on the fixed orbit

Return to the [quotient curve and evaluation system](../heights/RANK-DETERMINANT.md). Use $P=(-15/4,183/8)$ on $E$, $Q$ its image modulo $\{O,(0,\pm24)\}$, and $r_p$ the order of $\bar Q$. The isogeny is étale at $p\ge5$, so $b=b_p$ is unchanged. At $O,Q,\ldots,[m-1]Q$ evaluate all orders $0,\ldots,s-1$ in the frame-compatible normalization $A$. Use a complete linear system of degree greater than $ms$. Let $J_p(m,s)$ be the minimum valuation of the maximal minors and $\rho_p(m,s)$ the rank modulo $p$. Then
$$
 \boxed{\begin{aligned}
 J_p(m,s)&=m\sum_{i<s} S_{b_p}(i)+
       s^2\sum_{d=1}^{m-1}(m-d)v_p(B_d),\\
 \rho_p(m,s)&=\min(m,r_p)\min(s,b_p),
 \end{aligned}} \tag{7}
$$
where $B_d=\prod_{r_p\mid d}p^{1+k_p+v_p(d)}$ as in the evaluation calculation, unrelated to the operators $B_i$ in (6a).

**Proof.** First restrict sections to the sum of the $m$ sections each thickened to length $s$. The restriction is onto by positive degree of the residual line bundle and vanishing of $H^1$. Separating the thickened sections costs $s^2$ times each pairwise intersection length. In the restriction sequence for adding $sT$ to a preceding divisor, multiplication by the local equation of the preceding divisor on the $s$ coefficients at $T$ has triangular determinant equal to its value at $T$ to the power $s$. Each previous section occurs $s$ times in that equation. The [intersection lengths](../heights/RANK-DETERMINANT.md#all-determinantal-ideals) sum to the second term in (7). The normalized derivatives on each separated section add the determinant valuation in (2).

Modulo $p$, use a common frame in each residue disk. Points reducing to the same point give identical reduced operators by integrality and translation. At distinct reductions all jets through order $s-1$ can be prescribed independently by the same degree argument on the special fiber. Formula (2) now gives the second equality. Integral frame changes leave both answers invariant.

Write $\Delta^2 f(n)=f(n+1)-2f(n)+f(n-1)$, keeping $s$ fixed and using degree $>(n+1)s$. Set both values at $m=0$ to zero. We get
$$
 \Delta^2 J_p(n,s)=s^2 v_p(B_n),\qquad
 -\Delta^2\rho_p(n,s)=\mathbf1_{r_p=n}\min(s,b_p). \tag{8}
$$
At each $n$ we may choose $s=n$. Indeed $3r_p\le\#E(\mathbf F_p)\le(\sqrt p+1)^2<3p$ for $p\ge5$. So $p>n$ at a first contact, and the right hand factor there is $n$. In particular the **rank** calculation counts a prime once, while the **determinant** weights its entire depth. At $n=s=21$, the first contacts 163 and 181 give the same rank drop 21, with determinant second differences 441 and 882. Testing just the determinant obscures the distinction relevant to abc.

### The cost of the derivatives at all first contacts

Even allowing arbitrarily many orders, the single-point term is controlled uniformly by the [fixed-orbit bound on $C_n$](../orbits/FIXED-ORBIT.md#a-vanishing-error-at-every-rank). For $s\ge2$,
$$
 0\le
 \frac{\sum_{r_p=n} \log p\sum_{i<s} S_{b_p}(i)}{\binom s2}
 \le \sum_{r_p=n}\frac{\log p}{b_p-1}=C_n\ll_\varepsilon n^{-1+\varepsilon}.
$$
The quotient tends to $C_n$ for fixed $n$ as $s\to\infty$, by summing the floors. It is zero for $s\le n$. Thus this contribution is precisely on the scale of an already controlled error. Also it cancels identically in (8). The identity still leaves
$$
 E_n=\sum_{r_p=n}
 \left(\frac{\Delta^2 J_p(n,n)}{n^2}
       +\frac{\Delta^2\rho_p(n,n)}{n}\right)\log p
 \stackrel{?}{=}o(n^2).
$$
This is an exact restatement using the same sections on both sides. We would need a global estimate comparing the two measurements, especially at very large primes. Multiplying the number of consecutive derivatives alone leaves this gap unchanged.

## Reproduction

Run `python3 scripts/check_stepanov_jets.py`. The [check](../../scripts/check_stepanov_jets.py) uses integer derivatives on the isomorphic equation $y^2=x^3+9$ via $X=4x,Y=8y$. At $T=(0,3)$ put $z=x/6$ and take the invariant derivation $Dx=2y$, $Dy=3x^2$. Then $(Dz)^2=1+24z^3$ and $D^2z=36z^2$. Hence
$$
 D^2 z^j=j(j-1)z^{j-2}+12j(2j+1)z^{j+1}.
$$
This directly computes every monomial evaluation by recurrence, independently of the formal group proof. The diagonal $a!$ excludes any prime above $a$ from the gcd. The checks discard 2 and 3.

Through order 375 the computed common divisors agree with (1). The check optimizes (4) directly, verifies the pairing in (5) on all monomials and computes the indecomposable classes of the augmentation ideal. It also eliminates matrices over prime power rings to test (2) and computes the two collision lengths in (8) from the rational point. The displayed ranks are for the finite test sizes.

| Prime | Rows | Rank for $c$ | Rank for $A$ |
| --- | ---: | ---: | ---: |
| 5 | 155 | 30 | 25 |
| 7 | 66 | 7 | 7 |
| 11 | 247 | 132 | 121 |
| 17 | 310 | 290 | 289 |

[Seven Lean proofs](../../formal/StepanovJets.lean) check arithmetic used in the argument, including maximality from the digit and frame inequalities and both second differences. The formal group and geometric arguments remain on paper. In the local viewer open **Research notes → Repeated derivatives at 5** to compare all orders through 49.
