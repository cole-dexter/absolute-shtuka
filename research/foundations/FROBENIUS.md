# A commuting family of comparisons on the cubic cover

**Independent model.** The [symmetric differential](SYMMETRY.md) leads to an explicit arithmetic test. A map of degree seven on the parameter sphere scales that differential, respects the three labels, and reduces to Frobenius at a specified prime over 7. Over characteristic zero it brings six extra points to the boundary. We can describe the whole family of such maps and the information that fails to descend.

The established ingredients are elliptic curves with complex multiplication, finite quotients and Lattès maps. The proposed use of the family to test a reconstruction is ours. The public sources do not identify this curve, coefficient field or comparison with Alpöge's candidate. [Milnor, *On Lattès Maps*](https://arxiv.org/abs/math/0402147) · [Public record](../RESEARCH.md#what-is-public)

## A map one can compute directly

Write $\zeta=\zeta_3$, $K=\mathbf Q(\zeta)$ and $\beta=-2-3\zeta$. Then $\beta^2+\beta+7=0$. The ideal $\mathfrak q=(\beta)$ has norm seven, with $\zeta\equiv4\bmod\mathfrak q$. Put
$$
A=x^2-\beta x+\beta,\qquad B=A(1-x),\qquad
D=\beta x^2-\beta x+1,\qquad R=x A^3/D^3 .
$$
Expansion using the quadratic relation gives
$$
xA^3+(1-x)B^3=D^3,\qquad
(A+3xA')D-3xAD'=\beta B^2 .
$$
Hence $1-R=(1-x)B^3/D^3$ and $R'=\beta A^2 B^2/D^4$. The three quadratics have distinct roots, miss 0 and 1 and are pairwise coprime. For example $\operatorname{Res}(A,D)=(\beta-1)^2(2\beta+1)\ne0$, and $D(1-x)=D(x)$. The first identity excludes shared zeros of $A,B$. Thus $R$ has degree seven. It fixes $0,1,\infty$ and commutes with reflection and inversion, using $x^2A(1/x)=D(x)$. [Lean polynomial proofs](../../formal/FrobeniusSeven.lean) · [SageMath check](../../scripts/verify_frobenius.py)

On the elliptic curve $C_1:w^3=x(1-x)$, with origin at infinity, set
$$
(x,w)\longmapsto\left(R(x),w\,\frac{AB}{D^2}\right).
$$
The first identity puts the image on $C_1$. The map extends over the smooth projective curve by properness. The second identity gives
$$
\frac{dR}{(wAB/D^2)^2}=\beta\,\frac{dx}{w^2},
\qquad R^*\tau=\beta^6\tau,\qquad
\tau=\frac{(dx)^{\otimes6}}{x^4(1-x)^4}.
$$
Modulo $\mathfrak q$, we have $A=x^2$, $B=(1-x)^2$ and $D=1$. The two coordinates become $x^7$ and $w(x(1-x))^2=w^7$. This checks the entire map on the function field. The other prime over 7 corresponds to the conjugate formula.

**Why the three-puncture obstruction still applies.** In characteristic zero the zeros of $A,B,D$ go to $0,1,\infty$ respectively, each with multiplicity three. For $\Delta=[0]+[1]+[\infty]$ and their reduced sum $T$ of six points,
$$
R^*\Delta=\Delta+3T.
$$
There are two different maps from $\mathbf P^1-(\Delta\cup T)$ to $\mathbf P^1-\Delta$, namely inclusion and $R$. On this correspondence the pullback of the logarithmic line compares to the original line. At each extra point the pullback of a local log generator has a simple pole with residue three. Indeed the parameter at the target is a unit times the cube of a local equation for that point. This explains how the map escapes the [degree-one restriction on self-maps of the open line](../RESEARCH.md#a-global-comparison-we-can-recover-on-the-legendre-family).

## Which maps could preserve this tensor?

**Classification in characteristic zero.** Work over $\mathbf C$. Let $R$ be any nonconstant rational map with $R^*\tau=c\tau$ for some $c\ne0$. Write $g=R(1-R)/(x(1-x))$. Then $(R'^3/g^2)^2=c$, so $R'^3/g^2$ is constant. Choose $\alpha$ with $\alpha^3=R'^3/g^2$. For $a=\alpha g/R'$ one has $a^3=g$ and $R'/a^2=\alpha$. Thus $(R,aw)$ gives a lift to $C_1$ commuting with the deck transformation $\rho:(x,w)\mapsto(x,\zeta w)$.

In the presentation $Y^2=X^3+16$, $X=-4w$, $Y=4(1-2x)$, the deck transformation fixes the origin and acts by $\zeta$ on $dX/(2Y)$. The period lattice is stable under $\mathbf Z[\zeta]$ and is homothetic to it. Indeed its rational span has dimension one over $K$, and every fractional ideal of this norm-Euclidean ring is principal. By complex uniformization, a holomorphic self-map lifts to an affine map on the universal cover (its derivative is entire and doubly periodic). It follows that our lift is
$$
P\longmapsto [\alpha]P+P_0,\qquad
0\ne\alpha\in\mathbf Z[\zeta],\quad P_0\in\ker(1-\rho).
$$
The translation condition follows by commuting with $\rho$. Conversely every such map commutes with $\rho$ and descends to the quotient. The multiplier on $\tau$ is $\alpha^6$. Its degree on the quotient is $\alpha\bar\alpha$ by comparing the two compositions with the degree-three quotient.

The fixed points of $\rho$ are $O,(0,\pm4)$, one above each label. Thus fixing all three labels requires $P_0=O$ and $\alpha\equiv1\bmod(1-\zeta)$. Two lifts of the same map differ by a deck transformation, as follows by comparing their $w$ coordinates. This gives the exact ambiguity in the multiplier on the first differential.

The [archimedean mass](SYMMETRY.md#archimedean-mass-and-the-cubic-cover) gives a consistency check. Pullback multiplies the density by $|\alpha^6|^{1/3}=|\alpha|^2$. Integration over the sphere multiplies the mass by the covering degree, the same number. This equality alone gives no gain in an inequality.

## From one map to all good primes

**Model choice.** Work over $\mathcal O_K[1/6]$ with the good elliptic curve $C_1$ and its line of invariant differentials. For every nonzero integral ideal $\mathfrak a$ prime to 6 choose its unique generator $\pi_{\mathfrak a}\equiv1\bmod3$. The six units map bijectively to the six units modulo $(3)$, since no two distinct units differ by an element of $(3)$. Thus these generators multiply and conjugate equivariantly. For each ideal take the endomorphism $[\pi_{\mathfrak a}]$ and its map $R_{\mathfrak a}$ on the quotient. They commute, and composition corresponds to ideal multiplication. The degree-seven example is this construction for $(\beta)$, since its lift fixes the origin and has differential $\beta$.

For a prime $\mathfrak q$ with norm $q$ write $\pi=\pi_{\mathfrak q}$. The comparison on invariant differentials is multiplication by $\pi$ in the frame $dX/(2Y)$. It is invertible away from $\mathfrak q$ on the indicated base, has length one there, and has absolute value $\sqrt q$ at both complex embeddings. On the sixth tensor the scalar is $\pi^6$. These assertions follow from the frame and the norm, without identifying an arithmetic derivative of a section.

**Frobenius check.** At a split rational prime $p\ge5$, $q=p$. Good reduction preserves the degree of the isogeny, and its derivative vanishes modulo $\mathfrak q$. Thus it reduces to a purely inseparable isogeny of degree $p$. On the quotient the reduction still has degree $p$ and vanishing derivative, since the degree-three cover is separable. It is a Möbius transformation of $x^p$. It fixes the three distinct labels and hence is exactly $x^p$. Here the endomorphisms extend over the good model by the group law and $\rho$, and passage to the quotient commutes with reduction since 3 is a unit.

For inert $p\ge5$, $q=p^2$ and $\pi=-p$. Cubing is bijective in $\mathbf F_p$, so counting the points from $w^3=x(1-x)$ gives $p+1$ including infinity. The Frobenius polynomial on $C_1$ gives $\mathrm{Fr}_p^2=[-p]$, so the quotient map reduces to $x^{p^2}$. The norm classification also excludes degree $p$ for a tensor-preserving map at an inert prime. [Standard facts on isogenies and Frobenius, Silverman, Chapters III and V](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf)

**Relation to established work.** This gives a generalized $\Lambda$-structure on the parameter sphere over $\mathcal O_K[1/6]$ in the sense of Borger and de Smit, a commuting family of residue-field Frobenius lifts. Their CM Lattès scheme uses the quotient by the full unit group, as in (11.2.31). Here we first divide by the order-three subgroup to keep the three distinct labels. The remaining involution is $x\mapsto1-x$, so $x(1-x)$ is a coordinate on the full unit quotient. The commuting maps pass through both quotients. This existing theory provides a precise comparison for the proposal. [Borger and de Smit, introduction and §11](https://arxiv.org/pdf/1809.02295#page=26)

**Descent test.** At a split prime conjugation exchanges the two maps. A degree-$p$ map of the classified kind defined over $\mathbf Q$ would have conjugate lifts differing by a deck transformation, forcing $(\alpha)=(\bar\alpha)$. The two ideals above $p$ are distinct. The unordered pair descends as a correspondence. A single branch needs the prime choice. In an extension $F/K$ with residue degree $f$ at $w\mid\mathfrak q$, taking the $f$-fold iterate gives the residue-field Frobenius power. Iteration composes through intermediate fields. Its differential multiplier is $\pi^f$, of valuation $e_w f$ at $w$, and supported at every place above $\mathfrak q$. This comparison gives no intrinsic one-count modification at an individual place of $F$.

## Where the height cost enters

For a point of $K$ with contact depth $h\ge1$ at $\mathfrak q$, the new depth at the same label is $h+3$. To see this, lift the point to the cover over a local extension, normalizing $v(\pi)=1$. Translate the fixed point above the label to the origin. A formal parameter $t$ there has $v(t)=h/3$ by total ramification of the quotient, also on the good fiber. In $[\pi](t)$ the linear term has valuation $1+h/3$. The terms of degrees 2 through $q-1$ have coefficients divisible by $\pi$, and the first nonzero term modulo $\pi$ has degree $q$ by pure inseparability. Since $(q-1)h>3$, all other terms have higher valuation. Multiplying the resulting valuation by three gives the new depth. Over an extension with integral valuation and ramification index $e$, the same argument gives $h+3e$ when $(q-1)h>3e$. A noncontact at the chosen prime remains a noncontact by Frobenius reduction.

Other places can change even when the chosen prime stays away from the boundary. For $x=3/128$ the residue at $(\beta)$ is 5. Set $(U,V,W)=128^2(A(x),B(x),D(x))$. The new triple is
$$
3U^3+125V^3=128W^3 .
$$
Factoring the three ideals in $K$ gives pairwise disjoint support. The old contact depths are 2 above 3, 3 above 5 and 7 above 2. All nine new contacts have depth three. Each number in the table is the norm of one new prime ideal.

| Boundary | Norms of new contacts |
| --- | --- |
| $0$ | $127,\ 14109103$ |
| $1$ | $13,\ 19,\ 968311$ |
| $\infty$ | $67,\ 73,\ 103,\ 547$ |

These are exact computations for the [displayed map](../../scripts/verify_frobenius.py). The scalar comparison on the fixed elliptic differential uses only the ideal $(\beta)$. The support of the section also records its encounters with the six extra horizontal points. A global argument would have to control those encounters as the section varies. The construction supplies a test family over a specific quadratic base. The absolute base, a field-independent selection rule with the intended local modifications, and the independent global height inequality are still open.

## Recovering the two branches from the group law

**Independent check.** Start with the generic point $P=(-4w,4(1-2x))$ of $Y^2=X^3+16$ over the exact function field $K(x)[w]/(w^3-x(1-x))$. Take $\rho(X,Y)=(\zeta X,Y)$. The elliptic group law computes $-2P-3\rho(P)$ without using $A,B,D$. The resulting coordinates agree respectively with $-4wAB/D^2$ and $4(1-2R)$. Replacing $\rho$ by $\rho^2$ gives the conjugate of both formulas. Composing the two computations in either order agrees with $[7]P$ in both coordinates. These checks use the generic point, so they establish equality of rational maps on the whole function field. [SageMath reproduction](../../scripts/verify_frobenius.py)

Modulo $(\beta)$ the first branch is Frobenius on the cover and on the quotient. The other has $\bar\beta=-1$ in the residue field and has quotient function
$$
x\,\frac{(x^2+x-1)^3}{(1+x-x^2)^3}.
$$
This is a separable degree-seven map. Its lift is the Verschiebung, the factor composing with Frobenius to give $[7]$. At $(\bar\beta)$ the branches switch roles.

### Full Frobenius on the untwisted cover

The normalization $\pi\equiv1\bmod3$ identifies the exact Frobenius lift *upstairs* at every good split prime. On $Y^2=X^3+16$ the third division polynomial is $3X(X^3+64)$. All nine points of order dividing three are rational over $K$. Besides the origin they have coordinates
$$
(0,\pm4),\qquad (-4\zeta^i,\pm4(1+2\zeta)),\quad i=0,1,2.
$$
Their reductions remain distinct in residue characteristic at least five. At a split prime $\mathfrak q$ of norm $q=p$, reduction of $[\pi]$ is purely inseparable of degree $p$, hence factors as Frobenius followed by an automorphism fixing the origin. Frobenius fixes all nine points because their coordinates lie in the residue field. The congruence $\pi\equiv1\bmod3$ makes $[\pi]$ fix them as well. An origin-preserving automorphism of this short Weierstrass curve has the form $(X,Y)\mapsto(s^2X,s^3Y)$ with $s^6=1$. Fixing $(0,4)$ forces $s^3=1$, and fixing a point with $X=-4$ forces $s^2=1$. Thus the automorphism is the identity. The inert-prime calculation above already gives Frobenius over $\mathbf F_{p^2}$ on the full curve.

### A twist invisible on the parameter line

**Project derivation using cubic twists.** Take $C_m:m w^3=x(1-x)$ and a prime of residue cardinality $q$ with residue characteristic at least five and $m$ a unit. The map $(x,w)\mapsto(x,t w)$ with $t^3=m$ identifies this curve with $C_1$ over a cubic-root extension. It commutes with the deck group. Conjugating the CM endomorphism by this identification defines $[\pi]$ on $C_m$ and leaves its quotient map unchanged. Reducing the identification over the algebraic closure of the residue field gives
$$
[\pi]_{C_m}(x,w)=(x^q,t^{q-1} w^q)
                 =(x^q,\bar m^{(q-1)/3} w^q).
$$
Here $3\mid q-1$ because the residue field contains the three cube roots of unity. Consequently the branch on the cover differs from Frobenius by precisely the cubic residue character of $m$. Multiplying $[\pi]$ by the inverse deck unit recovers Frobenius on $C_m$ at that prime. The correction is determined in $\mu_3(K)$ by its reduction. It fixes $x$ and acts trivially on the sixth tensor of the differential. Choosing these corrections prime by prime and multiplying them defines a commuting family on ideals prime to $6$ and the divisor of $m$.

At $(\beta)$ the character is $\bar m^2\in\mathbf F_7$. The formula also follows directly from $w'=w(x(1-x))^2$. [Lean verification of the twist multiplier](../../formal/CubicLift.lean)

Counting affine solutions and the single point at infinity gives

| Residues of $m$ modulo 7 | Deck multiplier | $\#C_m(\mathbf F_7)$ | Frobenius trace |
| --- | ---: | ---: | ---: |
| $1,6$ | $1$ | $9$ | $-1$ |
| $2,5$ | $4$ | $12$ | $-4$ |
| $3,4$ | $2$ | $3$ | $5$ |

Thus identical maps on the parameter sphere and identical sixth-tensor multipliers occur with three different Frobenius traces on these covers. Distinguishing those twists requires data beyond that quotient and tensor. [Exact reduction and point counts](../../scripts/verify_frobenius.py)

A [marked section](POINTED.md) distinguishes the lift in this family and supplies a comparison of differential lines. The [iterated calculation](../orbits/ITERATES.md) measures the denominators at newly encountered primes. [Try the finite-field test](https://cole-dexter.github.io/absolute-shtuka/#research/frobenius?t=2)
