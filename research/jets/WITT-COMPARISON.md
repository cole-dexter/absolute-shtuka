# The mark as a fixed point of arithmetic jets

**Our proposal for review.** On the cubic $E:Y^2=X^3+576$ there is a larger group in which two natural lifts of a mark can be compared. One keeps the mark constant. The other moves it by Frobenius endomorphisms of the curve. The fixed locus gives exactly the [integral model defined by sections](../foundations/GRADED-MODEL.md). Subtracting the two lifts and using the logarithm gives all the contact digits in one additive Witt vector. This works locally even at an inert prime if we use its residue cardinality.

The larger space is a standard **arithmetic jet space**. The use of its two lifts and the tests below are our reconstruction. Neither the announcement nor the [statements archive](../RESEARCH.md#what-is-public) identifies that space. The [rigidity criterion](JET-RIGIDITY.md) explains when the second lift exists and why it is unique. We have a separate [rational calculation with several primes](JET-OPERATORS.md).

## Established inputs and conventions

Use the relative Witt vectors of [Borger, *The basic geometry of Witt vectors I*, §§1, 3 and 5](https://arxiv.org/pdf/0801.1691#page=20) and the [arithmetic jet spaces of part II, §§10–12 and 18](https://arxiv.org/pdf/1006.0092#page=41). The inputs are functoriality, preservation of products, smoothness in the smooth case and the description by étale coordinates on completion. The [order-one presentation](https://arxiv.org/pdf/1006.0092#page=42) is a dilatation. Arithmetic differential characters of elliptic curves are classical in Buium's theory. See [Buium and Simanca, §1.2 and §3.3](https://arxiv.org/pdf/0805.0256#page=22) for the order-two rational operator and their discussion of the CM variant.

Work first over $W$, the unramified completion at a prime over $p\ge5$ of $\mathcal O=\mathbf Z[\zeta_3,1/6]$, with residue field $k$ of size $b=p$ or $p^2$. For a smooth separated $X/W$ of finite type write $J_mX(A)=X(W_m^{(b)}(A))$. Our index starts at zero, so length is $m+1$. The Witt ghosts are
$$
  w_i(x)=\sum_{j=0}^i p^j x_j^{b^{i-j}},\qquad 0\le i\le m .
$$
Write $\rho,F:J_mX\to J_{m-1}X$ for truncation and Witt Frobenius. They drop the last and the first ghost, respectively. On the affine line the successive signed derivative coordinates $t_0=x_0,\ t_{j+1}=(t_j^b-F^*t_j)/p$ are another integral coordinate system. Indeed $F^*t_j\equiv t_j^b\bmod p$ and the coefficient of $x_{j+1}$ in $t_{j+1}$ is $(-1)^{j+1}$ by the triangular ghost formulas. Below, digits of the additive comparison always mean ordinary **Witt components** $x_i$.

## A characterization of the integral model

For every $m\ge1$, the [successive dilatations at all rational residue points](ARITHMETIC-MODIFICATION.md#the-local-operation) satisfy
$$
       X_m \simeq \operatorname{Eq}\big(\rho,F:J_mX\rightrightarrows J_{m-1}X\big).
       \tag{1}
$$
This is a scheme equalizer. Just equating consecutive ghost polynomials would introduce spurious $p$-torsion.

**Proof.** On affine space we impose $p t_{j+1}=t_j^b-t_j$ for each coordinate and $j<m$. These are exactly the successive blowup charts. They are flat, for example by eliminating the monic $b$-th powers successively from $t_0$ onward, leaving a free module over the final polynomial coordinate. After inverting $p$ the equalizer is the ordinary diagonal in the product of the ghost factors.

For an étale chart $U\to\mathbf A^r$, work along $p$. Over a ring killed by a power of $p$, the kernel of the zeroth Witt projection at finite length is nilpotent. Thus jets pull back along the initial point by formal étaleness. After imposing the affine-space equations, the two jets in $J_{m-1}U$ agree precisely when their initial points agree. These lie above the same point of affine space. On the special fiber the second initial point is the $b$-power Frobenius of the first. Equality selects the rational points of $U_k$ among the points above the rational affine centers. This is an open and closed selection there by separated étaleness and persists uniquely over nilpotent thickenings. In particular the equalizer is smooth along $p$. The same charts describe the iterated dilatations. After selecting the rational lifts at stage one the maps on the special affine components are isomorphisms, so all subsequent centers pull back.

For clarity, the identification is algebraic. On an affine chart, successive signed derivatives of each function exist on the modifications since $f^b-f$ vanishes at the rational centers. They define a jet with constant ghosts generically, so all the jet relations and the equalizer equation hold by flatness. Conversely, on the flat equalizer the derivative coordinates satisfy exactly the recursions needed to lift to every successive dilatation. For a set of ring generators $f$ the equations $f^b-f$ cut out the rational centers modulo $p$ since the quotient is a quotient of a product of copies of $k$. Apply this also to the newly adjoined derivatives at each stage. These maps are inverse by generic agreement. The affine restrictions cover since all ghosts on the equalizer have the same initial image. Uniqueness glues the maps.

**Several primes and descent.** For an ideal $\mathfrak n=\prod\mathfrak p^{m_{\mathfrak p}}$ of $\mathcal O$ take the relative jets with ghosts indexed by divisors, imposing $\rho_{\mathfrak p}=F_{\mathfrak p}$ into the jet at $\mathfrak n/\mathfrak p$ for every factor. Locally at one prime the other directions are products indexed by their ghosts by coprime composition. Their equations identify those copies. Formula (1) gives the remaining modification. This proves simultaneous compatibility, including truncations. For $X$ defined over $\mathbf Z[1/6]$, conjugation-stable levels descend by the same description of the centers, using the $b$-power fixed subscheme at $p$. At inert primes $b=p^2$ matters. We compare with ordinary $p$-jets [separately](JET-OPERATORS.md).

There is also a characterization without any jet coordinates. The inverse limit over all levels is **terminal over $X$ among flat schemes on which the appropriate residue-cardinality Frobenius is the identity on each special fiber**. The transition maps are affine and the limit is flat. Every function at a finite stage satisfies $f^b=f$ modulo $p$ after the next step there. Conversely the condition forces every map from such a scheme into $X$ to land modulo each prime in the rational center and then, inductively, in each subsequent center. Flatness gives uniqueness of the lifts. This recovers the [section model](../foundations/GRADED-MODEL.md) with no ambient algebraic closure. It uses the assigned residue sizes, which in this example can [also be read from the curve](ARITHMETIC-DIGITS.md). Passing to a new field with its own centers is a different operation governed by the [tower comparison](ARITHMETIC-MODIFICATION.md#the-local-operation).

## The first arithmetic Kodaira–Spencer comparison

In ghost coordinates $J_1X$ is the dilatation of $X\times X$ along the graph of $b$-power Frobenius in the special fiber. Local sections of its special fiber over $X_k$ are local lifts of this Frobenius modulo $p^2$ on the given model. In coordinates $\phi(x)=x^b-p t_1$. Differences of lifts, second minus first divided by $p$, are Frobenius derivations and the torsor has group $F_b^*T_{X_k}$. For $b=p$ this gives the [first arithmetic Kodaira–Spencer obstruction](../deformation/ARITHMETIC-KS.md) with that choice of sign. An inert lift for $b=p^2$ need not give one for $p$.

Take $X=E$ and use the [CM lift of this twist](FROBENIUS-SHIFT.md#which-frobenius) $\psi$ with multiplier $\alpha$ on $\eta=dX/(2Y)$, $v_p(\alpha)=1$. The graph of $\psi$ splits the torsor. Subtracting $\psi$ of the first factor from the second identifies $J_1 E$ algebraically with $E\times D$, where $D$ is the dilatation of $E$ at the reduced identity. The diagonal locus (1) is the pullback of $D\to E$ by $1-\psi$. Indeed its center is the reduced kernel of $1-F_b$, exactly $E(k)$, and dilatation commutes with this étale base change. Thus $E_1\to D$ is finite étale of degree $\#E(k)$. The two choices agree at a $W$-mark precisely when it belongs to $\ker(1-\psi)$, the prime-to-$p$ torsion lifts of $E(k)$. Here $\#E(k)$ is a unit. At split primes the rational order-three subgroup and Hasse's bound exclude order $p$, and at inert primes the order is $(p+1)^2$.

## A splitting through all orders

A hat denotes completion along $p$ on the **whole scheme**. In the frame $\eta$ we obtain an isomorphism of formal groups over $\operatorname{Spf} W$ in the sense of group objects in formal schemes
$$
   \widehat{J_m E}\ \simeq\ \widehat E\times\widehat{J_{m-1}\mathbf G_a},
   \qquad m\ge1.                                                   \tag{2}
$$
For ghosts $P_0,\ldots,P_m$, keep $P_0$ and form a Witt vector $w$ with $m$ ghosts
$$
   y_i=\ell_E(P_{i+1}-\psi P_i)/p,\qquad
   P_{i+1}=\psi P_i+\exp_E(p y_i).                                \tag{3}
$$
Here $\ell_E$ is the formal logarithm in the chosen differential. In particular a tuple of divided differences actually comes from **one integral vector**. Separate divisibility by $p$ would be insufficient to establish this.

**Proof.** Use $p$-complete flat affine test rings $A$ with an endomorphism $\sigma$ lifting $b$-power Frobenius and fixing $W$. Smooth affine charts of the two universal spaces have such lifts on completion by successive infinitesimal lifting. On these rings a scalar tuple is a ghost tuple exactly when
$$
            a_{i+1}\equiv\sigma a_i\bmod p^{i+1}.
$$
Indeed $x^b\equiv\sigma x\bmod p$ gains one power of $p$ with each further simultaneous $b$-th power by the binomial theorem. This proves the congruences term by term and then sufficiency by extracting one new Witt coordinate at a time. For scheme-valued ghosts use affine coordinates and injectivity on flat rings to impose the defining relations. This applies locally because the reductions of successive ghosts are related by Frobenius and therefore have the same topological image.

On the kernel of reduction the logarithm and exponential are integral inverse bijections with $pA$, preserving every level $p^j$, $j\ge1$. For example integration of the invariant differential gives denominators dividing the exponent, so $\ell_E(pu)/p$ is a restricted series congruent to $u$ modulo $p$ in a normalized parameter and has a restricted inverse. In either direction of (3), $P_{i+1}$ reduces to $\sigma P_i$. Put $\Delta_i=\ell_E(P_{i+1}-\sigma P_i)$. The group law, commutation with $\sigma$, and (3) give
$$
           \Delta_{i+1}=\alpha\Delta_i+p(y_{i+1}-\sigma y_i).
$$
Starting with $\Delta_0\in pA$ and using $p\mid\alpha$, the point congruences $\Delta_i\in p^{i+1}A$ are equivalent to the scalar ghost congruences for $y$. This proves existence and uniqueness in both directions. Applying the construction on the completed universal charts gives actual maps, independent of $\sigma$ by uniqueness and compatible on overlaps. Their compositions and group laws follow on these flat charts. This also defines (2) on rings with torsion without ever dividing there.

Truncation simply truncates $w$. For $m\ge2$ the shift $F$ sends $(P_0,w)$ to $(\psi P_0+\exp_E(p y_0),Fw)$. The orbit $P_i=\psi^i P_0$ is the zero section in the second factor. Applying $J_m\psi$ instead gives $(\psi P_0,\alpha w)$ with $\alpha$ acting by the structural scalar, whose ghosts are **all** $\alpha$. It commutes with the shift. On the equalizer this is the same-level endomorphism which [factors through one higher level](FROBENIUS-SHIFT.md#the-shifted-map).

## Reading a mark

For $A\in E(W)$ the initial point has a unique constant-ghost jet through every order. Use $\sigma=1$ in the criterion above. Its second coordinate in (2) has constant ghosts
$$
                 y=(1-\alpha)\ell_E(A)/p .                          \tag{4}
$$
Extend the logarithm to $E(W)$ by multiplying into the formal kernel and dividing by $\#E(k)$. The difference $A-\psi A$ is already in that kernel. If $v_p(y)=k_0<\infty$, the Witt components through index $k_0$ have valuations $k_0-i$. Indeed each previous term $p^j x_j^{b^{i-j}}$ in the $i$-th ghost has valuation $j+(k_0-j)b^{i-j}>k_0$ for $j<i\le k_0$. Therefore
$$
     \min_{0\le i<m} v_p(x_i)=\max(0,v_p(\ell_E(A))-m).
$$
For torsion all components vanish. The prefix statistic measures distance from the zero section. Divisibility in the abstract additive Witt group stays at depth $k_0$ for every length, since the constant ghosts $y/p^{k_0}$ are integral and the zeroth ghost is a unit.

For the fixed $P=(-15/4,183/8)$, at a first contact of $[n]P$ with $B=\{O,(0,\pm24)\}$, $p\nmid n$ and the reduction has a unique torsion lift in $B$. Thus $k_0=k_p$ is precisely the extra depth in [the fixed-orbit test](../orbits/FIXED-ORBIT.md). Here are the first two Witt components modulo $p$ in the explorer's frame.

| $p$ | first rank $n$ | first nonzero component of $P$ | $(x_0,x_1)$ for $[n]P$ |
|---:|---:|---:|---:|
|5|1|$x_0=4$|$(4,1)$|
|163|21|$x_0=102$|$(23,60)$|
|181|21|$x_1=150$|$(0,73)$|

The [Python check](../../scripts/check_witt_comparison.py) computes actual elliptic differences and tests 224 prefix depths as well as nonconstant jets. [Lean](../../formal/WittComparison.lean) covers the finite scalar congruences and precision arguments. The geometric identification and splitting are paper arguments for review. Try `#research/arithmetic-digits?jet=2` in the local explorer. The [multi-prime operator test](JET-OPERATORS.md) asks what survives if we insist on algebraic maps over the rationals.
