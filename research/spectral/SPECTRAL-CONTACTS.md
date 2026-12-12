# Truncated contacts from the same fields that enter ERH

**Project construction and derivation.** We can put the finite term in bounded-degree Vojta and the spectra in the announced extended Riemann hypothesis in the same calculation. For a point on a projective variety, take a collection of Kummer covers. A signed sum of logarithmic root discriminants gives the truncated count **exactly**, with corrections for a fixed set of places. Each discriminant can itself be read from the nontrivial zeros of Dedekind zeta functions, with or without ERH. On the three-punctured line the formula uses just three algebras and the original field.

This is one possible comparison in an [independent reconstruction](../foundations/ABSOLUTE-CANDIDATE.md). The choice of covers, linear combination and tests are ours. We use standard Kummer theory, properness, the conductor-discriminant formula and the functional equation. The public [statements](https://alpo.ge/statements_only.tar.gz) supply the targets. They do not say that a construction of this kind occurs in a proof. The missing inequality and the zero-location assertion both remain open.

**Obstruction.** For positive radical, the four-term spectrum below has [infinitely many signed orders of both signs](SPECTRAL-POLES.md#the-degree-zero-obstruction). Thus one cannot apply the full moment positivity test to this combination even if each field spectrum passes it.

## Start with abc

Take a number field $F$, $x\in F\setminus\{0,1\}$ and $f=x(1-x)$. For a finite étale algebra $A=\prod_i L_i$ over $\mathbf Q$ put
$$
             d(A)=\frac{\sum_i\log|\operatorname{disc}L_i|}
                              {\sum_i[L_i:\mathbf Q]} .
$$
Use the fields' maximal orders, including for reducible polynomials. Let $A_b=F[Z]/(Z^b-f)$ and take distinct odd primes $\ell,m$ larger than every $|\operatorname{ord}_v f|$ at finite places. Choose them away from the rational primes below the support of $f$. Then the logarithmic radical in `AbcInequalityFields.lean` is
$$
 \boxed{\quad R_F(x)=
 \frac{d(A_\ell)+d(A_m)-d(A_\ell\otimes_F A_m)-d(F)}
 {(1-1/\ell)(1-1/m)}.\quad}                                            \tag{1}
$$
The tensor algebra is isomorphic to $A_{\ell m}$ by Bézout. At a pole of $x$ of order $a$, $f$ has order $-2a$. At a zero of $x$ or $1-x$ it has that same positive order. There are no other contacts. In fact we need only that neither auxiliary prime divides a nonzero order.

**Example.** At $x=3/128$ the orders of $f$ at $2,3,5$ are $-14,1,3$. Take $\ell=11,m=13$. The numerator of (1) is $(120/143)\log 30$. Over $F=\mathbf Q(\sqrt[3]{10})$ the order over 5 changes to 9 and the pole order of $x$ over 2 changes to 21. The same two primes still work. Formula (1) gives $\tfrac13\log 90$ (over 3 the ramification indices are 1 and 2). Adding $d(F)=\tfrac13\log 300$ gives $\log 30$ again by [tame contact cancellation](../descent/QUADRATIC.md).

## The local calculation

For an $F$-algebra $A$ finite étale of dimension $r$, let $V(A)$ denote its complex permutation representation on geometric points divided by $r$ in the rational representation ring. It has dimension one. We use
$$
 V(A\otimes_F B)=V(A)\otimes V(B),\qquad
 d(A)-d(F)=\frac1{[F:\mathbf Q]}\sum_{v<\infty} a_v(V(A))\log Nv .          \tag{2}
$$
Here $a_v$ is the Artin conductor, extended linearly. The second identity follows by the tower law and the local permutation conductor formula. Equivalently in a common finite Galois splitting field with lower groups $G_i$ at $v$, the conductor for a transitive local set with stabilizer $H$ is
$$
 \sum_{i\ge0}\frac{|G_i|}{|G_0|}
     \left(1-\frac1{[G_i:G_i\cap H]}\right)
$$
after dividing by its size. Indeed the different tower sum gives this expression for the local discriminant divided by the degree. Normality of $G_i$ makes its orbit sizes on the set equal. Local components add with their dimension weights.

For a list $g=(g_1,\ldots,g_s)$ of nonzero elements of $F$ put
$$
 A_\ell(g)=\bigotimes_{i=1}^s F[Z_i]/(Z_i^\ell-g_i),\qquad
 U_\ell(g)=\frac{\mathbf1-V(A_\ell(g))}{1-1/\ell}
$$
with tensors over $F$. **Keep all the roots**, including independent choices when two classes coincide. The virtual representation $U_\ell$ has dimension zero. At $v\nmid\ell$ inertia on the roots is cyclic of order one or $\ell$. In the maximal unramified extension the units have $\ell$th roots by Hensel and the valuations are unchanged. Thus the nontrivial action is translation on the root tuples by a nonzero vector of order $\ell$. The average of the character of $U_\ell$ over inertia is exactly
$$
              b_\ell(v,g)=\mathbf1_{\exists i:\ \ell\nmid\operatorname{ord}_v(g_i)} .
$$
If $b_\ell=0$, the restricted virtual representation vanishes.

Take $r\ge2$ lists $g_j$ with pairwise distinct auxiliary primes $\ell_j$ and form
$$
           V_*=\mathbf1-\bigotimes_{j=1}^r U_{\ell_j}(g_j).               \tag{3}
$$
Outside the auxiliary characteristics the inertia images have relatively prime orders, so the joint image is their product. The average character of the tensor over inertia is the product of the averages. There is no wild term. As $V_*$ has dimension one, its conductor is
$$
                          a_v(V_*)=\prod_j b_{\ell_j}(v,g_j).            \tag{4}
$$
At an auxiliary characteristic where all lists have only unit entries, another factor vanishes on inertia. Thus $V_*$ restricts there to the trivial character including on all higher groups, and the conductor vanishes. With $A_I$ the tensor of the algebras indexed by $I$, $A_\varnothing=F$, (2) gives
$$
 C_*=\frac1{[F:\mathbf Q]}\sum_{v<\infty} a_v(V_*)\log Nv
    =-\frac{\sum_{I\subseteq\{1,\ldots,r\}}(-1)^{|I|}d(A_I)}
              {\prod_j(1-1/\ell_j)} .                                 \tag{5}
$$
This proves (1). In particular there is no unchecked error of order $\log(\ell m)$ from the wildly ramified auxiliary fields.

## A divisor with no global equation

Take a projective integral variety $X/k$ of dimension $d\ge1$ over a number field and an effective Cartier divisor $D$, with canonical section $s_D$. The construction counts a crossing just once. Take models away from finitely many places. At a point $P\in X(F)$, $F/k$ finite, outside the support, write $m_v(P)$ for the vanishing order of the pulled back section at a good place, using properness. For a finite excluded set $S$ of places of $k$ including the infinite and bad places put
$$
 N_D^{(1)}(P;S)=\frac1{[F:\mathbf Q]}\sum_{v\nmid S,\ m_v(P)>0}\log Nv .
$$
This is the model-metric count in `VojtaConjecture.lean` with absolute normalization. We use ordinary Weil functions and model metrics here.

Choose a line bundle $L$ so $L$ and $L(D)$ are generated by global sections. Make $d+1$ blocks of $d$ pairs of nonzero sections $S_i$ of $L$ and $T_i$ of $L(D)$. Use
$$
                     f_i=s_D S_i/T_i .
$$
Choose all sections in joint general position so no $d+1$ of their zero loci meet, and no $d$ meet on $D$. Inductively avoid vanishing identically on each component of every previous intersection, including intersections with $D$. These are finitely many proper linear conditions over the infinite field. Dimensions drop at every nonempty cut. Properness lets us spread the empty intersections out after enlarging $S$ by a fixed finite set. Work off the additional fixed proper closed set consisting of the zeros of the chosen sections. Thus all $f_i(P)$ are defined and nonzero.

Take $g_j$ to be the list of values in block $j$. At each $v\nmid S$ call a pair clean if both sampled sections are units in local frames. Then $\operatorname{ord}_v f_i(P)=m_v(P)$ for clean pairs.

* If $m_v=0$, at most $d$ pairs are unclean. At least one whole block is clean and has $b_{\ell_j}=0$.
* If $m_v>0$, at most $d-1$ pairs are unclean. Every block has a clean pair. Thus if no $\ell_j$ divides $m_v$, every $b_{\ell_j}=1$.

Choose the auxiliary primes away from $S$ and away from each rational prime under a nonunit entry of any list. Take them larger than all positive $m_v$. This choice always exists for a fixed point. It excludes contact over any auxiliary prime by the second case. Thus
$$
 \boxed{\quad N_D^{(1)}(P;S)=C_*-
      \frac1{[F:\mathbf Q]}\sum_{v\mid S,\ v<\infty} a_v(V_*)\log Nv .\quad}       \tag{6}
$$
The correction is nonnegative and bounded by the sum of logs of the distinct rational primes under the finite places in $S$. Here we used (4) even at bad places, where the geometric interpretation may fail. The count in (6) is independent of the sections for a common model and excluded places. The representation need not be.

On a proper integral variety apply Chow's lemma, use a projective integral birational modification and pull back the Cartier divisor. Work on the open where the modification is an isomorphism. At good places properness extends the lifted point, and composition gives the original integral point by separatedness. The pulled back section therefore has the original order. This proves the assertion about counting on that open.

## Fixed choices before seeing the point

For a fixed tuple of distinct primes discard auxiliary characteristics from (5), as well as the places in $S$, by subtracting their actual local conductors. Call the result $C^\circ$. For *every* extension $F/k$ and every point in the chosen open,
$$
 0\le N_D^{(1)}(P;S)-C^\circ
   \le \sum_j\log\ell_j+
       \left(\sum_j\frac1{\ell_j}\right)\big(h_D(P)+O(1)\big).           \tag{7}
$$
Indeed discarded auxiliary places cost at most their rational log weights. Every missed contact elsewhere has $m_v$ divisible by some $\ell_j$. Sum $m_v\log Nv$ with its absolute normalization. This is at most $h_D+O(1)$ by the lower bounds for local heights of an effective divisor on a proper variety with a model metric. The constants are independent of $F$.

For fixed levels one may use the full $C_*$ with a bounded additive error, even for fields of unbounded degree. Each tensor algebra has bounded relative degree $b$. For a local factor of ramification index $a\le b$, the different exponent over $F_v$ is at most $a-1+a\operatorname{ord}_v(a)$. This follows from the derivative of a uniformizer's Eisenstein polynomial after removing the unramified part. Over a rational prime $p$ the normalized contribution in (2) is therefore at most $(1+\lfloor\log_p b\rfloor)\log p$ by the local degree sum. Apply this to each term of (5) at the finitely many excluded primes.

**What would suffice for Vojta?** Fix a smooth projective pair with a reduced normal crossings divisor, a big divisor $A$ and the usual absolute heights. Off a fixed additional proper closed set, $h_D\le c h_A+O(1)$ for some $c>0$ since $cA-D$ is linearly equivalent to an effective divisor for sufficiently large integer $c$. Also $h_A$ is bounded below there. Then the bounded-degree assertion
$$
 h_{K_X+D}(P)\le d(F)+N_D^{(1)}(P;S)+\varepsilon h_A(P)+O(1)           \tag{8}
$$
for every $\varepsilon>0$ is equivalent, with the usual freedom of exceptional sets and constants, to its version with $C_*$ in place of $N_D^{(1)}$ for a sufficiently large fixed tuple chosen for each $\varepsilon$. In one direction take half the error budget and choose $c\sum 1/\ell_j<\varepsilon/2$ in (7). In the other use $C_*\le N_D^{(1)}+O(1)$. We can choose the tuple independently of $S$, increasing the additive error for each $S$. This keeps the exceptional set independent of $S$ and the metric as in the qualitative release. No explicit tower constants have been proved.

## A test for positivity

Formula (3) is an expression in a rational representation ring. It cannot in general be interpreted as an actual vector space or even a nonnegative rational sum of representations. Take the example $3/128$ in (1). At 2 both Kummer actions are nontrivial and their joint inertia image is $C_{11}\times C_{13}$. Write $W_q$ for the sum of the nontrivial characters of $C_q$ divided by $q-1$. On inertia $U_q=\mathbf1-W_q$ and
$$
                  V_*=W_{11}+W_{13}-W_{11}\otimes W_{13}.
$$
Every character nontrivial on both factors has coefficient $-1/120$. The normalized conductor is one, yet positivity of the constituent spectral measures would not imply positivity for this combination. This restricts a proposed common construction using linear combinations of finite covers.

## Recovering the count from zeros

For one field $L$ of signature $(r_1,r_2)$ take the even function
$h(z)=(\cosh 1-\cos(z/2))/(z^2+4)$ with removable values filled in. Put
$$
 \begin{aligned}
 Z(L)&=\sum_\rho\Re h((\rho-1/2)/i),\\
 C(L)&=\frac1\pi\int_{\mathbf R}h(t)\Re\left(
   r_1\frac{\Gamma'_{\mathbf R}}{\Gamma_{\mathbf R}}(1/2+it)
  +r_2\frac{\Gamma'_{\mathbf C}}{\Gamma_{\mathbf C}}(1/2+it)\right)\,dt .
 \end{aligned}
$$
Sum over nontrivial zeros of $\zeta_L$ with multiplicities and use [the completed gamma factors](SPECTRAL-TEST.md#a-positivity-test-for-the-precise-erh-statement). Then
$$
 d(L)=\frac{4}{[L:\mathbf Q]\sinh 1}
                 \big(Z(L)-2h(i/2)-C(L)\big).                          \tag{9}
$$
Apply the [contour argument for a cubic quotient](CUBIC-SPECTRUM.md#removing-the-bounded-error) to the completed Dedekind zeta itself before multiplying by $s(s-1)$. The poles at 0 and 1 contribute the two subtractions on the zero side. As there, $\widehat h(0)=(\pi/2)\sinh 1$ and $\widehat h(\log p^j)=0$ for every prime power by the support $[-1/2,1/2]$. Thus there are no remaining Euler terms. The integral and zero sum converge absolutely. For an algebra take the degree-weighted mean of (9).

Substitution in (5) and (6) is the promised exact formula from zeros, signatures and the specified local corrections. Every individual zero has strictly positive test weight even off the critical line. The signs in (5) still matter. Even imposing ERH separately on every field would leave a comparison with $h_{K_X+D}$ to prove.

**A different way to use the same fields.** One may replace every $A_I$ in (5) by the compositum over $F$ of the splitting fields of the blocks in $I$, with the empty compositum equal to $F$, under the auxiliary prime choices of (6). Indeed the normalized tame different at a place over $v$ is $1-1/e$. The inertia order in the compositum is the product of the active $\ell_j$ by coprimality. At each auxiliary place only one block can ramify, so its contributions cancel by unramified base change. Thus a signed sum of actual fields also works, without a linear disjointness hypothesis.

## Two refinements

**A positive formula including wild primes.** Let $x_j(g)$ be the fraction of geometric points of the $j$th algebra fixed by an element $g$. Even without any tame or coprime hypothesis, (3) has
$$
 a_v(V_*)=\sum_{i\ge0}\frac{|G_i|}{|G_0|}
               \frac1{|G_i|}\sum_{g\in G_i}
                 \prod_j\frac{1-x_j(g)}{1-1/\ell_j}\ \ge 0.           \tag{10}
$$
Indeed the dimension of the invariants is the average of the character and the character of a tensor is a product. This identity is compatible with the negative multiplicity seen above. It also shows directly why any unramified factor kills the mixed cost. Here one averages over individual group elements. In [the filtered mark comparison](../descent/FILTERED-MARK.md) the stationary lifts are instead the common fixed points of the group.

**Two functions if we allow choices depending on the point.** On the projective model the additional exceptional set from the sampled sections can be avoided. Start with generating sections of the two bundles and take all cross pairs with nonzero evaluations at $P$. The union of the finite good supports of the resulting ratios contains every contact because at every reduction some pair consists of two units. At those finitely many places choose a linear combination in each family nonvanishing on all the reductions. This is possible by choosing one unit section locally and using integral coefficients with these residues by the Chinese remainder theorem. Include one auxiliary good place if the list is empty, to ensure nonzero values. Form $f'$ from these two sections. Repeat with the previous places and the full good support of $f'$ to get $f''$. Thus the common good support consists precisely of the contacts, with both orders equal to $m_v$. Use singleton lists in (5). These choices can be made over the minimal field of $P$, since nonvanishing persists and orders scale with ramification after extension. The **levels** for exact recovery may still need to grow. The fixed-block version has the advantage that the original rational functions are chosen independently of the mark.

## Numerical controls

[PARI/GP](../../scripts/verify_spectral_contacts.gp) computes maximal-order discriminants independently. For $3/128$ over $\mathbf Q$ the absolute values at levels $11,13,143$ are $30^{10}11^{11}$, $30^{12}13^{13}$ and $30^{142}143^{143}$. Thus all costs over 11 and 13 cancel. Over $\mathbf Q(\sqrt[3]{10})$, use $x=2$ so $f=-2$. Levels 5 and 7 give $\log 2/3$. Replacing 7 by 3 gives zero because the sole contact order is three, exactly the finite-level loss in (7). The [logarithmic mark](../foundations/LOGARITHMIC-MARK.md) still sees this contact. [Lean](../../formal/LogarithmicMark.lean) and [the finite group tests](../../scripts/check_logarithmic_mark.py) check the local identities under their inputs.
