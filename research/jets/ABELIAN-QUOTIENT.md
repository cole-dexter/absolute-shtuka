# How many ghosts does a group need?

[Elliptic transfer](JET-TRANSFER.md) · [Simultaneous quotient](MIXED-QUOTIENT.md) · [Proposed object](../foundations/ABSOLUTE-CANDIDATE.md) · [Interactive calculation](../../docs/structure.html)

**Project derivation for review.** Start without a polynomial or a degree. Look for the shortest block of consecutive ghosts which can be recovered, up to integer multiplication, after shifting a longer jet. This experiment recovers the degree of the minimal polynomial of Frobenius, the polynomial itself and an integral quotient, within a specified class of maps. The quotient still exists when *all* its first derivatives vanish in the residue field.

For the Jacobian of $y^2=x^5+x^2+2$ at 5, the shortest block has length **four**. The least multiplier after one shift is **25**. Its quotient has a tangent map with content **5**. The ratio **5** recovers a single prime. Here the test includes every origin-preserving scheme map over $\mathbf Z_{(5)}$. In groups with extra endomorphisms the choice of maps can change the experiment.

## Scope and standard input

Use a positive-dimensional semiabelian scheme $G$ of dimension $g$ over a good open of $\operatorname{Spec}\mathbf Z$ with 2 and 3 inverted. Locally at $p$ work over $\mathbf Z_{(p)}$. Use [ordinary arithmetic jets](WITT-COMPARISON.md#established-inputs-and-conventions) $J_m G$ of length $m+1$, with generic ghosts $P_0,\ldots,P_m$. The Witt shift $\Phi$ drops the first ghost. Write $F$ for Frobenius on $G_{\mathbf F_p}$. Group laws are written additively. A **scalar** map has generic output ghosts given by an integer matrix on the input ghosts. For an abelian scheme with $\operatorname{End}_{\mathbf Q}(G_{\mathbf Q})=\mathbf Z$, rigidity and the product decomposition make all pointed scheme maps scalar.

Let $C(T)=\sum_{j=0}^d c_j T^j$ be the monic minimal polynomial of $F$ over $\mathbf Q$. Then
$$
 c_d=1,\qquad c_0=\epsilon p^h,\quad \epsilon=\pm1,\quad
 1\le h\le d,\qquad p^{h-j}\mid c_j\quad(0\le j\le h).
 \tag{1}
$$
Indeed standard finite-field theory gives annihilators for a torus (roots $p$ times roots of unity) and an abelian variety (Weil numbers of weight one). Their product kills the extension since the quotient polynomial lands in the torus. Endomorphisms are torsion-free, as multiplication by a nonzero integer on the source is surjective. Thus the monic rational minimum divides an integral monic polynomial, is integral and annihilates $F$ as an actual morphism. Each root $\alpha$ and $p/\alpha$ is integral, so the constant has only $p$ as a possible prime factor and $T^d C(p/T)/c_0$ is monic integral. Differentiating $C(F)=0$ gives $p\mid c_0$. This proves (1).

## A characterization by arrows

For a length $k\ge1$ and $r\ge1$ seek a scalar map
$$
 s:J_{k-1}G\longrightarrow J_{k+r-1}G,\qquad \Phi^r s=[D],\quad D>0 .
$$
Then the smallest $k$ is $d$, independently of $r$. At this length the least $D$ and the map are
$$
 \boxed{D=p^{r+h-1},\qquad Q_i=\sum_{j<d}[a_{ij}]P_j,\qquad
              \sum_{j<d}a_{ij}u^j=D u^{i-r},\qquad u=T\bmod C .} \tag{2}
$$
The rows are computed in $\mathbf Q[T]/C$ and are integral. The map is unique even with a specified larger admissible $D$. Reading the row $i=r-1$ gives $a_{r-1,j}=-D c_{j+1}/c_0$, recovering $c_0$ from the last entry and then the whole polynomial.

**Why the block cannot be shorter.** Modulo $p$ all ghosts are the iterates of $F$ on the initial point, as morphisms. The projection to that point is surjective and smooth. If the row at $r-1$ is the polynomial $A$, then $F A(F)=[D]$. The nonzero polynomial $TA-D$ has degree at most $k$. For $k=d$, every pair of successive rows satisfies $A_{i+1}=u A_i$ in $\mathbf Z[u]$ by the same reduction and minimality. Since $c_0\ne0$, the prescribed last block now forces (2).

**Why these rows are integral maps.** Put $v=p/u$. For $j\ge1$ multiply $C(u)=0$ by $p^{j-1}u^{-j}$ to get
$$
 \epsilon p^{h-1}v^j
   =-\sum_{1\le t<j} c_t p^{t-1}v^{j-t}
    -\sum_{t\ge j} c_t p^{j-1}u^{t-j},                                  \tag{3}
$$
with $c_t=0$ for $t>d$. In the first sum every coefficient is divisible by $p^{h-1}$. Induction proves $p^{h-1}\mathbf Z[v]\subseteq\mathbf Z[u]$. Thus for $i<r$ the two successive rows are divisible by $p^i$ in $\mathbf Z[u]$ and after division still obey the recursion. Their values modulo $p$ are related by $F$.

On a completed flat smooth chart with Frobenius lift $\sigma$, the second divided value differs from $\sigma$ of the first by a point of depth one. Multiplication by $p^i$ gives depth at least $i+1$. For $i\ge r$ the input congruence of depth $i-r+1$ gains $r+h-1$ levels. These are the [ghost congruences](WITT-COMPARISON.md#a-splitting-through-all-orders). Triangular Witt inversion gives regular functions in the local rings, since divisibility by each fixed power of $p$ can be tested after completion. Take affine opens about the special image of the first ghost. The other images specialize into the same open by Frobenius. Shrink the source to their common preimage and apply inversion to the affine functions. Relations and gluing follow by flatness and generic agreement, as in the [integral jet construction](JET-OPERATORS.md#how-the-two-fields-fit-together).

**Why no smaller multiplier works.** If $d=1$ the first row itself requires $p^r\mid D$. Otherwise use the $p$-adic completion of $\mathbf Z_p[X]$, $\sigma X=X^p$. In a formal logarithm frame choose a basis vector $e$ and input ghosts
$$
 P_0=0,\qquad P_j=\exp_G(p X^{p^{j-1}}e)\quad (1\le j<d).
$$
These satisfy the ghost criterion. The logarithm and exponential on depth one preserve all depths. Integrating the invariant differentials along the radial variable shows that the homogeneous degree $n$ denominators of the logarithm divide $n$. The divided series $\ell(pZ)/p$ is integral, restricted and the identity modulo $p$, and has a restricted inverse by iteration.

In $\ell(Q_{i+1}-\sigma Q_i)$ the coefficient of $X^{p^{d-1}}e$ is exactly $-p a_{i,d-1}$. No other term reaches this degree. Consequently
$$
                         p^i\mid a_{i,d-1}\qquad(0\le i<m),\quad m=d+r-1 . \tag{4}
$$
At $i=r-1$ this demands $p^{r-1}\mid D/c_0$, proving the minimum. The proof of sufficiency and this last obstruction still apply for a nonminimal monic annihilator satisfying (1) **if** the output is required to satisfy that recurrence and the last block is prescribed.

## All scalar maps at once

In fact for $m=d+r-1$ with $r\ge1$ the lattice of possible initial rows is exactly
$$
          \operatorname{Hom}_{*,\mathrm{scalar}}(J_{d-1}G,J_mG)
                   \simeq p^{h-1}v^r\mathbf Z[v].                      \tag{5}
$$
For $d=1$ this is $p^r\mathbf Z$ by the row recursion and the construction above. For $d\ge2$ condition (4) on integral rows is also sufficient. Indeed the companion recursion gives
$a_{i+1,0}=-c_0 a_{i,d-1}$ and $a_{i+1,j}=a_{i,j-1}-c_j a_{i,d-1}$ for $j>0$. Induction gives $p^{i-j}\mid a_{ij}$ when $j<i$. Now the difference $Q_{i+1}-\sigma Q_i$ is
$$
 \sum_{j<d-1}[a_{ij}](P_{j+1}-\sigma P_j)
 -[a_{i,d-1}]\left(\sigma P_{d-1}+\sum_{j<d}[c_j]P_j\right).
$$
The bracket on the right has depth at least one by $C(F)=0$. Each term thus has depth at least $i+1$.

Write $A_0=p^{h-1}v^r B$ over the rationals. Let $\kappa_u,\kappa_v$ extract the last coefficient in the two power bases. Both have length $d$, since $u=p/v$. One has
$$
 \kappa_u(f)=-\epsilon p^{1-h}\kappa_v(v^{d-2}f).
$$
Check the basis $v^{-(d-2)},\ldots,1,v$. Both sides vanish except at $v$, where the left side is $-p/c_0$. Hence
$$
             p^{-i}\kappa_u(u^i A_0)=-\epsilon\kappa_v(v^{m-1-i}B).
$$
As $i$ runs from 0 to $m-1$, the right side tests at least the first $d$ powers. The pairing $\kappa_v(v^a v^b)$ for $0\le a,b<d$ is unimodular, with zeroes before the antidiagonal and ones on it. Thus (4) forces $B\in\mathbf Z[v]$. Conversely this membership gives integral rows by (3) and all the required pairings by integrality of the monic polynomial of $v$. This proves (5).

## The quotient when first derivatives fail

Let $D_pG$ denote the dilatation at the identity of the $p$-fibre. For $m=d+r-1$ the universal homomorphism to a separated commutative group killing (2) is
$$
      b:J_mG\longrightarrow J_{r-1}D_pG,\qquad
                   U_i=\sum_{j=0}^d[c_j]P_{i+j}\quad(0\le i<r).         \tag{6}
$$
This is a faithfully flat surjection, locally of finite presentation. Its kernel is the flat closure of the generic transfer image. It kills every map in (5).

**Construction.** Each $U_i$ reduces to the identity. Its successive differences $U_{i+1}-\sigma U_i$ have depth at least $i+2$, since $p\mid c_0$ and the input differences have depths at least $i+j+1$. Passing to the dilatation costs one level and gives precisely the required ghost congruences. Invert the ghosts as above. Generically, adjoining the initial $d$ ghosts to the $r$ outputs is an invertible change of variables by monicity. The kernel is the recurrence graph, covered by (2) since the last $d$ ghosts there are an isogeny and $c_0\ne0$ makes the last-block projection of the graph an isogeny. Equivalently, the first $d$ rows of (2) form the nonsingular matrix of multiplication by $D u^{-r}$.

**The fibre calculation.** Use additive Witt groups $W[n]$ of length $n$ in characteristic $p$. On the vertical subgroup over the identity use the [divided logarithm](JET-PUSHOUT.md#the-vertical-group-and-the-last-digit) in $g$ coordinates. The proof there applies componentwise to the multivariable formal law using $V(t)V(s)=pV(ts)$ and the integral series above. Thus the vertical source is $W[m]^g$ and the entire special target is $W[r]^g$ via $\ell(pZ)/p$ on the dilatation. The restriction of (6) truncates to $W[r]^g$ and then applies, coordinatewise,
$$
         L=[c_0/p]V_W+\sum_{j=1}^d[c_j]F_W^{j-1}.                       \tag{7}
$$
Indeed over an algebraically closed residue field with Witt Frobenius $\sigma$, lift a vertical point to $Y$ of depth one with ghosts $\sigma^iY$. Its vertical coordinate is $x=\sigma(\ell(Y)/p)$ while the target reads $C(\sigma)\ell(Y)/p$. Since $V_W=p\sigma^{-1}$ on these points, this gives (7). The source is smooth, so the equality holds as morphisms.

Let $a=\min\{j:p\nmid c_j\}$. Every output slot of $L$ is
$\sum_{j\ge1}\bar c_j X^{p^{j-1}}$ in the corresponding slot $X$, plus terms from earlier slots. Monic elimination in order makes the map finite free and surjective. The single-slot polynomial has inseparable degree $p^{a-1}$ and $p^{d-a}$ distinct roots over each prescribed value. For the **finite factor** of the vertical map on $g$ coordinates we obtain
$$
 \operatorname{rank}\ker L^{\times g}=p^{(d-1)rg},\qquad
 \#(\ker L^{\times g})(\overline{\mathbf F}_p)=p^{(d-a)rg},\qquad
 \operatorname{rank}(\ker L^{\times g})^0=p^{(a-1)rg}.
 \tag{8}
$$
The full vertical map also forgets $(d-1)g$ affine coordinates. The full group kernel is usually positive-dimensional.

Locally for the faithfully flat topology over $G_{\mathbf F_p}$, choose a section of the smooth initial projection. After translation, the map to the product of this base and the special target is just the vertical map over the base. This proves flatness and surjectivity there and hence on the special fibre. Both jet schemes are smooth over the ground base, so fibrewise flatness gives flatness of (6). The kernel, a base change of (6), is flat and thus the closure claimed above. Every homomorphism killing (2) kills this closure by separatedness, and descends uniquely by faithfully flat descent. The row recursion proves the last assertion for (5).

## The prime hidden in the tangent lattice

Write $R=\mathbf Z_{(p)}$. In Witt coordinates a ghost differential has weight $p^i$ in slot $i$. Each output row of $db$ is a shift of
$$
       (c_0/p,c_1,p c_2,\ldots,p^{d-1}c_d)
              = p^{h-1}(\epsilon,c_1p^{1-h},\ldots,c_dp^{d-h}).        \tag{9}
$$
The row in parentheses is integral by (1) and begins with a unit. Solving backwards from any last $d$ inputs gives the entire kernel of this primitive matrix bijectively. Each last-block component of $ds$ is $D/p^r=p^{h-1}$ times its input. Hence
$$
 \operatorname{im}db=p^{h-1}\operatorname{Lie}(J_{r-1}D_pG),\qquad
 \operatorname{im}ds=p^{h-1}\ker db,\qquad
 \operatorname{coker}ds\simeq R^{rg}\oplus (R/p^{h-1}R)^{dg}.          \tag{10}
$$
The splitting on the right need not be chosen. Quotient by the torsion, or equivalently saturate the transfer image before taking the quotient. Then $db/p^{h-1}$ identifies the result with the target Lie module.

In particular (6) is smooth for $h=1$ by its differential and translations. For $h>1$ the special derivative is zero, so the special kernel has tangent dimension $(d+r)g$ and dimension $dg$. No map through a second dilatation at the identity can give the same ghosts at $r=1$, since (7) maps onto the first dilatation's special fibre. Dividing a derivative and dividing a group map have different consequences.

Define the content of a nonzero integral linear map of free $R$-modules as the power of $p$ generating the ideal of its matrix entries. This is independent of bases. The shift and the universal quotient give the identity
$$
                    \boxed{\quad D/\operatorname{content}(db)=p^r.\quad}  \tag{11}
$$
At $r=1$ the right side is also the factor on Lie modules under the blowdown $D_pG\to G$. This explains why the raw minimum counted the prime exactly once for elliptic curves and why that rule needs revision in higher dimension.

## Several primes and a change of polynomial

For a finite set $S$ take $m_p=d_p+r_p-1$, with $r_p\ge1$. Use (2) in each direction on the box $J_{\mathbf m}G$. The universal separated group quotient killing those arrows is
$$
                 J_{\mathbf m-\mathbf d}D_S G,\qquad
             b_S=\prod_{p\in S} C_p(T_p)
$$
in generic ghosts, with $T_p$ the shift in direction $p$. Here $D_S$ dilates once at each selected identity. The [simultaneous elimination proof](MIXED-QUOTIENT.md#construction-and-proof) applies with the first $d_q$ inputs adjoined to the $q$-outputs in place of two. Locally at $p$, all other directions split by ghosts, each monic recurrence is a split projection, and the residual $p$-map is (6) on independent copies. This proves faithful flatness, the description of the kernel as the sheaf sum of flat closures, and independence of the order. Locally the content is $p^{h_p-1}$. Thus the product of the directional minima divided by the total content is $\prod p^{r_p}$.

At the shortest orders $r_p=1$ the normalized tangent output is $\operatorname{Lie}(D_SG)$. Its blowdown image is $(\prod p)\operatorname{Lie}(G)$. Dropping direction $q$ by its recurrence induces blowdown and acts by $q$ in the normalized copies of $\operatorname{Lie}(G)$. These maps compose and persist under ordinary flat base change, with valuation multiplied by the ramification index. This statement does not replace the jets by native ramified ones.

There is a useful functorial alternative to identifying groups at different minimal orders. Index the quotients also by monic annihilators satisfying (1). At common order $m\ge\deg C'$ and $C'=HC$, the map for $C'$ factors through the map for $C$ by applying $H$ to the residual ghosts in the **same** dilatation. It is integral since every term is a truncation followed by shifts and integer multiplication. Factorizations compose by polynomial multiplication. For any homomorphism of semiabelian schemes, use a common multiple of the two annihilators, such as their product. The recurrence then commutes with the homomorphism by functoriality of jets and dilatations. Further common multiples give compatible squares. This yields comparisons with explicit changes of order. A homomorphism need not preserve the shortest presentation.

## A surface with no hidden endomorphisms

Let $G$ be the Jacobian of the smooth projective curve $y^2=x^5+x^2+2$. The polynomial has discriminant $50216$. Counting points including infinity gives the following data. Write the Weil polynomial as $T^4+A T^3+B T^2+pA T+p^2$.

| $p$ | $N_1$ | $N_2$ | $A=N_1-p-1$ | $B=(A^2+N_2-p^2-1)/2$ | $a$ of (8) |
|---|---:|---:|---:|---:|---:|
| 5 | 5 | 35 | −1 | 5 | 3 |
| 11 | 9 | 127 | −3 | 7 | 2 |

Both polynomials reduce to $\Phi_5$ modulo 2, irreducible since 2 has order four modulo 5. Thus each is minimal. Here is a check that arbitrary geometric endomorphisms cannot give a shorter answer.

* For a root $\pi$, put $s=\pi+p/\pi$. Then $s^2+As+B-2p=0$ with discriminants 21 and 69, respectively. The quartic field $M=\mathbf Q(\pi)$ is obtained from $K=\mathbf Q(s)$ by adjoining $\sqrt{s^2-4p}$. The norms of $s^2-4p$ to $\mathbf Q$ are $(B+2p)^2-4pA^2$, respectively 205 and 445. Neither is a square. A second quadratic subfield would present $M/K$ by the square root of a rational number, forcing a square norm. Thus $K$ is the only quadratic subfield.
* Every positive power $\pi^n$ generates $M$. Otherwise it lies in the real field $K$, so $\pi^{2n}=p^n$ by the Weil absolute values. All four roots would have valuation $1/2$ above $p$, contradicting $p\nmid A$.
* Each endomorphism over the algebraic closure of the finite field is defined over a finite extension and commutes with a power of Frobenius. On a rational $\ell$-adic Tate module for $\ell\ne p$ all these powers have the same four-dimensional centralizer, since each still has four distinct eigenvalues. By the standard injectivity of the endomorphism action after tensoring with $\mathbf Q_\ell$, the geometric endomorphism algebra is therefore exactly $M$, which it already contains. Good specialization embeds the characteristic-zero geometric endomorphism algebra in both quartic fields (equivalently use extension over good reduction and the prime-to-$p$ Tate module). The unique quadratic subfields differ, ruling out a common quadratic or quartic subfield. The algebra is $\mathbf Q$, so the integral endomorphism ring is $\mathbf Z$.

At 5 the transfer after one shift has ghosts
$$
 (5P_0-5P_1+P_2-P_3,\ 25P_0,\ 25P_1,\ 25P_2,\ 25P_3).
$$
The tangent row of (6) is $(5,-5,25,-25,125)$ on each of the two coordinates. The kernel has dimension eight and special tangent dimension ten. The finite vertical map is $(F_W^3-F_W^2)$ on each of two additive lines. Its kernel has rank **15,625**, with **25** geometric points of length **625** each. At 11 the same block length gives a different number of points, $11^4$ of length $11^2$ each.

Compare the product of two elliptic curves with different traces at the same prime. The minimum *scalar* polynomial again has degree four. With the projections onto the factors one can instead use each curve's one-shift transfer on the first two inputs and append the remaining inputs multiplied by $p$. This gives a one-shift multiplier $p$ on a length-four block, and even a length-two block suffices. The distinction between scalar and arbitrary arrows is essential. See also the [nonsplit torus example](TORUS-QUOTIENT.md).

The [exact checks](../../scripts/check_abelian_quotient.py) count points in both fields, test the integral row lattices, and compare the derivative with the saturated kernel. PARI/GP independently gives the polynomials via `hyperellcharpoly(Mod(1,p)*(x^5+x^2+2))`. The general geometry in this note is a paper argument. Neither (11) nor the examples bound the total extra contact depth in the [height problem](../heights/FRAME-HEIGHT.md).

## Two directions force the comparison

There is a way to require less of a morphism in the proposed definition. Consider the shortest boxes $X_S=J_{\mathbf d}G$, their outputs $b_S:X_S\to D_SG$ and the removal maps $R_p:X_S\to X_{S\setminus\{p\}}$ given by the full row $C_p$. Suppose the available directions include at least two primes.

**Descent of maps.** Give origin-preserving morphisms $f_S:X_S\to X_S$ for nonempty sets only, commuting with removal whenever the remainder is nonempty. Regard the axes as labelled, so reordering indices transports the same morphism. Then there is a unique pointed map $H:G\to G$ such that
$$
                        b_S f_S=(D_S H)b_S
                         \qquad(S\ne\varnothing).                       \tag{12}
$$
There is no hypothesis of preservation of the transfers, their kernels or the output, and no map on the empty box is part of the input. Invertible comparisons give invertible $H$. Conversely every pointed $H$ induces such comparisons by functoriality **when it is a group homomorphism**, since the rows are made out of group operations. The theorem concerns the induced output. Different maps can agree on the output.

**Proof.** First work over $\mathbf Q$ where all dilatations are $G$ and $b_i$ denotes the single row in direction $i$. Write $e_i:G\to X_{\{i\}}$ for insertion at index $d_i$, with all other ghosts zero. Monicity gives $b_i e_i=1$. On a pair of axes, insert $x\in X_{\{j\}}$ into the last $i$-slice. Removal of $i$ gives $x$, and removal of $j$ gives $e_i b_j x$. Apply $f_{\{i,j\}}$ before removing the two axes. Equality of the two orders gives
$$
              b_j f_{\{j\}} x=(b_i f_{\{i\}}e_i)b_j x.
$$
Set $x=e_j y$ to see that the map in parentheses is independent of $i$. Denote it by $H_{\mathbf Q}$. This proves (12) generically for every singleton, and removing axes down to any singleton proves it for every nonempty $S$.

To extend $H_{\mathbf Q}$, over $B\setminus\{i\}$ the singleton ghosts split, $D_iG=G$ and $e_i$ is integral. Hence $b_i f_{\{i\}}e_i$ gives the required extension there. Two distinct such opens cover $B$. Their extensions agree by flatness of $G$ and separatedness of the target. A pointed map $H$ induces $D_S H$ by the dilatation property. Finally (12) holds integrally by flatness of $X_S$. Generic split surjectivity gives uniqueness, and applying the proof to the inverses proves the assertion for automorphisms.

The same argument on **Lie modules** works for every $h_p$ and avoids dividing a singular special derivative. Use generic weighted ghosts and extend the output over each complement as before. It also works on identity completions in formal parameters, coefficient by coefficient in characteristic zero and over each complement, since a pointed series $H$ induces the divided series $H(pZ)/p$ at $p$. For an elliptic scheme the automatic output is respectively a rationally defined algebraic endomorphism (an integer), a linear map on the common Lie line, or a formal map. The distinction between these categories still matters.

For the elliptic additive calculation [Lean](../../formal/TransferQuotient.lean) proves the common output directly over an additive group with injective prime multiplications, using the normalized first column as section. It also verifies the kernel sum, universal property and a one-axis counterexample. The scheme proof above uses the **last** ghost generically to avoid requiring a section at a singular prime.

This derives compatibility **from** commuting with prime removal. It does not force unrelated local comparisons to extend to an integral diagram. Nor does it produce any bound on heights. The [obstruction on global sections](../descent/QUOTIENT-DESCENT.md) is a separate consequence of retaining the whole family of quotients.
