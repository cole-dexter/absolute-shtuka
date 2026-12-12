# Two torsion counts for non-CM elliptic curves

The [released statement](https://alpo.ge/statements_only.tar.gz) asks for a polynomial bound in the degree of a ground field $F$. In `TorsionConjecture.lean`, lines 68–88, it counts torsion points over $F$ and over the much larger field $FC$, where $C=\mathbf Q^{\rm tr}(i)$ is the compositum of all CM fields. The [conjugation criterion](CM-TORSION.md#which-field-does-the-statement-mean) identifies this field from the Lean predicate and proves the accompanying field properties.

**Project result.** We obtain the two bounds with sharp growth and leading constants for the **whole geometric isogeny class** of every fixed rational Serre curve, over varying number fields. Both archived bounds also hold for all abelian varieties that become isogenous to products of these curves over $\overline{\mathbf Q}$. In particular this includes the [family with varying $j$](NONCM-IMAGE.md) containing $y^2+y=x^3-x$. The proof uses the Galois action on torsion. Forgetting the marked point leaves every conclusion of this note unchanged. This makes it a control for evaluating our reconstruction.

## Results

A [rational Serre curve](https://arxiv.org/pdf/2206.14959#page=7) is a non-CM elliptic curve $E/\mathbf Q$ whose full adelic Galois image has index two in $\mathrm{GL}_2(\widehat{\mathbf Z})$. Let $\Delta$ be its Weierstrass discriminant and put
$$
 i_E=\begin{cases}
 6&\Delta>0,\\
 2&\Delta<0.
 \end{cases}
$$
Let $E'/F$ be an elliptic curve, where $F$ has degree $d$. Choose one of two rules.

* For $s=1$ allow every $E'$ isogenous to $E$ over $F$.
* For $s=2$ allow every $E'$ isogenous to $E$ over $\overline{\mathbf Q}$. This includes arbitrary quadratic twists.

In either case,
$$
 \boxed{\quad
 \#E'(F)_{\rm tors}\le\#E'(FC)_{\rm tors}
 \le (s i_E\zeta(2)d)^{2/3}.\quad} \tag{1}
$$
In particular $d=1$ gives a check stronger than this bound. Over $C$ itself the torsion is precisely $E[2]$ if $\Delta>0$, and trivial if $\Delta<0$, by the Galois image below. Here we refer to $E$ itself and its rational quadratic twists, all trivialized by $C$.

Let $T_{E,s}(X)$ and $U_{E,s}(X)$ be the respective maxima of the counts over $FC$ and $F$ for **degree at most** $X$ with the isogeny rule above. For each fixed $E$ we get
$$
 \boxed{\begin{aligned}
 T_{E,s}(X)&\sim(s i_E\zeta(2)X)^{2/3},\\
 U_{E,s}(X)&\sim(2s\zeta(2)e^\gamma X\log\log X)^{1/2}.
 \end{aligned}} \tag{2}
$$
Here $\gamma$ denotes Euler's constant. Degree caps allow the use of a convenient slightly smaller degree for each large $X$. We make no assertion of these asymptotics at each prescribed exact degree.

These conclusions use the established Galois description of Serre curves and elementary orbit counts. For context, [Breuer's lower bounds as quoted by Clark–Pollack, Theorem 3](https://arxiv.org/pdf/1501.06975#page=1) already give growth of order at least $\sqrt{d\log\log d}$ along a sequence of extensions for a fixed non-CM elliptic curve over its ground number field. We make no priority claim about (1) or (2).

## An orbit of two generators

Let $S$ be any finite subgroup of the torsion, of type $\mathbf Z/M\oplus\mathbf Z/N$ with $M\mid N$. Set
$$
 P(N)=\prod_{\ell\mid N}(1-\ell^{-2}),\qquad
 V(M)=\varphi(M)/M.
$$
Write an ordered generating pair in a basis of $E[N]$ as $e_1,(N/M)e_2$. This follows from the elementary divisor theorem, using a generator of order $N$ as the first basis vector. Its stabilizer in $\mathrm{SL}_2(\mathbf Z/N)$ consists of the upper triangular unipotent matrices with upper entry divisible by $M$, of size $N/M$. In $\mathrm{GL}_2$ the bottom right entry may also be any unit congruent to 1 modulo $M$. Thus the two orbit sizes are
$$
 \begin{array}{c|c}
 \text{group}&\text{orbit of the ordered pair}\\ \hline
 \mathrm{SL}_2(\mathbf Z/N)&M N^2 P(N)\\
 \mathrm{GL}_2(\mathbf Z/N)&M N^2 P(N)\varphi(M)=(MN)^2 P(N)V(M).
 \end{array} \tag{3}
$$
Indeed the first column can be any primitive vector, giving $N^2P(N)$ choices. For each, the second column of a determinant-one matrix has $N$ choices. Changing determinant adds a factor $\varphi(N)$ to the group order and $\varphi(N)/\varphi(M)$ to the stabilizer order. The formulas include $M=1$ and the trivial group.

## Why an isogeny costs no extra degree

The [adelic image calculation](NONCM-IMAGE.md#the-exact-image-over-all-cm-fields) on $E$ gives index $i_E$ in $\mathrm{SL}_2(\widehat{\mathbf Z})$ over $C$ and index two in $\mathrm{GL}_2(\widehat{\mathbf Z})$ over $\mathbf Q$. For $s=1$ put $L=F$. For $s=2$ take $L/F$ of degree at most two over which there is an isogeny from $E$ to $E'$. Indeed $\operatorname{Hom}_{\overline{\mathbf Q}}(E,E')$ is free of rank one since $E$ is non-CM. Composing with a fixed isogeny in the reverse direction embeds this group into $\operatorname{End}(E)=\mathbf Z$. The action of $G_F$ on it is through a single sign character. Take $L$ to be the fixed field of its kernel. Since $[LC:C]\le[L:\mathbf Q]\le sd$, the image for $E$ has index at most $s i_E d$ over $LC$ and $2sd$ over $L$, in the two respective ambient groups.

**Lattice argument.** For either choice $R=\mathrm{SL}_2$ or $\mathrm{GL}_2$, write $K=R(\widehat{\mathbf Z})$. Let $J\subset K$ have finite index. If we conjugate by an invertible change of rational Tate bases $B$ integral with integral inverse away from finitely many primes, and $BJB^{-1}\subset K$, then
$$
 [K:BJB^{-1}]=[K:J].
$$
Indeed, by Smith normal form at each prime we can absorb integral units on both sides since they normalize $K$. For diagonal $B$, let $K'=BKB^{-1}$. The intersection $K\cap K'$ has finite index in both, since it contains a sufficiently deep congruence subgroup at the finitely many affected primes. Conjugating first by $B^{-1}$ and then by the matrix interchanging the two basis vectors interchanges $K,K'$. Here the swapped diagonal $B^{-1}$ equals $B$ up to a scalar. Hence the intersection indices agree. Applying the index formula to $BJB^{-1}\subset K\cap K'$ proves the claim.

The isogeny over $L$ gives exactly this change of rational Tate bases, since it induces integral isomorphisms away from its degree. The two index bounds therefore carry over unchanged to $E'$ over $LC$ and $L$. Even if the isogeny has very large degree, no factor of that degree enters.

The image over $LC$ fixes every point in a subgroup $S\subset E'(FC)_{\rm tors}$. Its index bounds the size of the full special linear orbit of a generating pair since reduction of the ambient group modulo $N$ is surjective. The same argument with the general linear group over $L$ applies to $S\subset E'(F)_{\rm tors}$. By (3),
$$
 \begin{array}{ll}
 M N^2 P(N)\le s i_E d &\text{over }FC,\\
 (MN)^2 P(N)V(M)\le 2s d &\text{over }F.
 \end{array} \tag{4}
$$
Since $MN^2\ge(MN)^{3/2}$ and $P(N)\ge1/\zeta(2)$, the first line proves (1) for every finite subgroup, hence for all the torsion. Indeed each finite subset of a torsion group here generates a finite subgroup.

For the second line we have $M\le N\le \sqrt{2s\zeta(2)X}$ by $M\varphi(M)\ge1$. Mertens' product theorem gives
$$
 V(M)^{-1}\le(e^\gamma+o(1))\log\log X
$$
uniformly. Include all primes up to $\log X$ and observe that at most $O(\log X/\log\log X)$ larger primes divide $M$. Their additional product is $1+o(1)$. This proves both upper bounds in (2).

## Exact cost of full even torsion over the compositum

For **every odd $n\ge3$** the least possible degree of $F$ for which $E'(FC)$ contains all of $E'[2n]$ is
$$
 \boxed{\qquad
 d_{2n}=\frac{6}{s i_E}\,n^3P(n).
 \qquad} \tag{5}
$$
The lower bound is (4) with $M=N=2n$, since $P(2n)=3P(n)/4$.

To attain the bound, work first at the odd level $n$ and choose any basis. In $\mathrm{GL}_2(\mathbf Z/n)$ take
$$
 D_s=\{\epsilon\operatorname{diag}(1,t):t\in(\mathbf Z/n)^\times,\ \epsilon\in S_s\},
 \qquad S_1=\{1\},\quad S_2=\{1,-1\}.
$$
Take the field fixed by the inverse image of this subgroup. Its degree is at most the index $n^3P(n)/s$. For $\Delta<0$ also adjoin one nonzero 2-torsion point, costing at most a factor of three. Denote the resulting field by $F$. Since $C$ contains every root of unity, the determinant over $FC$ is one, giving $t=1$. The sign $\epsilon$ is an unambiguous character on $D_s$ since $n$ is odd and greater than one. Its pullback to $G_F$ gives a quadratic twist, possibly trivial, canceling that sign. Thus all the $n$-torsion of this twist is rational over $FC$.

At level two the sign has no effect. For $\Delta>0$ the action over $C$ is trivial. For $\Delta<0$ it lies in $A_3$ and fixes the chosen nonzero point over $FC$, so is trivial as well. This attains the lower bound in (5) with no independence assumption between the two levels.

For example, the $s=2$ rule gives the following minimum degrees. In this table $E_A$ is $y^2+y=x^3+Ax$.

| Required full torsion | $\Delta>0$, e.g. $A=-1$ | $\Delta<0$, e.g. $A=221$ |
| --- | ---: | ---: |
| $E'[6]$ | 12 | 36 |
| $E'[10]$ | 60 | 180 |
| $E'[14]$ | 168 | 504 |
| $E'[30]$ | 1,440 | 4,320 |

Under the $s=1$ rule all entries double. For a further check, at the first entry $d=12$ the largest possible torsion size for twists of $E_{-1}$ is exactly 36. Anything larger has $N\ge7$ and hence $MN^2\ge37\cdot7>12\cdot12\zeta(2)$, violating (4).

## Realizing the leading constants

For $T_{E,s}$ choose $Y=\log X/(\log\log X)^2$, and let $B$ be the product of odd primes at most $Y$. Then $B=X^{o(1)}$ by the elementary bound $\log B\le Y\log Y$. Let $n$ be the largest odd multiple of $B$ at most
$$
 \left(\frac{s i_E X}{6P(B)}\right)^{1/3}.
$$
The spacing $2B$ is negligible relative to this cutoff, and $P(n)\le P(B)$. Formula (5) supplies a field of degree at most $X$ with at least $4n^2$ torsion points after adjoining $C$. As $P(B)\to4/(3\zeta(2))$, this gives exactly the first leading constant in (2).

For $U_{E,s}$ choose a fixed level $L$ through which the adelic index-two condition factors. For instance, take the least common multiple of 2 and the conductor of the discriminant character. For every $N>2$ divisible by $L$ the mod-$N$ image has index two in $\mathrm{GL}_2(\mathbf Z/N)$ and contains $-I$. For $s=1$ use the full division field. For $s=2$ take its subfield fixed by $\{I,-I\}$ and twist by this sign. In both cases all $N^2$ points are then rational over the resulting field of degree
$$
 \frac{N^4P(N)V(N)}{2s}.
$$
Now set $B=\operatorname{lcm}(L,\prod_{\ell\le Y}\ell)$ with $Y$ as before and take $N$ to be the largest multiple of $B$ at most $(2sX/(P(B)V(B)))^{1/4}$. The degree is at most $X$. Again $B=X^{o(1)}$. Since $P(B)\to1/\zeta(2)$ and $V(B)^{-1}\sim e^\gamma\log Y\sim e^\gamma\log\log X$, the second asymptotic in (2) follows.

## Higher-dimensional products up to geometric isogeny

Let $A/F$ have dimension $m\ge1$ and suppose $A_{\overline{\mathbf Q}}$ is isogenous to a product of rational Serre curves. Allow repetitions, changes of lattice and descent data mixing the factors. Then
$$
 \# A(F)_{\rm tors}\le\# A(FC)_{\rm tors}
 \le \left(6\zeta(2)\,3^{m^2}d\right)^{2m/3}.
$$

Choose one rational representative $E_j$ of each geometric isogeny class occurring, of multiplicity $m_j$. For each $j$ the group $\operatorname{Hom}_{\overline{\mathbf Q}}(E_j,A)$ is free abelian of rank $m_j$. Composition with isogenies in both directions between $A$ and $\prod_j E_j^{m_j}$ embeds it into $\mathbf Z^{m_j}$ and shows it contains a subgroup of that rank. Here we used that homomorphisms between distinct elliptic isogeny classes vanish and $\operatorname{End}(E_j)=\mathbf Z$.

Thus $G_F$ acts on a direct sum of rank $m$ with finite image, since a finite basis is defined over a finite extension. The image injects modulo 3. Indeed a nonidentity finite-order matrix in the kernel would yield one of prime order $p$ of the form $I+3^k B$ with $k\ge1$ and $B$ nonzero modulo 3. Its $p$-th power differs from the identity with exact entrywise minimum valuation $k$ if $p\ne3$ and $k+1$ if $p=3$, by the binomial theorem. Hence all homomorphisms descend over a field $L/F$ of degree at most $3^{m^2}$.

Over $L$ take an isogeny from the product to $A$ and the successive images of its first one, two, and further factors. Each successive quotient in this flag is an elliptic curve $L$-isogenous to the corresponding factor, since the product map has finite kernel. Projecting torsion over $LC$ into the quotient gives at most the product of the bounds for the subgroup and quotient. Iterating (1) with $s=1$ and degree at most $3^{m^2}d$ proves the claim. The exponent $2m/3$ is attained in order of growth by powers of one curve using (2).

For the archived comparison with $g\ge m$ put $a=\operatorname{ack}(6,g+9)$. Since $6\zeta(2)<10$ and $3<4$, our bound is at most $2^{4g^3}d^g$. The elementary estimate $a\ge\operatorname{ack}(3,g+9)=2^{g+12}-3>4g^3$ gives $2^{4g^3}d^g\le(ad)^a$ as required. This establishes both counts in the stated class, in ordinary mathematics. It leaves other isogeny classes and arbitrary abelian varieties open.

The proof needed two generators, their common sign, and the determinant and mod-two restrictions. All conclusions survive removal of the extra coordinate in the proposed [rank-three object](../foundations/RECONSTRUCTION.md), so this success alone supplies no test of that coordinate and no identification with Alpöge's unpublished construction.
