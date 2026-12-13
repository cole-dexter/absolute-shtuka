# From a top-degree inequality to small tangent vectors

[The rational inequality](LOG-HEIGHT.md) · [One common differential](../foundations/DERIVATION-BASE.md) · [The local logarithmic target](../deformation/EULER-LENGTH.md)

**Conditional exposition and adaptation.** The implication here is due to [OpenAI, *Vojta's conjecture and strong Bombieri–Lang*, §§9–10](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L4921-L5631). We give the qualitative rational version needed for our field construction. Its global hypothesis is (1) of [the rational-point argument](LOG-HEIGHT.md) for **all** smooth projective pairs over $\mathbf Q$. We do not assume the conclusion for varying fields.

Use a sequence of rational points $y$ on a fixed smooth geometrically integral projective $Y/\mathbf Q$, generic over $\mathbf Q$ with height $O(H)$ for a scale $H\to\infty$. Here and below we can take limits on a nonprincipal ultrafilter. Generic means that no fixed proper closed subset contains the point on a set in that filter. The same holds geometrically by taking the finite union of conjugates. Write $E$ for a reduced strict normal crossings divisor.

Put $B=\Omega^1_Y(\log E)$ and $T=B^\vee$, with model metrics at good primes and fixed continuous metrics elsewhere. At a good prime $p$ the contact direction in $T_y^0/pT_y^0$ is
$$
                  \theta_p=\sum_a v_p(t_a(y))\operatorname{res}_a
                                      \pmod p
$$
in a chart with branch equations $t_a$, using the integral lattices with superscript 0. This functional on $B$ kills ordinary differentials. Multiplying a branch equation by a unit leaves it unchanged. It is zero at all but finitely many primes for each input.

**Assertion.** There are $\dim Y$ independent rational tangent vectors $v_j$ of norm at most $\exp(o(H))$ at infinity, integral at a fixed finite omitted set, with
$$
               p v_j\ \in T_y^0,\qquad
               p v_j\bmod p=c_{j,p}\theta_p,\quad c_{j,p}\in\mathbf F_p . \tag{1}
$$
Here the little-oh is in the ultrafilter. Enlarging the finite set or changing fixed metrics costs only bounded factors.

## What is needed for a line

For a rational line $U\subset B_y$ let $h_U$ be the height of the tautological **subbundle** at $(y,U)$ and
$$
                 N_U=\sum_{p:\ \theta_p(U^0)\ne0}\log p ,
$$
using the primitive local lattice in the line. We need
$$
                              h_U\le N_U+o(H).                            \tag{2}
$$
The line may vary arbitrarily. To see sufficiency, impose (1) at finite places on a rational lattice $\Lambda$ of vectors. Its dual consists of integral cotangent vectors whose pairing with $\theta_p$ vanishes modulo $p$. Choose a shortest nonzero element $u$ of the dual at infinity with Euclidean metrics. On its line it is primitive **in this dual lattice**. Thus its ordinary cotangent norm is $p^{-1}$ at the primes counted by $N_U$, one at the other good primes, and comparable to one at the omitted primes. The height formula gives
$$
                -\log\lambda_1(\Lambda^\vee)=h_U-N_U+O(1).
$$
Transference gives $\lambda_{\dim Y}(\Lambda)\lambda_1(\Lambda^\vee)\ll_Y1$. Indeed opposite successive minima have product at least one by integral pairing, and Minkowski's second theorem bounds the product of all pairs using reciprocal covolumes. This proves the assertion from (2).

## A fixed sheaf on a fixed model

We recall the geometric part of the cited §9 since a bound only for the canonical divisor on $Y$ would not suffice. On any such smooth projective model $Z$ at a generic sequence $z$ of height $O(H)$ define
$$
                 \alpha(M)=\lim h_M(z)/H.
$$
A line bundle defined over a finite extension is allowed, using normalized heights. This is a Galois-invariant movable numerical curve class. It is nonnegative on effective divisors by genericity, and kills a numerically trivial class $L$ by applying positivity to $A\pm kL$ for every positive integer $k$ and ample $A$. Thus it is in the dual cone to the pseudoeffective cone.

Suppose $M\to\Omega_Z^1(\log B_Z)$ is a generically nonzero map of a line bundle over $\mathbf Q$. Omit the branches with generically zero residue from the boundary to obtain $B_J$. Their residues vanish identically by regularity. We claim
$$
              \alpha(M)\le\lim N^{(1)}(B_J,z)/H.                          \tag{3}
$$
Here we can use the union count, since our top-degree hypothesis uses that count. We summarize the geometric dependencies explicitly.

* Use the Harder–Narasimhan filtration for $\alpha$ on $P=\Omega_Z^1(\log B_J)$ and additivity of extreme slopes under reflexive tensor products, as in [Greb–Kebekus–Peternell, Propositions 2.23, 2.27 and Theorem 4.2](https://arxiv.org/abs/1408.4308). If (3) fails, the term $\mathcal H$ consisting of all nonnegative factors has positive rank $h$ and $\alpha(\det\mathcal H)\ge\alpha(M)$. Indeed the quotient has negative maximal slope, so the positive line maps into $\mathcal H$. The remaining quotient there has nonnegative degree including any divisorial torsion. These filtrations descend to $\mathbf Q$. For the complex versions one spreads inclusions with torsion-free quotient in a flat family and specializes to $\overline{\mathbf Q}$, preserving determinant class. This preserves the extremal slopes and ranks. Uniqueness gives descent for the successive maximal destabilizing subsheaves, using invariance of $\alpha$.
* The generic annihilator of $\mathcal H$ is algebraically integrable. For $h<\dim Z$, the log tangent subsheaf $(P/\mathcal H)^\vee$ has positive minimum slope and its quotient in $P^\vee$ has nonpositive maximum slope. The bracket modulo the subsheaf is tensorial and vanishes by the slope signs. Saturation in the ordinary tangent bundle preserves involutivity and positive minimum slope, since passing from an image of full rank to a larger torsion-free quotient adds effective determinant. Use Campana–Păun, *Foliations with positive slopes and birational stability of orbifold cotangent bundles*, Theorem 1.1. Thus $h$ rational first integrals have differentials spanning $\mathcal H$ generically. In the full-rank case use a transcendence basis. For descent, existence with fixed degree bounds is constructible, so complex first integrals can be taken over $\overline{\mathbf Q}$. Expanding in a basis of a finite constant extension gives rational first integrals from which $h$ independent differentials can be chosen.
* Resolve the rational map given by these functions and use Abramovich–Denef–Karu, *Weak toroidalization over non-closed fields*, Theorem 1.1, with the inverse boundary prescribed. As in [the determinant argument of §9](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L5100-L5196), obtain a modification $\psi:Z'\to Z$ and a dominant toroidal morphism $g:(Z',B')\to(W,D_W)$ with $\dim W=h$, smooth proper models, $B'$ containing the inverse support of $B_J$. The log differential from $W$ is a subbundle, since in toroidal coordinates its exponent matrix has a nonzero maximal minor in characteristic zero. Hence the generically factored determinant map from $\psi^*\det\mathcal H$ lands everywhere in $g^*(K_W+D_W)$. Write $V$ for its zero divisor.

One has $g^{-1}D_W\subset\psi^{-1}B_J\cup V$ in support. Over the target boundary the log subbundle has a nonzero residue in the fibre, by pulling back a vanishing boundary equation. Away from $\psi^{-1}B_J$ the original determinant lies in the exterior power of the ordinary differential image. A nonzero decomposable vector there spans a plane contained in that image, impossible for the displayed subbundle. The support inclusion spreads outside a fixed finite set. Apply the rational hypothesis to the generic image $w$ of the lifted $z'$, of height $O(H)$ by fixed rational evaluation. Then
$$
 h_{\det\mathcal H}(z)+h_V(z')
   = h_{K_W+D_W}(w)+O(1)
   \le N^{(1)}(D_W,w)+o(H)
   \le N^{(1)}(B_J,z)+h_V(z')+o(H).
$$
The $\epsilon$ in the rational hypothesis can be arbitrarily small on this fixed model. Cancellation proves (3).

## Making the line vary

If (2) fails by a positive multiple of $H$, then $(y,U)$ has height $O(H)$, since $C A_Y-M_1$ is ample for large $C$ with $M_1$ the tautological subbundle. Resolve the closed rational locus of this sequence in the projective bundle. It is geometrically integral since its generic point has rational coordinates in an ultrapower of $\mathbf Q$ in which $\mathbf Q$ is relatively algebraically closed. The resolution dominates $Y$, so the pulled-back tautological line maps generically injectively to the log differentials after resolving the boundary.

There are two losses to control. Fix a positive integer $N$. For each contact tuple of total order between 1 and $N$ principalize the locus over the corresponding intersection where the combination of residues with those coefficients vanishes on the tautological line. Include the reduced inverse boundary and these inverse supports in a strict normal crossings divisor on the resulting model $Z_0$. These are finitely many tests. One may take products of conjugate ideals before principalizing. Each factor of an invertible product is locally invertible. All the data spread outside finitely many primes.

Starting at $Z_0$ do $m$ rounds of blowing up intersections of pairs of distinct boundary divisors, working on the strict transforms of the divisors present at the start of each round. Those old transforms are disjoint at the end of the round. Each trait ending at a crossing therefore encountered a centre in each round, losing at least one from its total order there by [the subtraction rule](CONTACT-FRAMES.md#choosing-the-axes-and-the-modifications). Its initial boundary order exceeded $m$. A section through at most one component never encounters a subsequent centre.

Apply (3) on the final model. At a prime meeting only one final component with generically nonzero residue on the line, the downstairs orders equal the order upstairs times the generic multiplicities of the pullback. If their sum is at most $N$, the corresponding test vanishing locus misses the generic point of that component. Its inverse support is a union of components, so it misses this single-component contact outside the fixed bad set. Thus the prime is detected by $\theta_p$ on the saturated line. This includes the possibility of cancellation at an original crossing.

All remaining primes in (3) have either order exceeding $N$ against $E$ downstairs or order exceeding $m$ against the initial divisor on $Z_0$. Their total cost is $\le O(H)/N+O_N(H)/m+O_{N,m}(1)$ by the effective divisor heights. The first constant is independent of both choices. Take the limit first along the points, then in $m$, finally in $N$. This proves (2) and hence (1). This argument gives no effective bound for the height at which a particular small tangent exists.
