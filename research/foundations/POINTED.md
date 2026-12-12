# What a marked point determines

**Project result within the cubic model.** There is a way to choose both the twist and the lift, compatible with field extensions, without adjoining a cube root. It requires the parameter as a marked section. We recover a comparison of differential **lines**. It leaves open how to select an arithmetic **vector** on the base. Our [local direction](../descent/LOCAL-DIRECTION.md) and [division extension](../deformation/MARKED-EXTENSION.md) explore what the logarithm adds. The distinction can be checked on the same example that produces nine new primes.

**Recovering the input map.** The [coefficient construction](../descent/COEFFICIENT-DESCENT.md) now determines the local Frobenius map and the divided differential on the completed interior. The global choice of a prime above a split rational prime still matters.

## The pointed cover

Write $u(z)=z(1-z)$, $D=\{0,1,\infty\}$ and let $t$ be outside $D$ over a field $F$ of characteristic zero. Use the smooth projective curve
$$
E_t:\quad u(t) w^3=u(z),\qquad P_t=(t,1).
$$
The map to the parameter line is $z$. The subscript denotes a marked parameter, so $E_t$ here is the [twist](SYMMETRY.md#archimedean-mass-and-the-cubic-cover) $C_{u(t)}$. Take the origin over infinity.

**Why this choice is forced in the specified family.** Suppose $C_m:m v^3=u(z)$ carries a chosen $F$-point $(t,v_0)$. Then $m=u(t)/v_0^3$ and $w=v/v_0$ identifies the two pointed covers. Any two identifications over the line differ geometrically by multiplication by a cube root of unity on $w$. Fixing the marked point removes that freedom. In particular $3/128$ selects the cube class of $6$, since $u(3/128)=6(5/32)^3$. This argument assumes a cyclic cubic cover of this form and a rational lift of the section.

## A unique comparison once the base map is fixed

Let $R$ be a nonconstant rational map over $F$ preserving the [sixth tensor](FROBENIUS.md#which-maps-could-preserve-this-tensor) up to a nonzero constant. Require $R(t)\notin D$. Put
$$
g_R(z)=\frac{u(R(z))}{u(z)},\qquad
L_R(z,t)=\frac{g_R(z)R'(t)}{g_R(t)R'(z)} .
$$
There is a unique morphism $\Phi_{R,t}:E_t\to E_{R(t)}$ over $R$ carrying $P_t$ to $P_{R(t)}$. It has the formula
$$
(z,w)\longmapsto (R(z),L_R(z,t)w).
$$

Indeed the tensor identity gives $R'^6=cg_R^4$. Thus $R'(t)\ne0$ and $R'^3/g_R^2$ is constant, by squaring. Consequently $L_R^3=g_R(z)/g_R(t)$ and $L_R(t,t)=1$. These identities give the target curve and the marked point. A rational map between smooth projective curves extends everywhere. The second coordinate of any other lift has the same cube in the source function field, so the ratio is constant over the algebraic closure, and its value at the mark is one.

Equivalently, over a splitting field write $a_R^3=g_R$, $R'=\alpha a_R^2$ as in the [classification](FROBENIUS.md#which-maps-could-preserve-this-tensor). Then $L_R=a_R(z)/a_R(t)$. Changing $a_R$ by a deck factor cancels from the ratio. The derivative formula already belongs to $F(z)$ even if a chosen lift on the fixed cover needs a larger field. [Lean algebra](../../formal/Pointed.lean) · [SageMath check](../../scripts/verify_frobenius.py)

### Coherence and its limits

* **Towers.** Extending scalars before or after the construction gives the identical formula. For two composable maps the chain rule gives
  $L_{S\circ R}(z,t)=L_S(R(z),R(t))L_R(z,t)$ whenever the three marks are interior. Thus the two ways to transport the mark give the very same morphism. This concerns base change and composition. It imposes no normalized trace on a group of integral shifts.
* **Relabeling.** For $z\mapsto1-z$ the factor is $1$, and for $z\mapsto1/z$ it is $t/z$. These generate all six permutations. Whenever $R$ commutes with a permutation, so do the corresponding squares of pointed maps by uniqueness. The general change of coordinates sends $R$ to its conjugate. Relabeling may move the point chosen as elliptic origin.
* **Prime choice.** The formula descends as far as the given $R$ and $t$. At a split prime it still requires one of the two conjugate base maps. It does not turn an unordered correspondence over $\mathbf Q$ into a single rational branch.

### Frobenius and the differential line

Take the [CM map](FROBENIUS.md#full-frobenius-on-the-untwisted-cover) of a prime $\mathfrak q\nmid6$ of the Eisenstein field, with residue cardinality $q$. Assume $t$ has interior reduction. The exact Frobenius on $C_1$ gives $\bar a_R(z)=u(z)^{(q-1)/3}$ in the residue function field. Reduce the ratio formula for $L_R$ using this lift, since reducing the derivative formula directly gives $0/0$. Then
$$
\bar L_R(z,t)w=\left(\frac{u(z)}{u(\bar t)}\right)^{(q-1)/3}w=w^q.
$$
With the base coordinate $z^q$, this is the relative $q$-power Frobenius to the conjugate fiber. Both curves have good reduction here and the origin-preserving isogeny extends over the local ring. If the residue degree in an extension is $f$, iterate the pointed comparison $f$ times to obtain the residue-field power. This agrees through intermediate fields because residue degrees multiply.

The regular differential $\omega_t=dz/w^2$ at the marked point evaluates as $dz$. Directly,
$$
\Phi_{R,t}^*\omega_{R(t)}
   =\frac{R'(z)}{L_R(z,t)^2}\omega_t
   =R'(t)\omega_t .
$$
This ties a first-order comparison to the derivative at the mark. **The unmarked elliptic family is isotrivial.** Over the open parameter line, adjoining $s^3=u(t)$ is finite étale and $v=sw$ makes the curve constant. Its usual elliptic Kodaira–Spencer map is therefore zero. In that trivialization the marked point moves as $(t,s)$, pulling $dz/v^2$ back to $dt/s^2$. This detects motion of a point on a constant curve. It supplies no arithmetic direction in which to differentiate a number-field section. [Arithmetic test](../deformation/KS-HEIGHT.md)

## The denominator measures the missing estimate

[A different differential comparison](DIAGONAL-FROBENIUS.md) now obtains one denominator layer per rational contact directly from Frobenius at that prime. Its eventual cost stays fixed through field extensions.

There is a precise integral comparison on the **parameter line**. Use the log cotangent line $\mathcal L=\Omega^1_{\mathbf P^1}(\log D)$ of the smooth three-marked model. Where both marks are interior, the rational map
$$
dR_{\log}:R^*\mathcal L\dashrightarrow\mathcal L
$$
is the differential just computed on evaluations at the marks. At a boundary reduction we must use integral log frames. No claim about a minimal Weierstrass model of a bad twist is required.

For the [degree-seven formula](FROBENIUS.md#a-map-one-can-compute-directly), outside the fixed bad set in [the orbit argument](../orbits/ITERATES.md), this map has a simple pole at each of the six extra preimages, and is otherwise a unit. Indeed at such a preimage the target boundary coordinate $y$ pulls back to $r^3h$, with $r$ a local parameter and $h$ a unit. Hence
$$
R^*(dy/y)=3\,dr/r+dh/h.
$$
The leading coefficient is a unit away from 3. At the original labels the exponent is one and the source frame is itself logarithmic. Away from all these points the map is étale, by the isogeny diagram at primes away from its degree and the branch locus. We exclude collisions of the displayed horizontal divisors. At infinity the boundary coordinate is the reciprocal.

Now evaluate at $t=x_{n-1}$ in the orbit. At a new good contact $v$ of depth $b_n(v)=3k$, the coefficient in integral log frames has valuation $-k$, since $v(r(t))=k$. At all other good places it is a unit. Therefore the ideal clearing the denominators away from the fixed excluded set is exactly the sextic ideal $I_n$ of [the orbit calculation](../orbits/ITERATES.md#the-precise-unproved-step-for-this-orbit). If we allow **one** denominator layer at each new prime, the residual local colength is $k-1$. In detail the image lattice is $\mathfrak p_v^{-k}\mathcal L_t$ and the allowed lattice is $\mathfrak p_v^{-1}\mathcal L_t$. The normalized sum of log sizes of their quotients is exactly $E_n$.

For $3/128$ the nine new contacts give valuation $-1$ in all three charts. The residual cost vanishes at this first step. Under scalar extension of ramification index $e$, a denominator of depth $k$ becomes one of depth $ek$, whereas a new allowance of one layer stays one. The difference between $ek-1$ and $e(k-1)$ is $e-1$. This explains a remaining field dependence even for the unique pointed comparison. The corresponding estimate $E_n=o(h_n)$ on a fixed orbit is still open here. A uniform height inequality would require more.

### What composes integrally

In the notation of [the arithmetic test](../deformation/KS-HEIGHT.md), take $M_i=J_i\mathcal L_{x_i}$ where $J_i$ counts each contact once. At a new good prime the log calculation says exactly
$$
dR_{\log}(M_n)=\mathfrak p_v^{1-k}M_{n-1}.
$$
At every other good prime the two reduced lattices agree under pullback. Each place enters at most once. Thus the total normalized log index of $M_0$ in the image of $M_n$ under the composite, away from the excluded places, is $\sum_{j=1}^n E_j$. In this example the orbitwise height problem is precisely a bound on the cumulative failure of integrality for the reduced lattices.

This failure is specific to the parameter-line comparison. In the CM setting, $u(R(t))=u(t)a_R(t)^3$. The isomorphism $E_{R(t)}\to E_t$ sending $(z,W)$ to $(z,a_R(t)W)$ identifies the pointed map with the fixed CM endomorphism on $E_t$, after forgetting the mark. At a new good prime $u(t)$ is a unit and this twist has good reduction. The isogeny induces an isomorphism of invariant Néron differential lattices there, since its degree is a unit. The reduced log lattice and the invariant elliptic lattice answer different integral questions.

## A first-order obstruction even for one map

Pointing rigidifies the map. Could a rational tangent field supply a preferred vector compatible with it? In characteristic zero, let $\deg R>1$ as above. Allow zeros, poles and an arbitrary nonzero **constant** multiplier. Suppose a nonzero rational contravariant tensor $V=f(t)\partial_t^{\otimes m}$ satisfies
$$
f(R(t))=b\,R'(t)^m f(t),\qquad b\in\overline F^\times .
$$
Then $3\mid m$ and $f$ is a constant multiple of $u^{2m/3}$. Indeed $H=f^6/u^{4m}$ satisfies $H\circ R=b^6 c^m H$ by the sixth-tensor identity. If $H$ were nonconstant, comparing degrees would give $\deg R=1$. Constancy gives $6\operatorname{ord}_0 f=4m$ and then the asserted form. Conversely $R'^3/g_R^2$ is constant, proving the eigenrelation for $u^2\partial_t^{\otimes3}$ and its powers.

In particular there is no rational eigenvector field of order one. The cubic tensor changes sign under each of reflection and inversion. Its square is the [permutation-invariant inverse sixth tensor](SYMMETRY.md#what-the-symmetry-determines). This leaves open arithmetic constructions that depend on additional data or allow nonconstant multipliers.
