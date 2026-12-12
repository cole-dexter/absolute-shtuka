# A local base that survives ramification

The [elliptic reconstruction](RECONSTRUCTION.md#definition) uses Witt Frobenius on an unramified local ring. How can we keep its rank-three modification at a ramified prime, where there may be no Frobenius lift on the ring of integers?

Use a **prismatic crystal**. This gives compatible modules over rings equipped with Frobenius that map to the base after quotienting by a distinguished ideal. On one such ring the marked object has a three-by-three matrix. Its homological Frobenius becomes an integral isomorphism after imposing **one linear condition modulo an Eisenstein polynomial**. That condition also gives the Hodge plane. A [ramified example at 5](#a-ramified-test-at-five) shows why the integral extension matters even when the logarithm is zero.

**Status.** Prismatic Dieudonné theory, the classification by Breuil–Kisin modules and the comparison theorems below are established mathematics. We apply them to our particular choice of a marked 1-motive. This extends the local part of our proposal to **every good place**, including arbitrarily ramified ones. The choice of realization is ours. It does not identify Alpöge's definition or supply a comparison between different rational primes.

## The marked crystal

Fix a finite extension $L/\mathbf Q_p$ with ring of integers $R$, residue field $k$ and $W=W(k)$. Let $A/R$ be an elliptic scheme and $Q\in A(R)$. At good reduction any point over $L$ extends uniquely by properness. Put
$$
 M_Q=[\mathbf Z\xrightarrow{1\mapsto Q}A],\qquad
 G=M_Q[p^\infty],\qquad
 0\longrightarrow A[p^\infty]\longrightarrow G
 \longrightarrow\mathbf Q_p/\mathbf Z_p\longrightarrow0.
 \tag{1}
$$
Keep both ends and their identifications. One convention for $G[p^n]$ uses pairs $(i,X)$ with $[p^n]X=[i]Q$ modulo $(i,X)\sim(i+p^n,X+Q)$. The fiber above 1 is the scheme of $p^n$-divisions of $Q$. Each fiber is finite flat by base change from multiplication on $A$. The inclusions to the next level send $(i,X)$ to $(pi,X)$. This is the usual $p$-divisible group of the 1-motive, of height three and dimension one. [Andreatta–Barbieri-Viale, §1.3](https://arxiv.org/pdf/math/0302161#page=7) use $[p^n]X=-[i]Q$ in their cone presentation. The change $(i,X)\mapsto(-i,X)$ fixes the curve coordinate and negates the lattice coordinate. Transport the quotient identification by that sign throughout when using their comparison.

Write $\mathbb M(H)$ for the **contravariant** prismatic Dieudonné crystal of a $p$-divisible group $H$. We use the following inputs from Anschütz–Le Bras, *Prismatic Dieudonné theory*, with numbers from arXiv v4.

* [Definition 4.1.5](https://arxiv.org/pdf/1907.10525v4#page=28), [Definition 4.2.1](https://arxiv.org/pdf/1907.10525v4#page=39), [Remark 4.2.3 and Lemma 4.2.4](https://arxiv.org/pdf/1907.10525v4#page=40) describe the sheaf of local extensions $\mathcal Ext^1(H,\mathcal O^{\rm pris})$ on the quasisyntomic site and its presentation on the absolute prismatic site. We use the latter for evaluations. At a bounded prism $(B,I)$ with a structure map $R\to B/I$, it gives a finite projective $B$-module $N$ of rank $\operatorname{ht} H$ with an injective linearized Frobenius $f:\varphi^*N\to N$ whose cokernel is killed by $I$. Here $\varphi^*N=B\otimes_{\varphi,B}N$. The crystal property identifies the pullbacks under maps of prisms.
* [Proposition 4.6.5](https://arxiv.org/pdf/1907.10525v4#page=61) and [results 4.6.7–10](https://arxiv.org/pdf/1907.10525v4#page=63) give rank, exactness, duality and an anti-equivalence with **admissible** prismatic Dieudonné crystals over a quasisyntomic ring. Our $R$ is $p$-complete, $p$-torsion free and a hypersurface over an unramified base. Admissibility is automatic here by [Proposition 5.2.3](https://arxiv.org/pdf/1907.10525v4#page=78), since $R$ is complete regular local with perfect residue field. We retain the admissibility condition on more general bases.

Let $H^D$ denote Cartier duality and $(-)^\vee$ the linear dual. Then
$$
 \mathbb M(\mathbf Q_p/\mathbf Z_p)=\mathcal O_\Delta,\qquad
 \mathbb M(\mu_{p^\infty})=\mathcal O_\Delta\{-1\},\qquad
 \mathbb M(H^D)=\mathbb M(H)^\vee\{-1\}.
$$
See [Proposition 4.6.9 and §4.7](https://arxiv.org/pdf/1907.10525v4#page=64). Braces mean tensor product with a Breuil–Kisin twist. In [Bhatt–Scholze, Definition 4.1 and Examples 4.5, 4.9](https://arxiv.org/pdf/2106.14735v2#page=12), the Frobenius on $\mathcal O_\Delta\{1\}$ identifies its pullback with $I^{-1}\mathcal O_\Delta\{1\}$, and its étale realization is $\mathbf Z_p(1)$.

For the **covariant** object use
$$
 \boxed{\quad \mathbb C(G)=\mathbb M(G)^\vee=\mathbb M(G^D)\{1\}.\quad}
 \tag{2}
$$
The linear dual has inverse-transpose Frobenius after inversion of $I$. The twist cancels the extra factor introduced by Cartier duality. In particular the quotient of $\mathbb C(G)$ coming from the lattice in (1) is the unit crystal. Before twisting, the corresponding quotient of $\mathbb M(G^D)$ is $\mathbb M(\mu_{p^\infty})$.

[Anschütz–Le Bras, Proposition 5.4.2](https://arxiv.org/pdf/1907.10525v4#page=92) identifies the generic étale realization of $\mathbb M(H)$ at each finite level with the linear dual of the generic $H[p^n]$. Thus (2) gives the actual sequence
$$
 0\longrightarrow T_p A\longrightarrow T_p G
     \longrightarrow\mathbf Z_p\longrightarrow0
$$
of integral $\operatorname{Gal}(\bar L/L)$-representations. Lifting 1 by compatible division points recovers the Kummer cocycle. By [Bhatt–Scholze, Theorem 5.6](https://arxiv.org/pdf/2106.14735v2#page=17) the étale realization of prismatic $F$-crystals of vector bundles over $\operatorname{Spf}R$ is an equivalence with stable $\mathbf Z_p$-lattices in crystalline representations. Their hypothesis is a complete discretely valued field of mixed characteristic with perfect residue field. The $p$-divisible groups occupy the height-at-most-one part in the effective contravariant convention. The integral theorem concerns whole lattices. [Remark 5.8](https://arxiv.org/pdf/2106.14735v2#page=18) explains a failure of full faithfulness for general crystals with mod-$p$ coefficients.

## The matrix and its one condition

Choose a uniformizer $\pi$ of $R$ with Eisenstein polynomial $E_\pi(u)$ over $W$. Use the Breuil–Kisin prism
$$
 \mathfrak S=W[[u]],\qquad I=(E_\pi),\qquad
 \varphi|_W=\sigma,\qquad \varphi(u)=u^p,\qquad
 \theta:\mathfrak S\twoheadrightarrow R,\quad u\mapsto\pi.
$$
Here $\sigma$ is Witt Frobenius. Let $B_\pi(H)=\mathbb M(H)(\mathfrak S,I)$. [Anschütz–Le Bras, Definition 5.2.4, Theorem 5.2.5 and Remark 5.2.6](https://arxiv.org/pdf/1907.10525v4#page=78) give the classification over this discrete valuation ring, including $p=2$. In this contravariant functor the modules are finite free, with integral Frobenius invertible after inverting $E_\pi$ and cokernel killed by $E_\pi$. Such modules are called *minuscule*. This specific height restriction lets one recover the whole crystal from one evaluation. For general prismatic $F$-crystals one has [full faithfulness of evaluation](https://arxiv.org/pdf/2106.14735v2#page=31), with an essential image condition.

Use the effective module of the **dual group** before twisting. Write
$$
 B=B_\pi(G^D),\qquad f:\varphi^*B\longrightarrow B,\qquad
 \mathcal N=f^{-1}(I B)\subseteq\varphi^*B .
$$
The de Rham module and Hodge plane of our marked 1-motive satisfy
$$
 \boxed{\quad
 \mathscr D_R=T_{\rm dR}(M_Q)\simeq\varphi^* B/I\varphi^*B,\qquad
 \mathcal P_R=\ker(\mathscr D_R\to\operatorname{Lie}A)
       \simeq\mathcal N/I\varphi^*B=\ker(f\bmod I).
 \quad} \tag{3}
$$
The right hand side of the kernel formula uses $f\bmod I:\varphi^*B/I\varphi^*B\to B/IB$. In particular its source involves a Frobenius pullback. Substituting $u=\pi$ into an untwisted copy of $B$ would miss this step.

Let $\mathcal T=\mathcal O_\Delta\{1\}(\mathfrak S,I)$. The condition on the cokernel gives $IB\subseteq f(\varphi^*B)$, so $f$ takes $\mathcal N$ isomorphically onto $IB$. Tensoring with the twist gives
$$
 \boxed{\quad
 \Phi_\pi:\mathcal N\otimes_{\mathfrak S}\varphi^*\mathcal T
       \ \overset{\sim}{\longrightarrow}\ B\otimes_{\mathfrak S}\mathcal T .
 \quad} \tag{4}
$$
This is the restriction of the Frobenius of (2) to exactly the inputs with integral output. Its domain inside the full pullback has quotient $\operatorname{Lie}A\otimes_R(\varphi^*\mathcal T/I\varphi^*\mathcal T)$ by (3), a free rank-one $R$-module. Thus the input loses one direction along the divisor $E_\pi=0$, at any ramification index. In bases of the two free modules chosen independently the inclusion of the domain has diagonal entries $1,1,E_\pi$. Indeed one may lift a basis adapted to the plane over the local quotient $R$. This diagonal form only records the size of the modification. The Frobenius, the extension and the maps on its ends contain additional information.

## Why the kernel is the Hodge plane

There are two comparison steps. The first identifies the lattice. For an arbitrary $H$ put $B_H=B_\pi(H)$. Let $S_{\rm PD}$ be the $p$-completed divided power envelope of $\mathfrak S\to R$, with $J=\ker(S_{\rm PD}\to R)$. Write $\mathbf D(H)$ for the contravariant crystalline Dieudonné crystal. [Anschütz–Le Bras, Lemma 5.2.10 and Proposition 5.2.11](https://arxiv.org/pdf/1907.10525v4#page=85) give the evaluation
$$
 S_{\rm PD}\otimes_{\mathfrak S}\varphi^*B_H
   \simeq \mathbf D(H)(S_{\rm PD}\twoheadrightarrow R)
$$
and identify the Breuil–Kisin module with Kisin's. The structural map on $B_H$ is Frobenius followed by the inclusion into the envelope. Reducing by $J$ gives $\varphi^*B_H/I\varphi^*B_H$. Equivalently the composite on the original coefficients is $\theta\circ\varphi$, sending $u$ to $\pi^p$ and acting on $W$ via $\sigma$.

The second step uses the **filtered** comparison. With $f_H:\varphi^*B_H\to B_H$ the linearized map, the filtration on the left of the preceding display is
$$
 \mathrm{Fil}^1=\{x:(1\otimes f_H)x\in J(S_{\rm PD}\otimes_{\mathfrak S} B_H)\}.
$$
It is the inverse image of the Hodge submodule in $\mathbf D(H)(R)$. Here are sources for this additional input.

* For $p>2$ see Wansu Kim, [§3.2 before Proposition 3.2.5](https://arxiv.org/pdf/1201.0121v4#page=11), [equation (6.1.3)](https://arxiv.org/pdf/1201.0121v4#page=29) and [Corollary 6.3.1](https://arxiv.org/pdf/1201.0121v4#page=31). In his notation $R_0=W$. The residue field has empty $p$-basis and the extra relative differentials vanish. To match the Kisin module, [Proposition 8.1](https://arxiv.org/pdf/1201.0121v4#page=40) identifies its contravariant Tate realization with $T_pH$ over the tower adjoining compatible $p$-power roots of $\pi$. The hypotheses of §2.2.3 hold since $L/W[1/p]$ is finite separable and there are no differential variables. Full faithfulness over this tower identifies the module uniquely, as in [Bhatt–Scholze, Theorem 7.2](https://arxiv.org/pdf/2106.14735v2#page=28) and [Remark 7.11](https://arxiv.org/pdf/2106.14735v2#page=33).
* At $p=2$ use Kim's [equation (3.3.1a)](https://arxiv.org/pdf/1007.1904v3#page=7) and [Theorem 4.1 and Proposition 4.2(1)](https://arxiv.org/pdf/1007.1904v3#page=10), which identify the two strongly divisible lattices in the same filtered rational module. In particular this comparison retains the filtration even at 2.

Reducing the filtration formula by $J$ gives $\ker(f_H\bmod I)$, since every vector modulo $J$ lifts. For $H=G^D$ the evaluated crystalline module is the Lie algebra of the universal vector extension of $G$. Its Hodge submodule is the kernel of projection to $\operatorname{Lie}G=\operatorname{Lie}A$. The [universal extension comparison of Andreatta–Barbieri-Viale, Proposition 2.8.1](https://arxiv.org/pdf/math/0302161#page=15), applied over each $R/p^j$ and then passed to the inverse limit, identifies this Lie algebra and projection with the ones for $M_Q$. This proves (3). The index $\mathrm{Fil}^1$ in the contravariant convention becomes the plane called $\mathrm{Fil}^0$ in [our homological convention](RECONSTRUCTION.md#definition) after the twist.

## Returning to Witt vectors

A different evaluation takes $u$ to **zero**. For a $p$-divisible group $H$ put $B_0(H)=B_\pi(H)/uB_\pi(H)$. This is the special-fiber prismatic evaluation. With the crystalline convention just used, the precise comparison is
$$
 \sigma^*B_0(H)\simeq\mathbf D(H_k)(W).
 \tag{5}
$$
The Frobenius pullback matters even though it has no effect on ranks. [Anschütz–Le Bras, Proposition 4.3.9 and its proof](https://arxiv.org/pdf/1907.10525v4#page=51) identify the prismatic evaluation with the classical Dieudonné module and explicitly give its relation to the crystalline module as $(\sigma^{-1})^*\mathbf D(H_k)(W)$. Equivalently, take $u=0$ on the divided power envelope above.

For $H=G^D$ the right hand side of (5) is the covariant crystalline realization of the 1-motive in [Andreatta–Barbieri-Viale, Definition 1.3.1](https://arxiv.org/pdf/math/0302161#page=8). Denote it by $D$ with integral linearized Frobenius $f_D:\sigma^*D\to D$. The crystalline line for $\mu_{p^\infty}$ has Frobenius $p\sigma$ in its standard frame. Removing that line by the twist in (2) gives the homological Frobenius $f_D/p$ on $D[1/p]$, with unit Frobenius on the rank-one quotient. This is precisely the normalization in [Andreatta–Barbieri-Viale–Bertapelle, §3.2](https://arxiv.org/pdf/1610.04341#page=14).

In the unramified case for $p\ge3$, identify $D$ with $\mathscr D_W$ by [Andreatta–Barbieri-Viale, §§4.1–4.2 and Corollary 4.2.1](https://arxiv.org/pdf/math/0302161#page=22). The Hodge plane modulo $p$ satisfies $\ker(f_D\bmod p)=\sigma^*(\mathcal P_W\bmod p)$ by the usual Dieudonné Hodge filtration. Equivalently, reduce (3) to $k$ and apply the pullback in (5). The integral domain of $f_D/p$ is therefore exactly $\sigma^*(\mathcal P_W+pD)$. Since $pD\subset f_D(\sigma^* D)$, the resulting arrow is
$$
 \sigma^*(\mathcal P_W+pD)\ \overset{\sim}{\longrightarrow}\ D .
$$
This recovers [the earlier modification](RECONSTRUCTION.md#why-1-is-an-isomorphism). Its Witt-vector source only uses the plane modulo $p$. Formula (3) retains the full plane over $R$. See also the [direct calculation of unramified extensions](../deformation/LOCAL-EXTENSIONS.md).

The cited Corollary 4.2.1 requires absolute ramification index $e<p-1$. We make no appeal to that comparison outside its range. In general $R/p$ can have nilpotents lost by passage to $k$. The [crystalline realization of Bhatt–Scholze, Construction 4.12](https://arxiv.org/pdf/2106.14735v2#page=14) uses the whole fiber modulo $p$. The evaluation (5) alone gives no rule for identifying the integral de Rham lattice over every ramified extension.

## Compatibility through intermediate fields

For $L\subseteq L'\subseteq L''$ finite over $\mathbf Q_p$, use the maps of integer rings. The extension (1), its dual and its crystal pull back functorially. A prism over $R'=\mathcal O_{L'}$ already has a structure over $R$ by composition. Evaluating the pulled-back crystal there gives the original evaluation with this structure. Thus the direct and iterated comparisons agree. On the generic representation this is restriction, on (5) it is Witt scalar extension along the residue fields, and on the de Rham module and plane it is ordinary scalar extension of the universal extension data.

A choice of new uniformizer need not give a Frobenius-compatible substitution between the two power series rings. Return to the crystal before evaluating on the new prism. For a comparison after mapping both Breuil–Kisin prisms to a common perfect prism using compatible systems of roots, see [Bhatt–Scholze, Notation 7.1](https://arxiv.org/pdf/2106.14735v2#page=28) and [Remark 7.12](https://arxiv.org/pdf/2106.14735v2#page=33).

There is also **effective descent with the integral overlap**. A finite extension $R\to R'$ of these integer rings is finite faithfully flat and a local complete intersection, by factoring through the unramified part and adjoining a uniformizer with an Eisenstein equation. In particular it is a quasisyntomic cover. Specify an isomorphism between the two pullbacks over $R'\widehat\otimes_R R'$ respecting the ends and arrows, with the cocycle identity over the triple tensor product. The stack property in [Anschütz–Le Bras, Proposition 4.1.9](https://arxiv.org/pdf/1907.10525v4#page=29) and [Theorem 4.6.10](https://arxiv.org/pdf/1907.10525v4#page=65) descends the admissible crystal, equivalently the $p$-divisible group. The exact sequence descends by faithful flatness. The overlaps need not be regular, so automatic admissibility over a valuation ring alone would be insufficient.

In a ramified Galois extension the generic tensor square splits into factors indexed by the Galois group. The integral tensor square need not split this way. One must justify extension of any proposed generic descent data to the integral overlap. For the fixed ends in (1), [the local extension calculation](ABSOLUTE-CANDIDATE.md#why-the-local-test-cannot-suffice) identifies such classes with the $p$-adic completion of $A(R)$. It also explains why a simultaneous global section requires a further condition.

## A ramified test at five

Take $A:y^2=x^3+1$ over $\mathbf Z_5$, a nonzero $T\in A[5](\overline{\mathbf Q}_5)$ and $L=\mathbf Q_5(T)$. Compare the two marks $T$ and $O$ on $A_{\mathcal O_L}$. Both have logarithm zero and reduce to $O$. We claim their crystals with the ends of (1) fixed are different, and the extension for $T$ cannot descend with these ends to $\mathbf Z_5$.

Indeed the curve has trace zero at 5 by bijectivity of cubing, hence supersingular reduction. All geometric $5$-power torsion is formal. Normalize $v_5(5)=1$. For a formal parameter $z$ the series for $[5]$ has linear term $5z$, first unit term of degree 25 and integral coefficients. For a nonzero point killed by 5 the lowest valuations must tie, giving
$$
 v_5(z(T))=1/24 .
$$
This forces the ramification index of $L$ to be divisible by 24. There are only 24 possible nonzero conjugates, so $[L:\mathbf Q_5]=e=24$ and they are all conjugate. Any point $X$ with $[5]X=T$ is killed by 25. The same series forces $v_5(z(X))=1/600$, since the output has valuation $1/24$ and the term of degree 25 must dominate. Thus there is no such $X$ over $L$.

The fiber of 1 in $G_T[5]$ therefore has no $L$-point, whereas the corresponding fiber for $O$ does. This distinguishes the extensions by their generic Kummer classes already at level 5. By (2) and étale realization it distinguishes their integral prismatic objects. Their rational Tate extension classes both vanish, since the Kummer class of $T$ is killed by 5. Finally, $-T$ is a conjugate with the same field of definition, giving an automorphism of $L/\mathbf Q_5$ that negates the nonzero mod-5 extension class. A descended extension with its specified ends would have invariant class. Even this necessary test for descent fails, despite equality of logarithms and of the entire reduced marked pair.

The crystal retains the $p$-primary Kummer information. Translating a mark by torsion of order prime to $p$ leaves that extension unchanged by the compatible prime-to-$p$ torsion divisions. To identify the mark itself one still needs the complementary data in [the reconstruction test](RECONSTRUCTION.md#exact-reconstruction-at-one-place). Neither this local construction nor its descent supplies the [global height inequality](../orbits/DIVISION-DEPTH.md#the-remaining-estimate-stated-as-a-division-problem).
