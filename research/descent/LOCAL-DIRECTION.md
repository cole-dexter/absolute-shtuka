# How Frobenius picks a local direction

**Project derivation, December 11, 2026.** We give a locally analytic answer to the [direction problem](../foundations/POINTED.md#a-first-order-obstruction-even-for-one-map) for our [trial connection](../foundations/ORBIFOLD.md). The elliptic logarithm, formal groups and analytic subgroup theorem are established mathematics. The choice of this connection and the tests below are our reconstruction. No public statement we found specifies such a choice for an absolute shtuka.

**An independent calculation.** The [finite sum and series test](../coefficients/HYPERGEOMETRIC.md) recover the first digit and all depth thresholds for the mark of $3/128$ using the quotient of the CM Frobenius, including at inert primes. This supplies a direct check of which displacement the comparison measures.

**The mechanism in one example.** The fraction $3/128$ is 5 modulo 49. Our degree-seven map sends that residue to 19. They agree modulo 7. That small mismatch is the first digit of a displacement, once we divide by the right scale. Iterate the same map. The images approach a special point, and the derivative tells us how much the map shrank the displacement. Dividing out that shrinkage recovers more and more of the original direction. At the prime 5 the same fraction lies close to 1. There we have to measure *relative* displacement, and a contact of depth three still costs exactly one prime in the integral test.

The surprising limit is global. We can find infinitely many rational fractions with the very same reading modulo 49 whose exact local directions are linearly independent over the algebraic numbers. No fixed finite list of constants at 7 with algebraic coefficients can express all of them.

**Follow-up.** We can recover this logarithm from [a Frobenius-fixed vector and a Hodge plane](../foundations/RECONSTRUCTION.md#the-fixed-lift), even without CM. See [the two deformation parameters](../deformation/NORMAL-FORM.md) for the distinction between motion of the curve and of the mark, and [the full tame calculation](LOG-LATTICES.md) for the integral defect.

## From a point to a tangent

Fix $p\ge5$ and work over finite extensions of $\mathbf Q_p$ in an algebraic closure. Let $u=t(1-t)$ with $t$ finite and different from 0 and 1. Choose $w^3=u$ and let $P=(t,w)$ on the elliptic curve $E:w^3=t(1-t)$ with origin over infinity. Use $\omega=dt/w^2=-6\,dX/(2Y)$ for $X=-4w,\ Y=4(1-2t)$.

The elliptic logarithm $\ell_\omega(P)$ is the formal primitive of $\omega$ vanishing at the origin, extended by
$$
 \ell_\omega(P)=M^{-1}\log_\omega([M]P)
$$
for any positive integer $M$ bringing $P$ into a sufficiently small formal subgroup. Such a multiple exists by compactness over any finite extension. The formal logarithm is additive by invariance of $\omega$. Passing to a common multiple proves independence, additivity and compatibility with extensions. Its kernel is exactly torsion since the logarithm is injective on a small subgroup. These are local analytic functions on points, never a claim of one nonconstant global rigid analytic function on a proper curve. [Formal group background, Silverman, Chapter IV](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf)

Our proposed tangent and its normalization are
$$
 \mathbf U_p(t)=U_p(t)\partial_t,\qquad
 U_p(t)=w^2\ell_\omega(P),\qquad \phi_p=\mathbf U_p/p .
$$
One can think of $\ell_\omega$ as measuring displacement in the invariant frame, and $w^2$ as converting back to the $t$ coordinate. Rescaling the invariant differential rescales the logarithm and the dual frame inversely. The factor $1/p$ is an extra normalization whose effect we test below.

* Replacing $w$ by $\zeta w$ multiplies $\ell_\omega$ by $\zeta$, since the deck rotation pulls back $\omega$ to $\zeta\omega$. The two factors cancel in $U_p$. Galois equivariance now places it in the very field containing $t$. Extending that field, including in towers with ramification, leaves its value unchanged.
* For a map $S$ with lift $(t,w)\mapsto (S(t),a(t)w)$ given by $[\alpha]$ and a torsion translation, $\ell_\omega$ changes by $\alpha$ and $S'=\alpha a^2$. Consequently
  $$
   U_p(S(t))=S'(t)\,U_p(t)
  $$
  wherever both parameters avoid the labels. This includes the [CM comparisons and relabelings](../foundations/FROBENIUS.md#which-maps-could-preserve-this-tensor). It avoids the rational-vector-field obstruction by using local analysis.

## Why the connection matters

The dual of the [rank-two connection](../foundations/ORBIFOLD.md#a-two-dimensional-trial-object) asks for a function $F$ on the cover with
$$
 dF=\omega,\qquad F([\pi]P)=\pi F(P).
$$
Here $\mathfrak q=(\pi)$ is any one chosen prime over $p$ of residue size $q$, and $[\pi]$ reduces to $q$-power Frobenius. In the coordinate $U=w^2 F$ the first equation becomes
$$
 \boxed{\displaystyle U'-\frac{2}{3}\frac{u'}u U=1.}
$$
This follows by differentiating $w^3=u$. Local homogeneous solutions are constant multiples of $w^2$ on a chosen sheet. [Lean check of this algebra](../../formal/Connection.lean)

**Uniqueness with the two equations.** In each geometric residue disk choose a residue point $B$ and $d\ge1$ with $B$ fixed by $q^d$-power Frobenius. There is a unique lift $T$ of $B$ fixed by $[\pi^d]$. Indeed the equation $[\pi^d-1]T=O$ has invertible differential, so Hensel lifting applies. The lift is torsion and independent of passing to multiples of $d$. For $P$ reducing to $B$, $[\pi^{nd}]P\to T$. In a formal coordinate at the origin, $[\pi]$ has linear term $\pi s$ and integral higher terms, so iterating contracts $P-T$ to zero. This works inside a finite extension containing the points.

Any locally analytic solution has $F(T)=0$ by covariance and has the same differential as $\ell_\omega$ near $T$. The functions agree on a small neighborhood by their power series. Iterating into that neighborhood and cancelling $\pi^{nd}$ gives $F(P)=\ell_\omega(P)$ throughout the disk. Thus one Frobenius comparison **together with** the chosen differential equation selects the local direction. The answer is intrinsic after changing the split prime **and** the embedding accordingly. At a fixed embedding the conjugate endomorphism need not reduce to Frobenius.

The uniqueness argument has a useful limitation. Once $dF=\omega$ is imposed, even covariance under multiplication by 5 suffices. The difference $F-\ell_\omega$ is locally constant on each compact $E(L)$ for a finite local extension $L$, so its image is finite. A nonzero value and all its multiples by powers of 5 cannot belong to that finite set. The special role of the Frobenius lift is contraction and effective recovery of digits.

**What covariance alone leaves free.** For a locally analytic covariant $F$ the quotient $F/\ell_\omega$ near $T$ tends to $(dF/\omega)(T)$. Its value at any nontorsion $P$ is unchanged by the contracting iterates, hence equals this slope. Torsion points eventually land on $T$ under those iterates since their orbit is finite, so $F$ vanishes there. One can therefore choose a slope on every Frobenius orbit of residue points. Even all the good ideal comparisons and a unit slope at the origin are insufficient. For example multiply $\ell_\omega$ by 2 on disks where the reduction has order divisible by 4, and by 1 elsewhere. Isogenies of degree prime to 6 preserve the 2-primary order. This is a locally analytic, deck-compatible alternative with the same slope at the origin. The connection removes precisely this freedom.

**Kodaira–Spencer test.** On the Legendre family $y^2=z(z-1)(z-t)$ the [relative Kodaira–Spencer calculation](../RESEARCH.md#a-global-comparison-we-can-recover-on-the-legendre-family) sends $dz/y$ in direction $\phi_p$ to
$$
 -\frac{U_p(t)}{2p\,u(t)}[z\,dz/y]\quad\bmod\langle dz/y\rangle .
$$
We are evaluating a genuine variation of the Legendre curve on a locally chosen parameter tangent. The auxiliary elliptic curve $E$ itself is fixed. Its unmarked twists become constant after adjoining the cube root. Neither calculation constructs a derivation on the number field or a Kodaira–Spencer class on a hypothetical arithmetic base.

## An integral test that sees every unramified contact

Write $H_t=t^*\Omega^1_{\mathbf P^1}(\log\{0,1,\infty\})$ for the lattice along the integral section over the local integers, using relative differentials. At a contact put $z=t,1-t,1/t$ according to the label and let $h=v_p(z)>0$. Write $J$ for the maximal ideal at a contact and the unit ideal elsewhere.

**Claim.** Over any finite *unramified* extension of $\mathbf Q_p$, $\phi_p$ maps $JH_t$ integrally to the local integers. At every contact it sends $p\,d\log z$ to $3\bmod p$, regardless of depth. At a noncontact it can vanish. Thus among nonnegative integral exponents of $p$ twisting $H_t$, the least one making this normalized functional integral is exactly the contact indicator.

**Interior proof and a first difference.** Enlarge the unramified field to contain $w$ and $K_{\mathfrak q}$, where $K=\mathbf Q(\zeta)$. This is possible because $u$ is a unit and $p\ne3$. Let $\sigma$ lift $q$-power Frobenius over $K_{\mathfrak q}$ there. Set
$$
 D_P=[\pi]P-\sigma P,\qquad
 \ell_\omega(D_P)=\pi\ell_\omega(P)-\sigma\ell_\omega(P).
$$
The point $D_P$ reduces to the origin. Hence its logarithm belongs to $p\mathcal O$. The right side has the valuation of $\ell_\omega(P)$ since $\sigma$ is an isometry and $v_p(\pi)=1$. Thus $U_p\in p\mathcal O$.

In fact, with $R=R_{\mathfrak q}$ the induced map on $t$, we have
$$
 v_p(R(t)-\sigma t)=v_p(U_p(t)),\qquad
 \frac{R(t)-\sigma t}{\pi}\equiv
 -\frac{p}{\pi}\,\sigma\!\left(\frac{U_p(t)}p\right)\pmod\pi .
$$
Indeed $t$ is étale at the interior reduction of $\sigma P$. Translating by $\sigma P$ identifies the difference in this coordinate with a unit times a formal parameter for $D_P$. Its linear term in the logarithm is $(\sigma w)^2\ell_\omega(D_P)$ since $dt=w^2\omega$. Higher terms vanish modulo $p^2$ on the unramified formal subgroup. The term involving $\pi\ell_\omega(P)$ vanishes there too. This proves the sign and also treats zero by $v_p(0)=+\infty$.

**Boundary proof.** Upstairs $P$ reduces to a torsion branch point $Q$. In a parameter $s$ centered there write $z=s^3b(s)$ and $\omega=f(s)ds$ with $b,f$ integral units. At infinity $(w/t)^3=z^2-z$ gives this chart. Translate by $Q$ and integrate. Since $v_p(s)=h/3>1/(p-1)$, the term $s^n/n$ of degree $n>1$ has valuation strictly larger than $v_p(s)$, using $v_p(n)\le(n-1)/(p-1)$. Hence $\ell_\omega(P)/s$ reduces to $f(0)$ in the residue field upstairs. We obtain
$$
 d\log z(\mathbf U_p)=
 \left(\frac3s+\frac{b'}b\right)\frac{\ell_\omega(P)}{f(s)}
 \equiv 3 .
$$
The expression descends to the original unramified field, so this congruence there is modulo $p$. In particular depth three, invisible in the [level-three coarse pairing](../foundations/ORBIFOLD.md#which-contacts-does-a-root-stack-detect), is visible here. The pairing and this local functional answer different questions.

## Recovering all digits from a rational map

Use $\beta=-2-3\zeta$ at the prime above 7 with $\zeta\equiv4\bmod7$, so $\beta^2+\beta+7=0$ and $\beta\equiv42\bmod49$. Our map is
$$
 A=t^2-\beta t+\beta,\qquad D=\beta t^2-\beta t+1,\qquad
 R(t)=t A^3/D^3.
$$
On an interior residue disk over $\mathbf Q_7$, $D$ and $a=A(t)A(1-t)/D^2$ are units. Hence $R'=\beta a^2$ has valuation one. The map reduces to $t^7$, and $R(t)-t$ has unit derivative. Its unique fixed point $t_*$ in each disk is given by
$$
 t(A^3-D^3)=3(\beta-1)t(t-1)(t+1)(t-2)(2t-1)(t^2-t+1).
$$

| $t\bmod7$ | $t_*$ | $t_*\bmod49$ | $\delta$ at the smallest positive representative |
| --- | --- | ---: | ---: |
| 2 | $2$ | 2 | 0 |
| 3 | $-\zeta$ | 31 | 3 |
| 4 | $1/2$ | 25 | 4 |
| 5 | $1+\zeta$ | 19 | 5 |
| 6 | $-1$ | 48 | 1 |

Here $\delta=(R(t)-t)/\beta\bmod7$. Since $-7/\beta=1+\beta$ and $\sigma$ fixes $\mathbf Q_7$, the interior formula gives $\delta=U_7/7\bmod7$. For $t=b+7j$ the reading is $\delta(b)+j\bmod7$, as $R(b+7j)\equiv R(b)\bmod49$. A zero digit gives one congruence. **Exact** vanishing of $U_7$ is equivalent to $R(t)=t$ by the valuation equality. Combining this with the contact calculation shows that the only rational parameters away from the labels lifting to torsion on $E$ are $-1,1/2,2$.

**Iteration formula.** For $t\in\mathbf Q_7$ in one of the five disks put $t_n=R^{\circ n}(t)$ and $d_n=(R^{\circ n})'(t)$, including $d_0=1$. Then
$$
 \boxed{\displaystyle \frac{U_7(t)}7\equiv
 \frac{t_n-t_*}{7d_n}\pmod{7^{n+1}}.}
$$
Thus the comparison, its derivative and a periodic center suffice to calculate every digit.

To see this, $v_7(d_n)=n$. The map sends a difference of valuation $h\ge1$ in the disk to one of valuation at least $h+1$ by integral Taylor expansion and divisibility of its derivative. Hence $h_n=v_7(t_n-t_*)\ge n+1$. Choose the same local sheet for $t_n$ and $t_*$. The lift over $t_*$ is torsion, so integrating $dt/w^2$ from there and multiplying by $w(t_n)^2$ gives
$$
 U_7(t_n)=t_n-t_*+O(7^{2h_n}).
$$
Indeed the sheet has unit $w$ and integral power series coefficients. For $i\ge2$, $i h_n-v_7(i)\ge2h_n$ even after integration. Transport gives $U_7(t_n)=d_n U_7(t)$. Dividing the error by $7d_n$ leaves valuation at least $n+1$. The exact center itself gives zero.

| Rational $t$ | $t\bmod49$ | $R(t)\bmod49$ | $U_7/7\bmod7$ | $U_7/7\bmod49$ | $U_7/7\bmod 7^5$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| $3/128$ | 5 | 19 | 5 | 40 | 2392 |
| $1/9$ | 11 | 25 | 5 | 19 | 754 |

These digits also [classify local division by powers of seven](../deformation/MARKED-EXTENSION.md#what-the-digits-classify-at-the-same-prime). The first row has Legendre scalar $-5/(2\cdot1)=1\bmod7$. [Exact modular iteration](../../scripts/check_frobenius_jet.py) and [PARI/GP on rational twists](../../scripts/verify_logarithm.gp) take different paths to the last column. The viewer’s **First differences** table uses just the first step. The two fractions have different first digits as parameters and equal first digits as normalized tangents.

## The first ramification failure

The value of $\phi_p$ on an old section extends through every field tower. Integrality on *new* sections over ramified fields needs a separate test. For a local extension of ramification index $e$ use $v(p)=e$ and $v(\varpi)=1$. The [target in the height problem](../deformation/KS-HEIGHT.md) is the codifferent, with exponent $-(e-1)$ in the tame case. A reduced contact gives the source generator $\varpi\,d\log z$. Thus integrality into this target is equivalent to $v(d\log z(\mathbf U_p))\ge0$ at a tame contact.

For $e\le(p-1)/3$ every such contact passes. Indeed $v_p(s)\ge1/(3e)\ge1/(p-1)$ in the boundary proof, so the series for $\ell_\omega(P)/s$ is integral, even at equality. For $p\equiv1\bmod3$ this bound on $e$ is sharp.

Take $e=(p+2)/3$, $t=\sqrt[e]{p}$, in the completion of $\mathbf Q(t)$ at $p$. This is tame, totally ramified by Eisenstein, with $v(t)=1$ and $v(w^3)=1$. Near zero the equation $1-2t=\sqrt{1-4w^3}$ gives the convergent expansion
$$
 d\log t(\mathbf U_p)=(1-t)\frac{\ell_\omega(P)}w,\qquad
 \frac{\ell_\omega(P)}w=3\sum_{n\ge0}\binom{2n}n\frac{w^{3n}}{3n+1}.
$$
This follows by integrating $3\,dw/(1-2t)$ at the torsion branch. The formal logarithm series on the open unit disk agrees with the additive logarithm by taking a sufficiently divisible multiple into the small subgroup. The term at $n_0=(p-1)/3$ has valuation $n_0-e=-1$ since $2n_0<p$. It is the unique negative term. If $j=v_p(3n+1)=1$ and $n\ne n_0$, then $n\ge e$. For $j\ge2$, $n\ge(p^j-1)/3\ge je$ by induction from $p\ge7$. Hence $\phi_p$ sends the reduced generator to valuation $-e$, **one below** the codifferent.

At $p=7$ this is $t=\sqrt[3]7$. The offending term is $18w^6/7$. The output has valuation $-3$ and the target permits $-2$. This failure already occurs for tame ramification. The bound proved here concerns the contact test only.

## Why exact values cannot give a global algebraic direction

**Established input.** Fix an embedding of $\overline{\mathbf Q}$ into $\mathbf C_p$. We use the [p-adic analytic subgroup theorem, Fuchs–Pham, Theorem 2.2](https://arxiv.org/pdf/1502.00768#page=2). If the nonzero logarithm of an algebraic point in the logarithm domain of a commutative algebraic group lies in a proper nonzero Lie subspace defined over $\overline{\mathbf Q}$, there is a positive-dimensional algebraic subgroup containing the point with Lie algebra in that subspace. Our elliptic points live over finite local extensions, so compactness gives the required domain.

For an algebraic parameter with nontorsion lift, $\ell_\omega(P)$ is transcendental. Otherwise apply the theorem to $(\ell_\omega(P),P)$ in $\mathbf G_a\times E$ and the diagonal line in the frame given by $\omega$. A one-dimensional connected subgroup with both projections nonconstant would project isogenously to $E$ and admit a nonconstant homomorphism to $\mathbf G_a$, impossible for a proper curve. See also [Fuchs–Pham, Theorem 2.3](https://arxiv.org/pdf/1412.1248#page=3). The tangent coefficient $U_p/p$ and its Legendre evaluation differ from this logarithm by nonzero algebraic factors. Consequently **one exact nonzero local component** already excludes a single algebraic scalar with those components in algebraic frames.

### Even finitely many fixed periods do not suffice

At 7, fix the entire congruence $t\equiv5\bmod49$. Every such fraction has the same $\delta=5$. Nevertheless the $\overline{\mathbf Q}$-span of their $U_7(t)/7$ has infinite dimension.

1. Choose $t_i=1/c_i$ with $c_i>1$, $c_i\equiv10\bmod49$. At each step choose a rational prime $l_i>7$ absent from the support of all previous $u(t_j)$ and impose $c_i\equiv l_i\bmod l_i^2$. The Chinese remainder theorem gives the integers. Now $u(t_i)=(c_i-1)/c_i^2$ has valuation $-2$ over $l_i$. As these primes are unramified in $K$, looking at the last new prime in any finite relation shows the cube classes are independent in $K^\times/K^{\times3}$.
2. Each $P_i=(t_i,w_i)$ is nontorsion by its first digit. Since $K$ contains $\mu_3$, Kummer theory gives automorphisms over $K$ changing just one chosen $w_i$ by $\zeta$ in any finite tuple. All geometric endomorphisms of $E$ are in $\mathbf Z[\zeta]$ and defined over $K$. Apply this automorphism to a proposed endomorphism relation up to torsion and subtract. It would make $[\alpha_i(\zeta-1)]P_i$ torsion, forcing every coefficient $\alpha_i=0$ since nonzero endomorphisms have finite kernel.
3. A nontrivial algebraic linear relation on the logarithms of $n$ points would put the tuple in a proper algebraic subgroup of $E^n$ by the analytic subgroup theorem. Multiply to kill the component group. If the identity component has dimension $d<n$, project onto $d$ coordinates of full differential rank. This projection is an isogeny onto $E^d$. Inverting it up to a nonzero integer and projecting to one omitted coordinate produces a nontrivial endomorphism relation, a contradiction.

Multiplying individual logarithms by $w_i^2/7$, or by the further Legendre factors, preserves independence. The same argument for the two illustrated fractions uses cube classes $6$ and $9$, independent at 2 and 3 over $K$ by their valuation vectors modulo three. Their normalized tangents have transcendental ratio even though their first digits coincide.

This rules out writing all these values as combinations of a fixed finite list of $p$-adic constants with algebraic coefficients. It allows periods varying with the point, logarithms of extensions and theories retaining only congruences. In particular it does not rule out a finite-rank *variable* geometric object such as the logarithm sheaf itself.

## Does keeping just the first digits help with heights?

For $3/128$ the [reduced global lattice](../deformation/KS-HEIGHT.md) has generator $\lambda=(30/128)\,dt/u$ of real norm $15/64$. At 5 use $z=1-t$ of depth three, so $\lambda(\phi_5)\equiv-(6/128)\cdot3/t\equiv4\bmod5$. At 7 the table gives $\lambda(\phi_7)\equiv(30/128)\cdot5/u\equiv5\bmod7$. Any integral functional matching just these residues sends $\lambda$ to an integer
$$
 k\equiv19\bmod35,\qquad |k|\ge16 .
$$
The nearest choice is $-16$, of operator norm $1024/15$. This is a lower bound for the stated normalization and these two congruences. Any finite set of local residues fits some integer by the Chinese remainder theorem, with no uniform smallness guarantee.

There is also an exact difficulty with asking for infinitely many nonzero readings. On the twist
$$
 E_6:Y^2=X^3+576,\qquad P_6=(-15/4,183/8),\qquad \eta=dX/(2Y)
$$
we have $u(3/128)=6(5/32)^3$. Scaling to $E$ by $(X,Y)\mapsto(X/c^2,Y/c^3)$, $c^3=6$, gives $U_p=-6\cdot6(5/32)^2\ell_\eta(P_6)$ and
$$
 \lambda(\phi_p)=-9\,\ell_\eta(P_6)/p.
$$
For $p\ge7$ let $N_p=\#E_6(\mathbf F_p)$. It is divisible by three by the point $(0,24)$ of order three and less than $2p$ by Hasse. Thus $p\nmid N_p$. Now $[N_p]P_6$ is in the formal subgroup, where the logarithm and the parameter $-X/Y$ have the same valuation. It follows that
$$
 \lambda(\phi_p)\not\equiv0\bmod p
 \quad\Longleftrightarrow\quad [N_p]P_6\not\equiv O\bmod p^2.
$$
These are exactly elliptic non-Wieferich primes for this point in that range. The [follow-up search](../orbits/DIVISION-DEPTH.md) finds the exceptional vanishing at 181 and verifies its effect on three different label contacts. Silverman's conditional infinitude result for $j=0$ assumes rational abc, so using it to prove abc would be circular. [Kühn–Müller, Theorem 1.9](https://arxiv.org/pdf/1210.6543#page=2)

**What remains.** The family is integral on the reduced lattice over unramified completions away from 2 and 3. This does not imply primitivity at almost every place. Exact values are not diagonal algebraic scalars, and first residues alone offer no archimedean estimate. A useful next test is to retain the [full marked extension](../foundations/ORBIFOLD.md#a-known-object-behind-the-third-direction) and seek a comparison on it whose integral cost at ramified places and real norm can both be bounded independently of the desired inequality. We have no such bound.
