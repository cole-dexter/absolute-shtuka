# Can the prime comparisons pass the spectral tests?

**Quantitative companion.** [The discriminant calculation](CONDUCTOR-MOMENTS.md) proves a growing initial segment of the positivity test for fields of large root discriminant. The [logarithmic model](../foundations/LOGARITHMIC-MARK.md) explains which Euler factors retain information about the mark.

**Project deductions using classical theorems.** The finite marked division sets give the right local determinants for three of [Alpöge’s released statements](https://alpo.ge/statements_only.tar.gz). On the CM division tower we can prove the restricted Artin and Dedekind conclusions using established representation theory and Hecke's theorem. For the extended Riemann hypothesis (ERH), we obtain an equivalent family of positivity tests. **Every fixed finite truncation of the prime data eventually fails these tests**, even with the correct factors at infinity. This gives a concrete failure of one proposed construction. ERH remains open.

**Evidence about the method.** The [announcement](../RESEARCH.md#what-is-public) explicitly names Stepanov for the newer argument and describes a Weil-like approach as incomplete. The positivity test here is our independent way of checking a proposed answer. [The invariant derivative calculation](../jets/STEPANOV-JETS.md) tests a multiplicity ingredient suggested by the earlier November note.

The archive contains statements with proof placeholders. The arguments below are ordinary mathematical proofs concerning their content. We have no evidence that Alpöge uses this approach.

## Which representation gives the local determinant?

The [prime circle](../foundations/FROBENIUS-FLOW.md#the-periodic-prime-comparison) records a return at logarithmic time $\log p$. A residue degree $f$ gives time $f\log p$. Its elliptic homology block has eigenvalues of absolute value $p^{-f/2}$. For the spectral statements here we need a different representation. Use the **permutation action on the finite division set** in the [marked extension](../deformation/MARKED-EXTENSION.md), and more generally the complex representations of its finite Galois group.

The convention in `ArtinHolomorphy.lean`, lines 27–51, is arithmetic Frobenius. At a finite place $v$ choose a prime above it, with inertia $I$ and a lift $\phi$ of $x\mapsto x^{Nv}$ on the residue field. For the representation $V$ the polynomial is
$$
             P_v(T)=\det(1-T\phi\mid V^I).
$$
The residue Galois sequence supplies such a lift. Any lift works on $V^I$, and changing the prime conjugates the data. Conversely the congruence on every integer in the released definition forces preservation of the prime and that residue action. Thus the polynomial is unique. A finite group preserves a positive Hermitian form by averaging. In particular the eigenvalues here are roots of unity. The product of the reciprocal factors at $T=(Nv)^{-s}$ converges absolutely for $\Re s>1$ by comparison of its log series with $(\dim V)\log\zeta_{\rm base}(\Re s)$. This also gives independence of the order of multiplication as required by the released product condition.

For a number field $F$ use the set of its embeddings in a common finite Galois closure over $\mathbf Q$, and its permutation module $V_F$. Inertia orbit sums give a basis of $V_F^I$. Each decomposition-group orbit corresponds to one prime $w$ of $F$ over $p$. Its inertia orbits form a Frobenius cycle of length the residue degree $f_w$, by the decomposition and inertia index formulas. Thus at **all** primes
$$
 \begin{aligned}
    P_{F,p}(T)&=\prod_{w\mid p}(1-T^{f_w}),\\
    \log\zeta_F(s)&=\sum_p\sum_{a\ge1}
        \frac{\operatorname{tr}(\phi_p^a\mid V_F^{I_p})}{a\,p^{as}},
                     \qquad \Re s>1 .
 \end{aligned} \tag{1}
$$
This has a literal circle interpretation. Permute the inertia orbits at the seam of a circle of length $\log p$. A cycle of length $f_w$ returns after $f_w$ turns. At a ramified prime using the original set in place of its inertia orbits can change the factor.

## Two restricted holomorphy results

Let $E:y^2=x^3+576$, $P=(-15/4,183/8)$, $K=\mathbf Q(\zeta_3)$, $[M]Y=P$, and
$$
             N_M=K(E[M],Y),\qquad (M,6)=1 .
$$
We obtain the following restrictions of the release.

* For **every** Galois pair $L/F$ inside $N_M$, the full conclusion in `ArtinHolomorphy.lean`, lines 42–51, holds for all its nontrivial complex irreducible representations.
* Both conclusions of `DedekindConjecture.lean`, lines 10–22, hold for fields inside $N_M$. For $F\subseteq L$ the quotient $\zeta_L/\zeta_F$ extends to an entire function. For arbitrary $F_1,F_2$ inside $N_M$ the same is true of
$$
       \frac{\zeta_{F_1 F_2}\,\zeta_{F_1\cap F_2}}
            {\zeta_{F_1}\,\zeta_{F_2}} . \tag{2}
$$

The fields need not be normal over $\mathbf Q$. The assertions include fields from different levels by taking the least common multiple, since the division fields contain all choices of division point. They apply to finite subfields of the union by finite generation.

**Artin argument.** The established inputs are Artin formalism for induction and inflation, including ramified factors, and the entire continuation of one-dimensional nontrivial Artin $L$-functions by class field theory and Hecke's theorem. See [Neukirch, *Algebraic Number Theory*, Ch. VII](https://doi.org/10.1007/978-3-662-03983-0_7) and [Milne, *Class Field Theory*, introduction, pp. 8–10](https://www.jmilne.org/math/CourseNotes/CFT.pdf#page=8). No general Artin conjecture is assumed.

For $M>1$ the [full affine calculation, (13)](../division/DISCRIMINANT-TOWER.md#the-global-inertia-quotient) gives
$$
 G=\operatorname{Gal}(N_M/\mathbf Q)=A\rtimes B,\qquad
 A=E[M],\qquad B=D\rtimes C_2,\qquad D=(\mathbf Z[\zeta_3]/M)^\times .
$$
Indeed the linear torsion group contains $D$ with index two and splits by complex conjugation. The affine image contains every translation, so a chosen origin on the fiber supplies all pure linear actions too. The case $M=1$ just gives $K$.

Every irreducible representation of $G$ is induced from a linear character. To see this, decompose it into character spaces of $A$. The nonzero spaces form one $B$-orbit by irreducibility. For a character $\chi$ with stabilizer $B_\chi$, its space is irreducible under $B_\chi$, since translating a proper subrepresentation into the other spaces would contradict irreducibility. The original representation is induced from this space on $A\rtimes B_\chi$, with $A$ acting by $\chi$. That character extends by 1 on $B_\chi$.

Now $B_\chi$ has an abelian normal subgroup $B_\chi\cap D$ of index at most two. If there are two character spaces for that subgroup, either space is a line since its stabilizer is abelian, and the representation is induced from the line. If there is just one character, the subgroup acts by scalars and a single further element generates the quotient. An eigenline for that element is stable, so the representation is a line. Tensor by the extension of $\chi$ and use transitivity of induction. This proves the assertion.

For the pair $L/F$, inflate an irreducible nontrivial representation to $\operatorname{Gal}(N_M/F)$ and induce to $G$. By Frobenius reciprocity there is no trivial constituent. Each resulting irreducible is induced from a **nontrivial** linear character, again by reciprocity. Its $L$-function is entire by the inputs above. Their product gives exactly the original $L$-function on $\Re s>1$.

**Dedekind argument.** For $F\subseteq L$ pull back functions on embeddings of $F$ to embeddings of $L$. The complement in $V_L$ has no trivial constituent because both sets are transitive. Its $L$-function is the required quotient by (1).

For (2) let $H_i=\operatorname{Gal}(N_M/F_i)$. Form a bipartite graph with vertex sets $G/H_1,G/H_2$ and one oriented edge $g(H_1\cap H_2)$ from $gH_1$ to $gH_2$. Its connected components are $G/\langle H_1,H_2\rangle$, since each step between incident edges multiplies a representative on the right by an element of one of the two subgroups. The edge module is $V_{F_1 F_2}$ and the component module is $V_{F_1\cap F_2}$. Writing $C$ for the cycle space, the incidence boundary gives the exact sequence
$$
 0\to C\to V_{F_1 F_2}
 \longrightarrow V_{F_1}\oplus V_{F_2}
 \longrightarrow V_{F_1\cap F_2}\to0 .
$$
The cycle space has no invariant vector, since a constant multiple of the sum of all edges has nonzero boundary unless the multiple is zero. Thus (2) is the $L$-function of an actual representation with no trivial constituent, and is entire. Taking inertia invariants is exact over $\mathbf C$ by averaging. This verifies the local identities even at ramified primes.

### An example with two division points of the same mark

At $M=5$, identify the division set with $\mathbf F_{25}$ by choosing one solution as origin. Take the fields of two distinct solutions. The affine group is doubly transitive, so the edges are the 600 ordered pairs of distinct points. The graph has 50 vertices and is connected. Its cycle space has dimension 551.

* At 5, $P$ reduces to $(0,-24)$ and $v_5(x(P))=1$. Since $x$ is a local parameter there, $k_5=0$. The [affine inertia theorem](../division/DISCRIMINANT-TOWER.md#the-local-affine-tower) gives all translations and scalars of $\mathbf F_{25}$. Inertia acts transitively on edges, leaving no cycle invariant. The local polynomial for (2) is 1.
* At 7 the point count is 9, giving trace $-1$. Arithmetic Frobenius on $E[5]$ has roots $-2-3\zeta_3$ and its conjugate modulo 5, of order 24. There is no eigenvalue 1, so the affine action has a fixed origin. Each vertex set has cycles of lengths 1 and 24. The edge set has 25 cycles of length 24. The polynomial for (2) is $(1-T^{24})^{23}/(1-T)$, of degree 551. The first trace on this unitary representation is **$-1$**.

These restricted results use the finite Galois action and classical analytic continuation. They need no proposed arithmetic Kodaira–Spencer class. Within each level, ERH for $N_M$ would imply ERH for all subfields by the entire quotient, since every zero in the open strip would persist upstairs. Even the case of $\mathbf Q$ remains open.

## A positivity test for the precise ERH statement

In `ExtendedRiemannHypothesis.lean`, lines 8–12, the requested entire $Z$ agrees with $(s-1)\zeta_F(s)$ on $\Re s>1$. Every zero of $Z$ with $\Re s>0$ must have real part $1/2$. The agreement determines the continuation uniquely. Classical Dedekind zeta theory gives that continuation and the entire order-one function
$$
 \Xi_F(s)=s(s-1)|d_F|^{s/2}
       \Gamma_{\mathbf R}(s)^{r_1}\Gamma_{\mathbf C}(s)^{r_2}\zeta_F(s),
 \quad
 \Gamma_{\mathbf R}(s)=\pi^{-s/2}\Gamma(s/2),\quad
 \Gamma_{\mathbf C}(s)=2(2\pi)^{-s}\Gamma(s).
$$
Here $d_F$ is the discriminant and $(r_1,r_2)$ the signature. We use its symmetry about $1/2$ and the fact that its zeros are precisely the nontrivial zeros in $0<\Re s<1$. See [Grenié–Molteni, §3, (3.2)–(3.5)](https://arxiv.org/pdf/1312.4465), using only the classical identities preceding their conditional estimates.

Set
$$
  s(t)=\tfrac12+\sqrt{1+t},\qquad
  b_m=(-1)^{m-1}m[t^m]\log\Xi_F(s(t)),\quad m\ge1,
$$
using the branch through $s(0)=3/2$. By (1) all these real numbers are specified by the finite-place comparisons, discriminant and signature in the region of absolute convergence. The following is our formulation of a moment test, with no claim of priority.
$$
 \boxed{\displaystyle
  \text{ERH for }F\quad\Longleftrightarrow\quad
     (b_{i+j+1}-b_{i+j+2})_{0\le i,j\le n}
               \text{ is positive semidefinite for every }n\ge0 .} \tag{3}
$$

**Proof.** The entire even function $\Xi_F(1/2+z)$ descends to an entire function of $z^2$ of order at most $1/2$. Consequently $\Xi_F(s(t))$ is entire in $t$ and has a genus-zero Hadamard product. Its value at 0 is nonzero. Pair zeros $\rho$ with $1-\rho$, counting multiplicities and taking half the multiplicity at the center. With one term per pair,
$$
 \lambda_\rho=\frac{1}{1-(\rho-1/2)^2},\qquad
 \frac{\Xi_F(s(t))}{\Xi_F(3/2)}=\prod_\rho(1+t\lambda_\rho),
 \qquad \sum_\rho|\lambda_\rho|<\infty,\qquad
 b_m=\sum_\rho\lambda_\rho^m .
$$
The multiset is closed under conjugation. For a real polynomial $Q$ the corresponding quadratic form in (3) is
$$
                   \sum_\rho\lambda_\rho(1-\lambda_\rho)
                                      Q(\lambda_\rho)^2 . \tag{4}
$$
Under ERH all $\lambda_\rho\in(0,1]$, proving positivity. Conversely assume some $\lambda_0$ is outside that interval. For real $\lambda_0$ the weight is negative. For nonreal $\lambda_0$ choose $a$ with $\lambda_0(1-\lambda_0)a^2=-1$. In the real case take $a=1$.

Put $r=|\lambda_0|$. On the finite set of distinct values with $|\lambda|\ge r$, interpolate a real polynomial $Q_j(X)=(X/r)^j R_j(X)$ that takes value $a$ at $\lambda_0$, the conjugate value at its conjugate, and 0 at the other nodes. The $R_j$ have uniformly bounded degree and coefficients by Lagrange interpolation on those fixed nodes, since compensating for $(\lambda_0/r)^j$ only changes phase. On $|\lambda|<r$ the $Q_j$ are uniformly bounded and tend pointwise to zero. Absolute summability now gives a strictly negative limit in (4), a contradiction. Thus every $\lambda_\rho$ is real in $(0,1]$, making $(\rho-1/2)^2$ real and nonpositive. This proves (3).

Equivalently, one could seek a positive trace-class contraction $T$ with $b_m=\operatorname{Tr}(T^m)$ for all $m\ge1$. This would give (3) since $T(1-T)Q(T)^2$ is positive. Under ERH a diagonal operator with entries $\lambda_\rho$ works. Constructing it from the arithmetic comparisons without knowing the zeros would require a new argument.

### The first true test over the rationals

We can prove $b_1-b_2>0$ for the **full** $\mathbf Q$ data unconditionally. Put $D(t)=\Xi_{\mathbf Q}(s(t))$, $\theta(x)=\sum_{n\ge1}e^{-\pi n^2x}$ and $a=(\log x)/2$. Splitting the Mellin integral of $\theta$ at 1 and using Poisson summation $1+2\theta(x)=x^{-1/2}(1+2\theta(1/x))$ gives
$$
 D(t)=1+(3/4+t)\int_1^\infty
      2x^{1/4}\theta(x)\cosh(a\sqrt{1+t})\,\frac{dx}{x}.
$$
The constant comes from integrating $(x^{-1/2}-1)/2$ on $(0,1)$ with weight $x^{s/2}dx/x$. Exponential decay permits differentiation. Expanding the hyperbolic cosine in powers of $1+t$ gives $D(0)>1$, $D'(0)>0$ and $D''(0)>0$. Using $\cosh a,\sinh a\le e^a$, $\log x\le x-1$ and $\theta(x)\le 2e^{-3x}$ on $x\ge1$ gives
$$
    D'(0)\le 4\int_1^\infty e^{-3x}(1+3(x-1)/16)\,dx<1 .
$$
Thus $0<b_1<1$ and $b_1-b_2=b_1(1-b_1)+D''(0)/D(0)>0$. This settles only the $1$-by-$1$ matrix.

## Why every fixed prime cutoff fails

Retain only the primes $p\le Y$ in (1), keeping the **exact** discriminant, gamma factors and $s(s-1)$. Denote the resulting moments by $b_m^{(Y)}$. For fixed $F$ and every $\eta>0$, uniformly as $Y\to\infty$ for $m\ge(3/4+\eta)\log Y$,
$$
             b_m^{(Y)}-b_{m+1}^{(Y)}
                =(-1/3+o(1))(4/3)^m . \tag{5}
$$
The same asymptotic holds as $m\to\infty$ at any fixed cutoff. For odd $m$ this is a negative diagonal entry in the test. Thus taking more and more finite Euler products can supply each fixed moment in the limit, but no individual truncation satisfies the whole set of tests.

Indeed $s(t)(s(t)-1)=3/4+t$. The pole of $\zeta_F(s)$ cancels the zero of this polynomial at $t=-3/4$. A finite product loses that pole. The polynomial factor alone contributes $(4/3)^m$ to $b_m^{(Y)}$. The remaining log is analytic on $|t|<1$. On the circle of radius $R=3/4+\epsilon-\epsilon^2$ for $0<\epsilon<1/2$ we have $\Re s(t)\ge1-\epsilon$. The gamma and discriminant terms are bounded there. The log Euler sum is $O_{F,\epsilon}(Y^\epsilon)$ by bounding each trace by $[F:\mathbf Q]$ and summing $n^{-1+\epsilon}$ up to $Y$. Cauchy's estimate makes the relative error in $b_m^{(Y)}$ at most
$$
                O_{F,\epsilon}\big(mY^\epsilon(3/(4R))^m\big).
$$
As $\epsilon\downarrow0$, $\epsilon/\log(4R/3)\to3/4$. Choose $\epsilon$ so that this ratio is below $3/4+\eta$. The error then tends uniformly to zero in the stated range, proving (5).

**A finite negative certificate.** Take $F=\mathbf Q$ and $Y=7$. On $|t|=8/9$ one has $\Re s(t)\ge5/6$ and $|s(t)|<2$. The remaining log after removing $\log(3/4+t)$ has absolute value below 15. Indeed the four Euler logs cost less than 2 each and $-(s/2)\log\pi$ costs less than 2. For $z=s/2$ the expansion
$$
       \log\Gamma(z)=-\log z-\gamma z+
          \sum_{n\ge1}\big(z/n-\log(1+z/n)\big)
$$
costs less than $3+1+1=5$. Here $\Re z\ge5/12$, $|z|<1$, $\gamma$ is Euler's constant, and integration along the straight segment bounds each summand by $1/(2n^2)$. For $m=51$ the rational inequality
$$
          15\big(m+(m+1)9/8\big)(27/32)^m<1/3
$$
certifies $b_{51}^{(7)}-b_{52}^{(7)}<0$. This failure concerns the truncated object alone.

**What would test the true moments?** On $|t|=7/16$ we have $\Re s(t)\ge5/4$. Bounding the omitted log Euler sum by $2[F:\mathbf Q]\sum_{n>Y}n^{-5/4}$ gives, for integers $Y\ge2$,
$$
       |b_m-b_m^{(Y)}|\le
         8[F:\mathbf Q]\,m(16/7)^m\,Y^{-1/4}.
$$
A negative quadratic form would have to survive the coefficient errors and any numerical uncertainty. Positivity of finitely many matrices cannot establish (3) for every size.

Run `python3 scripts/check_spectral_test.py` for the [exact tests](../../scripts/check_spectral_test.py). They compute 48 Frobenius traces on a fundamental cycle basis of the 551-dimensional example, check the affine orbit at 5, test (4) on synthetic spectra, and verify the rational inequality at 51. The missing step is positivity for the **completed** arithmetic data of all number fields. Neither the finite calculations nor the holomorphy results identify an unpublished definition.
