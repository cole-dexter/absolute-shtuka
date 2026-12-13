# Two limits of the same arithmetic diagonal

[Construction](ARITHMETIC-DIAGONAL.md) · [Recovery from two maps](TAME-RECONSTRUCTION.md) · [Tate target](../deformation/TATE-TARGET.md) · [Precision loss](../descent/WILD-PRECISION.md)

**Project calculation.** At a fixed prime $p$, extending to all fields and then working in ordinary infinitesimal order loses *every order beyond one*. Keeping the completed comparisons at finite fields first, followed by source reduction and a different measure of precision, retains all rational valuations. Neither result requires a height conjecture.

## Collapse with ordinary infinitesimal order

Fix an algebraic closure and put $\bar R=\mathcal O_{\overline{\mathbf Q}_p}$. For each finite field inside it take the [completed ring](ARITHMETIC-DIAGONAL.md#the-universal-ring-at-a-finite-place) $P_R$ of its ring of integers, with augmentation ideal $I_R$. Write
$$
       P=\varinjlim_R P_R,\qquad I=\ker(P\to\bar R).
$$
By [finite freeness](../descent/WILD-PRECISION.md#the-map-is-finite-free-before-truncation) the maps are injective. By exactness of filtered colimits, $I=\bigcup I_R$ and $I^n=\bigcup I_R^n$ as submodules, without any assertion that the powers contract unchanged at an individual step.

Now $I/I^2=L_\infty$ is a [divisible torsion module](../deformation/TATE-TARGET.md#the-directed-limit). Hence its tensor square over $\bar R$ vanishes. Indeed, in a pure tensor take a power of $p$ killing the first factor and divide the second by that power. Multiplication surjects from this tensor square to $I^2/I^3$. It follows that
$$
                  I^2=I^3=\cdots=\bigcap_{n\ge1}I^n\ne0 .
$$
For the last inequality use $T^2\ne0$ already in $\mathbf Z_p[[T]]/(pT)$ and injectivity in the tower. In particular
$$
      \varprojlim_n \varinjlim_R P_R^n
         =\widehat P_I=\bar R\oplus L_\infty,\qquad L_\infty^2=0 .
$$
The splitting is by the source. The opposite order $\varinjlim_R\varprojlim_n P_R^n=P$ has a nonzero kernel on mapping to this square-zero ring. One cannot reconstruct the tower by retaining even all fixed-order colimits.

## Normalize the precision at the source residue field

Instead reduce $P_R$ modulo the source maximal ideal. This gives $k_R[[T_R]]$ with $k_R$ the residue field. Put $e_R=v_R(p)=w_R t_R$ with $w_R$ a power of $p$ and $p\nmid t_R$. In this paragraph $t_R$ denotes an integer. Define
$$
                  s_R=(1+T_R)^{t_R}-1,\qquad s=\lambda(p)-1 .
$$
Then $s_R$ is a coordinate and $s=s_R^{w_R}$. Indeed every unit has ratio one after reduction. In particular the coordinate is independent of the uniformizer. In $S/R$ one has exactly
$$
                    s_R\longmapsto s_S^{w_S/w_R}
$$
by the injectivity of Frobenius in the reduced ring and compatibility of $s$. The source reduction of the full directed union thus gives
$$
   P/\mathfrak m_{\bar R}P =
        \bigcup_{j\ge0,\ k/\mathbf F_p\ \mathrm{finite}}
                    k[[s^{1/p^j}]] .                                   \tag{1}
$$
Unramified extensions and the successive $p$-power roots of $p$ realize all the indicated fields and orders. The equality of the quotient with the colimit of the reductions follows since any finite sum involving elements of $\mathfrak m_{\bar R}$ is already defined at a common finite stage.

The order in $s_R$ **divided by** $w_R$ is invariant through arbitrary extensions. To retain terms of normalized order at most $b\ge0$, take the quotient by $s_R^{\lfloor b w_R\rfloor+1}$ at each stage. These transition maps are injective. Completing (1) for this normalized order gives
$$
  \left\{\ \sum_{q\in\mathbf Z[1/p]_{\ge0}} a_q s^q\ :\
       a_q\in\overline{\mathbf F}_p,\quad
       \#\{q\le b:a_q\ne0\}<\infty\text{ for every }b\ \right\}.
$$
Indeed each finite truncation occurs at a finite field and a finite denominator. This perfect ring is the completed perfection of the formal multiplicative disc. Frobenius multiplies all orders by $p$. The Galois action in this description is on residue coefficients, so the wild action cannot be recovered from this reduced ring.

## What a value becomes

Write $v(p)=1$. For every $x\in\overline{\mathbf Q}_p^\times$, the reduction of its universal ratio in (1) is
$$
                             \lambda(x)=(1+s)^{v(x)} .
$$
For a nonnegative or negative rational exponent $a$ take the unique $p$-power root in the perfect ring and the unique prime-to-$p$ root with constant term one, using ordinary integral powers for the numerator. This agrees with the calculation at $R$ since $v(\pi)=1/e_R$. If $a\ne0$ the leading normalized order of $(1+s)^a-1$ is $p^{v_p(a)}$, with $v_p$ now applied to a **rational exponent**. This follows by taking out the $p$-power part, since a $p$-adic unit exponent has nonzero linear term. Thus the full expansion is injective on rational valuations. The order of the first nonzero term alone would lose the unit part.

For example if $p=5$ and $v(x)=15$, the expansion in $s$ starts with $1+3s^5$. After adjoining a fifth root of $5$ the same reading in the new local coordinate starts with $1+3s_S^{25}$. Normalized precision five suffices in both fields. This is a result **after** source reduction. The sharper [integral precision test](../descent/WILD-PRECISION.md#sharp-precision-when-the-lower-field-is-unramified) uses information in torsion coefficients which disappear on reduction.

The two constructions preserve different parts of the original comparison. The square-zero quotient records the cyclotomic differential and sees ramification through its lattice. The perfect residue ring distinguishes all orders of contact. In particular the ordinary cotangent at its augmentation is zero, since every element in the kernel is a $p$th power there. One cannot recover the differential simply by differentiating this ring.

[Explicit power and tower checks](../../scripts/check_arithmetic_diagonal.py)
