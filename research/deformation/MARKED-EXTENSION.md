# What the extra coordinate remembers

**An independent model.** Take the triple $3+125=128$. At the prime 7, Frobenius fixes **every** point of order three on our elliptic curve. Yet it moves **every** way of dividing the marked point by three. To see that motion we have to keep the mark as well as the curve. The calculation below predicts exactly when it disappears in any tower of local fields.

The starting objects are standard pointed elliptic curves, 1-motives, relative homology and Kummer extensions. We derive consequences of choosing this particular mark and these comparisons. This gives a field-independent object on the open line. Its relation to a proposed absolute shtuka is conjectural.

## A model over the field of the fraction

Over a characteristic-zero field $F$ take $t\ne0,1,\infty$, $u=t(1-t)$. Use the [pointed twist](../foundations/POINTED.md)
$$
 E_t:\quad u v^3=z(1-z),\qquad P_t=(t,1),\qquad \omega_t=dz/v^2
$$
with origin $O$ over infinity. This is a different family from the Legendre curves whose Hodge line we measure. The substitutions $X=-4uv,\ Y=4u(1-2z)$ give $Y^2=X^3+16u^2$ and $\omega_t=-6u\,dX/(2Y)$. Choosing $w^3=u$ identifies the curve with $E$ by $(z,v)\mapsto(z,wv)$. The fixed differential pulls back to $\omega_t/w^2$. Thus the [local tangent coefficient](../descent/LOCAL-DIRECTION.md) has a formula entirely on the twist,
$$
 U_p(t)=\ell_{\omega_t}(P_t).
$$

Package this mark into the 1-motive $M_t=[\mathbf Z\xrightarrow{1\mapsto P_t}E_t]$. This notation just remembers all integer multiples of one specified point. It works over the original field without choosing $w$. Each origin-preserving pointed comparison induces a map of these objects, identity on $\mathbf Z$ and the given isogeny on the curve. They compose by the pointed formula and commute with extension to every intermediate field. Their effect on the chosen differential is $R'(t)$, so functoriality of the logarithm recovers our transport law. Relabelings moving the origin require separate treatment. The choice of a split-prime branch still needs its field of definition.

**Three coordinates in topology.** Over the complex numbers the long exact sequence for a pair gives
$$
 0\longrightarrow H_1(E_t,\mathbf Z)\longrightarrow
 H_1(E_t,\{O,P_t\},\mathbf Z)\longrightarrow
 \mathbf Z[P_t-O]\longrightarrow0 .
$$
A path from $O$ to $P_t$ lifts the last generator. Changing that path adds a closed cycle. There are two independent closed cycles and one extra path. Integration of $\omega_t$ along it determines an elliptic logarithm modulo the two periods. This explains the rank count in elementary terms. [The corresponding de Rham extension calculation](../foundations/ORBIFOLD.md#a-known-object-behind-the-third-direction)

## Three coordinates in arithmetic

For $n\ge2$ the division realization has a concrete formula over $\overline F$,
$$
 M_t[n]=\{(Q,m)\in E_t(\overline F)\times\mathbf Z:[n]Q=[m]P_t\}
           /\langle(P_t,n)\rangle .
$$
Send $(Q,m)$ to $m\bmod n$. This gives an exact sequence of Galois modules
$$
 0\longrightarrow E_t[n]\longrightarrow M_t[n]
 \longrightarrow \mathbf Z/n\longrightarrow0 .
$$
In the kernel we can make $m=0$ uniquely by subtracting a multiple of $(P_t,n)$. Surjectivity follows from divisibility over the algebraic closure. A lift of 1 has a unique representative $(Q,1)$, and is killed by $n$. It splits the sequence as modules without the Galois action. A **Galois-equivariant** splitting is equivalent to $P_t\in n E_t(F)$. The extra column of the Galois matrix records $\gamma Q-Q\in E_t[n]$. Changing the chosen division point by $T$ changes that column by $\gamma T-T$.

Restriction to a larger field restricts the action on the very same sequence. For $n\mid nr$ the transition sends $(Q,m)$ to $([r]Q,m)$ and these transitions compose. Pointed isogenies act on $Q$ and fix $m$. This separates functoriality of an extension from the existence of a preferred splitting.

### Exact tower law at 7

For $t=3/128$ we have $u=6(5/32)^3$. Scaling the coordinates by the inverse square and cube of $5/32$ gives the rational model
$$
 E_6:Y^2=X^3+576,\qquad P_6=(-15/4,183/8).
$$
Write $L/\mathbf Q_7$ for any finite extension of residue degree $f$. Then for every $m\ge1$,
$$
 \boxed{\quad P_6\in 3^m E_6(L)\quad\Longleftrightarrow\quad 3^m\mid f .\quad}
$$
Thus the division extension at level $3^m$ splits precisely under this condition. No amount of total ramification alone helps.

**First step by hand.** Modulo 7 the curve is $Y^2=X^3+2$ and the point is $(5,1)$. There are nine points. Besides the origin they have $X=0$ or $X^3=-1$, so all are killed by 3 by the division polynomial $3X(X^3+64)$. No rational third of $(5,1)$ exists over the residue field.

In the notation of the [degree-seven comparison](../foundations/FROBENIUS.md), $\zeta=4$ in this residue field and $7$-power Frobenius is $[\beta]$ with $\beta=-2-3\zeta=1+3\zeta^2$. This description applies here since $6^2=1\bmod7$ and the reduced short Weierstrass equation is the same as the untwisted one. For any third $Q$ of the mark,
$$
 \mathrm{Frob}_7(Q)-Q=[3\zeta^2]Q=[\zeta^2]\,(5,1)=(3,1).
$$
In a basis of $E_6[3]$ beginning with this shift, followed by $(Q,1)$ for the third basis vector of $M_t[3]$, arithmetic Frobenius acts by
$$
 \begin{pmatrix}1&0&1\\0&1&0\\0&0&1\end{pmatrix}.
$$
Its square still moves the lift, its cube fixes it. The two-dimensional torsion matrix alone was the identity.

**Every level.** Each geometric solution of $[3^m]Q=\bar P_6$ has exact order $3^{m+1}$. In the Eisenstein ring localized at the prime above 3,
$$
 \beta^f-1=3^{1+v_3(f)}\cdot\text{unit}.
$$
Indeed raising $1+3^j b$ with $j\ge1$ and $b$ a unit to an exponent prime to 3 preserves the exact power of 3 in the difference from 1. Cubing increases it by one by binomial expansion. Here the stated powers are powers of the rational integer 3, even though 3 ramifies in this ring. A local unit acts invertibly on the $3$-power torsion, by taking its inverse modulo $3^{m+1}$. Hence $[\beta^f]Q=Q$ exactly when $3^m\mid f$. The inverse image of the integral mark under multiplication by $3^m$ on the good elliptic scheme at 7 is finite étale. Hensel lifting identifies its residue solutions with solutions over the local integers. This proves the assertion for ramified and unramified extensions alike. Through intermediate fields one simply multiplies residue degrees.

There are $3^{2m}$ division points with orbit length $3^m$, hence $3^m$ orbits. [SageMath](../../scripts/verify_frobenius.py) checks the common nonzero shift for all nine thirds and the exact degree for all 81 ninths.

## What the digits classify at the same prime

The previous calculation divides by **three** at 7. Division by **seven** at 7 sees a different part of the same marked object. In fact for $p\ge5$ and $t\in\mathbf Q_p$ with interior reduction, the map
$$
 E_t(\mathbf Q_p)/p^r E_t(\mathbf Q_p)
 \ \xrightarrow{\ \ell_{\omega_t}/p\ }\ \mathbf Z/p^r
$$
is an isomorphism for every $r\ge1$. Thus $U_p(t)/p\bmod p^r$ gives the Kummer class of the marked point in a specified coordinate on the group of local points modulo multiples. The coordinate depends on $\omega_t$. This uses the Kummer injection into Galois cohomology, which sends a point to the cocycle of its division points. The formula does not give a basis of the full cohomology group.

**Proof.** The short model above has good reduction and $\omega_t$ is a unit invariant form. The reduced curve has a rational point of order three at $(0,4u)$. For $p\ge7$ its order as a group is divisible by three and less than $2p$ by Hasse, hence prime to $p$. At 5 cubing is bijective and there are six points. Reduction thus contributes nothing modulo $p^r$. On the formal subgroup the logarithm identifies the group with $p\mathbf Z_p$ by its unit linear term and convergent inverse. The whole logarithm has the same image since the index of this subgroup is prime to $p$. Dividing by $p$ gives the asserted isomorphism.

The [iteration formula](../descent/LOCAL-DIRECTION.md#recovering-all-digits-from-a-rational-map) at 7 now has an arithmetic interpretation. It computes successive division classes of the marked point. For $3/128$ the first value is 5, so the mark has no seventh over $\mathbf Q_7$. This gives an independent reason for dividing the local tangent by $p$. The isomorphism proved here assumes the base field $\mathbf Q_p$ and interior reduction.

The [test on the full integer orbit](../orbits/DIVISION-DEPTH.md) uses both kinds of information together. The first time a prime occurs is determined by the order of the mark modulo the branch subgroup. Its extra depth measures local divisibility by the residue characteristic.

## The archimedean test

Could we simply choose compatible complex logarithms as actual numbers? Even measurability creates an obstruction. On the fixed complex curve let $g=[\beta]$ with $|\beta|=\sqrt7$. Suppose a finite measurable $F$ satisfies $F(gP)=\beta F(P)$ almost everywhere. The map $g$ preserves normalized Haar measure since it is a surjective group endomorphism. For any $r>0$,
$$
 \Pr(|F|>r)=\Pr(|F|>r/|\beta|)=\Pr(|F|>r|\beta|^n)
 \quad(n\ge1).
$$
The last probability tends to zero. Thus $F=0$ almost everywhere. A measurable choice of complex logarithms cannot do this, as zero maps to the origin alone. The logarithm modulo periods still transports perfectly. A variable period or path extension can therefore carry information no such scalar can retain. This argument concerns almost-everywhere covariance on the complex torus. It puts no constraint by itself on choices made only at countably many algebraic points.

**Status.** These are concrete reasons to retain the extension. Neither the field-independent formula for $M_t$ nor its local division data specify an arithmetic base, give an integral comparison at all bad places or prove the global height inequality.
