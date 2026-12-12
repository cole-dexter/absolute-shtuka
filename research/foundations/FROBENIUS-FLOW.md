# Which comparisons can move in real time?

[Scholze, *Geometry and Higher Category Theory*, Lecture IX, pp. 85–86](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=85) sketches a possible bundle on a space like $S\times\operatorname{Spec}\mathbf Z$, equivariant up to zeros and poles for a multiplicative $\mathbf R_{\ge1}$ action. On the characteristic-$p$ locus the time $p$ map should be tied to Frobenius. He describes periodicity of norm rescaling on the Berkovich example and explicitly leaves the full theory open. His [December clarification](https://mathoverflow.net/a/519575) emphasizes differentials on a Weil-type arithmetic base and does not report knowing Alpöge's mathematical construction.

We can now test two aspects of this idea. First, the [global mark criterion](ABSOLUTE-CANDIDATE.md) has a formulation by **continuity of rational rescaling**, independent of the choice of height metric. Second, **prime Frobenius comparisons** have an explicit periodic model. These are project constructions. Their bases and actions are different. We explain a concrete obstruction to identifying them.

## Global section or discontinuous rational orbit?

Suppose the finite Kummer tests on a fixed elliptic scheme all succeed. Their compatible classes give $x\in\widehat{\Gamma}$, $\Gamma=A(F)$. The torsion part already presents no obstruction by finite generation. Write $L=\Gamma/\Gamma_{\rm tors}$, $V=L\otimes\mathbf R$ and $T=V/L$. Form the compact group
$$
       \mathcal S_L=\varprojlim_{m\mid n}(T,\ [n/m]:T_n\to T_m),
       \qquad \iota(v)=(v/m\bmod L)_{m\ge1}.
$$
Here $T_m=T$ at every index. This inverse limit of real tori is a solenoid. The homomorphism $\iota$ is injective by discreteness of $L$. The free component of $x$ gives a point $z$ in the fiber over $0\in T_1$. If $u_m$ represents its residue modulo $mL$, then
$$
                  z_m=u_m/m\bmod L.
$$
Conversely every point of that fiber gives such compatible residues. In the quotient metric from the canonical height, distance from $z_m$ to $0$ is exactly $d_m/m$. This uses that torsion corrections have length zero and every lift of the free residue can be attained by changing a representative by $m\Gamma$.

Multiplication by an integer $b\ge1$ on $\mathcal S_L$ is an automorphism. Its inverse sends $(z_m)$ to $(z_{bm})$, by the transition equations. Hence positive rational scalings $[a/b]$ act without any choices.

**Flow criterion.** The following properties are equivalent.

1. The trial object comes from one $F$-rational mark.
2. $z$ lies in the path component of the identity of $\mathcal S_L$.
3. The orbit $r\mapsto[r]z$ on the rationals $r\ge1$ is continuous at 1 in the usual real topology.
4. The orbit admits a continuous extension to all real $r\ge1$.

**Proof.** The path component is exactly $\iota(V)$. A path from zero lifts in each real torus to a path $v_m$ in $V$ starting at zero. Uniqueness of path lifting gives $mv_m=v_1$ throughout. Conversely a straight path in $V$ maps to a path in the inverse limit. Over $0\in T_1$ this component intersects the fiber in precisely $\iota(L)$. That is the diagonal condition on the free residues, equivalent to 1 by finite Kummer classification.

For $z=\iota(u)$ the extension is $r\mapsto\iota(ru)$, unique by density, proving 4 and hence 3. Finally
$$
          \operatorname{pr}_1\!\left([1+1/m]z-z\right)=z_m .
$$
Continuity at 1 forces $z_m\to0$. Thus $d_m/m\to0$ in any lattice metric, so the [recognition theorem](ABSOLUTE-CANDIDATE.md#why-one-half-is-the-sharp-threshold) applies. Equivalently just the easy one-third argument there suffices. In rank zero the solenoid is trivial and the conclusion already follows from the finite tests.

**A differential.** In logarithmic time $t=\log r$ the recognized orbit has lifted velocity $u/m$ in coordinate $m$ at zero. Its squared norm times $m^2$ is exactly $\hat h_A(Q)$. The first velocity in $L\otimes\mathbf R$ commutes with homomorphisms and field extension. For $2H$ this velocity is 2 in the basis $H$. In the mixed example at $m=4b$ with $b$ odd, $z_m$ is always a half turn, since the coefficient $2b$ is 2 modulo 4 and 0 modulo $b$. Thus $[1+1/m]z$ stays half a turn from the initial value in the first coordinate at arbitrarily small positive times.

This velocity measures motion in the real Mordell–Weil torus. Torsion gives zero velocity. The tangent space itself is built from the curve. Identifying it with a Kodaira–Spencer class on a curve-independent arithmetic base would require a further construction.

**An obstruction.** In positive rank no continuous semigroup action on the whole solenoid can interpolate even the map $[p]$ from the identity. For a fiber element $z$ outside the path component of zero the displacement $[p]z-z=[p-1]z$ is still outside it, because division by $p-1$ is continuous. A path of maps from the identity to $[p]$ would give a path joining the two points. Individual recognized orbits do have continuous real scaling.

## The periodic prime comparison

Take a good unramified place $v$ with $p\ge5$, residue field of size $p^f$, $K=W(k_v)[1/p]$ and the homological comparison $F:D\to D$ in [the elliptic model](RECONSTRUCTION.md#the-fixed-lift). It is invertible and $\sigma$-semilinear with $\sigma$ the Witt Frobenius. Put $l=\log p$. On the circle $\mathbf R/l\mathbf Z$ form the locally constant coefficient field and vector system
$$
       (t+l,a)\sim(t,\sigma a),\qquad
       (t+l,y)\sim(t,Fy),\quad a\in K,\quad y\in D .
$$
Translation of time by $\log r$ acts on both. For $0\le t<l$ the transport on vectors is $F^{\lfloor(t+\log r)/l\rfloor}$. The comparisons for $r,s$ compose to that for $rs$ by adding the numbers of seams crossed. After $f$ turns the coefficients are unchanged and the vector transport is $F^f$. Its weight-minus-one block has characteristic polynomial $X^2-(a_v/p^f)X+1/p^f$, while the weight-zero block is the identity.

Keep the lattice $\mathscr D$ and Hodge plane $\mathcal P$ on the cut interval. At the seam $F$ maps exactly $\mathcal P+p\mathscr D$ isomorphically to $\mathscr D$ after linearizing. Thus rational transport has a single specified integral modification per turn. Concatenation requires imposing the inverse image conditions on a vector at every intermediate seam. The rational suspension alone forgets these lattices. The Hodge flag is constant in this trivialization on an open interval, so differentiation there produces no arithmetic variation.

Conversely cutting at the chosen origin and taking return transport recovers the comparison. Transport from the origin trivializes the locally constant system on the covering line. A morphism is determined by an intertwiner there, preserving the flag and lattice if supplied. Under an unramified field extension the one-step Frobenius extends semilinearly. The new linear return uses the appropriate further power, compatibly through intermediate fields. In the ramified case the integral data live on the [prismatic base](PRISMATIC-BASE.md). The special-fiber circle by itself loses the ramified lift.

## Where the proposed base is still missing

This circle is a suspension of a **coefficient field and a vector space**. Scholze's suggested suspension involves a geometric space with its own Frobenius. We have no identification of our circle with that space. On the real lattice the time-$p$ map multiplies a section by $p$, whereas homological Frobenius fixes the weight-zero lift. A single connecting space would have to explain these distinct actions and its differentials. Neither taking the disjoint union of the circles nor adjoining the real torus proves that compatibility or bounds the [global conjugacy cost](../orbits/FIXED-ORBIT.md).
