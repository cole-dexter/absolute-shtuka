# Where a divided jet can be evaluated

**Project derivation for independent review.** The [divided neighborhoods](STEPANOV-JETS.md#a-definition-without-choosing-derivative-rows) give a local test for a marked division point. The radius of continuous evaluation is exactly the distance to the first formal $p$-torsion. At the boundary two completions disagree. The logarithm still converges there, the exponential diverges, and a separable additive polynomial recovers the first formal division layer after a tame change of scale. This supplies a local field-extension test for our candidate. It does not construct a characteristic-zero direction along the arithmetic base.

For the [fixed mark](../orbits/DIVISION-DEPTH.md#an-exact-local-formula), the largest $j$ for which the formal part of a $p^j$-division admits continuous evaluation of the full jet algebra is precisely the extra depth $k_p$. This test uses **geometric roots and their parameter valuations**. It gives the same integer after any finite extension, even one making all those roots rational. The [filtered permutation test](../descent/FILTERED-MARK.md#a-finite-rule) uses different input.

## The two completions

Take a one-dimensional commutative formal group over $\mathbf Z_p$, $p\ge3$, in an integral coordinate $z$ at the identity, with
$$
 [p](z)=pz+\sum_{i\ge2} a_i z^i,\qquad
 p\mid a_i\quad(1<i<b),\qquad a_b\in\mathbf Z_p^\times .
$$
We use $b=p$ for the multiplicative group and the ordinary elliptic case, and $b=p^2$ at supersingular primes. Use $p\ge5$ for the specified elliptic orbit. We always base change this model. In particular the divisibility here is by $p$, a stronger condition than vanishing on the special fiber of a ramified base.

For a finite extension $K/\mathbf Q_p$ let $R=\mathcal O_K$, $\mathfrak m$ its maximal ideal, $e$ the absolute ramification index, and $v(p)=1$. Thus $\operatorname{ord}_K=e v$. Write
$$
       c=\frac1{b-1},\qquad S(i)=\sum_{r\ge1}\lfloor i/b^r\rfloor,
       \qquad M_i=z^i/p^{S(i)},\qquad U_j=M_{b^j}.
$$
Consider two rings in $K[[z]]$.
* $\mathcal P^{\rm full}=\prod_{i\ge0}R M_i$ is the inverse limit of the finite truncations with their $p$-adic topologies. It has the coefficientwise topology.
* $\mathcal P^{\rm res}=\{\sum_i d_iM_i : d_i\in R,\ d_i\to0\}$ is the $p$-adic completion of the algebra of finite sums, with its uniform $p$-adic topology.

Both are rings by superadditivity of $S$, and finite sums are dense for the indicated topologies. Both contain $R[[z]]$. An integral change of parameter $z\mapsto g(z)$ with zero constant and unit linear coefficient preserves both rings and both topologies. Indeed the coefficients of $M_i(g(z))$ in the basis at $j\ge i$ are divisible by $p^{S(j)-S(i)}$, and for fixed $i$ these tend to zero. Apply the same argument to the inverse substitution.

**Radius theorem.** If $q\in\mathfrak m$ is nonzero, a continuous $R$-algebra map to $R$ with $z\mapsto q$ exists precisely under the indicated conditions, and is unique when it exists.
$$
 \boxed{\quad
 \begin{array}{c|c}
      \mathcal P^{\rm full} & v(q)>c\\
      \mathcal P^{\rm res}  & v(q)\ge c
 \end{array}
 \qquad v(q)>c\ \Longleftrightarrow\ v(U_1(q))>v(q).
 \quad} \tag{1}
$$
The identity $q=0$ always admits evaluation. With $s_b(i)$ the base-$b$ digit sum, the forced value of a basis element satisfies
$$
              v(M_i(q))=i(v(q)-c)+c\,s_b(i).
$$
Indeed multiplication by $p^{S(i)}$ determines the value, and $S(i)=(i-s_b(i))/(b-1)$. For $v(q)>c$ every series converges with uniform tail control. At equality all basis values are integral, but $U_j(q)$ has valuation $c$ at every $j$, although $U_j\to0$ in the coefficientwise topology. Below equality those valuations tend to minus infinity. This proves (1), including the restricted assertion by continuity on the completed algebra.

In integer valuations the strict test is $\operatorname{ord}_K(q)\ge\lfloor e/(b-1)\rfloor+1$. The weak one replaces the right side by $\lceil e/(b-1)\rceil$. The boundary exists over $K$ exactly when $(b-1)\mid e$. Under further extension both $e$ and the integer order multiply by the same relative index. The tests therefore agree in every tower.

### Finite precision

At a finite cutoff $N\ge1$, integrality of the evaluations of the **basis polynomials** through degree $N$ is equivalent to
$$
        v(q)\ge c(1-b^{-r}),\qquad r=\lfloor\log_b N\rfloor .
$$
Indeed $i\le b^r s_b(i)$ for $i\le N$, and equality holds at $i=b^r$. This tests a module of polynomials. A truncated algebra with $z^{N+1}=0$ cannot send $z$ to a nonzero element of a field.

Inside the strict radius, evaluation of the full series modulo $\mathfrak m^h$ factors through degree $N$ precisely when
$$
           \min_{i>N}\{i\operatorname{ord}_K(q)-eS(i)\}\ge h.
$$
Necessity uses the basis and sufficiency follows from convergence. A sufficient cutoff is $(N+1)(\operatorname{ord}_K(q)-ec)+ec\ge h$. At the boundary even a restricted series has no uniform cutoff of this kind for $h>ec$. Its own coefficients must enter the estimate.

## The logarithm at the boundary

Let $\ell$ be the formal logarithm normalized to linear coefficient one and $\epsilon$ its inverse. Both are in $\mathcal P^{\rm full}$ by [the exponential calculation](STEPANOV-JETS.md#a-definition-without-choosing-derivative-rows). The proof uses just the displayed hypotheses on $[p]$. In fact $\ell\in\mathcal P^{\rm res}$, since $\ell'$ is an integral invariant differential and $S(i)-v_p(i)\to+\infty$. On $v(z)>c$ both maps are isometries and inverse to one another. For example a term of degree $i>1$ has difference between two inputs of valuation at least
$$
          v(z-z')+(i-1)\min(v(z),v(z'))-S(i)>v(z-z')
$$
since $S(i)\le(i-1)c$. The bounds give convergent compositions in every smaller closed disk.

Adjoin $\pi$ with $\pi^{b-1}=p$, a tame extension, and write $R'$ for the resulting integer ring. The chosen $\pi$ need not be a uniformizer there. Put
$$
       \Phi(u)=\frac{[p](\pi u)}{p\pi},\qquad
       L(u)=\frac{\ell(\pi u)}\pi,\qquad
       E(u)=\frac{\epsilon(\pi u)}\pi .
$$
The first two are restricted series in $R'\langle u\rangle$, meaning their coefficients tend to zero. The third is an integral formal series. Reducing coefficients in the residue field gives
$$
      \boxed{\qquad
      \bar\Phi(u)=\bar L(u)=u+\bar a_b u^b,\qquad
      \bar E(u)=\sum_{j\ge0}d_j u^{b^j},
      \quad d_0=1,\quad d_{j+1}=-\bar a_b d_j^b .
      \qquad} \tag{2}
$$
For $\Phi$ use the coefficients of $[p]$ and $\pi^{b-1}=p$. For $L,E$ use $M_i(\pi u)/\pi=\pi^{s_b(i)-1}u^i$ for $i>0$. In the identity $pL(u)=L(p\Phi(u))$, divide by $p$ to obtain $\bar L=\bar\Phi$. The recursion follows by formal inversion in characteristic $p$.

The logarithm itself converges on the entire formal disk $v(z)>0$ by the bound on its coefficients. It can take nonintegral values there. For example if $c/b<v(z)<1/b$, then $v([p](z))=bv(z)>c$, hence $v(\ell(z))=bv(z)-1<0$. This already occurs at $p=5$, $b=25$, $z=5^{1/26}$ in a tame extension.

All $d_j$ are nonzero. Thus $\epsilon$ diverges **at every input of valuation $c$**, since the terms of indices $b^j$ have valuation exactly $c$ there. It also diverges at smaller valuation. Consequently the integral logarithm change of variable on the full jet algebra does not induce an automorphism of the restricted algebra. This failure occurs even though the original integral-coordinate changes do act.

There is a direct link with the [conormal projector](STEPANOV-JETS.md#a-canonical-comparison-on-this-neighborhood). On the augmentation ideal of $\mathcal P^{\rm res}$, evaluation at $\pi u$ followed by division by $\pi$ and reduction is a functional killing products of two elements of the ideal. It sends $U_j$ to $\bar u^{b^j}$. On the element $[p](z)/p$ the reading is $\bar u+\bar a_b\bar u^b$. The torsion correction in the projector is exactly the nonlinear term needed to read this boundary.

## A finite étale model for one division

Let $t$ be a formal target with $v(t)\ge1+c$, allowing $t=0$, and $y=t/(p\pi)$. Consider
$$
   A=R'[[z]]/([p](z)-t),\qquad
   B=R'\langle u\rangle/(\Phi(u)-y).
$$
Then $B$ is the normalization of $A$ in its generic fiber. More precisely,
$$
       \boxed{\quad A\hookrightarrow B,\quad z\mapsto\pi u,
               \qquad B/A\simeq\bigoplus_{i=1}^{b-1}R'/\pi^i R'.\quad} \tag{3}
$$
The quotient here is a module. The reduction of $A$ is the length-$b$ fat point. The reduction of $B$ is the separable fiber $u+\bar a_bu^b=\bar y$ with $b$ geometric points.

Indeed $A$ is free on $1,z,\ldots,z^{b-1}$ by Weierstrass preparation. In $\Phi-y$ the degree-$b$ coefficient is a unit and all higher coefficients are in the maximal ideal and tend to zero. Restricted division gives the same basis in $u$ for $B$. To see this division directly, divide first by the degree-$b$ truncation after making it monic. Ordinary polynomial division by a monic integral polynomial has quotient and remainder of norm at most the input norm and extends to the restricted series. Restoring the higher terms is a perturbation of this division operator by a strict contraction, invertible by a geometric series. Thus $B$ is finite free and its special fiber is étale by (2). Its discriminant is therefore a unit and it is finite étale over $R'$. The substitution gives the diagonal entries $1,\pi,\ldots,\pi^{b-1}$ on the two bases. This proves (3) and equality on the generic fiber. A finite étale algebra over a complete discrete valuation ring is normal, proving the normalization claim.

The sum of the elementary divisor valuations in the normalization $v(p)=1$ is $c\binom b2=b/2$. In particular the discriminant of $A$ has valuation $b$. This computes an index **after** adjoining the tame scale. Normalization before that base change can differ.

### Roots, residue fields and inertia

For each residue solution of $u+\bar a_b u^b=\bar y$ there is exactly one integral lift with $\Phi(u)=y$ in the corresponding unramified extension of the scaled field. This is Hensel's lemma, since $\bar\Phi'=1$. For two inputs with the same residue the difference quotient of $\Phi$ is a unit. Thus specifying $y$ modulo the $h$th power of the maximal ideal and the chosen residue root determines $u$ to that precision. In the original coordinate, errors in $t$ of valuation at least $1+c+\delta$ give errors in $z$ of valuation at least $c+\delta$ on that branch, for $\delta>0$.

For $t=0$ this recovers the formal $p$-torsion. Its boundary coordinates including zero are the roots of $u+\bar a_bu^b=0$, forming a one-dimensional $\mathbf F_b$-space inside the algebraic closure of the residue field. Explicitly it is $\gamma\mathbf F_b$ with $\gamma^{b-1}=-1/\bar a_b$. The group operation becomes addition since all nonlinear terms of the formal law disappear on dividing by $\pi$ and reducing. Replacing $\pi$ by $\eta\pi$ for $\eta^{b-1}=1$ multiplies the coordinates by $\bar\eta^{-1}$. In the chosen frame the Galois action on these labels is
$$
                 \bar u\longmapsto
            \overline{\sigma(\pi)/\pi}\,\sigma(\bar u).
$$
In particular inertia on the original formal $p$-torsion acts by the tame character $\sigma(\pi)/\pi$. Its image over $K$ has order $(b-1)/\gcd(b-1,e)$, since over the maximal unramified extension all units have $(b-1)$st roots and the valuation denominator of $\pi$ in $K$-units is exactly this number. For an ordinary elliptic curve this concerns only the formal component. For supersingular reduction it accounts for the entire $p$-torsion.

If $v(t)>1+c$, the residue root 0 gives the unique solution of depth $>c$, and all other roots have depth $c$. If $v(t)=1+c$, all $b$ solutions have depth $c$ and the residue equation can obstruct their existence over the scaled field itself. At $p=5$ on the [rescaled elliptic curve](STEPANOV-JETS.md#reproduction), $b=25$ and $\bar a_b=4$. Over $\mathbf Q_5(\pi)$ with $\pi^{24}=5$, take the target $t=5\pi$ in the formal coordinate. The residue equation is
$$
                             u-u^{25}=1 .
$$
There is no root in $\mathbf F_5$. One appears in degree five by taking $u^5-u=2$, and all roots lie in degree ten. Indeed $\operatorname{Frob}_5^2$ translates the roots by $-1$, so any root has degree divisible by 5. The differences fill $\mathbf F_{25}$, which is needed for the full splitting field. Thus even exact equality in the radius test leaves an unramified descent question.

### Why the same scaling does not split higher levels

Choose $\pi_1=\pi$ and $\pi_i^b=\pi_{i-1}$ for $i\ge2$. A primitive formal $p^j$-torsion point has valuation $c/b^{j-1}$. This follows inductively from $v([p](z))=\min(1+v(z),bv(z))$ away from equality, established by the coefficients in the first display. For $i\ge2$ the map $[p](\pi_i u)/\pi_{i-1}$ reduces to $\bar a_bu^b$. Consequently
$$
             \frac{[p^j](\pi_j u)}{p\pi_1}
                \bmod\mathfrak m'
             = W(u)+\bar a_b W(u)^b,\qquad
                W(u)=C u^{b^{j-1}}
$$
for a nonzero residue scalar $C$, reducing in the field containing the chosen scales. There are $b$ geometric roots, each of multiplicity $b^{j-1}$. This change of radius detects the outer groups of points but leaves a multiple collision at each root. The étale conclusion of (3) does not extend by simply replacing $p$ by $p^j$.

## The whole connected tower after splitting

Write $V_r$ for formal $p^r$-torsion, $V_0=0$. It has $b^r$ geometric points in characteristic zero. Indeed the reduced series of $[p^r]$ has order $b^r$, and the roots in the formal disk are simple by the invariant differential. On $V_r$, reduction of $z/\pi_r$ is additive, since the nonlinear terms of the formal law disappear. Its kernel is $V_{r-1}$ by the valuation formula above. Thus the $b$ residue labels recover the quotient $V_r/V_{r-1}$, and $[p]$ from one such quotient to the preceding one acts in these labels by $u\mapsto\bar a_bu^b$.

The graded action of inertia is still the tame character from the first level. Indeed $\overline{\sigma(\pi_r)/\pi_r}$ raised to $b^{r-1}$ equals $\overline{\sigma(\pi)/\pi}$ in $\mathbf F_b^\times$, hence is that same element. Wild inertia is invisible on all these quotients. Yet a primitive formal $p^2$-torsion point has valuation $1/(b(b-1))$ and cannot be defined over any tame extension of $\mathbf Q_p$.

**All elementary divisors.** Take any target $t$ of positive valuation, also allowing zero, and $j\ge1$. Pass to a finite local field $L$ over which every root of $[p^j](z)=t$ in the formal disk is defined. With $R_L=\mathcal O_L$, consider evaluation
$$
        R_L[[z]]/([p^j](z)-t)\longrightarrow
                 \prod_{[p^j](q)=t} R_L .
$$
The product ranges over the $b^j$ formal roots. This is the inclusion into the normalization. In the units $v(p)=1$ the Smith valuations in increasing order are
$$
       \boxed{\quad
        w_j(i)=\frac{i}{b^{j-1}(b-1)}
           +\sum_{h=1}^{j-1}\frac{\lfloor i/b^h\rfloor}{b^{j-h}},
                \qquad 0\le i<b^j .
       \quad} \tag{4}
$$
Multiply by $e(L/\mathbf Q_p)$ for the integer exponents. In particular $w_j(i)+w_j(b^j-1-i)=j$, so the largest valuation is $j$ and the sum is $jb^j/2$. At $j=1$ we obtain the diagonal of (3) after passing further to a splitting field.

**Proof.** The formal roots are a torsor for $V_j$. For two distinct roots the ordinary difference of their coordinates has the valuation of their formal difference, since formal subtraction is $(z-z')$ times a unit. If that formal difference has exact order $p^r$, the valuation is $c_r=c/b^{r-1}$. Number the roots $q_0,\ldots,q_{b^j-1}$ so the indices coincide modulo $b^h$ precisely when the points lie in the same coset of $V_{j-h}$. Such a numbering exists by labeling the $b$ children of each successive coset with a base-$b$ digit, starting with the least significant digit.

By Weierstrass preparation the source has basis $1,z,\ldots,z^{b^j-1}$. Replace it by the monic Newton polynomials $P_i(z)=\prod_{a<i}(z-q_a)$. Each new column vanishes on the earlier rows. For $l\ge i$,
$$
   v(P_i(q_l))=ic_j+
        \sum_{h=1}^{j-1}(c_{j-h}-c_{j-h+1})
                   \#\{a<i:\ a\equiv l\bmod b^h\}.
$$
Each count is at least $\lfloor i/b^h\rfloor$, with equality for every $h$ at $l=i$. The coefficient difference is $1/b^{j-h}$. Hence every entry below the diagonal in this column is divisible by its diagonal entry. After factoring out these entries the remaining matrix is integral unit triangular. This proves (4), with the symmetry following by complementary base-$b$ digits.

The normalized Smith valuations after splitting are **independent of the target**. At a common splitting field even the integral exponents are the same for two targets of different depths. The split evaluation and its Smith factors have lost the distinction in the [order over the original base](../division/DIVISION-ORDER.md#the-global-statements). To recover a depth by testing a radius we will need a reference point, namely the identity of the formal group.

## Testing a marked division

Take a nonzero target $t$ of depth $H=v(t)>0$. For $j\ge0$ ask whether some geometric formal solution of $[p^j](q)=t$ admits evaluation on $\mathcal P^{\rm full}$. By (1) and the logarithm isometry,
$$
         \boxed{\qquad \text{such a solution exists}
                        \quad\Longleftrightarrow\quad H>j+c .\qquad} \tag{5}
$$
There is exactly one in the open disk if the inequality holds, and it is defined over the field of $t$. Indeed a solution of depth $>c$ has output depth $j+v(q)$. Conversely take $q=\epsilon(p^{-j}\ell(t))$, which has depth $H-j$. This is a test on the marked neighborhood. It does not require choosing a common splitting field for its definition.

### Unramified inputs and finite orders

Suppose $H=1+k$ is integral, as for a nonzero formal point over the original unramified base. Then $j=k$ is the last allowed level. Here is the complete calculation behind the cutoff. Put $s=\min(j,k)$.

| Roots of $[p^j](q)=t$ | Number | Depth $v(q)$ |
| --- | ---: | ---: |
| First choice of a boundary root at step $a$, $1\le a\le s$ | $(b-1)b^{j-a}$ | $1/((b-1)b^{j-a})$ |
| Remaining roots, $j\le k$ | $1$ | $1+k-j$ |
| Remaining roots, $j>k$ | $b^{j-k}$ | $1/b^{j-k}$ |

Indeed while the current depth is at least two, (3) gives one deep and $b-1$ boundary preimages. Once the current depth is at most one, all $b$ preimages have one $b$th of that depth by the two leading terms of $[p]$. This derives the depths of [the local division rows](../division/DIVISION-ORDER.md#local-orders-and-their-factors) directly, without an irreducibility assertion over a ramified field.

For $1\le j\le k$, precisely $b$ roots admit evaluation on $\mathcal P^{\rm res}$, and one of these on $\mathcal P^{\rm full}$. For $j>k$ even the restricted test fails everywhere. By the finite precision rule the last level admitting integral **basis values** through degree $b$ is $k+1$ and through degree $b^2$ is $k$. At $j=k+1$ the deepest roots have valuation $1/b$, so $U_1$ is a unit and $U_2$ has valuation $-1$. The strict comparison $v(U_1(q))>v(q)$ already gives the right test using just degree $b$.

These criteria use the absolute valuation. In contrast, declaring every positive integer order in the current uniformizer to be in the open disk gives a false test in highly ramified fields. Even a primitive formal $p^2$-torsion parameter becomes integral of positive order in its field of definition, while its first divided power $U_1$ has negative valuation.

### Elliptic and logarithmic marks

On the elliptic curve $Y^2=X^3+576$ with $P=(-15/4,183/8)$ take $p\ge5$. The reduction of $P$ has order prime to $p$ by [the point count](../orbits/DIVISION-DEPTH.md#an-exact-local-formula). Subtract its unique prime-to-$p$ torsion lift, obtaining a formal target $t$ of depth $1+k_p$ by the invariant logarithm. For a $p^j$-division of $P$, use the disk of the unique $p^j$-division of that lift inside the prime-to-$p$ torsion. After translation it is exactly the formal fiber used in (5). No other residue disks are needed. In particular the corresponding largest admitted level is $k_p$ over **every** extension of the original field.

For the three-punctured line at a rational contact, take $u=1-x,\ x,\ x/(x-1)$ near the labels $0,1,\infty$, respectively. Write $m=v_p(u-1)>0$. Apply (5) to the multiplicative formal group with parameter $u-1$, so its $[p]$ series is $(1+z)^p-1$ and $b=p$. For odd $p$ the largest $j$ with a $p^j$th root of $u$ in the open disk is $m-1$. Thus the original full depth equals one plus the last level. The contribution of $p$ to the truncated count is just the existence of this sequence starting at $j=0$. The assertion uses rational depths. For a general ramified input (5) retains the cutoff $H-j>c$, and a positive depth can already miss the disk at level zero.

On the fixed orbit, at the first contact of $[n]P$ with $p>n$ the degree-three quotient has $m=3(1+k_p)$. The multiplicative last level is $3k_p+2$, while the elliptic one is $k_p$. In particular at rank 21 the primes 163 and 181 give elliptic values 0 and 1 and multiplicative values 2 and 5. This distinguishes the depth that was lost in (4). The identity does not bound how often the larger depths occur.

## Which scale could define an arithmetic line?

For a local boundary equation evaluated at $q\ne0$, let
$$
    \mathcal H_K(q)=\{a\in K:\ z\mapsto aq
                      \text{ admits full evaluation over }\mathcal O_K\}.
$$
Take zero as an allowed input. By (1) this is the fractional ideal
$$
      \mathcal H_K(q)=\mathfrak m_K^{\,t_K-\operatorname{ord}_K(q)},
           \qquad t_K=1+\lfloor e(K/\mathbf Q_p)/(b-1)\rfloor .
$$
Thus $\mathcal H_K(1)\mathcal H_K(q)^{-1}=(q)$, invariant under multiplying the boundary equation by a unit. This gives the whole contact ideal, with its ordinary scalar-extension law. For $L/K$ of ramification index $a$ the **unadjusted** lattice satisfies
$$
        \mathcal H_L(q)=
             \mathfrak m_L^{-\theta}\mathcal H_K(q)\mathcal O_L,
                 \quad \theta=a t_K-t_L,\qquad 0\le\theta\le a-1 .
$$
Indeed $\theta=a-1-\lfloor a\{e(K/\mathbf Q_p)/(b-1)\}\rfloor$, where braces denote fractional part. These defects compose by telescoping. A change of unit in the equation affects none of these ideals.

This supplies a specific failure of using the raw evaluation radius to remove exactly one layer at a contact. For $K=\mathbf Q_p$ and $L=K(\pi)$, $\pi^{b-1}=p$, we have $a=b-1$, $t_K=1$, $t_L=2$ and $\theta=a-2$. Passing from $\mathfrak m_K^{1-\operatorname{ord}_K(q)}$ to the corresponding one-layer lattice over $L$ would require $a-1$ instead. The discrepancy occurs already in this tame extension. Removing the factor $\mathfrak m_K^{t_K-1}$ manually restores the one-layer convention, which is an additional choice. The [logarithmic tower comparison](../deformation/KS-HEIGHT.md#a-tower-test-for-a-candidate-comparison) and its global norm estimate still require separate input.

## Reproduction

Run [the Python check](../../scripts/check_jet_radius.py) with `python3 scripts/check_jet_radius.py`. It uses exact rational arithmetic for the local series of the elliptic curve in the coordinate $z=x/6$ at $(0,3)$ on $y^2=x^3+9$, identifying the formal group there by translation. It computes $[p]=\epsilon\circ(p\ell)$ through degree $b$ and tests the two scaled series of (2) through the indicated orders. Here $\epsilon''=36\epsilon^2$ and $\ell'=(1+24z^3)^{-1/2}$, giving separate recursions.

| Prime | $b$ | $\bar a_b$ | Last order tested for $\ell,\epsilon$ | Nonzero reduced inverse coefficients $d_0,d_1,\ldots$ |
| ---: | ---: | ---: | ---: | --- |
| 5 | 25 | 4 | 625 | 1, 1, 1 |
| 7 | 7 | 6 | 343 | 1, 1, 1, 1 |
| 11 | 121 | 10 | 121 | 1, 1 |
| 13 | 13 | 6 | 169 | 1, 7, 10 |

At 5, finite-field polynomial gcds give respectively 5 and 25 solutions of the boundary equation over residue degrees five and ten and none at the other degrees through ten. The script also checks 315 division profiles, computes the Newton evaluation valuations directly on four finite torsion trees, tests tower identities, and compares both contact depths at all 44 good primes through 199. These are finite checks of the formulas. The convergence, integral normalization and geometric branch arguments are given above.
