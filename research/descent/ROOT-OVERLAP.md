# The horizontal comparison is an integral root stack overlap

[Two ordinary maps in towers](../foundations/TAME-RECONSTRUCTION.md) · [Finite free comparison](WILD-PRECISION.md) · [Splitting the linear objects](../foundations/STRATIFICATIONS.md)

**Project theorem using standard root stacks and flat descent.** At each finite local field the horizontal part of our comparison ring has an explicit integral descent interpretation, including in mixed characteristic and without a Galois hypothesis. Over all fields it is a precise enlargement of the ordinary tensor square over the maximal tame integers. We use the elementary quotient description of root stacks, see [Stacks Project, Tag 04V8](https://stacks.math.columbia.edu/tag/04V8) for the definition and references to Cadman and Abramovich–Graber–Vistoli. The relevant group scheme can have nonreduced special fibre.

## The overlap at one field

Fix the integer ring $R$ of a finite extension of $\mathbf Q_p$, with uniformizer $\pi$, residue field $k$, $W=W(k)$ and absolute ramification index $e=tw$ with $p\nmid t$ and $w$ a power of $p$. Write $Y=1+T=\lambda(\pi)$, $s_0=\lambda(p)-1$, using $s,t'$ for the source and target sections. Define
$$
       H_R=P_R/(s_0),\qquad V_R=P_R/(p),\qquad D_R=H_R/(p).
$$
The [comparison of equations](WILD-PRECISION.md#the-map-is-finite-free-before-truncation) from $\mathbf Z_p$ gives $F_R=p s_0$ up to a unit in a series presentation. Thus $H_R$ is finite free of rank $w$ over the source $R$ and
$$
              P_R=H_R\times_{D_R}V_R,\qquad
              V_R=(R/pR)[[T]] .                                       \tag{1}
$$
The intersection of the ideals of $p$ and a lift of $s_0$ in $R[[T]]$ equals their product because the latter series is nonzero modulo $\pi$. In particular $T$ on $H_R$ is nilpotent modulo $\pi$.

Let $c\in W^\times$ be the Teichmüller representative of $p/\pi^e$ modulo $\pi$. Choose $u\in1+\pi R$ with $u^t=p/(c\pi^e)$ by Hensel's lemma and set
$$
                 \varpi=\pi^w u,\qquad A=W[\varpi],\qquad
                             \varpi^t=p/c .
$$
Then $A$ is the maximal tame subring of $R$ over $\mathbf Z_p$. Its field is tame of the full prime-to-$p$ ramification index, with the full residue field. Composing it with any other tame subfield inside the given field cannot enlarge it, since the remaining degree is totally ramified of $p$-power degree and a composite of tame extensions is tame.

Use the $w$th root stack $\mathcal X$ of the closed divisor of $\operatorname{Spec} A$. Explicitly
$$
            \mathcal X=[\operatorname{Spec}B/\mu_w],\qquad
                      B=A[z]/(z^w-\varpi)
$$
with $z$ of weight one. It classifies a line with section and an identification of its $w$th tensor power with the trivial line and section $\varpi$. The line with section $\pi$ and identification by $u$ gives a map from $\operatorname{Spec}R$ to $\mathcal X$.

**Claim.** This map is a finite faithfully flat cover, and its twofold fibre product is $\operatorname{Spec}H_R$ with the two sections and ratio above. It identifies the groupoid law with multiplication of ratios.

Pull back to the chart $\operatorname{Spec}B$. The resulting ring is
$$
                    R[b]/(b^w-u),\qquad z\longmapsto\pi b .
$$
It is finite over the DVR $B$ and torsion free since $b$ is a unit and $\pi$ is regular. Its rank is $w$ by comparing ranks over $A$. This proves the cover assertion, including at $p=2$. An isomorphism between two pullbacks of the line, from target to source, is a unit $Y$ with
$$
                   t'(\pi)=s(\pi)Y,\qquad t'(u)Y^w=s(u).               \tag{2}
$$
The two maps from $R$ agree on $A$. These equations describe the full ordinary fibre product over the stack. In its ring $Y-1$ is nilpotent modulo the source uniformizer by (2), because $u\equiv1\bmod\pi$ and $w$ is a power of the residue characteristic. As a finite free $R$-algebra it can therefore evaluate the series in $P_R$. Its ratios on units are forced, and (2) gives $\lambda(\varpi)=1$ and hence $\lambda(p)=1$. This gives a map from $H_R$ to the ring of the overlap. Conversely, in $H_R$ we have $\lambda(\varpi)^t=1$, so $\lambda(\varpi)=1$ by the unit factor of $X^t-1$ at 1 and topological nilpotence of $T$. The two sections agree on $A$ and satisfy (2). The two ring maps are mutually inverse on the sections and $Y$. The description of isomorphisms proves the groupoid assertion.

In particular the finite horizontal comparison is a wild root construction on the **tame** trait. Replacing it by the ordinary overlap $R\otimes_A R$ drops the distinction between a ratio and its multiple by $\pi$.

## The ordinary overlap and its exact enlargement

Write $C_R=R\otimes_A R$. With scalar coefficients on the source, the target powers $t'(\pi)^i$, $0\le i<w$, are a basis because $R=A[\pi]$. The powers $Y^i$ with those same indices are a basis of $H_R$ by preparation. Thus the map $C_R\to H_R$ is an injection with diagonal entries
$$
                       1,\pi,\ldots,\pi^{w-1}.
$$
In particular the quotient has length $w(w-1)/2$ even when the ramification breaks vary. In the Galois case evaluating $Y$ at $\sigma(\pi)/\pi$ over all elements of wild inertia gives the integral interpolation lattice in the [generic product](WILD-PRECISION.md#the-two-components-in-a-galois-field). An arbitrary list of integral values belongs to this lattice exactly when the coefficients of its unique interpolating polynomial of degree $<w$ are integral. The determinant valuation of the evaluation matrix is the sum of the pairwise difference valuations of those ratios. Each row sees the sum $\delta_R+1-e$ away from the diagonal, by Galois invariance and the derivative of the prepared polynomial at the identity. Thus the valuation is $w(\delta_R+1-e)/2$.

Now pass to all finite fields in a fixed algebraic closure. Write $\bar R$ for their union of integers, $\mathfrak m$ for its maximal ideal, $A_\infty$ for the maximal tame integers, and
$$
          C=\bar R\otimes_{A_\infty}\bar R,\qquad
          H=\varinjlim_R H_R,\qquad F=H[1/p]=C[1/p].
$$
The finite injections into $H_R$ and flat base change of the horizontal comparison show that $C$ embeds in $H$. The formula for $C$ follows also by commuting tensor products with the filtered colimit. We have the following exact description inside $F$:
$$
           \boxed{\qquad C=\bar R+\mathfrak m H,\qquad
                 H=\{x\in F:\mathfrak m x\subseteq C\}.\qquad}           \tag{3}
$$
Indeed $t'(\pi)=\pi Y$ gives one inclusion in the first identity by the bases just computed. For the other, given $a\in\mathfrak m$ and $h\in H$, take a common finite field of definition and enlarge it by a totally tamely ramified extension of sufficiently high degree. The new absolute wild part $w$ is unchanged. The order of $a$ at the new uniformizer is at least $w-1$. The basis calculation there gives $ah\in C$. This proves the first formula.

For the second, if $x$ is represented in $H_R[1/p]$ and has a coefficient of negative valuation in an $H_R$-basis, choose $a\in\mathfrak m$ with smaller positive normalized valuation than that deficit. Over a finite $S$ containing both, $a x$ still fails to belong to $S\otimes_R H_R$. The extension from this last ring to $H_S$ is finite free and faithfully flat by (3) of [wild base change](WILD-PRECISION.md#the-map-is-finite-free-before-truncation), reduced by $s_0$. Membership after inverting $p$ therefore reflects back to the smaller ring, also in every larger field. Equivalently use the basis starting with one. Thus $ax\notin H$. This proves (3).

The gap between the two rings is killed by the whole maximal ideal, yet is nonzero. By [source reduction](../foundations/PERFECTED-DISC.md#normalize-the-precision-at-the-source-residue-field),
$$
                   H/\mathfrak m H
              =\overline{\mathbf F}_p[s_0^{1/p^\infty}]/(s_0),
             \qquad C/\mathfrak m H=\overline{\mathbf F}_p .
$$
Only finitely many terms are needed in each class. All positive exponents less than one give lost nilpotent directions. This describes exactly what ordinary integral descent over the maximal tame subfield fails to retain in the arrow ring.

[The resulting linear objects and their morphisms](../foundations/STRATIFICATIONS.md)
