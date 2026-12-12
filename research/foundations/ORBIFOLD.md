# A comparison with a line, a connection and a Frobenius map

**Independent reconstruction, December 11, 2026.** This is a model on a parameter curve over the Eisenstein integers away from 2 and 3. The geometric inputs are standard. The choice of this model, the way we combine its tests and the interpretation as a candidate for a piece of the problem are ours. We have no source identifying it with Alpöge's unpublished definition. [Public evidence](../RESEARCH.md#what-is-public) · [What it measures at a number](../descent/LOCAL-DIRECTION.md)

## What is the object doing?

Start with a fraction $t=a/c$. Its distances to $0,1,\infty$ record primes in $a,c-a,c$. Add one coordinate $w$ with $w^3=t(1-t)$. Now the fraction has three lifts to a single elliptic curve. Upstairs we can **add points**, so it makes sense to ask how far one point has moved from another. Rotating the three lifts changes the answer in a controlled way.

There are three separate jobs.

1. Give the line a map at each good prime which becomes the power map in that residue field. The elliptic curve supplies commuting maps.
2. Track an infinitesimal displacement through those maps. At a branch point the ordinary coordinate downstairs loses this information. Remembering the order-three symmetry keeps a line of genuine differentials there.
3. Choose a displacement. Add a second coordinate and a connection, a rule for comparing nearby fibers. Requiring a compatible local splitting then picks out an elliptic logarithm. [The proof and the arithmetic obstruction](../descent/LOCAL-DIRECTION.md)

Even in this model the third step takes real extra data. It is where the choice of a differential theory begins to matter.

## The base and its line

Let $\zeta$ be a primitive cube root of unity, $K=\mathbf Q(\zeta)$, $B=\operatorname{Spec}\mathbf Z[\zeta,1/6]$ and $D=\{0,1,\infty\}$. Use the smooth projective model
$$
 E:\quad w^3=t(1-t),\qquad
 X=-4w,\quad Y=4(1-2t),\quad Y^2=X^3+16,
$$
with origin at infinity. Write $\rho(t,w)=(t,\zeta w)$ and
$$
 \mathcal X=[E/\mu_3]\xrightarrow{b}\mathbf P^1_B,\qquad
 L=\Omega^1_{\mathcal X/B},\qquad
 \omega=\frac{dt}{w^2}=-6\frac{dX}{2Y}.
$$
A point of the quotient stack over a test scheme is a $\mu_3$-torsor there with an equivariant map to $E$. At an ordinary point this amounts to keeping all three possible lifts together. At each of the three branch points it remembers the stabilizer of order three. The atlas $E\to\mathcal X$ is an étale torsor, even though the coarse map $E\to\mathbf P^1$ is branched.

Equivalently take third roots of the three label divisors. Indeed $b^*D_i=3A_i$ for their reduced inverse images. The resulting map to the product of the three root stacks is an isomorphism off the labels. Near each label the chart has the form $z=s^3$ up to an étale unit change, with faithful scalar action on $s$. Use $w$ at 0 and 1, and $w/t$ at infinity. This gives the isomorphism on the remaining charts. [Root stack background](https://stacks.math.columbia.edu/tag/04V8)

The differential $\omega$ trivializes $L$ on the atlas. Since $\rho^*\omega=\zeta\omega$, it does not give a frame on the quotient. Its tensor cube does. The line has exact order three by its nontrivial stabilizer character. In characteristic zero its degree is $-2+3(1-1/3)=0$. Its cube has the invariant section $(dt)^{\otimes3}/[t^2(1-t)^2]$. Squaring this section gives our [symmetric sixth tensor](SYMMETRY.md). The ordinary logarithmic line $H=\Omega^1_{\mathbf P^1/B}(\log D)$ instead satisfies
$$
 b^*H=L(A_0+A_1+A_\infty)
$$
by $d\log z=3\,ds/s$ in root coordinates.

## A family of modifications

For each ideal $\mathfrak a$ prime to 6 let $\pi_{\mathfrak a}$ be its unique generator congruent to 1 modulo 3. These generators multiply. The complex multiplications $[\pi_{\mathfrak a}]$ commute with the deck group. They induce maps and comparisons
$$
 \Phi_{\mathfrak a}:\mathcal X\longrightarrow\mathcal X,\qquad
 c_{\mathfrak a}=d\Phi_{\mathfrak a}:\Phi_{\mathfrak a}^*L\longrightarrow L .
$$
Pulling the map back along the target atlas recovers the isogeny on $E$, since we use the identity homomorphism on the deck group. Thus it is representable and finite locally free of degree $\mathrm N\mathfrak a$. On the atlas the comparison is multiplication by $\pi_{\mathfrak a}$. The chain rule gives the composition law, including commutation after the canonical pullback identifications. A deck change of lift is a natural isomorphism on the quotient. With changed frames the scalar may gain a cube root of unity. The ideal and the cubed scalar are unaffected.

At a prime $\mathfrak q=(\pi)$ of residue size $q$, this map reduces to $q$-power Frobenius. This holds on the atlas by the [CM calculation](FROBENIUS.md#from-one-map-to-all-good-primes) and on the arrows of its groupoid since $g^q=g$ on $\mu_3$ there. Over $B$, $c_{\mathfrak q}$ is injective, invertible off that fiber and has cokernel a line on the fiber. Its restriction as a map **on** that fiber is zero. After a local base extension of ramification index $e$ the scalar has order $e$. For residue degree $f$ one uses the $f$-fold iterate for residue Frobenius, of order $ef$ in the comparison. These orders multiply through every intermediate extension. The exceptional fiber here is vertical. The contacts of a section with the three labels are a separate set.

**Established context.** Borger describes CM schemes, commuting ideal-indexed Frobenius lifts and their equivariant quotients in [section 7.9](https://arxiv.org/pdf/0906.3146#page=28). The distinction between the coefficient rings matters. The stack and its line already make sense over $\mathbf Z[1/6]$. The split-prime maps are exchanged by conjugation, and an inert prime gives degree $p^2$, with no degree-$p$ lift preserving our tensor by the [degree classification](FROBENIUS.md#which-maps-could-preserve-this-tensor). Moreover [Borger, Theorem 0.1(c)](https://arxiv.org/pdf/0906.3146#page=3) excludes a rational-prime $\Lambda$-structure on the smooth proper **scheme** $E$ over any $\mathbf Z[1/M]$ of good reduction, since $h^{1,0}=1$. This last theorem is about schemes and does not settle the stack case.

## A two-dimensional trial object

**Additional choice.** Give $L$ the flat relative connection for which $\omega$ is parallel upstairs. This descends because the change of frame is constant. Put
$$
 \mathcal V=L\oplus\mathcal O,\qquad
 \mathrm{Fil}^1\mathcal V=L\oplus0,\qquad
 \nabla(x\omega,y)=(\omega\otimes dx,\ dy+x\omega).
$$
Here $\nabla$ has values in $\mathcal V\otimes L$. The off-diagonal term is the identity $L\to L$. It descends without any choice of cube root. The connection is integrable since the relative dimension is one. Give it the comparison
$$
 F_{\mathfrak a}:\Phi_{\mathfrak a}^*\mathcal V\longrightarrow\mathcal V,
 \qquad (x,y)\longmapsto(\pi_{\mathfrak a}x,y)
$$
in the indicated frames.

* **Horizontality.** Pullback changes the off-diagonal form to $\pi_{\mathfrak a}\omega$. Applying the connection after $F$ gives $(\pi_{\mathfrak a}dx,dy+\pi_{\mathfrak a}x\omega)$ in the frame, exactly the result in the other order.
* **One change in a lattice.** At $\mathfrak q$ the filtered line maps onto $\pi L$ and the second summand maps isomorphically. Dividing the comparison on the filtered summand by $\pi$ restores an isomorphism. The comparisons compose.
* **Infinitesimal motion.** The second fundamental form, obtained by applying $\nabla$ on $\mathrm{Fil}^1$ and reducing modulo that line, is the identity $L\to(\mathcal V/\mathrm{Fil}^1)\otimes L$. We put this into the model. It is relative to the parameter curve. It supplies no infinitesimal structure on $\operatorname{Spec}\mathbf Z$.
* **A real obstruction to splitting.** The direct sum as bundles gives the horizontal subline $0\oplus\mathcal O$ with quotient $L$. A horizontal splitting on the atlas has graph $y=-x\ell$ with $d\ell=\omega$. In characteristic zero a rational primitive would have a pole only if its differential had a worse pole there. A regular function on the projective curve is constant. Thus even a rational horizontal splitting is impossible. The same argument works on any finite cover of smooth projective curves in characteristic zero.

Equivalently, take the dual lift of $1$ given by $(x,y)\mapsto x\ell+y$. Horizontality and compatibility with the comparisons become
$$
 d\ell=\omega,\qquad \ell([\pi]P)=\pi\,\ell(P).
$$
The [next calculation](../descent/LOCAL-DIRECTION.md#why-the-connection-matters) proves there is a unique solution locally analytic on residue disks in the specified sense. The two equations explain which part is fixed by a connection and which part Frobenius fixes. In a classical shtuka the twist uses Frobenius on a test scheme. Our maps move the parameter curve itself. The tuple above is a filtered bundle with connection and ideal-indexed comparisons on this model. We make no assertion that it satisfies an unpublished moduli problem.

## Does the model force these choices?

**Extension class in characteristic zero.** Fix the geometric base, quotient $L$ with its flat connection and trivial subline. Over $K$ the extensions of these two connections are classified by
$$
 H^1_{\rm dR}(\mathcal X_K,L^\vee)
 =\big(H^1_{\rm dR}(E_K)\otimes\langle\omega\rangle^\vee\big)^{\mu_3}.
$$
Indeed, local splittings have differences in the Hom line and connection errors in that line tensored with differentials. Changes of splitting give precisely de Rham coboundaries. Pulling to the atlas gives the displayed invariants since averaging by three is exact. In $H^1_{\rm dR}(E_K)$ the Hodge subline has character $\zeta$, and the quotient $H^1(E_K,\mathcal O)$ has inverse character by duality. Thus the extension space is **one-dimensional**. Our class is $[\omega]\otimes\omega^\vee$ in the convention of the off-diagonal entry. Every nonsplit class differs by a nonzero scalar, removable if rescaling the two ends is allowed. This statement fixes the two ends and the relative geometry in advance.

**Reduction test.** In characteristic $p\ge5$ there is a direct calculation of how the connection behaves under repeated differentiation. On the elliptic function field write $\partial=d/dX$, $f=-3/Y$, and $N(x,y)=(0,x)$. Then $\nabla_\partial=\partial+fN$, $\partial^p=0$ by separability over the rational function field, and $N^2=0$. In the expansion of $(\partial+fN)^p$, terms containing two copies of $N$ vanish. The coefficient for $(\partial^i f)N\partial^{p-1-i}$ is $\sum_{j=i}^{p-1}\binom ji=\binom p{i+1}$. Hence the $p$-curvature in this direction is
$$
 \psi(\partial)=\nabla_\partial^p-\nabla_{\partial^p}
 =(\partial^{p-1}f)N=-H_p f^p N,\qquad
 H_p=[X^{p-1}]\,(X^3+16)^{(p-1)/2}.
$$
Indeed $f=f^p(X^3+16)^{(p-1)/2}$, and only the term of degree $p-1$ survives $p-1$ derivatives, with factor $-1$. At split primes $p\equiv1\bmod3$ the coefficient is the nonzero scalar $\binom{(p-1)/2}{(p-1)/3}16^{(p-1)/6}$. At inert primes it is zero. Thus the generic rank is respectively one or zero. This is an independent way to see the ordinary and supersingular behaviors in the same equations.

### Why a third direction is a natural test

At an inert prime $p$ the residue field has size $p^2$, $\pi=-p$ and the $q$-comparison at the fixed origin in the atlas has matrix $\operatorname{diag}(-p,1)$. Could it come by iterating a $p$-Frobenius on this same two-dimensional fiber? Let $\sigma$ be the unramified conjugation on $K_{\mathfrak q}$. A semilinear matrix $A\sigma$ would have square $A\sigma(A)$ with determinant valuation $2v_p(\det A)$. Our determinant has valuation one. **There is no such square root even after inverting $p$ over this unramified field.**

There is also a representation test. Frobenius exchanges the two nontrivial characters of $\mu_3$. The fiber contains just one of them and a trivial character. The smallest enlargement retaining these directions and allowing the exchange adds the missing conjugate. With that character included, at the origin
$$
 A=\begin{pmatrix}0&-p&0\\1&0&0\\0&0&1\end{pmatrix},
 \qquad A\sigma(A)=\operatorname{diag}(-p,-p,1).
$$
The exchange respects the two conjugate characters. This solves a **fiber** problem. It does not construct a degree-$p$ map of our base, a global descent datum or a height estimate.

## The cost of keeping the logarithmic boundary

In the degree-seven example the coarse map $R$ has six extra preimages $T$ of the labels, each of multiplicity three. Over characteristic zero a representable étale lift to a root stack with no stack structure beyond the labels forces order three at each label. Indeed at each extra point the source is ordinary. After an étale choice of target root chart the map to that chart must have order one, so the coarse multiplicity is precisely the target root order. The cubic quotient realizes these orders. This is a uniqueness test for the **orders** under the stated local hypotheses.

On the stack, $\Phi^*\sum A_i=\sum A_i+b^*T$ on the generic fiber. Passing from $L$ to $b^*H$ introduces the extra divisor. In a coordinate $r$ at an extra point a target log form pulls back to $3\,dr/r+d\log(\text{unit})$. A section passing through it to depth $k$ at a good transverse place makes a contact of depth $3k$ with the target. This costs $k$ denominator layers. The one-count convention pays one, leaving $k-1$. [Integral comparison](POINTED.md#the-denominator-measures-the-missing-estimate) · [Repeated contacts](../orbits/ITERATES.md)

### Which contacts does a root stack detect?

Let $X_N$ be the root stack of common order $N\ge2$ at $D$ on the parameter line over $B=\operatorname{Spec}\mathbf Z[\zeta_3,1/6]$. Work on the tame locus with $N$ invertible. Write $H=\Omega^1(\log D)$ on the line. At a finite place $v\nmid6N$ of a number field section $t$, put $R=\mathcal O_v$, choose a uniformizer $\varpi$, and suppose a boundary coordinate satisfies $z(t)=u\varpi^h$ with $u$ a unit and $h>0$. Put $C=R\,d\log z$.

**Integral pullback.** In a root chart $b^N=z$ the ordinary relative cotangent of $X_N$ is generated by $db=(b/N)d\log z$. The least root order of the source trait admitting a lift is $e=N/\gcd(N,h)$. One needs $N\mid eh$, and on the atlas $s^e=\varpi$ the root section has order $eh/N$. The unit $u$ is incorporated in the identification of its $N$th tensor power. An étale chart can absorb it. The inertia character of the root section has weight $eh/N$ coprime to $e$, giving a representable lift.

Pull back this cotangent **line** along the lifted section. On the atlas its lattice in the generic log frame is $s^{eh/N}C$ after extending scalars. Taking invariant coefficients in the fraction field gives coarse lattices
$$
C_N=\varpi^{\lceil h/N\rceil}C,\qquad
T_N=\varpi^{-\lfloor h/N\rfloor}C^\vee .
$$
Their pairing has image $\varpi^{\mathbf1_{N\nmid h}}R$. At a noncontact the pairing is perfect. Over a further extension of relative ramification index $r$, substitute $rh$ for $h$. Thus a contact visible downstairs can disappear from this defect upstairs.

**Fixed level.** At $N=3$ the cubic tensor $(dx)^3/[x^2(1-x)^2]$ trivializes the cube of the orbifold cotangent on this tame model. The generic line has order three and becomes trivial on the elliptic cover. Giving the cubic trivialization norm one at every place gives normalized degree zero before coarse pushdown. The integral model calculation here excludes the places above six. After pushdown, cubing the cotangent and tangent lattices inside their respective trivializations gives ideal exponents $3\lceil h/3\rceil-h$ and $h-3\lfloor h/3\rfloor$. For a positive rational triple with $abc=m a_0^3$ and $m$ cube-free these give the prime-to-six parts of $\operatorname{rad}(m)^3/m$ and $m$. Both defects stay fixed on the twist-six family while its heights and contact support grow. This computation pulls back relative differentials on the parameter stack. It supplies no arithmetic direction on a number field.

**Changing level.** Along $N=3^j$ the pairing indicators increase to one at every positive depth. For a fixed section, $N>\max h$ recovers the one-count cotangent and its full reduced contact ideal away from six. The generic orbifold cotangent now has degree $1-3/N$. Moreover, the degree-seven comparison meets a label with multiplicity three at its six extra ordinary points. A lift there to $X_N$ would require $N\mid3$. Relative Frobenius on the good special fiber still pulls a label divisor back with multiplicity $q$ in residue cardinality $q$; this supplies no such characteristic-zero lift at higher levels. In a number field extension the normalized radical plus discriminant also pays a local different correction $\delta-(r-1)$ at contacts and $\delta$ elsewhere. A coarse pairing length by itself gives neither this wild contribution nor an archimedean bound. [Discriminant formula](../descent/ISOGENIES.md#a-sharper-test-from-the-discriminant)

**Possible repair by changing the source.** On the geometric generic fiber add source roots along $T$ of order $M=N/\gcd(N,3)$, retaining level $N$ at the labels. The map $R$ now lifts to the target of level $N$, because $3M$ is a multiple of $N$. The pulled label divisors have explicit $N$th roots, and at $T$ the induced inertia map is injective since $\gcd(3M/N,M)=1$. The other projection forgets the added roots. This gives a correspondence. For $N=3^j$ with $j\ge1$ the map to the target is étale there, since $3M/N=1$. Controlling the first projection, the extra points of iterates and integral models is additional work. [Lean checks of the order and rounding arithmetic](../../formal/Orbifold.lean)

## A known object behind the third direction

**Established construction.** On the fixed curve $E/\mathbf Q$ put $W=H^1_{\mathrm{dR}}(E/\mathbf Q)$, of dimension two. The first de Rham elliptic logarithm sheaf is the rank-three extension of connections
$$
 0\longrightarrow W^\vee\otimes\mathcal O_E
 \longrightarrow \mathrm{Log}^1
 \longrightarrow\mathcal O_E\longrightarrow0
$$
with a chosen lift of 1 at the origin. Its class in $W\otimes W^\vee$ is the identity. See [Sprang, section 2.2, Definition 2.1](https://arxiv.org/pdf/1802.04996#page=4).

**Identification in this model.** Pull $\mathcal V^\vee$ back to the atlas in characteristic zero. Its connection is $(d\ell-a\omega,da)$ in the dual frame and its chosen lift at zero is $(0,1)$. Its extension class for the lift $(0,1)$ is $-[\omega]\otimes\omega^\vee$. This is exactly the pushout of the displayed identity extension by **negative restriction** $W^\vee\to\langle\omega\rangle^\vee$, taking the extension class to be the connection error of a lift. Reversing the sign on the kernel interchanges the two sign conventions. Thus the missing direction is the component discarded when we restricted to the holomorphic line.

There is an actual compatibility statement for the larger extension. For an origin-preserving isogeny $g:E\to E$ over a characteristic-zero field of definition, pulling the extension back by $g$ acts on $W$ in the identity tensor. Pushing it out by $(g^*)^\vee$ acts on the other factor and gives the same tensor. The rigidifications select a unique identification, since the difference of two would be a constant horizontal map $\mathcal O\to W^\vee\otimes\mathcal O$ zero at the origin. Hence we obtain
$$
 \mathrm{Log}^1\longrightarrow g^*\mathrm{Log}^1
$$
with the indicated action on the kernel and identity on the quotient. These maps compose by uniqueness. Applying this to the deck rotations gives equivariant descent to the quotient, compatible with Galois conjugation since the extension and its mark are defined over $\mathbf Q$. For $g=[\pi]$ restriction to the holomorphic component gives the previous dual transport. For $g=[-p]$ the action on the full kernel is $-p$ on both components, precisely the pair in the inert test.

**Published local Frobenius theory.** For CM elliptic curves under their good reduction hypotheses, including the supersingular case, Bannai, Kobayashi and Tsuji construct the first logarithm sheaf with a horizontal Frobenius isomorphism in their category of filtered overconvergent $F$-isocrystals. Their isomorphism goes from the pullback to the original object. Our forward map above goes the other way. Their Frobenius at an inert prime uses the residue-field power, precisely the distinction in the determinant test. [Definition 4.9 and Proposition 4.10](https://arxiv.org/pdf/0711.1701#page=41) · [Their warning about the Frobenius convention](https://arxiv.org/pdf/0711.1701#page=39)

This explains why it is useful to retain rank three. The relative extension and its functoriality are defined in characteristic zero. The calculation at one inert fiber still leaves open a global arithmetic base and the required integral and archimedean comparisons. [The third coordinate in arithmetic](../deformation/MARKED-EXTENSION.md) · [What the local logarithm determines](../descent/LOCAL-DIRECTION.md) · [The missing height estimate](../deformation/KS-HEIGHT.md)
