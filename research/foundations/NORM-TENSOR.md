# What arithmetic tensors recover from a norm

[Proposed definition](ABSOLUTE-CANDIDATE.md) · [Two removal arrows](EMPTY-CORNER.md) · [Kernel on marks](../descent/QUOTIENT-DESCENT.md#what-even-all-the-local-quotient-values-forget) · [Exact checks](../../scripts/check_norm_tensor.py)

**Project derivation for review.** A three-input tensor can restore the field multiplication lost by our additive diagram. The global geometric measurement in OpenAI's paper assigns *the same value* to our two examples. The entries and their integral lattice carry information that this one measurement forgets. A separate result from the same research program applies directly to the ambiguity in our local readings of units.

**Follow-up.** [Which tensors are already forced?](INTRINSIC-TENSOR.md) The scalar ring is visible on the full schemes. On the cubic there is also a route to the orbit tensor using just two global marked outputs once the group is recovered.

## What the manuscripts supply

We used [OpenAI's December 12 release at this revision](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026). These are external manuscript results. We have not independently verified the full proofs.

* [Arithmetic tensor geometry, Theorem 1.1 and Corollary 1.2](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf) assigns a shared index with $d$ values a measurement $\Delta\log_2 d$, where $\Delta$ is half the perimeter of the convex hull of the participating sites. The paper also bounds approximations with a small Euclidean error and a separate divisibility error under specified dyadic hypotheses.
* [Adelic comparison, Theorem A.1 and the introduction](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf) compares global and local measurements. In the stated totally imaginary setting the weighted sum of expected gaps is bounded by a parameter times the logarithmic tensor height. The local measurements have distributions. Ordinary ranks modulo primes cannot simply be substituted for them.
* [Leopoldt and Gross–Kuz’min, Theorems 1.1 and 1.2 and §5](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf) uses the tensor estimates to study polynomial relations between logarithms. Part (i) of Theorem 1.2 is the regulator input below.

The release groups these with transcendence. It lists the Diophantine and Dedekind zeta manuscripts separately. We have no evidence that Alpöge chose this tensor formalism or that tensor geometry is a common proof of the announced results.

## An extra operation on the recovered corner

Take the rank-one multiplicative group as a probe. After ordinary base change to a number field $K$ the recovered additive tangent module in [the two-arrow calculation](EMPTY-CORNER.md#why-this-still-leaves-a-field-problem) is $M=\mathcal O_K[1/N]$, viewed as a module over $R=\mathbf Z[1/N]$, with $6\mid N$. The current additive arrows cannot distinguish number fields of equal degree.

**Additional input we propose.** Retain the norm on the multiplicative probe at the identity in *affine* coordinates. Specifically take mixed coefficients of
$$
 \log N_{K/\mathbf Q}(1+s x+t y+u z)
        \pmod{(s^2,t^2,u^2)} .
$$
The variables are independent square-zero tests, not prime directions. This uses the affine identification of the neighborhood in the restriction of scalars of the line. An abstract group norm with no such coordinates would not justify the calculation. For instance in logarithmic coordinates the log of the norm is linear.

The usual determinant identity $\log\det=\operatorname{Tr}\log$ gives
$$
  [s]=\operatorname{Tr}(x),\qquad
  -[st]=B(x,y)=\operatorname{Tr}(xy),\qquad
  \tfrac12[stu]=T(x,y,z)=\operatorname{Tr}(xyz).
$$
This follows also by splitting into embeddings and expanding each logarithm. We can retain just the last trilinear tensor on the lattice. It is a symmetric tensor with three labelled arguments.

**Reconstruction without a chosen unit.** Compute the endomorphisms of the underlying $R$-module satisfying
$$
 \mathcal C(T)=\{A:T(Ax,y,z)=T(x,Ay,z)=T(x,y,Az)\ \text{for all }x,y,z\}.
$$
Then the ring under composition is canonically isomorphic to $\mathcal O_K[1/N]$. Indeed scalar multiplications satisfy the equations. Conversely, in the proof put $y=1$ in the first equality. It gives $\operatorname{Tr}((Ax-xA(1))z)=0$ for all $z$. Nondegeneracy over $\mathbf Q$ by separability implies $Ax=xA(1)$. The equality is integral since $A$ preserves the lattice. The reconstruction algorithm needs no marked unit to solve the linear equations. Taking fractions recovers $K$. Given the unit, the more direct operation of solving $B(w,z)=T(x,y,z)$ for every $z$ returns $w=xy$. No inverse discriminant needs to be a unit for uniqueness.

**Towers.** If $K\subset L$ and the additive inclusion is retained, then $T_L$ restricts to $[L:K]T_K$. With the units retained the adjoint of inclusion for the two trace pairings is precisely $\operatorname{Tr}_{L/K}$ by transitivity. Adjoint maps compose in reverse order. A stronger recognition test for a proposed unital rational linear inclusion $i$ preserving the scaled tensors is to check
$$
 B_L(i(xy),z)=T_L(ix,iy,z)\qquad\text{for every }z\in L.
$$
This is equivalent to multiplicativity by nondegeneracy. Testing only $z$ in the image would check only the projection of the product. The test requires data tying the two levels together. Recovering fields separately does not choose the arrows between them.

## A sharp cubic test

Work over $\mathbf Z[1/6]$. Compare $a^3=2$ and $b^3=3$ in bases
$$
                 (1,a,a^2),\qquad (1,b,\tfrac23 b^2).
$$
The power bases suffice after this localization since the polynomial discriminants are $-27d^2$ for $d=2,3$. Both have trace vector $(3,0,0)$ and pairing
$$
 \begin{pmatrix}3&0&0\\0&0&6\\0&6&0\end{pmatrix}.
$$
Even keeping the identity and the first two tests allows the basis identification. The third tests on the middle basis vector give 6 and 9 respectively. To rule out *every* alternative identification, reduce at 31. The first cubic has roots $4,7,20$ and the second has none. Their localized rings have nonisomorphic reductions, a product of three fields versus one field. Since any tensor isomorphism would conjugate the two recovered rings, there is no such isomorphism. Thus order three is sharp for this affine norm experiment. These are rational primes in the original diagram, with ordinary base change. A richer diagram already carrying the decomposition of 31 would distinguish the examples earlier.

## Where arithmetic tensor geometry enters

Over a splitting field the three-input form is exactly
$$
 T(x,y,z)=\sum_{\sigma:K\hookrightarrow\mathbf C}
                    \sigma(x)\sigma(y)\sigma(z).
$$
The embedding matrix is invertible. This is a change of basis on each leg of a single shared index. At the vertices of a unit equilateral triangle the global measurement in Theorem 1.1 is therefore $\tfrac32\log_2[K:\mathbf Q]$. Both cubic examples give $\tfrac32\log_2 3$. Even every placement gives the same complex measurement for the two fields. The tensor determines the ring through its integral symmetries, while the global score in this experiment sees the degree.

**A local consequence of the adelic theorem.** Take an integral basis of $\mathcal O_K$ before localization. Evaluate the comparison over a totally imaginary splitting field $E$ (adjoin $i$ if needed). Write $n=[K:\mathbf Q]$ and let $A$ be the matrix of embeddings of the basis, so $(\det A)^2=\operatorname{disc}(K)$. With the paper's natural logarithms, put $h=W(S)\log n$ for the diagonal on three sites $S$. For a finite place $v$ of $E$, let $P_v$ be any functional in the support of Theorem A.1. Then
$$
 0\le h+\lambda\log F_v(T)-P_v(T)
       \le 3\lambda\log |\det A|_v^{-1}.                              \tag{1}
$$
Indeed $H(T)=h$ by invertible restriction, and $P_v$ of the standard diagonal is $h$. The matrix taking each leg of the diagonal to the corresponding leg of $T$ is integral. Its inverse, up to transpose, has norm at most $|\det A|_v^{-1}$ by the adjugate formula. Undo the three maps and apply the local contraction rule after scaling each inverse by $\det A$. This gives $P_v(T)\ge h+3\lambda\log|\det A|_v$. Since $F_v(T)\le1$, the upper bound follows. The lower bound is Theorem A.1(3).

Thus every finite gap is zero away from the discriminant, even before averaging over functionals. Summing the upper bound with the paper's normalized local weights costs at most $\tfrac32\lambda\log|\operatorname{disc}(K)|$ by the product formula. This is an upper bound, with no claim of equality or detection at each ramified place.

**A failed height strategy.** A fixed field tensor in this integral basis gives zero finite gap at all but a fixed finite set. It cannot charge every extra good-prime contact of a moving elliptic mark. A concrete next test is to let the *lattice* vary with the marked section and prove a lower bound for its local gaps. Multiplying the tensor by a scalar never works, since both terms involving local size change by the same amount. Even a local lower bound would need a global height estimate with the right constant. Nothing in (1) proves the orbit inequality.

## A moving tensor that reads the exact contact loss

There is an explicit first experiment using the [two lattices of the atlas](../jets/CONTACT-ATLAS.md#what-is-being-compared). Put $e_p=\operatorname{length}_p(K/I_2 C)=m_p-\mathbf1_{p\nmid m_p}$ in that note's notation. Trivialize both lines over $\mathbf Z[1/6]$ and normalize the inclusion to have positive integer entry $D$ prime to 6. Take the direct sum of the inclusion with an identity line. Over the rationals this gives the two-site tensor
$$
                           M=\operatorname{diag}(1,D).
$$
This is a measurement of the existing comparison, with the contact costs already encoded. At a finite place over $p$ use $|p|_v=p^{-1}$, a unit segment and a totally imaginary coefficient extension. The direct sum and scalar rules of A.1 give the **exact** local gap, with natural logarithms,
$$
 \delta_p(\lambda)=\log 2-\log(1+p^{-\lambda e_p}),\qquad
 2\delta_p'(0^+)=e_p\log p.
$$
Here $F_v(M)=1$. This formula is independent of the choice from the distribution. It extends to zero from positive parameters. At fixed positive $\lambda$ the gap saturates at $\log 2$ as depth increases. The derivative recovers every layer, including the extra Euler loss when $p\mid m_p$. Summing with normalized place weights gives $2\sum_v n_v\delta_v'(0^+)=\log D$ over finite places. At rank 21 the contributions of 163 and 181 to this last sum are respectively zero and $\log 181$ including the factor two.

**Why the direct global bound stalls.** For this matrix the archimedean local value is
$(1+\lambda/2)\log(1+D^{\lambda/(1+\lambda/2)})$. The global lower comparison in A.1(3) already follows from the arithmetic-geometric mean inequality at each place. More generally take any invertible square matrix at two sites a unit distance apart. At a finite place diagonalize by integral invertible operations. At infinity use singular values. These changes and their inverses have operator norm one. Writing $s_i>0$ for the resulting local sizes, $k$ for the matrix size, and $w=1$ at finite places or $1+\lambda/2$ at infinity, we obtain
$$
 P_v=w\log\sum_i s_i^{\lambda/w}
     \ \ge\ w\log k+\frac{\lambda}{k}\log|\det M|_v.
$$
The determinant term sums to zero by the product formula, already yielding at least $H(M)=\log k$. Thus this comparison by itself on a single such matrix adds no independent restriction beyond these elementary facts. It leaves open coupled tests on several tensors, and genuine three-site constructions with a shared index. A promising next requirement is to encode the moving section and the field embeddings together with a height bound obtained **before** computing the contact ideal.

## An application to marks that uses the regulator theorem

Consider the torus obtained by restriction of scalars of the multiplicative group from a number field $F$ at good primes. Restrict the global marks to **ordinary units** $\Gamma=\mathcal O_F^\times$. Modulo torsion put $\Lambda=\Gamma/\Gamma_{\rm tors}$. Keep all places above each good rational prime together. On the profinite completion of the free lattice the [kernel calculation](../descent/QUOTIENT-DESCENT.md#what-even-all-the-local-quotient-values-forget) uses the maps
$$
 \lambda_p:\Lambda\otimes\mathbf Z_p\longrightarrow
             \prod_{w\mid p} F_w,\qquad u\longmapsto(\log_p u)_w .
$$
Indeed clearing the finite reduction groups by the recurrence and taking the depth-one logarithm tests precisely these maps. Restricting the calculation to ordinary units is valid since completion preserves injections of finitely generated abelian groups.

**Conditional on the external Theorem 1.2(i)** each $\lambda_p$ is injective, first over $\mathbf Q_p$ and then on the torsion-free lattice. So the entire kernel of all selected local output readings on this completion is
$$
                     \prod_{\ell\ {\rm omitted}}\Lambda\otimes\mathbf Z_\ell .
$$
Keeping the omitted logarithm maps separately would remove this kernel on the free completion. This does not turn a profinite point into a global unit. It does not give the same conclusion for arbitrary localized units or elliptic logarithms. In particular the [2-primary torus counterexample](../descent/QUOTIENT-DESCENT.md#a-family-invisible-at-every-order) uses an omitted prime and survives.

### An independent test at 727

Let $\theta^3-4\theta+1=0$. There is no rational root and the discriminant is 229. The units $\theta$ and $\theta-2$ both have norm $-1$. At $p=727$ the polynomial factors into one linear and one irreducible quadratic factor. In the basis $1,\theta,\theta^2$ compute
$$
 L(u)=\log(u^{p^2-1})/p\bmod p^2 .
$$
This only needs powering modulo $p^3$. If $u^{p^2-1}=1+pz$ then $L=z-pz^2/2\bmod p^2$. The two rows are
$$
 (422995,165388,435972),\qquad(227465,516069,112899).
$$
Modulo $p$ the second is 184 times the first. Yet their first two columns have determinant $217p\bmod p^2$. Thus the logarithms are independent over $\mathbf Q_p$ by an explicit minor. The field is totally real of degree three, so by Dirichlet's unit theorem this certifies the full ordinary unit rank at this prime. The first digit alone loses a direction. This is a finite certificate independent of the external general theorem.

Run `python3 scripts/check_norm_tensor.py`. The checks cover the two field presentations, their trace moments, reconstruction of products, splitting at 31 and the logarithm certificate. The general arguments are paper proofs for review.

## A three-site experiment that recovers a marked field

Take a nonzero integral **scalar** mark $z\in\mathcal O_K$. Keep the two tensors on the same lattice
$$
 T(x,y,t)=\operatorname{Tr}(xyt),\qquad
 T_z(x,y,t)=\operatorname{Tr}(zxyt).
$$
Solving $T(Ax,y,t)=T_z(x,y,t)$ gives a unique $A$ by nondegeneracy. It is multiplication by $z$. Thus in the recovered ring $\mathcal C(T)$ we have a distinguished element, even without choosing a vector representing 1. This is a reconstruction of a marked number field from the tensor **pair**, with the pair as extra input.

Here is a different question. Can numerical local tensor measurements alone see how deeply $z$ vanishes at each branch above a rational prime?

**Project consequence of A.1.** At an unramified rational prime $p$, choose a place of the splitting field above it. Give the three sites positive width $W=W(S)$. Take the direct sum $U_z=1\oplus T_z$ with one separate unit block on all three legs. This fixes a reference for the gap when all conjugates are divisible by $p$. In an ordinary integral basis the embedding matrix and its inverse are integral here. Applying the two transformations preserves every local value by the contraction rule in both directions. In split coordinates the entries on the diagonal are $1$ and the $\sigma(z)$. Put $a_\sigma=-\log_p|\sigma(z)|_v$ using the real logarithm to base $p$. These are nonnegative integers. The direct sum formula now gives
$$
 \delta(\lambda)=W\log(n+1)
       -W\log\left(1+\sum_\sigma p^{-\lambda a_\sigma/W}\right).
$$
The local coefficient norm is one. There is no distributional ambiguity in this expression. Its derivative at zero, multiplied by $n+1$, is $v_p(N_{K/\mathbf Q}z)\log p$.

More is true. From the **exact** gaps at $\lambda=kW$, $1\le k\le n$, recover
$$
      s_k=(n+1)\exp(-\delta(kW)/W)-1=\sum_\sigma(p^{-a_\sigma})^k .
$$
Newton identities recover the entire multiset of $p^{-a_\sigma}$ and hence all depths, each place repeated according to its residue degree. The values do not label the places. This is exact algebra, without a numerical stability assertion. For a completely split prime the multiset has one entry per branch. Scalar multiplication of the unanchored tensor would lose a common shift of the depths from the gaps.

**Separating equal total losses.** In $K=\mathbf Q(a)$, $a^3=2$, take
$z=(a-4)^2(a-7)$ and $z'=31$. At 31 the depth profiles are $(2,1,0)$ and $(1,1,1)$. The first follows by lifting the three roots modulo $31^3$ or from $4^3-2=2\cdot31$ and $7^3-2=11\cdot31$. Both derivatives are $3\log(31)/4$. Already the first finite sample distinguishes $1+1/31+1/31^2$ from $3/31$. The [test](../../scripts/check_norm_tensor.py) reconstructs the cubic polynomial of the three sizes from the power sums using rational arithmetic.

This experiment combines a field and an integral scalar. For projective contact we can avoid choosing such a scalar, as explained below. Even here the split local formula reduces to ordinary power sums. A stronger global application needs control of the cost of constructing the tensors and of comparing several marked tensors in shared coordinates. That is the remaining mathematical step.

## Projective marks without choosing a scalar

We can go further for the **contact** question. Fix a projective model, a point $P=[x_0:\cdots:x_m]$ over $K$, and a boundary cut out locally on the model by integral homogeneous forms $F_1,\ldots,F_r$ of common degree $d$. Assume $P$ is outside the generic boundary. Use the fractional ideal
$$
                      I=\sum_i\mathcal O_K x_i.
$$
Make a three-input integral tensor on $\mathcal O_K,\mathcal O_K,(I^{-d})^{\oplus r}$ by
$$
          T_{P,F}(a,b,(t_j))=\operatorname{Tr}_{K/\mathbf Q}
                          \left(ab\sum_j F_j(x)t_j\right).
$$
The ideal in the third argument is essential. Replacing $x$ by $cx$ replaces $I$ by $cI$. Transport $t_j$ by $c^{-d}$ to obtain exactly the same tensor under an integral lattice isomorphism. Thus no globally primitive coordinates or chosen generator of an ideal class are required. The projective model and boundary remain inputs.

At each prime $\mathfrak p$ over an unramified $p$, let
$$
 m_{\mathfrak p}=\min_j v_{\mathfrak p}(F_j(x))-d\min_i v_{\mathfrak p}(x_i).
$$
This is the local contact length. Divide the coordinates by a local generator of $I$ to see that the evaluated boundary ideal is exactly the ideal with that valuation. Over the completed splitting ring at $p$, the coefficient algebra splits integrally into embedding factors. In each factor choose a local basis of $I^{-d}$. The resulting row of $r$ coefficients generates the ideal of valuation $m_{\mathfrak p}$. An integral invertible change in that block of the third leg leaves one coefficient of that valuation and zeros elsewhere. Inclusion and projection discard the unused coordinates with norm one. Thus the anchored tensor $1\oplus T_{P,F}$ obeys exactly the previous gap formula with $a_\sigma=m_{\mathfrak p(\sigma)}$. The $n$ samples recover the **multiset of projective contact lengths**. This also proves independence of the local readings under changes of generators of the same ideal. The global archimedean norms still depend on the metrics.

In the atlas model $Y^2Z=X^3+576Z^3$, take the single linear form $X$. Its zero divisor is exactly $O+(0,24)+(0,-24)$ away from 2 and 3, since the restriction to the line is $Z(Y-24Z)(Y+24Z)$. Our tensor therefore reads the actual $m_p$ of [the marked curve](../jets/CONTACT-ATLAS.md#what-is-being-compared) directly from the section. At $[21]P$ the depths at 163 and 181 are 1 and 2. These give the Euler excesses 0 and 1 after the local correction. For $K=\mathbf Q$ the construction reduces to a binary diagonal with an anchor. It does not bypass the determinant obstruction by adding a redundant third leg.

**Remaining challenge.** The proof constructs and measures a tensor separately at each point. To derive the missing orbit estimate, one would need a bound on how these tensors vary together along the orbit which is stronger than bounding their entries by the ordinary height. The necessary global estimate does not follow from recovering local lengths.
