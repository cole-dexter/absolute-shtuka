# Counting all the CM ideals in a small radical

**Project derivation for independent review.** Two refinements of our determinant estimates apply to the orbit of $3/128$. First, splitting the mark into halves separates six disjoint sets of primes at every odd first rank. Second, we can retain **every** complex multiplication annihilator when the radical of the relevant rational label is small. This includes the third ideal at a split prime rank, previously outside the [individual estimate](SECTOR-DEPTH.md#rational-labels-and-the-split-prime-exception).

The two arguments have different inputs. The first uses [the rational estimate (1)](../orbits/SHARP-DEPTH.md#results), including its width-one argument. The second only uses the determinant and approximation lemmas of [the number-field calculation](SECTOR-DEPTH.md#a-determinant-over-a-varying-number-field), with a support modification proved below. Both use [the CM ideal mass formula](IDEAL-MASS.md#the-three-labels-within-one-ideal). None assumes abc.

**Stronger constants.** [Spaced residues](../heights/SPACED-RESIDUES.md) and [the Eisenstein calculation](SHARP-SECTORS.md) improve the leading coefficients below to 6 for all indices and 9 for composite or split prime indices. The half-rank identities used there are proved in this note.

## Bounds on the full radical

Use the rescaled curve $E:y^2=x^3+9$, $H_0=(3,6)$, $P=2H_0$, $T=(0,3)$ and $B_0=\{T,-T,O\}$. The map to the parameter is $t=(1-y/3)/2$, with labels $0,1,\infty$ corresponding respectively to $T,-T,O$. Write
$$
 W_n=\log R_n,\qquad L=2\log n,\qquad J=\log L ,
$$
where $R_n$ is the radical of the triple for $t([n]P)$. Throughout this note $W_n$ counts each prime just once. In [the orbit calculation](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth) that letter denotes a different, multiplicity-weighted quantity. The log-height parameter called $L$ in the rational determinant estimate is $L+O(1)$ here.

Put $\mathcal O=\mathbf Z[\zeta]$ for a primitive cube root of unity $\zeta$, $K=\mathbf Q(\zeta)$ and $\lambda=1-\zeta$. Let $a_\ell=v_\ell(n)$ and write
$$
 D(n)=\prod_{\ell\equiv1\bmod3}(a_\ell+1)^2
       \prod_{\ell\equiv2\bmod3}(a_\ell+1),\qquad
 D_K(n)=(2a_3+1)D(n).
$$
The last quantity counts all ideal divisors of $(n)$ by splitting, inertia and ramification. We get
$$
 \boxed{\qquad
 W_n\ge(3-o(1))LJ,\qquad
 W_n\gg\min\{L^2/J,\ D_K(n)LJ\} .
 \qquad} \tag{1}
$$
At composite indices we obtain at least $(9/2-o(1))LJ$, and at split prime indices at least $(3+c)LJ$ for some $c>0$ and all sufficiently large indices. Thus a sequence with $W_n/(LJ)\to3$ would eventually have to consist of inert primes. We do not know if this ratio can remain bounded along **any** sequence tending to infinity.

For $V\in B_0$ write
$$
 W_n(V)=\sum_{p\ge5,\ [n]\bar P=V}\log p .
$$
The [local formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) gives $W_n=\log6+\sum_V W_n(V)$. The second assertion of (1) has a per-label strengthening,
$$
 \boxed{\quad W_n(V)\gg
 \min\{L^2/J,\ D_V(n)LJ\},\qquad
 D_{\pm T}(n)=D(n),\quad D_O(n)=\max(1,2a_3)D(n).\quad} \tag{2}
$$
For example if $n$ is a product of $k$ distinct split primes, the divisor multiplier here is $4^k$ at each label, compared with $2^k$ for ordinary integer divisors. These bounds fall short of the [full-height estimate](../orbits/FIXED-ORBIT.md#what-remains-to-bound).

## Separating the two possible ranks of the half

Let $r_p(M)$ denote the order of $\bar M$ modulo $B_0$ for $p\ge5$ and $M=P,H_0$. Let $m_p$ be the valuation of the elliptic logarithm of $P$ for $dx/(2y)$. This is the same for $H_0$ since 2 is a unit. The formula for orders gives
$$
       r_p(P)=\frac{r_p(H_0)}{\gcd(2,r_p(H_0))}.
$$
Thus the good primes of the full radical split into disjoint sets indexed by $r=r_p(H_0)\mid2n$ and $U=[r]\bar H_0\in B_0$. For an odd exact rank $n$ of $P$, the two possible values of $r$ are $n,2n$. At $r=n$ the label of $P$ is $[2]U$, a permutation of the labels, and at $r=2n$ it is $U$.

Write $c_U(r)=1/3$ for $3\nmid r$ and, for $3\mid r$, take $c_{\pm T}(r)=3/8$, $c_O(r)=1/4$. Set
$$
 \rho(r)=\prod_{\ell\mid r}(1-\ell^{-2}),\qquad
 \Lambda(r,U)=3c_U(r)\rho(r/2^{v_2(r)}).
$$
By [the label formula](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth) applied to $H_0$,
$$
 \sum_{\substack{r_p(H_0)=r\\ [r]\bar H_0=U}}m_p\log p
     =3\hat h(H_0)c_U(r)r^2\rho(r)+o(r^2). \tag{3}
$$
The proof there uses a fixed nontorsion mark, the quotient by $B_0$ and the same local group order. It applies verbatim to $H_0$, with canonical height $\hat h(P)/4$. Equivalently in the ideal proof one replaces the point and its quotient everywhere by their halves.

### A triple for each set

For odd $r$ take the primitive triple for $t([r]H_0)$. For a rational parameter $z$ we use its numerator, denominator and their difference, in absolute value with the largest last. This gives a positive coprime triple, of log height $h(z)+O(1)$. Our odd triple has log height $3\hat h(H_0)r^2+O(1)$ and exponent $3m_p$ at the primes in (3), since $p>r$. Its good-prime support lies in the radical at $n$ by $r\mid2n$.

For **even** $r$ take instead
$$
          A=[r/2]H_0-[2]U,\qquad
          z=-x(A)^3/9,\qquad 1-z=y(A)^2/9 .
$$
The triple has log height $(3/2)\hat h(H_0)r^2+O(1)$ by invariance of the canonical height under torsion translation. At a good prime in its support, either $A$ reduces to $O$ or $\pm T$, or it reduces to a nonzero two-torsion point. In every case $[r]\bar H_0\in B_0$, so this support too is contained in the original radical outside $2,3$.

At each prime of (3), $[2]\bar A=U-[4]U=O$ and $\bar A\ne O$ by exactness of $r$. At a nonzero two-torsion point $y$ has a simple zero with unit differential in a good local parameter since $3x^2$ is a unit. Subtracting the torsion lift, the formal logarithm has valuation $m_p$ since $p>r$ and the torsion contributes zero. Thus $v_p(1-z)=2m_p$. These primes are all in the support. This choice of triple gives more information than applying a bound for the whole mark and merely partitioning its sum.

In either case divide the valuation-weighted log sum at the indicated primes by the log height of the auxiliary triple. By (3) the result is $\Lambda(r,U)+o(1)$. For even $r$ this uses $(4/3)\rho(r)=\rho(r/2^{v_2(r)})$.

### Summing the rational estimates

Suppose $W_n=o(L^2/J)$ and fix $0<\epsilon<1/2$. Uniformly for $r\mid2n$ with $r\ge n^\epsilon$, each auxiliary triple satisfies the small-radical hypothesis of [the rational prime estimate](../orbits/SHARP-DEPTH.md#results), since the radical has log at most $W_n$ and the new $L$ is $2\log r+O(1)$. Each target prime satisfies $p>r$ and hence exceeds the cube root of the auxiliary log height. Summing the individual inequalities using $\sum x_i/(1+x_i)\ge(\sum x_i)/(1+\sum x_i)$ gives
$$
 \sum_{\substack{r_p(H_0)=r\\ [r]\bar H_0=U}}\log p
       \ge(1-o(1))\frac{\Lambda(r,U)}{1+\Lambda(r,U)}
                         (2\log r)\log(2\log r). \tag{4}
$$
This estimate remains true after deleting any subset of these primes of total $m_p\log p$ weight $o(r^2)$, by the same proof.

At a prime index $n\ge5$ use the six sets for $r=n,2n$. Each has $\Lambda(r,U)=1-o(1)$. Hence $W_n\ge(3-o(1))LJ$. If $n$ splits in $K$, remove first all places with annihilator on the quotient equal to one of the two prime ideals over $n$, for the mark $P$. This removes whole rational primes since the two ideals are conjugate. Their total multiplicity-weighted log mass is $O(n)$ by [the ideal mass formula](IDEAL-MASS.md#the-exact-ideal-and-the-estimate), and each belongs to one of the six sets. Their distinct log weight is $\gg LJ$ by [the prime ideal case](SECTOR-DEPTH.md#rational-labels-and-the-split-prime-exception), counting each rational prime at most twice in the place sums with residue degrees. Adding them back proves the claimed strict gain at split primes.

For the composite bound, $\rho(r/2^{v_2(r)})\ge8/\pi^2$ by the Euler product over odd primes. Thus $\Lambda(r,U)\ge6/\pi^2$, so $\Lambda/(1+\Lambda)\ge6/(\pi^2+6)$. Also
$$
  \sum_{\substack{r\mid 2n\\r\ge n^\epsilon}}\log r
       \ge(1/2-\epsilon)\tau(2n)\log n
$$
by pairing complementary divisors, with $\tau$ the ordinary divisor count. As $\log(2\log r)=J+O_\epsilon(1)$ on this range, summing (4) and letting $\epsilon$ tend to zero gives
$$
                W_n\ge(9/(\pi^2+6)-o(1))\tau(2n)LJ
                    \quad\text{when }W_n=o(L^2/J).
$$
If $\tau(2n)\ge8$ the coefficient is at least $72/(\pi^2+6)-o(1)$ with $72/(\pi^2+6)>9/2$. For unbounded composite $n$ with $\tau(2n)<8$ the only possibilities eventually are $2l$ or $l^2$ with $l$ an odd prime tending to infinity. Indeed two distinct odd factors already give at least eight divisors, and the powers of two have growing divisor count. In either remaining case $\tau(2n)=6$ and all $\Lambda(r,U)=1+o(1)$. Repeating the sum with $1/2-o(1)$ in place of $6/(\pi^2+6)$ gives $(9/2-o(1))LJ$. For the asserted unconditional constant lower bounds it suffices throughout to consider $W_n\le5LJ$, taking the strict gain at split primes smaller than one if necessary.

## A lower bound for each ideal even with many old factors

Write $\phi:E\to E/B_0$ for the quotient. Here complex multiplication by $\zeta$ sends $(x,y)$ to $(\zeta x,y)$, so $B_0=E[\lambda]$. At $v\mid p\ge5$ of $K$ put $I_v=\operatorname{Ann}_{\mathcal O}(\overline{\phi(P)})$. For $I=(g)\mid(n)$ write $s=\exp(\mathcal O/I)$, so $s\mid n$ and $s\le NI\le s^2$. Its allowed labels $U=[g]\bar P$ are all of $B_0$ if $\lambda\nmid I$ and just $\pm T$ otherwise. Write
$$
             W(I,U)=\sum_{I_v=I,\ [g]\bar P=U}\log Nv ,
             \qquad \Phi(I)=\#(\mathcal O/I)^\times .
$$

**Claim.** There is an absolute $c_0>0$ such that if $W_n(V)\le c_0L^2/J$, then for **every** ideal divisor $I$ with $s\ge\sqrt n$ and every allowed $U$ satisfying $[n/g]U=V$,
$$
 \boxed{\qquad W(I,U)\gg LJ,\qquad
       m_p\ll\frac{\Phi(I)}{LJ}\quad
       (I_v=I,\ [g]\bar P=U).\qquad} \tag{5}
$$
If also $W(I,U)\le C_0 LJ$ for fixed $C_0$, some place in the sum satisfies
$$
                \log p\asymp_{C_0} LJ,\qquad
                m_p\log p\asymp_{C_0}\Phi(I). \tag{6}
$$
All these claims are for sufficiently large $n$. A prime in the sum may divide $n/s$ but always satisfies $p>s$.

**Why old factors are allowed.** The support estimate in [the earlier argument](SECTOR-DEPTH.md#which-places-enter-the-calculation) charged old factors by their entire pole heights. We will instead charge their **distinct** primes to the one rational label $V$ at $n$. Below a small cutoff we need not round their exponents at all. We target each primitive place separately and use the known mass of its whole ideal at the end. This avoids the need to show that a given translate has very little old pole mass.

### Choosing the small part

Write $n=3^{a_3}n_0$ with $3\nmid n_0$. For each $d\mid n_0$ with $d\ge\sqrt{n_0}$ the rank $s'=3^{a_3}d$ is at least $\sqrt n$. Multiplication by $n/s'$ permutes $B_0$. By [the positive mass at each label](../orbits/DIVISION-DEPTH.md#distinct-primes-versus-total-depth), at least one prime of exact rank $s'$ therefore occurs at label $V$ at $n$, and it exceeds $s'$. This also holds for $n_0=1$. As these primes are distinct for distinct ranks, $W_n(V)\gg\tau(n_0)L$. The assumed bound implies $\omega(n)=O(\log L)$, since $2^{\omega(n_0)}\le\tau(n_0)$, with $\omega$ the number of distinct prime factors.

Let $\mathfrak a$ be the product of the distinct prime ideals in $I$ above rational primes at most $(\log L)/8$. Take $B=N\mathfrak a$ and write $I=\mathfrak a(\alpha)$, $g=a\alpha$ with $(a)=\mathfrak a$. The prime number theorem gives
$$
  \log B\le2\sum_{\ell\le(\log L)/8}\log\ell\le\tfrac13\log L
$$
for large $L$, summing over primes. The omitted prime ideals have bounded reciprocal norm sum since there are at most $2\omega(n)$ of them and each norm exceeds $(\log L)/8$. Hence
$$
              \Phi(I)\asymp NI\,\Phi(\mathfrak a)/B . \tag{7}
$$
This uses only the local totient formula. In particular we have no restriction on the number or powers of omitted factors beyond what follows from $W_n(V)$.

### Targeting a prescribed primitive place

Fix $v$ with $I_v=I$ and label $U$. Put $b=\exp(\mathcal O/\mathfrak a)\le B$. Since $p>s\ge\sqrt n$, it does not divide $6B$. The reduction $[\alpha]\bar P$ maps under $\phi$ to a point of exact annihilator $(I:(\alpha))=\mathfrak a$. Thus $[3b\alpha]\bar P=O$ and $[6b\alpha]\bar H_0=O$. In a chosen algebraic closure at $v$ lift $[\alpha]\bar H_0$ to the unique point $D\in E[6b]$ reducing to it. This is possible by good reduction and prime-to-$p$ torsion. With $S=[2]D$ we have
$$
       \operatorname{Ann}_{\mathcal O}(\phi(S))=\mathfrak a,
       \qquad [a]S=U
$$
by injectivity of torsion reduction. Take $F=K(D,E[2])$ and let $w$ be the resulting place above $v$. This field can depend on $v$.

Write $d=[F:\mathbf Q]$ and $\Delta=\log|\operatorname{disc}F|$. The [torsion degree calculation](SECTOR-DEPTH.md#selecting-a-label-by-a-torsion-translate) gives
$$
         [F:K(S)]\le12,\qquad d\asymp\Phi(\mathfrak a),
        \qquad \Delta\ll B\log(2B).
$$
For clarity, the field is abelian over $K$ and unramified away from $6B$. Each absolute ramification index $e$ divides $d$, and the local different exponent is at most $e-1+e v_p(e)$, with $v_p(p)=1$. Thus $\Delta\le d(\log(6B)+\log d)$. In particular $d,\Delta\le L_Z^{1/2}$ for large $n$ with $L_Z$ defined just below.

Use any distinct roots $v_1,v_2$ of $x^3+9$, and form
$$
 A_*=[\alpha]H_0-D,\qquad X=x(A_*),\qquad
 Z=(X-v_2)/(X-v_1),\qquad H_Z=h(Z),\qquad L_Z=\log H_Z .
$$
The height is absolute logarithmic. The fixed fractional linear map and torsion invariance give $H_Z=2\hat h(H_0)NI/B+O(1)$. In particular
$$
          L_Z\asymp L,\qquad dH_Z\asymp\Phi(I),\qquad
          L_Z\le2\log s+O(1). \tag{8}
$$
By construction $A_*$ is formal at $w$. Here $\alpha$ is a unit since $I\mid(s)$, and $F_w$ is unramified over $\mathbf Q_p$. The isometric logarithm of $A_*$ is $\alpha\ell_E(P)/2$. The pole order of $X$ is therefore $2m_p$, giving
$$
               \operatorname{ord}_w(Z-1)=2m_p . \tag{9}
$$

### The support and the discarded small places

Let $\mathcal S$ denote the support of the finite divisor of $Z$. At any place $u$ outside $6B$ above $v'\mid p'$ of $K$, if $Z$ is a nonunit or $Z-1$ has positive order then $A_*$ reduces to a two-torsion point, possibly zero. In particular
$$
    [\alpha]\bar P=\bar S,\qquad [g]\bar P=U,\qquad [n]\bar P=V
$$
in that reduction. There is no need for $I_{v'}$ to equal $I$. For fixed $v'$ there are at most twelve $K$-linear embeddings of $F$ into $\overline{K_{v'}}$ giving such places. Indeed the first equality determines the image of $S$ uniquely by prime-to-$p'$ torsion reduction, leaving at most $[F:K(S)]$ extensions. Thus the sum of the local degrees over $v'$ is at most twelve and
$$
   \log p\le\log Nw\le24\log p,\qquad
   \sum_{u\in\mathcal S,\ u\nmid6B}\log Nu\le24 W_n(V).
   \tag{10}
$$
The factor two beyond twelve counts both possible orientations of the rational prime with residue degrees. The places above $6B$ cost at most $d\log(6B)$ in the support sum.

Keep in $\mathcal S_1$ all places of $\mathcal S$ above $6B$ and all those with $p'>H_Z^{1/20}$. Then
$$
 \#\mathcal S_1\le C c_0 L_Z/\log L_Z+O(B\log(2B)),\qquad
 R_1=\sum_{u\in\mathcal S_1}\log Nu\ll L_Z^2, \tag{11}
$$
with an absolute $C$, by (8) and (10). We may have many places outside $\mathcal S_1$, but their exponents cost little after multiplication by the small fractions used for approximation.

Indeed at $u\in\mathcal S\setminus\mathcal S_1$ the point $A_*$ reduces to $(v_i,0)$ for $i=1$ or $2$. The zero of $x-v_i$ is double there with unit leading coefficient. Subtracting that torsion lift, the logarithm is again $\alpha\ell_E(P)/2$ in the local embedding and the place is unramified. Hence
$$
  |\operatorname{ord}_u Z|=2(m_{p'}+\operatorname{ord}_u\alpha).
$$
We have $m_{p'}\log p'\ll(p')^2$ by applying the [orbit formula](../orbits/DIVISION-DEPTH.md#an-exact-local-formula) at $r_{p'}(P)<p'$ and bounding by the log height there. Also $\operatorname{ord}_u\alpha\log p'\le\log N(\alpha)\ll L_Z$. Summing trivially over rational primes and using the field degree gives
$$
 R_0=\sum_{u\in\mathcal S\setminus\mathcal S_1}
                |\operatorname{ord}_u Z|\log Nu
       \ll d(H_Z^{3/20}+ L_Z H_Z^{1/20}). \tag{12}
$$

### Adapting the approximation step

Here is precisely how to apply [the number-field determinant](SECTOR-DEPTH.md#a-determinant-over-a-varying-number-field) when its hypothesis on the size of the full support need not hold. Use $z=Z$, $H=H_Z$, $L=L_Z$ **in that argument** and $\kappa=1/2$. Retain its notation $A=\lceil H_Z\rceil$, $1\le j\le A^{3/4}$, $s_j=j/A$, $\xi=L_Z^{-6}$. Replace its rounding ideals by
$$
              J_j=\prod_{u\in\mathcal S_1}
                         u^{\lfloor s_j\operatorname{ord}_u Z\rfloor}.
$$
The log number of classes and rounding boxes is
$$
       O(d+\Delta+\#\mathcal S_1\log L_Z)\le C' c_0 L_Z+o(L_Z).
$$
Choose $c_0$ absolutely small enough that $C'c_0<1/32$. The cost of the second grouping by principal ideals and adjusted archimedean errors in [the Minkowski step](SECTOR-DEPTH.md#approximating-fractional-exponents-without-large-unit-generators) is still $o(L_Z)$, as follows.

For ratios of ideal generators the errors from the target fractional exponents at $u\in\mathcal S_1$ are at most $\xi$ within the box. Outside $\mathcal S_1$ these errors are at most $A^{-1/4}|\operatorname{ord}_u Z|$. Thus the bound on the absolute mean archimedean error $|M_j|$ there is now
$$
           E=\frac{\xi R_1+A^{-1/4}R_0}{d}\ll L_Z^{-4} \tag{13}
$$
by (11)–(12). Minkowski's adjustment after subtracting this mean uses exactly the same volume and norm bounds as before, with adjusted errors $O(d+\Delta)$. Grouping at precision $\xi$ in $d$ coordinates costs $O(d\log L_Z+d+\Delta)$ in logarithm. The resulting $U_i/U_j$ have the prescribed ideals $J_i/J_j$, with archimedean error $\le\xi+2E$. They are units at the target $w$ by (9).

The [correction count and arc selection](SECTOR-DEPTH.md#the-corrections-and-the-arcs) still work. Indeed $L_Z/3\le\log p\le\log Nw$ by $p>s$ and (8), so taking $G=L_Z/(8d)$ and $t=(\log Nw)/d-G$ gives at least
$$
         \exp((3/4-1/32-1/8)L_Z-o(L_Z))\ge\exp(L_Z/2)
$$
distinct indices in the final residue class. The prime $q$ in the determinant is selected as before when $b_w=\operatorname{ord}_w(Z-1)\ge H_Z/L_Z^4$. Smaller $b_w$ already satisfy the bounds below.

For the determinant height, use the sum of the local ranges divided by $d$ as in [the cost calculation](SECTOR-DEPTH.md#the-cost-and-the-individual-bound). The error term in that estimate is now $O(Y(\xi+E))$ by (13), where $Y$ is the upper bound for total $y$-degree in the evaluation region. This holds for either of the interpolation regions there. Indeed the finite errors summed with weights $\log Nu$ contribute at most $YE$, and the archimedean ones at most $Y(\xi+2E)$ after normalization. As $Y/D_1=O(1)$ in both cases, with $D_1$ the weighted degree cutoff, the resulting error after division by $D_1$ is $o(G)$. All row calculations, rank bounds and the product formula are unchanged.

Consequently [inequality (11) there](SECTOR-DEPTH.md#a-determinant-over-a-varying-number-field) gives $b_w\ll dH_Z/(L_Z\log L_Z)$ for $\log Nw\le c L_Z\log L_Z$ with absolute $c>0$. Its [several-block version](SECTOR-DEPTH.md#what-a-radical-near-the-bound-would-require) gives the following uniform refinement. For every $\eta>0$ there is $c_\eta>0$ such that for large enough $n$,
$$
            m_p\le\eta\frac{\Phi(I)}{LJ}
               \qquad\text{if }\ \log p\le c_\eta LJ. \tag{14}
$$
Indeed the bound for $b_w$ there has a factor $O_\kappa(r/2^r)$ with $r$ a fixed number of blocks that may be taken arbitrarily large before $n$ grows. Use (8)–(10), shrinking the cutoff by a fixed factor for the norm comparison. All constants are uniform in the chosen primitive place. The new cost of the first grouping was absorbed before choosing the blocks.

### Recovering distinct-prime weight

By [the ideal mass formula with labels](IDEAL-MASS.md#the-three-labels-within-one-ideal), for every allowed $U$,
$$
       \sum_{I_v=I,\ [g]\bar P=U} m_p\log Nv\asymp\Phi(I). \tag{15}
$$
The error there is uniform and negligible since $NI\ge s$ and $\Phi(I)\gg\sqrt{NI}$. At $\log p>c_1' LJ$ for any fixed $c_1'>0$, a single term of (15) already gives $m_p\ll_{c_1'}\Phi(I)/(LJ)$. Combine with (14) at $\eta=1$ to get the second assertion in (5) globally within this sector. Summing that bound in (15) gives the first assertion.

If $W(I,U)\le C_0 LJ$, take $\eta$ small enough that the places in (14) carry less than half the lower bound in (15). There are at most $C_0/c_\eta$ remaining places. One carries $\gg_{C_0}\Phi(I)$ in (15), and $\log p\le\log Nv\le C_0LJ$. Since $\log Nv\le2\log p$, this gives (6). No assumption was made about how the height of one fixed torsion translate is shared between old and primitive poles.

## Counting the ideals for one rational label

Assume $W_n(V)\le c_0L^2/J$ as in (5). Among ideal divisors $I=(g)$ of $(n)$ the prime-to-$\lambda$ part has $D(n)$ choices. At $\lambda$ the exponent $e$ runs from 0 to $2a_3$.

* For $V=\pm T$ use $e=2a_3$. Then $[n/g]$ permutes $B_0$ and the required nonzero $U$ is allowed.
* For $V=O$ use $e=0$ when $a_3=0$, taking $U=O$. When $a_3>0$, use $0\le e<2a_3$. Then $[n/g]$ kills $B_0$ so one may choose any allowed $U$.

These ranges contain $D_V(n)$ ideals in total. At least half have additive exponent $s\ge\sqrt n$. To see this, pair complementary ideal divisors of $(n_0)$ away from $\lambda$. At any split rational prime the sum of the two maxima of the local exponents is at least its exponent in $n_0$. At inert primes the sum equals that exponent. Thus the product of the corresponding prime-to-three additive exponents is at least $n_0$. At $\lambda$, the additive exponent is $3^{\lceil e/2\rceil}$. For finite $V$ keep $e=2a_3$ in both partners. For $V=O$ and $a_3>0$ pair $e$ with $2a_3-1-e$, for which the two ceilings sum to $a_3$. The product of the full exponents in a pair is therefore at least $n$, as claimed.

For each retained ideal choose one such label $U$ and sum (5). Distinct ideals have disjoint sets of places and every place used gives the rational label $V$ at $n$. The sum over places above one rational prime is at most $2\log p$, so $W_n(V)\gg D_V(n)LJ$. Including the alternative $W_n(V)>c_0 L^2/J$ proves (2). Since $D_O(n)\ge D_K(n)/2$, it also proves the second bound in (1).

## Limit of this amplification

At prime ranks there are only finitely many ideals and labels to which the argument can be applied. For an inert prime $n$ the only ideal of additive exponent $n$ is $(n)$. The exact-rank six-way split in (4) supplies a fixed number of contributions. Neither argument forces $W_n/(LJ)\to\infty$ for arbitrary ranks or controls the sum of all the excess layers. The calculations are consequences of the marked elliptic model and the stated arithmetic inputs. They do not identify an unpublished definition.

**Finite checks.** Using the [chord-law routine](../../scripts/check_benchmarks.py) in a separate calculation on the integral model $Y^2=X^3+576$, we added $(12,48)$ until reaching a label modulo each good prime through 5000. There were 303 even and 364 odd ranks. All 667 agreed with the independently computed rank of the double after division by the gcd with 2. At all 303 even ranks the translated half multiple had zero ordinate and was finite. We also enumerated the local exponents of the ideal divisors for every $1\le n\le5000$ and checked the above counts and half-size bound for both ranges of $e$. These checks concern the partition and counting formulas only.
