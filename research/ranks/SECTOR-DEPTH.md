# The radical at one exact CM ideal and label

**Further application.** [First contacts at one exact rank](EXACT-SECTORS.md) combine the torsion construction with separate estimates for the discarded proper divisors.

**Research draft.** This is a project adaptation of [Pasten's determinant argument, §§2–5](https://arxiv.org/pdf/2612.02284v1#page=2), for independent review. It gives a lower bound on distinct-prime weight separately at **each label of every sufficiently large prime rank**. It also applies to ranks with small radical, where we get the bound at every complex multiplication annihilator separately. The proof uses a number field depending on the rank. We give the required number-field argument below. We do not assume a number-field version of Pasten's estimate on the product of exponents.

[A refinement](ALL-SECTORS.md) treats every ideal divisor of large exponent if the relevant rational label has small radical. It uses the determinant estimates here.

## Statements

Work on the rescaled curve
$$
 E:y^2=x^3+9,\qquad H_0=(3,6),\qquad P=2H_0,\qquad
 B_0=\{O,T,-T\},\qquad T=(0,3).
$$
Write $K=\mathbf Q(\zeta)$ for a primitive cube root of unity, $\mathcal O=\mathbf Z[\zeta]$, $\lambda=1-\zeta$ and $\phi:E\to E/B_0$ for the quotient. The action $[\zeta](x,y)=(\zeta x,y)$ gives $B_0=E[\lambda]$. At a place $v\mid p\ge5$ of $K$ let
$$
 I_v=\operatorname{Ann}_{\mathcal O}(\overline{\phi(P)}),
 \qquad r_p=\exp(\mathcal O/I_v),\qquad
 m_p=1+k_p=v_p(\ell_E(P)).
$$
Thus $r_p$ is the first rank and $m_p$ the [normalized depth there](../orbits/DIVISION-DEPTH.md#an-exact-local-formula), with logarithm for $dx/(2y)$. In particular $3r_p\mid\#E(\mathbf F_p)$ and $p>r_p$ by Hasse. The group has order prime to $p$ since its order is divisible by three and smaller than $3p$ for $p\ge5$.

Take an ideal $I=(g)$ of additive exponent $n=\exp(\mathcal O/I)$. Its label at a place with $I_v=I$ is $[g]\bar P\in B_0$. If $\lambda\nmid I$, all three labels are allowed. If $\lambda\mid I$, only $T,-T$ are allowed, since $[g]\bar P=O$ would give $[g/\lambda]\bar P\in B_0$. For an allowed $U$ put
$$
             W(I,U)=\sum_{I_v=I,\ [g]\bar P=U}\log Nv .
$$
We count each place once, using the absolute norm. Write $\varphi_{\mathcal O}(I)=\#(\mathcal O/I)^\times$. The [full weight](IDEAL-MASS.md#the-three-labels-within-one-ideal) with $m_p\log Nv$ is of order $\varphi_{\mathcal O}(I)$. The following bound concerns the radical.

**Claim.** Fix $0<\delta<1$ and suppose
$$
 I=\mathfrak a(\alpha),\qquad B=N\mathfrak a\le(\log n)^{1-\delta},
$$
where either

* $(\alpha)$ is a prime ideal coprime to $\mathfrak a$, or
* all prime ideal factors of $(\alpha)$ divide $\mathfrak a$.

Uniformly for such ideals as $n\to\infty$, and for each allowed $U$,
$$
     \boxed{W(I,U)\gg_\delta (\log n)\log\log n.} \tag{1}
$$
There is a further constraint near this lower bound. Fix $C_0>0$. If $W(I,U)\le C_0(\log n)\log\log n$, then some place in the indicated sum satisfies
$$
 \boxed{\log p\asymp_{\delta,C_0}(\log n)\log\log n,\qquad
             m_p\log p\asymp_{\delta,C_0}\varphi_{\mathcal O}(I).} \tag{2}
$$
This uses the [interpolation lemma for several blocks](../heights/CRT-DEPTH.md#interpolating-jets-by-residue-classes). The proof of (1) only needs the simpler interpolation in Pasten's paper.

### Rational labels and the split-prime exception

For the actual label of $[n]P$, act on $U$ by $[n/g]$. Write
$$
 c(n)=(1+\mathbf1_{3\mid n})\!
      \prod_{l^a\parallel n,\ l\equiv1\bmod3}(2a+1).
$$
This is the [number of ideals of exponent $n$](IDEAL-MASS.md#how-many-new-primes-are-forced). For each of the three rational labels $V$ we get
$$
       \sum_{r_p=n,\ [n]\bar P=V}\log p
         \gg_\delta c(n)(\log n)\log\log n \tag{3}
$$
in either of the following ranges.

1. $\operatorname{rad}(n)^2\le (\log n)^{1-\delta}$. Use $\mathfrak a=\operatorname{rad}(I)$, the product of the distinct prime ideals of $I$. Its norm is at most $\operatorname{rad}(n)^2$ and the second case applies to every ideal.
2. $n=m l$, with $l$ a prime coprime to $6m$ and $m^2\le(\log n)^{1-\delta}$. For every ideal of exponent $m$ use it as $\mathfrak a$ and take a prime ideal over $l$ for $(\alpha)$. At an inert $l$ this covers the only choice there. At a split $l$ it covers **two of the three** choices. The factor $(l)=\mathfrak l\bar{\mathfrak l}$ is not prime, so (1) gives no individual estimate here for that third choice.

Indeed if $3\nmid n$ then $[n/g]$ permutes $B_0$. If $3\mid n$ the possible $\lambda$-exponents of $I$ are $2v_3(n)-1$ and $2v_3(n)$, in equal numbers for either range just specified. The first sends both allowed labels to $O$, the second gives the two nonzero labels. Thus at least $c(n)/3$ of the covered ideals can supply any prescribed rational label. Each rational prime contributes at most $2\log p$ to the chosen sums over places, proving (3).

In particular at a large split **prime rank** $l$, (1) applies to $\mathfrak l$ and $\bar{\mathfrak l}$ with $\mathfrak a=(1)$. Those two ideals alone cover all three rational labels, even by split contacts since they are not conjugation-stable. At $n=7^a$, (3) gives $\gg (\log n)^2\log\log n$ new weight per label. Summing over $7^i$ for $a/2\le i\le a$ gives $\gg (\log n)^3\log\log n$ for the log radical of the full triple at $n$, since the ranks are disjoint and the contacts persist.

## Selecting a label by a torsion translate

Write $\mathfrak a=(a)$ with $g=a\alpha$. Put $b=\exp(\mathcal O/\mathfrak a)\le B$, so $b\in\mathfrak a$. Choose a torsion point $S$ with
$$
          \operatorname{Ann}_{\mathcal O}(\phi(S))=\mathfrak a,
          \qquad [a]S=U.
$$
To do this first choose a generator of the $\mathfrak a$-torsion on the quotient and lift it. The complex lattice of the quotient is homothetic to $\mathcal O$ by complex multiplication and principality. If $\lambda\nmid\mathfrak a$, translation by $B_0$ gives all three choices of $U$. If $\lambda\mid\mathfrak a$ then $[a]S$ is necessarily nonzero by the same divisibility argument as for $g$, and negation gives either sign. We allow $\mathfrak a=(1)$, in which case $S\in B_0$.

Take $[2]D=S$ and $F=K(D,E[2])$. We have
$$
 d=[F:\mathbf Q]\asymp\varphi_{\mathcal O}(\mathfrak a)\ll B,
 \qquad \Delta=\log|\operatorname{disc} F|\ll B\log(2B).
 \tag{4}
$$
Indeed $[\lambda a]S=0$ and $[F:K(S)]\le12$ since the possibilities for the half number at most four and the two-torsion field over $K$ has degree at most three. The cyclic CM module $E[\lambda a]$ implies that the number of possible images of $S$ with its exact annihilator is at most $\varphi_{\mathcal O}((\lambda)\mathfrak a)\le3\varphi_{\mathcal O}(\mathfrak a)$.

For the lower degree bound, at every prime ideal $v$ away from $6B$, residue-cardinality Frobenius is the reduction of a generator $\alpha_v$ of $v$ by the [CM calculation](../orbits/RANK-RECIPROCITY.md#points-labels-and-the-choice-of-frobenius). It therefore acts by $[\alpha_v]$ on the prime-to-residue-characteristic torsion used here, by injective reduction. For any unit class modulo $\mathfrak a$ choose a representative $c$ prime to $6B$ by the Chinese remainder theorem. Factoring $(c)$, the product of the corresponding Frobenius actions with multiplicity acts by $[u c]$ for a unit $u\in\mu_6$. All endomorphisms are defined over $K$. Applied to $\phi(S)$ this gives at least $\varphi_{\mathcal O}(\mathfrak a)/6$ distinct conjugates. Finally $F$ is contained in a CM torsion field and abelian over $K$. Its ramification is supported above $6B$. The local different bound $e-1+e v_p(e)$, with $e$ the absolute ramification index and $v_p(p)=1$, gives the discriminant estimate since $e\mid d$ at each place by multiplicativity in the tower $F/K/\mathbf Q$. Equivalently one can use the [torsion-field estimate](SPLIT-COUNT.md#allowing-a-growing-multiplier).

Let $v_1,v_2$ be distinct roots of $x^3+9$ and put
$$
 A_*=[\alpha]H_0-D,\qquad X=x(A_*),\qquad
 Z=\frac{X-v_2}{X-v_1},\qquad H=h(Z),\qquad L=\log H .
$$
The height is absolute logarithmic. The point is nontorsion, so all these quantities are defined for large $n$, and $Z\ne0,1$. By the canonical height and the fixed fractional linear transformation,
$$
       H=2\hat h(H_0)N(\alpha)+O(1),\qquad
       \log n-O(\log\log n)\le L\le2\log n+O(1). \tag{5}
$$
Here $N(\alpha)=|N_{K/\mathbf Q}(\alpha)|=NI/B$, and $n\le NI\le n^2$ since $\mathcal O/I$ is generated additively by two elements.

### Which places enter the calculation?

Write $w$ for a finite place of $F$ above $v$ of $K$ above $p$, and $\operatorname{ord}_w$ for its integer valuation. Away from $6B$ a nonunit of $Z$ or $1-Z$ requires $A_*$ to reduce to $O$ or to a nonzero two-torsion point. This follows from the three distinct branch values $v_1,v_2,\infty$ on the $x$-line. Hence
$$
      [\alpha]\bar P=\bar S,\qquad
      (I_v:(\alpha))=\mathfrak a,\qquad [g]\bar P=U. \tag{6}
$$
The middle equation uses prime-to-$p$ torsion reduction on the quotient. For each prime factor of $\mathfrak a$ it forces the exponent in $I_v$ to be the sum of the exponents in $\mathfrak a$ and $(\alpha)$. At a prime outside $\mathfrak a$ it allows at most its exponent in $(\alpha)$. Thus in the second case of the claim $I_v=I$ exactly. In the first case the only other possibility is $I_v=\mathfrak a$, called old below. This is where we need primality, including the qualification at split rational primes.

For each such $v$ the sum of the residue degrees $f(w/v)$ over the contributing $w$ is at most twelve. In fact the number of $K$-linear embeddings of $F$ into an algebraic closure of $K_v$ inducing these places equals the sum of the local degrees. In each embedding (6) determines the reduction of the image of $S$. The images of $S$ are torsion of order dividing $3b$, so at most one such image occurs, by injectivity of reduction. This leaves at most $[F:K(S)]\le12$ choices. In particular
$$
    \sum_{w\ \mathrm{primitive}}\log Nw\le12W(I,U),
    \qquad \log Nw\le24\log p\quad(w\ \mathrm{primitive}), \tag{7}
$$
where primitive refers to the contributing places with $I_v=I$. Here and below $Nw$ denotes the absolute norm. The old places cost $O(B)$ in the same unnormalized sum by (6) and $\sum_{I_v=\mathfrak a}\log Nv\ll B$ from the [pole bound](CM-CUTOFF.md#the-bound-includes-every-layer). The places over $6B$ cost at most $d\log(6B)$.

Let $\mathcal S$ be the finite support of the divisor of $Z$ and put $R=\sum_{w\in\mathcal S}\log Nw$. Since primitive $p$ exceed $n$, these observations give
$$
 R\ll W(I,U)+B\log(2B),\qquad
 \#\mathcal S\ll W(I,U)/\log n+B\log(2B). \tag{8}
$$
There is no factor $d$ on $W(I,U)$ in these estimates.

### The primitive poles carry a full height

Put $\mathcal P=\{w\nmid6B:I_v=I,\ \operatorname{ord}_w X<0\}$. Then
$$
 \frac1d\sum_{w\in\mathcal P}\operatorname{ord}_w(Z-1)\log Nw
                  =H+o(H),\qquad
 \operatorname{ord}_w(Z-1)=2m_p\quad(w\in\mathcal P). \tag{9}
$$
Indeed $v_1-v_2$ is a unit at these places, so this order is the pole order of $X$. The place is unramified and $\alpha$ is a unit since $p>n$ and $I\mid(n)$. The isometric logarithm of $A_*$ is $\alpha\ell_E(P)/2$ since $D$ is torsion, giving the second assertion.

For the first assertion it suffices to bound the remaining contributions to $h(X)=H+O(1)$. At the complex embeddings multiply $A_*$ by $6b$, obtaining $[6b\alpha]H_0=[3b\alpha]P$ (with $\alpha$ conjugated if the embedding conjugates $K$). Distance of the logarithm of $A_*$ to the period lattice is at least the corresponding distance for this multiple divided by $6b$. The [fixed-points elliptic logarithm estimate used in the ideal mass calculation](IDEAL-MASS.md#the-exact-ideal-and-the-estimate), applied to $H_0,[\zeta]H_0$ and their conjugates, bounds the archimedean pole contribution by $O(\log^2(2b N(\alpha)))$.

Here are details at the other finite poles, to account for the varying translates. Put $e_w=\operatorname{ord}_w(p)$. At a pole $A_*$ is in the formal disk, of parameter depth $-\operatorname{ord}_w(X)/2$ on the indicated integral equation. Integral multiplication does not decrease depth. At an old $v$ use $c_p=1$, since $[3b]P$ is already formal. At $p\ge5$ dividing $B$ use $c_p=\#E(\mathbf F_p)\le4p$. At 2 and 3 choose fixed multiples $c_p$ taking $P$ into a formal disk of normalized depth at least two. Thus $[3bc_p]P$ is in an isometric logarithm disk, and
$$
 [6bc_p]A_*=[\alpha][3bc_p]P .
$$
Complex multiplication preserves the disk on this model by the explicit $\zeta$ action and the integral formal group law. Its logarithmic action adds $\operatorname{ord}_w(\alpha)/e_w$ to the normalized valuation. Consequently
$$
 \frac{-\operatorname{ord}_w X}{2e_w}\log p
 \le \tfrac12 h(x([3bc_p]P))+\log N(\alpha)
 \ll (bc_p)^2+\log N(\alpha).
$$
For the old places and $p\ge5$ dividing $B$, the isometry here can be checked already over the unramified $K_v$ on $[3bc_p]P$ and its multiples. The displayed upper bound uses only this latter point, independently of the ramification of $F$. There are $O(B+\log(6B))$ rational primes at issue by the old-place bound. Summing with the height weights, using $\sum_{w\mid p}e_w f(w/p)=d$, costs only a polynomial in $L$ by (5). This proves (9).

## A determinant over a varying number field

We give a separate statement of the arithmetic input. For $z\in F^\times\setminus\{1\}$ write $H=h(z)$, $L=\log H$, $d=[F:\mathbf Q]$, $\Delta=\log|\operatorname{disc}F|$. Put $\mathcal S=\{w:\operatorname{ord}_w z\ne0\}$ for the finite places and $R=\sum_{w\in\mathcal S}\log Nw$. Suppose for fixed $0<\kappa<1$ that
$$
        d,\Delta,\#\mathcal S\le L^{1-\kappa},\qquad R\le L^2. \tag{10}
$$
Take $L$ sufficiently large in terms of $\kappa$. There are constants $c_\kappa,C_\kappa>0$ such that for each finite $w$ with
$$
 b_w=\operatorname{ord}_w(z-1)>0,\qquad L/3\le\log Nw\le c_\kappa L\log L ,
$$
we have
$$
                  b_w\le C_\kappa\frac{dH}{L\log L}. \tag{11}
$$
The factor $d$ is necessary in the budget of this argument. The unnormalized radical bound (7) will compensate for it.

### Determinant inequality

Use [Pasten's Lemma 2.1](https://arxiv.org/pdf/2612.02284v1#page=2). For $m\ge2$, a prime $q$ and $m$ integers $v_i\equiv i\bmod m$, $0\le i<m$, with $|v_i|\le mq/2$, put $D_1=(m+1)q$, $K_1=D_1+q$ and
$$
 \mathcal V=\{(x,y)\in\mathbf Z\times\mathbf Z_{\ge0}^m:
       |y|\le K_1,\quad 0\le mqx+v\cdot y<K_1\},\qquad
 \mathcal U=\mathcal V\cup(\mathcal V+(1,0)).
$$
Here $|y|=\sum y_i$. Polynomials of weighted degree $<D_1$ in weights $(q,1,\ldots,1)$ restrict injectively to $\mathcal V$. The assertion over $\mathbf Q$ extends to $F$ by matrix rank.

Suppose $b_w\ge q$, and $w_i\in F^\times$ and nonzero algebraic integers $\rho_i,\rho_*$ are units at $w$, with
$$
       \rho_i w_i\equiv\rho_*\pmod w,\qquad
       |\sigma\rho_i|,|\sigma\rho_*|\le e^t
$$
for all embeddings $\sigma:F\hookrightarrow\mathbf C$. Put $G=(\log Nw)/d-t>0$ and let $\mathcal H$ be the absolute projective height of $(z^x\prod_i w_i^{y_i})_{\mathcal U}$, in logarithmic convention. Then
$$
         \frac G2\le \frac{\mathcal H}{D_1}
                   +\frac{t}{m+1}+O(m2^m). \tag{12}
$$

For completeness take $j=x+\lceil K_1/2\rceil$, so $0\le j=O(D_1)$ on $\mathcal U$. Use the two row families with columns indexed by that set,
$$
 A_{r,\nu}=\binom jr\binom y\nu\quad(qr+|\nu|<D_1),\qquad
 C_\beta=z^j w^y\binom y\beta\rho_*^{K_1-|y|}\rho^{y-\beta}
                                \quad(|\beta|<D_1/2).
$$
Vector powers such as $w^y=\prod_i w_i^{y_i}$ and vector binomials are coordinatewise products. Set the latter row entry to zero unless $y\ge\beta$ componentwise. With $f_i=\rho_i w_i/\rho_*$, a relation gives $P(x,y)+z^j f^y B(y)=0$. Comparing the two shifts makes $P(x+1,y)-zP(x,y)$ vanish on $\mathcal V$. Injectivity and the highest weighted part give $P=0$ since $z\ne1$. Then $B=0$ by injectivity again, proving independence.

Take a nonzero square minor using all rows, of counts $N_0,N_1$ respectively. At $w$, the coefficient of $A_{r,\nu}$ for $\nu\ge\beta$ in the binomial expansion of $C_\beta$ is
$$
 \rho_*^{K_1-|\beta|} w^\beta
             \binom\nu\beta(z-1)^r(f-1)^{\nu-\beta}.
$$
Subtracting the part of weight below $D_1$ leaves valuation at least $D_1-|\beta|$ in this row. At other finite places each $C$ row costs at most the local log maximum of $z^j w^y$ on $\mathcal U$ since the remaining factors are integral. At an embedding each $C$ row costs this local log maximum plus $(K_1-|\beta|)t+O(D_1)$, and each $A$ row costs $O(D_1)$. The log maximum at $w$ is zero. Summing by the product formula on the minor, the local maxima give $N_1\mathcal H$ after normalization, since shifting $x$ multiplies every coordinate by a common scalar. Thus
$$
 \sum_\beta(D_1-|\beta|)G
 \le N_1(\mathcal H+qt)+O((N_0+N_1)D_1).
$$
Here $\log(N_0+N_1)=O(D_1)$ by counting monomials, absorbing the determinant expansion. Writing $\nu=2\beta+\epsilon$ with binary $\epsilon$ gives $N_0\le(m+1)2^m N_1$. This proves (12), without choosing integral primitive projective coordinates in $F$.

### Approximating fractional exponents without large unit generators

We will use only $b_w\ge H/L^4$, as smaller values satisfy (11). Take the **integer** $A=\lceil H\rceil$ and $\xi=L^{-6}$. For $1\le j\le\lfloor A^{3/4}\rfloor$ let $s_j=j/A$ and form fractional ideals
$$
       J_j=\prod_{u\in\mathcal S}u^{\lfloor s_j\operatorname{ord}_u z\rfloor}.
$$
Group by ideal class and by the rounding errors at all $u\in\mathcal S$, in intervals of length at most $\xi$. This takes $\exp(o(L))$ boxes uniformly under (10). Indeed the log class number is $O(d+\Delta)$ by Minkowski's ideal class bound and the estimate
$$
      \#\{\mathfrak b\subset\mathcal O_F:0<N\mathfrak b\le Y\}
           \le Y^2\zeta_F(2)\le Y^2\zeta(2)^d .
$$
The rounding boxes cost $O(\#\mathcal S\log L)$ in logarithm.

In a largest group fix $j_0$ and choose any generator $u_j$ of $J_j/J_{j_0}$. Over all $d$ embeddings with conjugates counted separately, put
$$
 E_{j,\sigma}=\log|\sigma u_j|-(s_j-s_{j_0})\log|\sigma z|,
 \qquad M_j=d^{-1}\sum_\sigma E_{j,\sigma}.
$$
By the product formula $|M_j|\le\xi R/d$. A generator can be badly unbalanced. Apply Minkowski's convex body theorem to the lattice of integers of $F$ to get a nonzero $a_j\in\mathcal O_F$ with
$$
     \log|\sigma a_j|\le -(E_{j,\sigma}-M_j)+\log2+\Delta/(2d)
$$
at every embedding. The bounds for conjugate embeddings agree. The real intervals and complex disks with these radii have volume greater than $2^d$ times the lattice covolume $2^{-r_2}\exp(\Delta/2)$, where $r_2$ is the number of complex pairs. Consequently
$$
     \log |N_{F/\mathbf Q}a_j|\le d\log2+\Delta/2,
 \qquad |E_{j,\sigma}-M_j+\log|\sigma a_j||\ll d+\Delta .
$$
The lower bound implicit in the last estimate follows since the sum of those adjusted errors is nonnegative before taking absolute values.

Group again by the integral ideal $(a_j)$ and by these adjusted errors to precision $\xi$ in each coordinate. The logarithmic cost is $O(d+\Delta+d\log L)=o(L)$ by the same ideal count. In a largest resulting group fix $j_1$ and set $U_j=u_j a_j/(u_{j_1}a_{j_1})$. For any $i,j$ in it, $U_i/U_j$ has exactly the fractional ideal $J_i/J_j$. Thus
$$
 \begin{aligned}
 \big|\operatorname{ord}_u(U_i/U_j)-(s_i-s_j)\operatorname{ord}_u z\big|
      &\le\xi\mathbf1_{u\in\mathcal S} &&(u\text{ finite}),\\
 \big|\log|\sigma(U_i/U_j)|-(s_i-s_j)\log|\sigma z|\big|
      &\le\xi+2\xi R/d. &&
 \end{aligned} \tag{13}
$$
In particular all $U_j$ are $w$-units, and there are $\exp(3L/4-o(L))$ retained indices. No uniform bound on the heights of individual fundamental units is needed.

### The corrections and the arcs

Take $G=L/(8d)$ and $t=(\log Nw)/d-G$. There are at least $\exp(dt-O(d+\Delta))$ nonzero algebraic integers $\rho$ with $|\sigma\rho|\le e^t$ everywhere. To see this, average the point count of translates of the archimedean box of radii $e^t/2$ over a fundamental domain of the integer lattice. Its volume divided by the covolume is $\exp(dt-O(d+\Delta))$ and tends to infinity since $dt\ge L/3-L/8$. Subtract one of the points from all the others in a translate attaining at least the average. The resulting integers are distinct modulo $w$ and are $w$-units. Indeed any nonzero difference, also allowing comparison with zero, has absolute norm at most $(2e^t)^d<Nw$ since $d\log2<L/8$.

Group the pairs $(j,\rho)$ by $\rho U_j\bmod w$. One group has at least
$$
              \exp(3L/4-dG-o(L))\ge\exp(L/2)
$$
members. The indices are distinct since the $U_j$ are $w$-units, and they are distinct modulo $A$ since $1\le j<A$.

Apply [Pasten's arc lemma 4.1](https://arxiv.org/pdf/2612.02284v1#page=4) to these indices. Among the integers in $(b_w/2,b_w]$, the number failing to send the indices divided by $A$ into every arc of radius $\xi$ modulo one is
$$
      O\big((b_w+A)e^{-L/2}\xi^{-3}\big)=o(b_w/\log b_w).
$$
Here $H/L^4\le b_w\le d(H+\log2)/\log Nw=O(H)$ by the height of $z-1$. The prime number theorem therefore gives a nonexceptional prime $q$. Fix one selected pair $(j_*,\rho_*)$. For each required residue $i\bmod m$, choose a pair $(j_i,\rho_i)$ with $q(s_{j_i}-s_{j_*})$ within $\xi$ of $i/m$ modulo one. Then for integers $v_i\equiv i\bmod m$,
$$
 \lambda_i=s_{j_i}-s_{j_*},\qquad
 |\lambda_i-v_i/(mq)|\le\xi/q,\qquad
 w_i=U_{j_i}/U_{j_*},\qquad \rho_i w_i\equiv\rho_*\pmod w.
$$
In particular $|v_i|\le mq/2$ since $|\lambda_i|\le A^{-1/4}$.

### The cost and the individual bound

Set $m=\lfloor\kappa\log L/4\rfloor$. On $\mathcal U$, the range of $x+\lambda\cdot y$ is at most $K_1/(mq)+1+2K_1\xi/q=O(1)$. At each place the logarithms of the monomial coordinates differ from $(x+\lambda\cdot y)\log|z|$ there by the errors in (13) multiplied by at most $K_1$, using $\log|z|_u=-\operatorname{ord}_u(z)\log Nu$ at finite places. Bounding projective height by the sum of the local ranges divided by $d$, and using $\sum_u\big|\log|z|_u\big|=2dH$ with these conventions, gives
$$
          \mathcal H\ll H+K_1\xi(1+R/d).
$$
Now $m2^m=o(G)$ by (10), and $t/(m+1)\le G/8$ if $c_\kappa$ is chosen sufficiently small. The error $\xi(1+R/d)$ is also $o(G)$. Equation (12) gives $G\ll H/(m b_w)$ and hence (11).

## From the determinant to the two claims

For (1), suppose $W(I,U)\le cL\log L$ with small $c$ depending only on $\delta$. By (4), (5), (8), condition (10) holds for $z=Z$ and $\kappa=\delta/2$ at large $n$. At each $w\in\mathcal P$ we have $\log Nw\ge\log p>\log n\ge L/3$. The upper limit of (11) holds by (7) if $12c\le c_\kappa$. Therefore (9) gives
$$
       H+o(H)\le\frac{C_\kappa H}{L\log L}
                         \sum_{w\in\mathcal P}\log Nw
                \le\frac{12C_\kappa H W(I,U)}{L\log L}.
$$
Taking $c$ smaller if necessary gives a contradiction. The cancellation of $d$ here uses the bound on embeddings over each contributing place. This proves (1).

### What a radical near the bound would require

For (2) suppose $W(I,U)\le C_0(\log n)\log\log n$, so $\sum_{w\in\mathcal P}\log Nw\le C_1 L\log L$ and (10) still holds. We need a tunably small constant in (11) after shrinking the cutoff. We record the parameter change to specify the uniformity.

Take a fixed integer $r\ge2$ and set $J=\log L$, $Z_0=\lfloor\kappa J/(16r)\rfloor$. Choose $r$ distinct rational primes $b_i\in[Z_0,2Z_0]$ and put
$$
 m=\prod b_i,\quad k=\sum(b_i-1),\quad
 C=1+\lfloor Z_0/2\rfloor,\qquad h=(C-1)^{r-1}.
$$
Use the [multi-coordinate interpolation lemma and injection](../heights/CRT-DEPTH.md#from-jets-to-a-determinant). The $k$ residue classes needed are $a'm/b_i$ for $1\le a'<b_i$, obtained from the same arcs. The region now has
$$
 D_1=mq,\quad K_1=D_1+q,\quad
 Y=\left\lceil\frac{K_1+r}{1-1/C}\right\rceil,\qquad
 |y|\le Y,\quad 0\le mqx+v\cdot y<2hK_1.
$$
Here $q>m$, $K_1\ge b_r$, $h\le m$, $k\le D_1$, and $r\le m$ for large $L$. With $k$ variables and $Y$ in place of the former $K_1$ in the rows, the product-formula proof of (12) gives
$$
          G/2\le\mathcal H/D_1+(Y/D_1-1)t+O(m2^k).
$$
Indeed the same injection proves independence, the row ratio is at most $m2^k$, and $j=x+\lceil Y/2\rceil$ is still $O(D_1)$ with an absolute constant. The range of $x+\lambda\cdot y$ is now $O(h)$ since $Y\xi/q=O(m\xi)=o(1)$ for fixed $r$. Thus $\mathcal H\ll hH+Y\xi(1+R/d)$ with an absolute constant.

Take $\tau=\kappa/(10^5 r)$ and consider $w\in\mathcal P$ with $\log Nw\le\tau L\log L$. For large $L$ we have $Y/D_1-1\le 5/Z_0$, so the correction costs at most $G/8$. Also $m2^k=o(G)$ since $k\le\kappa J/8$ and $\log m=O_r(\log J)$. Hence for these places
$$
       b_w\ll\frac{dHh}{Lm}
          \ll_\kappa \frac{r}{2^r}\frac{dH}{L\log L}.
$$
The implicit constants are independent of $r$ since $m/h\ge2^{r-1}Z_0$. The excluded small values $b_w<H/L^4$ satisfy this as well at sufficiently large $L$ depending on $r,\kappa$.

Choose $r$ large enough in terms of $\delta,C_0$ that this range contributes at most $H/3$ in (9). The other places in $\mathcal P$ number at most $C_1/\tau$. One of them has $b_w\log Nw\gg_{\delta,C_0}dH$. By (7) and (9) this gives $\log p\asymp_{\delta,C_0} L\log L$ and $m_p\log p\asymp_{\delta,C_0} dH$. Finally $dH\asymp\varphi_{\mathcal O}(I)$ by (4) and (5). Indeed multiplying $\mathfrak a$ by the new prime ideal contributes $N(\alpha)-1$ to the totient ratio in the first case, while increasing existing exponents contributes exactly $N(\alpha)$ in the second. This proves (2).

## Scope

These arguments separate old support from one new ideal and label by using torsion translates. With two unrestricted new prime ideal factors, (6) can leave old ideals of growing norm and the error bound (8) need not hold. Even where (1) applies, a lower bound of order $\log n\log\log n$ per ideal is much smaller than the full weight. The argument does not prove infinitude of depth-one contacts or the [fixed-orbit excess estimate](../orbits/FIXED-ORBIT.md#what-remains-to-bound).
