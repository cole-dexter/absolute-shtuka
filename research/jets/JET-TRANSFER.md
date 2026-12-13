# A forced comparison even without a Frobenius lift

**Our strongest candidate for the elliptic comparison.** Over the rationals the [pointed section of ordinary jets](JET-RIGIDITY.md) fails. A non-CM elliptic curve cannot acquire such sections at all good primes over any number field either, since the degree obstruction persists at completely split primes. There is a replacement using a pair of consecutive ghosts. Ask for an origin-preserving integral map from the first jet to the jet of order $r+1$ that returns the input multiplied by a positive integer after $r$ Witt Frobenius shifts. Then

* the **least possible integer** is $p^r$, independently of ordinary or supersingular reduction,
* there is exactly **one** map at that minimum,
* at ordinary primes the size of its geometric special kernel is $p^{d_r}$, where $d_r$ is exactly how many digits of Frobenius lift on the curve, up to $r$.

This reads the deformation of the curve from group schemes, without specifying a torsion probe or a differential in the definition. Both enter the proof. It is a project derivation for review. We cannot attribute it to Alpöge or derive a global height bound from it.

**A converse on the special fibre.** The [finite group scheme calculation](JET-PUSHOUT.md) reconstructs the extension at every order from a map on the kernel of Verschiebung, and gives explicit generators for its global regular functions. The finite map can also be read by lifting torsion.

## Classification at all finite orders

Take any elliptic curve $E/\mathbf Q$ with good reduction at $p\ge5$. Work over $\mathbf Z_{(p)}$ with the elliptic model and ordinary $p$-typical [arithmetic jet spaces](WITT-COMPARISON.md#established-inputs-and-conventions). The base matters since a completion could admit additional CM coefficients. Put
$$
 a=p+1-\#E(\mathbf F_p),\qquad
 R=\mathbf Z[u]/(u^2-au+p),\qquad v=a-u,\qquad uv=p .
$$
The ring embeds in the special endomorphism ring with $u$ acting by Frobenius and $v$ by Verschiebung. Its fraction field is imaginary quadratic by Hasse. Write $\rho,F$ for truncation and Witt Frobenius. They keep the first and last blocks of ghosts respectively.

For $m\ge1$ and $A\in R$, write a proposed output in ghosts as
$$
       c_i+d_i u=u^i A,\qquad
       Q_i=[c_i]P_0+[d_i]P_1,\qquad 0\le i\le m .
$$
Then
$$
 \boxed{\quad
  \operatorname{Hom}_*(J_1E,J_m E)\ \simeq\ v^{m-1}R,\qquad
                      Q\longleftrightarrow A .
 \quad}                                                            \tag{1}
$$
The star means scheme maps preserving the origin.

**Proof of necessity.** Generically these are pointed maps from $E^2$ to $E^{m+1}$, hence group maps by rigidity. Since $\operatorname{End}_{\mathbf Q}E=\mathbf Z$, their ghosts are integral linear combinations. Flatness extends the ghost formulas to the integral source. On the special fiber $P_1=\mathrm{Fr}_p P_0$ and $Q_{i+1}=\mathrm{Fr}_p Q_i$. Surjectivity of the initial projection and injectivity of $R$ in the special endomorphism ring force the displayed recursion as **integer** identities. In particular
$$
                  c_{i+1}=-p d_i,\qquad d_{i+1}=c_i+a d_i .
$$
For sharper precision work in the $p$-adic completion of $\mathbf Z_p[X]$ with $\sigma X=X^p$. Test the pair with $P_0=O$ and $P_1=\exp_E(pX)$ in any unit frame. It is a valid jet by the [ghost criterion](WITT-COMPARISON.md#a-splitting-through-all-orders). For $i<m$ the required congruence on the output implies
$$
             p(d_{i+1}X-d_i X^p)\equiv0\bmod p^{i+1}.
$$
Both $d_{i+1},d_i$ must be divisible by $p^i$, hence so must $c_i$. Thus $u^i A\in p^i R$, equivalently $A\in v^i R$ by cancellation. The last test gives (1).

**Proof of sufficiency.** If $A\in v^{m-1}R$, for every $i<m$ the pair of rows $i,i+1$ can be divided by $p^i$. The divided rows still satisfy the recursion. Applied to the input they therefore give two points related by Frobenius modulo $p$. In a completed flat chart the second differs from $\sigma$ of the first by a point in the formal kernel. Multiplication by $p^i$ takes this difference to depth at least $i+1$. This proves the ghost criterion. Triangular inversion is regular in the local rings by the [divisibility argument for changing fields](JET-OPERATORS.md#how-the-two-fields-fit-together). Generic agreement gives uniqueness and gluing.

## The canonical maps

At order one (1) gives an action of $R$ on $J_1 E$. The commuting endomorphisms corresponding to $u,v$ are
$$
 \mathcal U(P_0,P_1)=(P_1,[a]P_1-[p]P_0),\qquad
 \mathcal V(P_0,P_1)=([a]P_0-P_1,[p]P_0).
$$
They satisfy $\mathcal U\mathcal V=[p]$. Neither is the Witt shift $J_1E\to E$.

Let $s_m:J_1E\to J_mE$ be given by $A=v^{m-1}$, with $s_1$ the identity. Every map in (1) factors uniquely as $s_m$ after an endomorphism of $J_1E$. The formulas give
$$
       \rho s_{m+1}=s_m\mathcal V,\qquad F s_{m+1}=[p]s_m,
       \qquad F^{m-1}s_m=[p^{m-1}].                                \tag{2}
$$
For a general $A=v^{m-1}B$ the last composite is $p^{m-1}B$ in $R$. Hence the least positive integer and uniqueness assertions follow from the basis $1,u$. This characterizes $s_m$ **without** a preselected recurrence, any CM action or a metric. For the first nontrivial case
$$
                   s_2(P_0,P_1)=([a]P_0-P_1,[p]P_0,[p]P_1).
$$

**Other tests.** Keeping the first pair instead gives $\rho^{m-1}s_m=\mathcal V^{m-1}$. If we demand a positive integer on that pair, the minimum is $p^{m-1}$ at ordinary primes and $p^{\lfloor m/2\rfloor}$ at supersingular primes. Indeed $D\in v^{m-1}R$ exactly when $D u^{m-1}\in p^{m-1}R$. For $p\nmid a$, $u^j\equiv a^{j-1}u\bmod p$ for $j\ge1$. For supersingular $p\ge5$ one has $a=0$ and $u^2=-p$. Also there is **no** nonzero system of maps from a fixed $J_1E$ compatible under plain truncation through all levels, since the norm of any element of $\bigcap_j v^jR$ would be divisible by every power of $p$. Equation (2) supplies the required change on the source.

[Lean](../../formal/JetTransfer.lean) verifies the row divisibility algebra, the action of the two matrices, the iterated multiplier and the final pair. The [finite tests](../../scripts/check_jet_operators.py) include 87,318 rows through order nine, verifying both shift rules on the generators and comparing the two coefficient tests on arbitrary small rows. The geometric inputs to (1) remain paper arguments.

## A smooth integral recurrence

For $m\ge2$ let $D$ be the dilatation of $E$ at the reduced identity. The shifted [primitive operators](JET-OPERATORS.md#the-rational-classification) form one algebraic map
$$
 \mathcal B:J_mE\longrightarrow J_{m-2}D,\qquad
 U_i=Q_{i+2}-[a]Q_{i+1}+[p]Q_i .
$$
Indeed $U_i$ reduces to zero by the Frobenius polynomial. On completed smooth charts put $\Delta_i=Q_{i+1}-\sigma Q_i$, of depth at least $i+1$. Then
$$
 U_{i+1}-\sigma U_i=\Delta_{i+2}-[a]\Delta_{i+1}+[p]\Delta_i
$$
has depth at least $i+2$. Passing to $D$ loses one level, leaving the required ghost congruences. Algebraize as in (1). This argument works for every elliptic curve here.

The map is smooth. Use Witt parameters $x_j$ on the source at the identity, for a parameter $z$ of $E$, and $w_i$ on the target for $z/p$ on $D$. Differentiating ghosts at zero gives
$$
                    dw_i=p\,dx_{i+2}-a\,dx_{i+1}+dx_i .
$$
Indeed the $j$th ghost differential at zero is $p^j$ times its component differential. The first $m-1$ columns give a unit triangular matrix. Use translations on both fibers and the smoothness criterion between smooth schemes. Thus $T_m=\ker\mathcal B$ is smooth of relative dimension two. It is the flat closure of the generic recurrence graph, which is the generic image of $s_m$ since its first pair is obtained by an isogeny of determinant $p^{m-1}$ on the two elliptic factors. It is therefore also the scheme-theoretic image of $s_m$.

The map $s_m:J_1E\to T_m$ is **étale**. Its final two ghost rows are $p^{m-1}(1,0)$ and $p^{m-1}(0,1)$, so its last two component differentials form the identity matrix. Its geometric special image is the identity component, since the source there is connected (an affine-line torsor over the curve) and its image is an open subgroup. Finiteness over the entire base does not follow.


## Reading the deformation intrinsically

Write $r=m-1\ge1$, $k=\overline{\mathbf F}_p$, $W=W(k)$ and $\sigma$ for its Witt Frobenius. On geometric special points,
$$
 J_j E(k)=E(W/p^{j+1}),\qquad
   \overline{s_m}(X)=[p^r]\sigma^{-r}\widetilde X\bmod p^{r+2},
   \quad X\in E(W/p^2),                                             \tag{3}
$$
for any lift $\widetilde X$ to $E(W)$. Changing that lift changes the result by a point of depth at least $r+2$.

To see this, a jet lifted over $W$ reduces at order $j$ to its last ghost acted on by $\sigma^{-j}$ modulo $p^{j+1}$. For each term of the ghost polynomial this follows from
$x_i^{p^{j-i}}\equiv[\bar x_i]^{p^{j-i}}\bmod p^{j-i+1}$, using Teichmüller brackets. Apply the formula in affine coordinates. Lift $X$ to the pair $(\widetilde X,\sigma\widetilde X)$. Its last output ghost is $[p^r]\sigma\widetilde X$, proving (3).

At ordinary reduction define $d_r$ as in [the higher Kodaira–Spencer calculation](../deformation/HIGHER-KS.md#a-test-without-a-choice-of-differential), the largest $d\le r$ for which Frobenius lifts modulo $p^{d+1}$. For supersingular reduction set $d_r=0$ in the following formula. We obtain
$$
       \boxed{\quad
       \#\ker(\overline{s_m})(k)
           =\#\pi_0(T_{m,k})=p^{d_r}.
       \quad}                                                       \tag{4}
$$

**Kernel.** A possible reduction of $\sigma^{-r}\widetilde X$ is a geometric $p^r$-torsion point $G$. It contributes a solution exactly if $[p^r]\widetilde G=O\bmod p^{r+1}$ for any lift of $G$. If this holds, varying the first lift digit adds an arbitrary value at the last digit of (3), bijectively, by formal multiplication by $p^r$. Thus there is exactly one solution above each eligible $G$. In the supersingular case only the origin occurs. In the ordinary case take a generator $G_r$ of the cyclic group of order $p^r$. By [Serre–Tate theory in the indicated frame](../deformation/HIGHER-KS.md#the-two-readings)
$$
 d_r=\min(r,v_p(\ell_E([p^r]\widetilde G_r))-1).
$$
Hence exactly the multiples of $p^{r-d_r}G_r$ are eligible. This proves the first equality with $p^{d_r}$. The geometric kernel is reduced by étaleness.

**Components.** The identity component maps onto the original special curve under the initial projection, since its composition with $\overline{s_m}$ there is Verschiebung to power $r$ after the initial projection. It suffices to quotient the vertical subgroup of $T_m(k)$ above $O$ by its intersection with that component.

Write a vertical input as a formal point $Y\bmod p^{m+1}$ and $x=\ell_E(Y)/p\bmod p^m$. Lift the corresponding jet with ghosts $\sigma^iY$. The condition $\mathcal B=0$ is precisely
$$
                (\sigma^2-a\sigma+p)x=0 \bmod p^r .                 \tag{5}
$$
Indeed the zeroth block is $(\sigma^2-a\sigma+p)Y$ in group notation, with successive blocks its Frobenius iterates. Reduction in $J_{m-2}D(k)=D(W/p^{m-1})$ requires the zeroth block to be zero on $E$ modulo $p^m$ because $D$ removes one level. The final free digit of $x$ belongs to the identity component by (3) on vertical inputs.

In the supersingular case (5) has only the zero solution modulo $p^r$ by invertibility modulo $p$ and induction. In the ordinary case let $\beta$ be the unit root of $T^2-aT+p$. The factor $\sigma-p/\beta$ is invertible, so (5) is $\sigma x=\beta x$. The solution group modulo $p^r$ is cyclic of order $p^r$. A unit solution exists modulo $p$ by algebraic closure and lifts one digit at a time by solving $t^p-\bar\beta t=c$ in $k$. All solutions are multiples by $\mathbf Z/p^r$ since their ratios to the unit solution are fixed by $\sigma$. In this group the identity component contributes the image under (3), modulo the last digit, of the kernel of Verschiebung to power $r$ on the special curve. Its order is $p^{r-d_r}$ by the preceding kernel test. Thus the component group is cyclic of order $p^{d_r}$, with Frobenius on points acting by $\beta$. This proves (4).

## The same object tests the mark

For a rational local mark $A\in E(\mathbf Z_p)$ take its constant jet. Its reduction at level $m$ belongs to $T_m$ exactly when
$$
                  [p+1-a]A=O\bmod p^m .                             \tag{6}
$$
All blocks are this same point, so the calculation preceding (5) applies directly, without requiring $A$ to be vertical. On the [fixed cubic orbit](../orbits/FIXED-ORBIT.md) this says $k_p\ge m-1$ for $A=P$ or for $A=[n]P$ with $p\nmid n$. Thus at rank 21 the two marks in the local tests behave differently. The reduction at 163 misses $T_2$. At 181 it belongs to $T_2$ and misses $T_3$.

Equations (4) and (6) measure two genuinely different things inside one smooth model. The first uses the component group, the second the incidence of a section. At 53 on $y^2+y=x^3+Ax$ with mark $(0,0)$ the [independent GP calculation](../../scripts/verify_higher_ks.gp) yields

| coefficient $A$ | $\#\pi_0(T_{3,k})$ | constant mark in $T_3$ on reduction |
|---:|---:|:---|
| $-1$ | 1 | no |
| 1271 | 53 | no |
| 105204 | 53 | yes |
| 133294 | 2809 | no |

In particular, even a maximal component count does not force this mark into the recurrence locus.

**Independent finite test at 5.** The [kernel check](../../scripts/check_jet_kernel.py) works with $y^2=x^3+Ax+B$, $A,B\equiv1\bmod5$, and $k_0=\mathbf F_{625}$. The common reduction has trace $-3$ and 675 points over $k_0$, so all geometric order-25 points of the étale part are visible. With $w^4=2$ one generator is $(2+2w^2,2w+3w^3)$. For $A=1$ and $B=1,16,66$ respectively the kernel sizes at $m=3$ are $1,5,25$. Over all 625 coefficient pairs modulo 125 the counts are $500,100,25$ respectively. The script also compares to the congruences of $j$ with $-32768$ and tests lift choices by the group law.

**Open problem.** The model is integral, works beyond CM, and needs no prior order-of-contact sequence. To obtain the fixed-orbit height inequality we would have to bound the logarithmic weight of the incidences (6) summed over all $m\ge2$ at exact rank $n$ by $o(n^2)$. At ordinary CM primes (4) is maximal even when (6) already fails at $m=2$. Thus the size of the deformation kernel alone cannot tell us which primes contribute.


## Simultaneous shifts give the radical exactly

The [universal quotient](MIXED-QUOTIENT.md) of the simultaneous target by the sum of the flat closures of the directional transfer images recovers one line at order two. The [formal scalar test](FORMAL-SCALARS.md) computes which changes of this line can lift over the fixed initial elliptic curve.

We can dispense with the choice of complex metric for one comparison. Take a finite set $S$ of good rational primes at least five and the elliptic model over the localization of $\mathbf Z$ at this set. Use order one at every prime in the source and orders $m_p=r_p'+1\ge1$ in the target. Write $\mathbf F^{\mathbf r'}$ for shifting $r_p'$ times at each prime, leaving the order-one box. Define
$$
 \mu(\mathbf m)=\min\{D\in\mathbf Z_{>0}:
    \exists\,s:J_{\mathbf1}E\to J_{\mathbf m}E,\quad
    s(O)=O,\quad\mathbf F^{\mathbf r'}s=[D]\}.
$$
Then
$$
             \boxed{\qquad\mu(\mathbf m)=\prod_{p\in S}p^{m_p-1}.\qquad} \tag{7}
$$
There is a unique minimizing map. Increasing a level uses the corresponding equation (2), independently of the order of the increases.

**Proof.** Generically a normalized map is an integer matrix on the ghost factors. Take the free rank-$2^{|S|}$ ring $R_S'=\bigotimes_{p\in S}R_p$ over $\mathbf Z$, using the order from (1) at each prime. Identify its monomials with the input indices in the order-one box. Localizing at $p$ turns every other direction into independent ghost copies. On each slice the recurrence in the proof of (1) therefore holds for each input copy separately, by setting all other inputs equal to zero. Thus all rows are forced by a single row $A\in R_S'$ at the all-zero output index. Row $\mathbf i$ is $(\prod u_p^{i_p})A$.

Testing at $p$ with the other output indices zero gives $A\in v_p^{r_p'}R_S'$ by (1), applied to each input copy. This condition suffices on all slices there because multiplying by any of the other $u_q$ preserves that ideal. The ideals at distinct primes are comaximal since they contain the corresponding powers of distinct rational primes. Hence $A=(\prod v_p^{r_p'})B$. Each factor is regular since its product with its conjugate is a nonzero integer and the ring is free over $\mathbf Z$. This argument works even if the tensor ring has zero divisors. The final box is multiplication by $(\prod p^{r_p'})B$ in the row convention. Requiring $[D]$ proves (7) and forces $B=1$ at the minimum. The formulas (2) commute because they act on separate variables.

Taking all $m_p=2$ yields the radical $\prod_{p\in S}p$ **as the least integer permitting a lift**, with no archimedean choice. This complements the [norm theorem](JET-OPERATORS.md#at-exact-rank). For the fixed cubic take all primes of first rank $n$. Increase each order from two by exactly the number of incidences (6) at that prime, so $m_p=2+k_p$. The logarithm of the ratio of the two least integers is precisely $E_n$. At the pair $163,181$ the first least integer is $29\,503$ and the second is $5\,340\,043$. This is an exact reformulation of the discrepancy. The second set of levels is selected by the mark, so minimality of either map alone cannot bound that ratio.


## The comparison through intermediate fields

Here is compatibility for the **two-ghost** construction without CM. It differs from the [section criterion](JET-RIGIDITY.md) for one-ghost inputs. Over any finite extension of $\mathbf Q_p$ with integer ring $V$, residue size $q$ and uniformizer $\pi$, use the native relative jets. Write $a$ for the trace over this residue field, and now use the formal quadratic ring $R_q=\mathbf Z[u]/(u^2-au+q)$, $v=a-u$. Always define $s_m^V$ by the **same generator** $v^{m-1}$. This prescription works even when residue Frobenius is scalar and $R_q$ does not act faithfully on the special curve. For existence, the proof of sufficiency in (1) uses only the Frobenius relation and $\pi^i\mid q^i$. The divided rows can be taken after dividing by $q^i$ because $u^iv^{m-1}=q^iv^{m-1-i}$ for $i<m$. The last shift gives $[q^{m-1}]$. We do not assert minimality for all these bases.

For $V\subset V'$ of relative residue degree $f$, let $L_{f,m}$ be the [map selecting every $f$-th ghost](JET-RIGIDITY.md#recovering-the-field-and-comparing-every-intermediate-step) from order $fm$ to $m$, after base change. Define an arrow between the first jets by
$$
    b_{V'/V}=L_{f,1}s_f^V .
$$
The entire compatibility rule is
$$
 \boxed{\quad L_{f,m}s_{fm}^V=s_m^{V'} b_{V'/V},\qquad
          b_{V''/V'} b_{V'/V}=b_{V''/V}.\quad}                    \tag{8}
$$
Base changes on the maps are implicit. Indeed Frobenius and Verschiebung over the larger residue field have formal images $u^f,v^f$ in $R_q$ because their trace is $u^f+v^f$ and their product $q^f$. The two rows of $b_{V'/V}$ are $v^{f-1},u^fv^{f-1}$. The $i$th row on the right of the first identity is therefore
$$
                 v^{f-1}(u^f)^i(v^f)^{m-1}=u^{fi}v^{fm-1},
$$
exactly the row on the left. For relative degrees $f,g$ the initial factors multiply to $v^{f-1}(v^f)^{g-1}=v^{fg-1}$, proving the second identity with the same rule for the next row. Equality on ghosts determines the algebraic maps from the flat source. The same selection of ghosts takes the flat closure of the recurrence graph into the corresponding flat closure upstairs, since a subsequence with stride $f$ satisfies the recurrence with roots $u^f,v^f$ generically.

The [exact row check](../../scripts/check_jet_operators.py) tests 2,464 transfer identities through relative residue degrees up to four, including scalar Frobenius cases.

**A limitation under field change.** The block map to jets of the native dilatation still exists by the depth proof above. Its differential on components in native coordinates is now
$$
          dw_i=\pi\,dx_{i+2}-a\,dx_{i+1}+(q/\pi)\,dx_i.
$$
At ordinary places the middle term is a unit, so the kernel stays smooth of relative dimension two by the same argument (use the middle columns modulo $\pi$ when $q/\pi$ is not a unit). At supersingular places with absolute local degree greater than one all three terms vanish modulo $\pi$. The kernel for $m\ge2$ then has special tangent dimension $m+1$ at the origin and cannot be smooth over $V$ there, since the generic dimension is two. Thus (8) gives compatibility of maps. Transporting smoothness or the component count (4) requires additional hypotheses.
