# Frobenius changes the level

**A compatibility test for our proposal.** On the smooth cubic the CM endomorphism lifts residue-field Frobenius. On the [arithmetic model built from sections](../foundations/GRADED-MODEL.md) the same morphism fails that condition. We can nevertheless compare successive levels by étale maps at the original good place. After ramification the number of levels gained agrees exactly with a torsion length in the [deformation of the arithmetic line](ARITHMETIC-DIGITS.md#a-flat-interpolation-and-its-cotangent-module). This gives a geometric interpretation of that length.

The [jet diagram](JET-RIGIDITY.md) distinguishes three operations. Witt Frobenius drops one ghost. The pointed section uses the CM lift to produce all the ghosts. Acting on an already modified point by that CM lift gives the level gain below. The [completed splitting](WITT-COMPARISON.md#a-splitting-through-all-orders) relates their formulas.

## Which Frobenius?

Work at a place of $K=\mathbf Q(\zeta_3)$ of residue size $b$ and characteristic $p\ge5$, with integer ring $W$. Let $E:Y^2=X^3+576$ and $\psi$ its CM lift of $b$-power Frobenius. Write $\alpha$ for its multiplier on the invariant differential. At an inert prime $\psi=[-p]$ since the trace at $p$ is zero. At a split prime use the Frobenius endomorphism of the **actual reduction of this twist**. It commutes with the Eisenstein action, hence lies in the quadratic field by the centralizer theorem for elliptic endomorphisms. It is integral, so belongs to the full Eisenstein ring, which acts upstairs. Its norm is $p$ and its differential reduces to zero. This selects the factor with $v_p(\alpha)=1$ among the roots of the Frobenius polynomial. Thus $v_p(\alpha)=1$ in both cases. See the [warning about twists](../foundations/FROBENIUS.md#a-twist-invisible-on-the-parameter-line).

Let $E_h$ be the [native modification](ARITHMETIC-MODIFICATION.md#the-local-operation) at stage $h$ over $W$, with $E_0=E$. All stages have the same generic fiber and the same $W$-points. Their special fibers for $h\ge1$ are disjoint affine lines indexed by $E(W/p^h)$, with every $W$-point specifying the next digit on its line.

**No lift on a fixed modified level.** For $h\ge1$ no $W$-endomorphism of $E_h$ reduces to the $b$-power Frobenius of its special fiber. Indeed a generic morphism of elliptic curves is an endomorphism followed by translation, or constant, and extends on $E$ by good reduction and properness of the target for the translating point. By functoriality of the modifications this induces the original morphism on $E_h$, by flatness and separatedness. In coordinates centered at a lift of a label and its image, the special-fiber map is linear on the line, since substituting $p^h T$ and dividing by $p^h$ kills all higher terms modulo $p$. Changes of center give affine maps. None is the polynomial $T^b$ as a morphism, even if its values on rational points agree.

There is a different obstruction on the infinite model over $W$. Its special fiber has identity $b$-power Frobenius by the [locally constant description](../foundations/GRADED-MODEL.md#what-space-does-the-ring-define). Reduction of $W$-points is injective there because it records every digit. A lifting endomorphism must fix all those points, hence is the identity generically by density and everywhere by flatness and separatedness. In particular $\psi$ cannot be that lift. One must keep the original curve in a comparison involving Frobenius.

## The shifted map

For each $h\ge1$ there is a unique map over $W$ with generic fiber $\psi$
$$
                    \Psi_h:E_h\longrightarrow E_{h+1}.                 \tag{1}
$$
It is étale. On the components it takes $A\bmod p^h$ to $\psi(A)\bmod p^{h+1}$. On each line in parameters translated from the identity at $A,\psi(A)$ it is multiplication by $\overline{\alpha/p}$. To see this, in a formal parameter $z$ over $W$ with integral unit differential at zero,
$$
 \psi(z)=\alpha z+\sum_{i\ge2}c_i z^i,\qquad
                 p\mid c_i\ (1<i<b),\quad c_b\equiv1\bmod p.
$$
This follows by reducing the map. Substituting $p^h T$ gives divisibility by $p^{h+1}$ and the claimed reduction after division. Equivalently the same-level map is constant on each reduced line, with value a rational center. The universal property of the next dilatation gives (1). The special-fiber slope is a unit and the generic isogeny is étale, proving the assertion by the criterion for morphisms between smooth curves.

The squares from $h$ to $h+1$ with vertical projections and horizontal maps (1) are cartesian. On the special fiber the inverse image of the next reduced centers is exactly the reduced centers, since the line maps are isomorphisms over the residue field. Dilatation commutes with flat base change, here along the étale map. Thus the shift persists on the inverse limit at this place. We make no assertion of finiteness on the modified models. Indeed some special components of the target are missed.

For a point $A\in E(W)$, let $A_0$ be the prime-to-$p$ torsion lift of its reduction. It is unique since $p\nmid\#E(\mathbf F_b)$ and fixed by $\psi$ because its reduction is fixed. The formal logarithm identifies the remaining summand with $pW$. In this splitting $\psi$ acts by $(1,\alpha)$, so
$$
  \psi^j E(W)=\{A:A\equiv A_0\bmod p^{j+1}\},\qquad
  v_p(\ell_E(A))=v_p(z(A-\psi A)).
$$
For a torsion input interpret both valuations as infinite. The label map in (1) is injective with image fraction $1/b$. At a first contact the largest $j$ for which the moving mark belongs to this image of $\psi^j$ on $W$-points is $k_p$. At rank 21 the values at 163 and 181 are zero and one respectively. This is a local test. The image fraction is not a probability estimate for the primes of that rank.

## A formula stable under ramification

Now use the native stages over a finite extension with uniformizer $\varpi$, absolute ramification index $e$ and residue field containing $\mathbf F_b$. Keep the original $\psi$. Define
$$
          \phi_e(h)=\min(h+e,bh)\qquad(h\ge1).
$$
The **last target level** admitting a morphism from stage $h$ with generic map $\psi$ is $\phi_e(h)$. Translate at the source and image lifts, substitute $\varpi^h T$ into the series above and divide by $\varpi^{\phi_e(h)}$. The resulting map on a special line is
$$
 \begin{cases}
   T^b,&(b-1)h<e,\\
   T^b+\overline{\alpha/\varpi^e}\,T,&(b-1)h=e,\\
   \overline{\alpha/\varpi^e}\,T,&(b-1)h>e .
 \end{cases}                                                         \tag{2}
$$
Before this level every image line reduces to a rational point so the map lifts one step more. At this level the polynomial is nonconstant, preventing further factorization through a finite set of centers. In the middle case even a polynomial vanishing at every residue input may be nonconstant on the line. Testing only the sections over the finite residue field would miss this obstruction.

The composites of (2) stay nonconstant. Thus the last target for $\psi^j$ is $\phi_e^{\circ j}(h)$, with
$$
 \boxed{\quad \phi_e^{\circ j}(h)-h
      =\sum_{i=0}^{j-1}\min\{e,b^i(b-1)h\}
      =\min_{0\le i\le j}\{(j-i)e+(b^i-1)h\}.\quad}                   \tag{3}
$$
Indeed until the first capped increment the level is $b^i h$, and from then on one adds $e$ at every step. For the last equality use the increasing costs and take the least expensive prefix before switching to $e$. This is exactly the [torsion length in the Rees cotangent module](ARITHMETIC-DIGITS.md#a-flat-interpolation-and-its-cotangent-module) at generator level $j$ and $v_\varpi(u)=h$. The differential of the shifted map in the scaled frames has valuation $je-(\phi_e^{\circ j}(h)-h)$, the complementary length. This compares numbers and does not identify the two modules.

An extra ramification factor $r$ takes $(e,h)$ to $(re,rh)$ and scales every target by $r$. With a residue extension of degree $f$ over $\mathbf F_b$ the native Frobenius on the **original** curve lifts by $\psi^f$. These iteration and scaling laws compose through intermediate fields. For the fixed base-changed model one keeps the old centers and uses the [aligned stages](ARITHMETIC-MODIFICATION.md#the-local-operation), without adding new residue classes to that model.

## Checks and precision

We evaluated five successive CM maps on actual points at 11 primes using Sage. In the parameter $-X/Y$, the shifted slopes at 163 and 181 reduce to 13 and 155 respectively. The two displacement depths are 1 and 2. We also [computed the formal series independently in PARI/GP](../../scripts/verify_frobenius_shift.gp). For each $j$ we used $\exp_E(\alpha^j\ell_E(z))$ through degree $b^j$. The coefficient there is a unit, so higher terms cannot lower the weighted order for $h>0$. Valuations above $j$ can be capped at $j+1$ because the linear term has valuation $j$.

At the split primes the approximation to $\alpha$ uses $A=\lceil(b^{j_{\max}}+1)/(p-1)\rceil+6$ digits. Up to $p^j$, the logarithm coefficients have valuation at least $-j$ by integration of the integral invariant differential. Thus both approximations to the inner series are integral and agree modulo $p^{A-1}$. The coefficient of order $i$ of the exponential has denominator dividing $i!$ by iterating the integral invariant derivative. Consequently the precision after substitution exceeds $j$ in the tested range $j\le3$. At 5 the multiplier is the exact integer $-5$. The 180 tests compare the weighted orders on both sides of each break and at equality with (3).

[Direct Sage check of CM slopes](../../scripts/verify_frobenius_shift.py) · [Finite arithmetic in Lean](../../formal/ArithmeticDigits.lean)
