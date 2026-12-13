# Which tensors are forced by the two removal arrows?

[The two-arrow pushout](EMPTY-CORNER.md) · [Arithmetic tensor comparison](NORM-TENSOR.md) · [Proposed object](ABSOLUTE-CANDIDATE.md)

**Project derivation for review.** On our marked cubic, two integral jet comparisons suffice to construct a family of three-input tensors measuring the entire orbit's contact ideals. No affine norm derivatives, plane equation, chosen differential or labelled boundary points have to be supplied to the reconstruction. The scheme structure and the meaning of the two marks matter. We distinguish three questions.

| Retained information | What follows |
| --- | --- |
| Abstract additive tangent diagram | An odd scalar-valued tensor on the tangent lattice cannot be natural under all its symmetries. |
| Underlying schemes of the comparison, with the base map forgotten | Their algebraic constants give a scalar ring and its trace tensor. |
| Two removal maps and the images of constant global jets on the rational cubic | The marked coset and its contact tensors are determined, even though the original point can be ambiguous. |

The second result uses the multiplication already present in the sheaf of functions. The third uses the incidence of a section with the identity. Neither derives the choice of the comparison category or the external analytic measurement rules.

## Which information restores multiplication?

Let $R=\mathbf Z[1/N]$, $A=\mathcal O_K[1/N]$ for a number field $K$, and take an ordinary base change of any nonempty box $X$ of our semiabelian scheme to $A$. Forget the map to $\operatorname{Spec}A$ but keep the scheme. This means composition of structure morphisms, **not** Weil restriction. We can work even with no chosen $R$ by recovering the rational primes inverted in the constants.

**Claim.** Take the subring of $\Gamma(X,\mathcal O_X)$ consisting of elements algebraic over $\mathbf Q$ in the generic function field. This is exactly $A$. For abelian schemes the whole ring of global functions is $A$.

Indeed $X$ is flat and its generic fibre is geometrically integral over $K$, a product of copies of the given group in ghost coordinates. Hence the generic fibre is schematically dense and the only elements of its function field algebraic over $\mathbf Q$ lie in $K$ (geometric integrality and characteristic zero). A generic constant regular on $X$ belongs to $A$ by pullback along the identity section. We need existence of this section for the proof, without choosing it for the extraction. Conversely all of $A$ acts by constants. In the abelian case the generic fibre is proper and geometrically connected, so every regular function there is constant.

Every removal map identifies these rings by pullback. In particular one can take the common algebraic constants on the diagram. The canonical map to their spectrum restores the base map. The integral closure of $\mathbf Z$ in the fraction field then gives the full integer ring for a number-field calculation, including at omitted primes. It does **not** restore a good reduction model at those primes.

For a finite free scalar algebra $A/R$ write $M_x$ for multiplication on its underlying module. Define
$$
                  T(x,y,z)=\operatorname{tr}_R(M_x M_y M_z).
$$
This is exactly the previous [norm tensor](NORM-TENSOR.md#an-extra-operation-on-the-recovered-corner). It requires no frame or norm map. We can also take the determinant of $M_x$ to recover the norm. Pullback in a retained tower of scalar extensions gives the inclusions and trace is transitive. One must retain the maps of a tower to distinguish different embeddings.

**Limit.** There is no canonical identification of this tensor with a nonzero trilinear form on the *Lie module* functorial for all group automorphisms. Inversion acts by $-1$ on that module, commutes with every linear transfer and removal, and fixes scalars. An invariant form $U$ would satisfy $U=-U$, hence vanish on these torsion-free targets. Even fixing a unit vector and the trace pairing on the abstract additive multiplicative probe leaves [two distinct cubic examples](NORM-TENSOR.md#a-sharp-cubic-test). Multiplication is being recovered on the ring of constants, where inversion acts trivially. This distinction prevents a circular claim of deriving multiplication purely from additive jet operations.

## The two marked outputs

Return to $R=\mathbf Z[1/6]$. Take the two shortest boxes of the atlas elliptic scheme in directions 5 and 7, their double box and the two prime-removal maps. Retain the commutative group schemes. [The pushout](EMPTY-CORNER.md#the-group-square) restores the elliptic scheme $E$ and the two arrows to it. For the marked calculation use only the images $U_5,U_7$ in this corner of the two marked singleton sections. We assume these are the outputs of constant jets of a common rational mark, or test this hypothesis as below. A collection of reduced outputs over unrelated residue fields would not provide these sections.

For a constant jet of $P$ the row $C_p(T)$ has value $[C_p(1)]P=[\# E(\mathbf F_p)]P$ in $E$. Counting on the recovered special fibres gives
$$
         U_5=[6]P,\qquad U_7=[9]P,\qquad W=U_7-U_5=[3]P .
$$
Conversely check $U_5=[2]W$, $U_7=[3]W$ and whether the finite étale fibre $[3]^{-1}W$ has a rational point. These conditions are sufficient and necessary for such a pair of outputs. This recognizes the output pair, without certifying arbitrary higher jet inputs. In the proposed application one can also use the [recognition of global sections](../descent/QUOTIENT-DESCENT.md).

Define $H$ to be the closure of the **rational** points of $E[3]$ over $\mathbf Q$. It is canonical on this recovered group. On $Y^2=X^3+576$ it consists of $O,(0,24),(0,-24)$. Indeed the nonzero 3-torsion abscissae satisfy $3X(X^3+2304)=0$, and 2304 is not a rational cube. The three sections stay distinct at every prime of $R$. These coordinates verify the description and play no role in defining $H$.

Form the finite étale isogeny $\pi:E\to E/H$. The section
$$
                Z=\pi(P)\quad\text{for any rational solution of }[3]P=W
$$
is determined uniquely. Any two solutions differ by an element of $H$. Properness extends the section over $R$. In fact, the ambiguity under the two outputs is exactly $H(\mathbf Q)$, and it persists even with all the singleton outputs at good primes since their counts are divisible by three. This statement concerns the images in the recovered corner only. Keeping the original marked jets with their initial projections would give more information.

**Why simply tripling fails.** At 7 our point reduces to $(5,1)$, an order-three point outside the displayed subgroup. So $[3]P$ meets the origin at 7 while $\pi(P)$ does not. The full geometric kernel of $[3]$ has nine points. Using it would introduce spurious contacts.

**Field qualification.** For number-field extensions of this example first form $H$ downstairs and then base-change it. Replacing rational 3-torsion by all torsion rational over the new field can change the subgroup. More generally, for singleton multipliers $c_i$ of gcd $d$, Bézout recovers $[d]P$ and all rational solutions differ by $E(\mathbf Q)[d]$. The same quotient construction applies where $d$ is invertible. There is no general implication that this subgroup is an independently specified boundary.

## The tensor of first contacts

For an infinite-order mark define the nonzero ideal $J_n$ by the scheme-theoretic equalizer of $[n]Z$ and zero in $E/H$. Thus $R/J_n$ is the coordinate ring of their coincidence locus. Since $\pi^{-1}(0)=H$ as schemes, this is exactly the ideal of intersection of $[n]P$ with the atlas boundary, including multiplicities. No choice of an equation of the boundary is needed. The mark in our example has infinite order, for instance by the Nagell–Lutz integrality test.

There is a way to extract precisely the first-rank excess **without factoring the contact ideals or enumerating every earlier return**. Write
$$
 D_n=\prod_{\ell\mid n,\ \ell\ {\rm prime}} J_{n/\ell},
 \qquad F_n=(J_n:D_n^\infty),\qquad V_n=\sqrt{F_n}.
$$
Here the product is empty at one, and saturation is the union of the ideal quotients by successive powers. At a good prime $p$, $[n]Z$ reduces to zero exactly when the order $r_p$ of $\bar Z$ divides $n$. Some factor of $D_n$ vanishes there exactly when $r_p$ is a proper divisor of $n$. Saturation therefore retains the full length at $r_p=n$ and removes all other primes. In particular
$$
              V_n/F_n=\operatorname{Nil}(R/F_n),\qquad
              \log\#(V_n/F_n)
               =\sum_{r_p=n}(m_p-1)\log p .
$$
Here $\operatorname{Nil}$ denotes the nilradical, including the zero module of cardinality one. This is the [fixed-orbit excess](../orbits/FIXED-ORBIT.md), not the slightly different all-contact Euler loss at primes dividing $m_p$.

The operation works directly at the level of lattices. For $A=\mathcal O_K[1/N]$ as above, write $A^\vee=\operatorname{Hom}_R(A,R)$. For each integral ideal $J\subset A$ construct
$$
                U_J:A^\vee\times A\times J\to R,\qquad
                U_J(f,a,j)=f(aj).
$$
The first argument is the full dual, canonically the inverse different under the trace pairing. In particular we do not require an integral trace pairing to be perfect at a ramified prime. Contraction at $a=1$ is the inclusion $J\hookrightarrow A^{\vee\vee}=A$. Jointly $U_{F_n}$ and $U_{V_n}$ recover the two lattices in the same ambient module, so their index records the excess. Even without a marked unit in the second leg, the span of all contractions there and on the third leg is exactly $AJ=J$.

On an unramified fibre, changing to embedding coordinates and their duals turns $U_J$ into the diagonal tensor of ideal depths used by the [three-site measurement](NORM-TENSOR.md#a-three-site-experiment-that-recovers-a-marked-field). This works with nonprincipal ideals. At a ramified fibre the contraction still works, even when the diagonalization argument does not. For the rational example one can also evaluate everything over $R$, where the unanchored tensor has just one coefficient. The ideal calculation does not require OpenAI's comparison theorem.

**Important order of operations.** Form $V_n$ downstairs before extending scalars when comparing the same excess in towers. For $w\mid p$ the inclusion length then scales by $e(w/p)$, so normalized log index is unchanged by $\sum_{w\mid p}e_w f_w=[K:\mathbf Q]$. Taking the radical again upstairs would count $e_w m_p-1$ in place of $e_w(m_p-1)$. Saturation itself commutes with these flat extensions. This separates the two meanings of first-layer cost.

## Exact tests and scope

For checking the geometric calculation use the familiar degree-three isogeny, with $b=576$,
$$
 (x,y)\longmapsto
 \left((x^3+4b)/x^2,\ y(x^3-8b)/x^3\right),\qquad
                  Y^2=X^3-27b .
$$
Substitution verifies the equation. The poles show that the preimage of the origin is precisely $H$, with simple pullback of a uniformizer at each of its three points. The pointed map is a homomorphism by rigidity and realizes the quotient. The same formulas work at every good prime here. The square root of the reduced denominator of the image abscissa generates the contact ideal away from 2 and 3, since the abscissa has a double pole at the origin.

The [exact test](../../scripts/check_intrinsic_tensor.py) uses known preimages to certify the ambiguity, rather than implementing a general rational division algorithm. For all three preimages through $n=21$ it compares the quotient denominator with the original homogeneous boundary ideal over the entire good open. Saturating by the maximal proper divisors agrees with testing all earlier multiples through rank 21. At 21 the test recovers the 48 certified prime contributions and the same 144-digit composite residual as the [atlas calculation](../../scripts/check_atlas.py). Only the certified part is known here to contribute exactly one extra factor of 181. The [Lean file](../../formal/IntrinsicTensor.lean) checks the additive ambiguity, constancy of the quotient orbit assuming the kernel, and the centroid and marked scalar uniqueness arguments assuming trace separation. The geometric and asymptotic statements are outside Lean.

This constructs an intrinsic **contact tensor** within the specified category. It gives no reason that the resulting nilradical should have subquadratic log size. Nor is a trace tensor on the scalar ring an identification with Alpöge's proposed object. The stronger open problem is to bound the growth using relations between the tensors before evaluating the contact ideals.
