# How many residues must a Witt carry mix?

[Frame heights](FRAME-HEIGHT.md) · [Square probes](SQUARE-PROBES.md) · [Height comparisons](README.md)

**Project derivation for review.** The two-slot height argument admits another sufficient condition. It concerns three $p\times p$ matrices, independent of jet cutoff, number of digits and orbit. Support estimates and a commutator bound rule out several natural choices, including every translation lift by a permutation in any basis. Existence in general is open here. This leaves the independent orbit estimate open too.

## Three matrices

Take an odd prime $p$. Write $U=X^p$ and let $E$ be the space of polynomials in $X$ of degree $<p$ over $\mathbf F_p$. Use the direct sum $\mathbf F_p[X]=E\otimes\mathbf F_p[U]$. Define
$$
 C(X)=\frac{X^p+1-(X+1)^p}{p}\pmod p,\qquad
 Sv=v(X+1),\qquad
 C(X)v(X)=A v+U B v\quad(v\in E).
$$
Divide over the integers before reducing. Ordinary substitution $X\mapsto X+1$ acts on $E$ by $S$ and sends $U$ to $U+1$. The carry in the second Witt coordinate acts by multiplication by $C$. In increasing monomial order $A$ is strictly lower triangular with subdiagonal $j$ equal to $(-1)^j/j$ and $B=A^\mathsf t$ by the symmetry of the binomial coefficients.

**Sufficient condition.** Suppose along some unbounded sequence of primes one can choose a basis of $E$ and integral matrices $\widetilde S,\widetilde A,\widetilde B$ such that

* each reduction differs from the corresponding operator in that basis by rank $o(p)$,
* $\widetilde S$ is unimodular with $\|\widetilde S^i\|\le K(1+|i|)^\nu$ for all integers $i$,
* $\|\widetilde A\|,\|\widetilde B\|\le K$.

Here $K\ge1,\nu\ge0$ are absolute along the sequence and all norms are Euclidean operator norms. Then the [orbit excess](SQUARE-PROBES.md#a-square-factor-measures-the-problem) satisfies $D_n=o(n^2)$. This implication uses the project cubic certificates and the lattice argument, independently of the external finite obstruction theorem. The condition is only sufficient. In particular, a proof need not lift the individual carry matrices.

## Why the input dimension can be large

Use the [digit construction](SQUARE-PROBES.md#the-common-digit-array) for a hypothetical persistent excess. Choose $k$ sufficiently large in terms of $\zeta,K,\nu$ and the construction requirements. Fix a digit pattern of dimension $f$, with arbitrarily large available heights, and a finite doubling list. Its inputs satisfy $0\le z_{ji}\le\exp(2h_j/k)$, with $h_j\ge k$. Write $T$ for a large allowed multiple and $H_j=Th_j$.

Use the polynomial space
$$
 \mathcal P_N=E^{\otimes f}\otimes
 \mathbf F_p[U_1,Y_1,\ldots,U_f,Y_f]_{\le N},
 \qquad N=9T,\qquad
 D=p^f\binom{N+2f}{2f}.
$$
The cutoff is **total degree** in the $2f$ displayed variables. It contains every polynomial of Witt weight $\le9Tp$. At zero take the dual coordinate plane that reads the coefficients through total degree $n=\lfloor\rho T\rfloor-f$ in those variables, of dimension $m=p^f\binom{n+2f}{2f}$. All its functionals read weights $\le\rho Tp$, including the $X$ residues, even after changing the basis of $E$. The dimension ratio tends to $(9/\rho)^{2f}$ as $T$ grows.

For a single coordinate and an integer $z\ge0$ the exact polynomial translation sends
$$
 v U^a Y^b\longmapsto
 (U+z)^a(YI+M_z(U))^b S^zv,\qquad
 M_z(U)=\sum_{i=0}^{z-1} S^i\big(A+(U+i)B\big)S^{-i}.                 \tag{1}
$$
Indeed the carry for $z$ steps is $\sum_{i<z} C(X+i)$, including the second slot of the integer $z$. Conjugation in (1) acts on the $E$ factor while the substitution $U\mapsto U+i$ accounts for the scalar ring. This action preserves the cutoff.

Replace the three matrices in (1) by their lifts, and multiply across the $f$ coordinates to obtain an integral operator $J_j$ on the chosen basis of $\mathcal P_N$. It is unimodular by triangularity in total $Y$-degree, then in total $U$-degree on the diagonal blocks. For fixed $T$ and list,
$$
 \operatorname{rank}_{\mathbf F_p}(\overline{J_j}-\text{exact translation})=o(p^f).
$$
Indeed each block is a fixed finite sum of tensor products of words. Inversion preserves rank distance between invertibles, a product costs at most the sum of the errors, and tensoring one error with $f-1$ matrices costs a factor at most $p^{f-1}$. We can take $p$ as large as needed **after** fixing $T$.

Write $Z_j=\max_i z_{ji}$ and $g=2\nu+2$. The sum of coefficient norms of $M_z$ after lifting is at most $2K^3(1+z)^g$, by summing the conjugates. Consequently
$$
 \|J_j\|\le \binom{N+2f}{2f}
       [K(1+Z_j)^\nu]^f
       [(1+2K^3)(1+Z_j)^g]^N .
$$
Each block norm is bounded by the two powers, by submultiplicativity of the sum of coefficient norms. The binomial counts block rows. The exponent of the last factor is $N$ because the input monomial has that **single** degree budget across all coordinates. Using $N$ in every coordinate would introduce an extra factor $f$ in the leading logarithmic cost. Since $\log(1+Z_j)\le3h_j/k$,
$$
 \limsup_{T\to\infty}\frac{\log\|J_j\|}{H_j}
 \le \frac{9}{k}\big(\log(1+2K^3)+3g\big).                           \tag{2}
$$

### Applying the volume estimate

Transport the integral dual coordinate plane by $J_j^\mathsf t$. Its primitive log covolume $\ell_j$ is at most $m\log\|J_j\|$. A fraction $1-o_p(1)$ of its directions transport correctly, for fixed $T$ and list. To check the rank argument of [the frame calculation](FRAME-HEIGHT.md#transport-in-the-jordan-frame), pair the certificates with arbitrary test polynomials in $\mathcal P_n$. Their products have weight $\le9Tp$. All required tests are realized at the target because inverse translation preserves $\mathcal P_n$ as well. Thus the correctly transported directions give the full target rank on that subspace. Restoring the other two difference blocks at each label costs at most $2Ld\,o_p(m)$ ranks on a list of length $L$.

The [volume estimate](FRAME-HEIGHT.md#volumes-including-the-index-lost-modulo-the-prime) therefore gives
$$
 \zeta L(1-o_p(1))
     \le 14\frac rd\frac Dm + 10\sum_{j=1}^L\frac{\ell_j}{mH_j}.
$$
Here $r,d$ are the probe row and column counts. The hypotheses on their sizes and on $\log p$ hold for large $T$ followed by sufficiently large $p$. Both [split and inert primes](CUBIC-TORSOR.md) supply certificates. Choose $k$ so ten times the right side of (2) is $<\zeta/2$. After fixing the pattern choose $L$ with $\zeta L/2>14 A_0(9/\rho)^{2f}$ for the uniform bound $r/d\le A_0$. Sending $p$ to infinity for each $T$, then $T$ to infinity, gives a contradiction.

## An obstruction in the evaluation basis

The basis reading values at $a\in\mathbf F_p$ makes $S$ a cyclic permutation. There is a price. Write $s(v)$ for the number of residues where $v$ is nonzero. For **every** nonzero $v\in E$,
$$
 \boxed{\displaystyle s(v)+s(Bv)\ \ge\ (p+1)/2.}                     \tag{3}
$$
Here $Bv$ is the high part of the polynomial product, taken before evaluation. In this basis the exact matrix has entries
$$
 B_{ab}=
 \begin{cases}
 -\dfrac{C(a)-C(b)}{a-b},&a\ne b,\\
 -C'(a),&a=b .
 \end{cases}
$$
Indeed the Lagrange polynomial at $b$ is $-(X^p-X)/(X-b)$. Multiplying it by $C(X)-C(b)$ gives this high part. The diagonal derivative is formal. At $p=7$ the column for $b=2$ is $(0,3,0,5,0,6,0)^\mathsf t$. The input is supported at one residue, so (3) is sharp at this prime.

### Proof by residues

Put $F=X^p-X$, $w=Bv$, $u=Av+Xw\in E$ since $\deg w\le p-2$. Then $Cv=u+Fw$ and $u(a)=C(a)v(a)$. Write $s=s(v)$ and $t=s(w)$. Let $P,Q$ be the monic polynomials with simple roots at the supports of $v,w$, respectively. Factoring out all the other roots gives
$$
 v=(F/P)V,\quad u=(F/P)R,\quad w=(F/Q)W,
 \qquad \deg V,\deg R\le s-1,\quad \deg W\le t-1 .
$$
Allow zero polynomials, including $W=0$ when $t=0$. Thus
$$
 C D=G+F H,\qquad D=VQ\ne0,\quad G=RQ,\quad H=PW,
 \qquad \max(\deg D,\deg G,\deg H)\le q=s+t-1 .
$$
The integer carry formula gives the identity of rational functions
$$
 C'= X^{p-1}-(X+1)^{p-1}=\frac{F}{X(X+1)}.
$$
Differentiating $C=G/D+F H/D$ and clearing denominators yields
$$
 F\big[D^2-X(X+1)(H'D-HD')\big]
 =X(X+1)(G'D-GD'-HD).
$$
If $2q+2<p$, the right side has degree $<p$, hence both sides vanish. This would force $(H/D)'=1/(X(X+1))$. A rational derivative has zero coefficient of $X^{-1}$ at zero, even in characteristic $p$, whereas the right side has coefficient one. This proves (3) since $p$ is odd.

### Consequence for low-rank repairs

Suppose each element of the chosen basis has support at most $b$ in evaluation coordinates. Let an integral matrix $L$ of norm at most $K$ approximate $B$ in this basis, with rank error $e$. Then
$$
                 b(1+K^2)(e+1)\ \ge\ (p+1)/2.                           \tag{4}
$$
For $e<p$, some nonzero combination of at most $e+1$ columns kills the error. Its input has support at most $b(e+1)$ and its true output has support at most $bK^2(e+1)$ because an integral column of norm $\le K$ has at most $K^2$ nonzeros. Apply (3). For $e=p$ the inequality is immediate.

Thus the cyclic evaluation basis and every change of basis with uniformly bounded column support in it fail the proposed test, even allowing a vanishing fraction of erroneous ranks.

## A second obstruction in the monomial basis

The standard monomials are dense in evaluation coordinates. They also fail, by a different argument. Let $s_0$ count nonzero monomial coefficients and put $R=A-B$. Its off-diagonal entries in monomial order are
$$
 R_{ij}=\frac{(-1)^{i-j}}{i-j}.
$$
For $i$ outside the support of $v$, the coefficient $(-1)^i(Rv)_i$ is the value at $i$ of
$$
             \sum_{j\in\operatorname{supp}_0 v}\frac{(-1)^jv_j}{T-j}.
$$
For $v\ne0$ this rational function has a nonzero numerator of degree at most $s_0(v)-1$ over the product denominator. Hence $s_0(Rv)\ge p-2s_0(v)+1$. If each column of a new basis has monomial support $\le b_0$, and lifts of $A,B$ of norms $\le K$ have rank errors $e_A,e_B$, the same sparse kernel argument for their difference gives
$$
              b_0(2+2K^2)(e_A+e_B+1)\ge p+1.
$$
The output uses at most $2K^2$ entries per column before the basis change.

## Even the average support must grow

Let $L$ denote the change of basis matrix, in either of the two standard coordinate systems. Let $t_b$ be the number of its columns of support $>b$ and $e=e_A+e_B$. Both bounds imply
$$
          t_b\ge \frac{p+1}{2b(1+K^2)}-e-1,\qquad b\ge1.                 \tag{5}
$$
Indeed use only the $p-t_b$ small input columns and require the approximate output to vanish at the $t_b$ large column indices. Together with killing the rank error this imposes at most $e+t_b$ conditions. If there are more small columns than conditions, take a nonzero solution on at most $e+t_b+1$ small columns and apply the same support estimates. Otherwise $e+2t_b\ge p$ already suffices.

The same bound holds for the **rows of the inverse**. Transpose the approximation and apply the argument to the inverse transpose basis. This works because the evaluation matrix of $B$ is symmetric and the monomial matrix of $A-B$ is skew-symmetric. Transposition preserves error ranks, integral entries and operator norms.

Writing $c=1/(2+2K^2)$ and $m_*=\lfloor c(p+1)/(2(e+1))\rfloor$, summing (5) over $1\le b\le m_*$ gives mean support at least $(c/2)\log(1+m_*)$ for each of these four families. Thus $e=o(p)$ requires diverging mean support simultaneously in **both** coordinate systems and their duals.

## A basis-independent obstruction

In fact **every** permutation lift of the translation fails, even after a dense change of basis and even up to $o(p)$ errors in all three ranks. To see why, denote by $A_j,B_j$ the low and high parts of multiplication by $C_j=C(X+j)$, splitting at $X^p$ as before. For $j\in\mathbf F_p$,
$$
 A_j=S^j(A+jB)S^{-j},\qquad B_j=S^j B S^{-j}.
$$
Reduction modulo $X^p$ shows $[A,A_j]=0$. Nevertheless
$$
                \operatorname{rank}[A,B_j]\ =p-1                    \tag{6}
$$
for **every** $j$, where $[R,T]=RT-TR$.

### Proof of (6)

Take a nonzero $v$ in the kernel of $[A,B_j]$. Write $u=Av$, $w=B_jv$, $d=Aw=B_ju$, $a=A_jv$, $c=A_ju$. Then
$$
 vd-uw\equiv0\pmod{X^p},
 \qquad X^p(vd-uw)=u a-v c .
$$
The first relation follows from $u\equiv Cv$ and $d\equiv Cw$ modulo $X^p$. The second uses the high parts of $C_jv$ and $C_ju$. Since the right side has degree at most $2p-2$, it vanishes. Thus we obtain a matrix of rank one over $\mathbf F_p(X)$
$$
                   \begin{pmatrix}v&u\\a&c\end{pmatrix}.
$$

Let $r=\operatorname{ord}_X(v)$ and $q=p-r$. All four entries are divisible by $X^r$ by their low-part definitions. Factor
$$
 X^{-r}\begin{pmatrix}v&u\\a&c\end{pmatrix}
       =\binom{g}{h}\begin{pmatrix}s&t\end{pmatrix}
$$
over $\mathbf F_p[X]$ by dividing the first column by its gcd and using coprimality to express the second as a polynomial multiple. Both $g,s$ are units at zero. The largest entry degree gives
$$
 \max(\deg g,\deg h)+\max(\deg s,\deg t)\le q-1,
 \qquad h/g\equiv C_j,\quad t/s\equiv C\pmod{X^q}.
$$

For **any** rational approximation $H/G\equiv C_j\bmod X^q$ regular at zero with $G(0)\ne0$, put $m=\max(\deg H,\deg G)$. Differentiation gives
$$
 (X+j)(X+j+1)(H'G-HG')\equiv -XG^2\pmod{X^{q-1}}.
$$
For $j=0$ the modulus improves to $X^q$ since the factor $X$ restores the lost order. In either case the two sides cannot be identical. Otherwise $(H/G)'=-X/((X+j)(X+j+1))$, impossible since at least one simple pole has nonzero residue. Both sides have degree at most $2m+1$, so $2m+1\ge q-1$ in general and $2m+1\ge q$ for $j=0$.

Thus the **reduced** rational function $a/v=h/g$ has degree at least $\lfloor(q-1)/2\rfloor$, and $u/v=t/s$ has degree at least $\lceil(q-1)/2\rceil$, using maximum degree of numerator and denominator. These lower bounds sum to $q-1$, so both are attained.

Now fix one nonzero kernel vector. Every other nonzero kernel vector shares at least one of its ratios $a/v,u/v$, since the sum of their rank-one matrices has determinant zero by linearity. In fact one ratio is constant throughout the nonzero kernel. If two vectors have different first ratios then they share their second ratio, and any third vector must share that second ratio with at least one of them. A fixed ratio fixes one of the two degrees above, leaving at most two possibilities for $q$, hence for $r$. A space of polynomials with at most two orders at zero among its nonzero elements has dimension at most two by echelon reduction.

Finally $A,B_j$ have constant diagonals, so transposing either conjugates it by the order-reversing permutation $P$. Therefore $P[A,B_j]$ is skew-symmetric, of even rank. The kernel has odd dimension since $p$ is odd, forcing dimension one. This proves (6).

### Consequence for integral lifts

Suppose the three lifts satisfy the stated rank and norm conditions. Fix a positive integer $j$. The matrix
$$
 R=[\widetilde A,\widetilde S^j\widetilde B\widetilde S^{-j}]
$$
has rank at least $p-1-o(p)$ modulo $p$, by (6) and telescoping. The matrix
$$
 Q=[\widetilde A,\widetilde S^j\widetilde A\widetilde S^{-j}]+jR
$$
has rank $o(p)$ modulo $p$ since it approximates $[A,A_j]=0$. Its norm is bounded independently of $p$ for this fixed $j$. Therefore $Q$ has only $o(p)$ nonzero rows over the integers. Indeed each column has bounded support, and the union of the supports of a column basis modulo $p$ covers all nonzero rows once $p$ exceeds the entry bound.

At least one row of $R$ survives outside those rows. On it the first commutator in $Q$ has an entry of magnitude at least $j$. Consequently for every fixed $j\ge1$, eventually
$$
             2K^2 \|\widetilde S^j\|\,\|\widetilde S^{-j}\|\ \ge\ j .       \tag{7}
$$
This rules out $\nu<1/2$, in particular any signed permutation or uniformly power-bounded lift, in **every** basis. The order of limits matters. We first pick $j$ large enough to challenge the proposed uniform growth, then take $p$ sufficiently large for that fixed word.

The remaining question for this approach is whether integral translation can have controlled polynomial growth **and** enough growth to satisfy (7), while the two carry matrices stay bounded up to vanishing relative rank error. The weaker [original plane criterion](FRAME-HEIGHT.md#how-much-approximation-suffices) does not require these simultaneous matrix lifts.

[Exact checks](../../scripts/check_translation.py) compare (1) with direct Witt translation, verify the divided differences, and test (3), (4) and the monomial inequality in small examples. They also test the commutator identity and (6). Run `python3 scripts/check_translation.py`.
