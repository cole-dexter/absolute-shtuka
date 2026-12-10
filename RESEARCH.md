# What can we reconstruct about an absolute shtuka?

**Evidence checked on December 10, 2026.** We can draw the local defects of an explicit shtuka, compute analogous data for rational numbers, and test whether those data determine a global comparison. They fail the uniqueness test even on a projective line. This sets a precise limit on a reconstruction from pictures of legs.

## Three meanings of the fabric

| View | What has a mathematical meaning | What the artist chooses |
| --- | --- | --- |
| Classical shtuka | A bundle, a comparison with its Frobenius pullback, the marked places and the orders of its local modifications | The embedding in three dimensions, strand count, lighting and physical twist |
| Arithmetic example | A rational point on the three-punctured line, the primes where it meets the boundary, its contact orders, its height and radical | The placement and scale of primes around the sculpture |
| Proposed absolute object | The question of whether a single arithmetic construction supplies such local and global data | The connected sculpture as a conjectural portrait. Its silhouette and number of apparent turns carry no confidence estimate |

The mathematical meaning of “twist” in the classical view is pullback of a bundle along a specific map. There is no measured angle for a Frobenius pullback. A leg is a marked location where the comparison may have a defect. The projection from that location is how the viewer makes the defect visible. An arithmetic example and a classical example may therefore share a silhouette while describing different objects. [Scholze and Weinstein, *Berkeley Lectures on p-adic Geometry*, Definition 11.1.1](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf)

## How the picture connects to a measurement

**A sphere of parameters.** Add one point, $\infty$, to the complex plane and you obtain the Riemann sphere. Stereographic projection gives a plane coordinate away from that point. In the Legendre family the coordinate $\lambda$ selects the curve $E_\lambda$ with equation $y^2=x(x-1)(x-\lambda)$. The smooth family omits $0,1,\infty$. At $\lambda=1/2$, for example, the whole complex torus is the fiber over that single point. The projection sends every point of the torus to $1/2$. The gap drawn between torus and base is room for the illustration. [Ponce Campuzano, *Riemann Sphere*](https://complex-analysis.com/content/riemann_sphere.html) · [Husemöller, *Elliptic Curves*, Chapter 4, §1](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Husemoller.pdf#page=109)

**Where a leg lives.** A leg of a classical shtuka over a parameter space $S$ selects a point on its curve $X$ for each parameter. Its graph in $S\times X$ marks a place where the comparison with the Frobenius pullback may change a local lattice. In our example over $\mathbf F_5$, multiplication by $t(t-1)$ gives orders $+1,+1,-2$ at $0,1,\infty$. The Legendre family uses the same three labels for punctures in a different parameter space. In the shell cutaway, connecting lines make the analogy visible. Assigning the shell to spacetime or its marks to physical laws would require a separate physical model. [Scholze and Weinstein, Definition 11.1.1](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf#page=100)

**Something you can time.** An ideal pendulum of length $L$ released from rest at angle $\theta_0$ from the downward vertical picks out $\lambda=\sin^2(\theta_0/2)$. Its full oscillation takes $T=4\sqrt{L/g}\,K(\sqrt\lambda)$, where $K$ is the same complete elliptic integral used to shape the displayed period torus. To see the link directly, substitute $x=\lambda\sin^2 u$ in the integral of $dx/y$ along the positive branch of $E_\lambda$ from $x=0$ to $x=\lambda$. It gives $2K(\sqrt\lambda)$. At $\theta_0=90^\circ$ the selected parameter is $1/2$. Taking $L=1$ metre and $g=9.81$ metres per second squared gives a full period of about $2.368$ seconds, roughly 18% longer than the small-angle prediction. This is a way to test the elliptic integral against a clock.

**Follow the bob around the real oval.** During the swing let $z=\sin^2(\theta/2)$ and $y=\tfrac12\sqrt{L/g}\,dz/dt$. Conservation of energy gives $\dot\theta^2=4(g/L)(\lambda-z)$. Since $(dz/d\theta)^2=z(1-z)$, the measured angle and velocity determine a point satisfying $y^2=z(1-z)(\lambda-z)=z(z-1)(z-\lambda)$ with $0\leq z\leq\lambda$. At either extreme of the swing the point reaches $(\lambda,0)$, and at each crossing of the vertical it reaches $(0,0)$. The reflected states $(\theta,\dot\theta)$ and $(-\theta,-\dot\theta)$ have the same image. Thus the bob traces the compact real oval twice in one full oscillation. This observable belongs to the Legendre example. Connecting it to the proposed absolute shtuka would require further evidence. [Romik, *MAT 119B*, §1.14.2, p. 38](https://www.math.ucdavis.edu/~romik/teaching-pages/mat119b/lecturenotes-119B.pdf#page=38) · [NIST DLMF §19.2](https://dlmf.nist.gov/19.2)

## What is public

On December 7, Alpöge announced a candidate notion of absolute shtuki. The accompanying archive contains 41 Lean files. The Waterloo catalogue records a statement and a proof placeholder in each file and no file defining item six. The archive published on December 7 is identified by SHA-256 `8320c39d8c43ba74d4ba5d3b2e3bb87a6340764d1c2e5d923d3f99f848636796`. We found no subsequently released definition attributable to Alpöge in the material checked for this edition. [Announcement](https://x.com/__alpoge__/status/2130080183470411888) · [Original archive](https://alpo.ge/statements_only.tar.gz) · [Waterloo catalogue and file inventory](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/) · [Independent archive fingerprint](https://jkbennitt.github.io/math-release-atlas/source/independent/)

Two public efforts suggest different experiments.

- **Norms on differential forms.** The December 9 note commissioned by Michael O. Rubinstein and written by four AI agents examines the definitions in the Lean statements. Its authors point to integral lattices of logarithmic differentials at finite places, archimedean norms and determinant degrees. Their proposed global height estimate is an inference. They explicitly leave open which comparison realizes it and whether the same mechanism has any role in the announced spectral results. [*Forty-one statements and a missing definition*, especially §§9, 12 and 14](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf)
- **Periods of an elliptic curve.** José Brox’s independent project associates the point $x=a/c$ with the Legendre curve $y^2=z(z-1)(z-x)$ and investigates how its periods and arithmetic extension classes behave together across places. Its status ledger leaves a decisive global comparison open. This gives another mathematical object to investigate for the same triple. The elliptic double cover has four branch points, $0,1,x,\infty$. As $x$ tends to one of the three fixed values, two branch points collide. [Brox project, December 10 snapshot](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/dadffaafa8543a4715dec9fd496d13d68b6ee19d/README.md)

Alpöge's earlier November note describes a Stepanov argument in which chains of theta lifts model multiplicity. It concerns the earlier Riemann hypothesis work. The December release does not identify that chain with a twist operator for an absolute shtuka. [Alpöge, November research note, pp. 1–4](https://alpo.ge/remark.pdf)

## A classical test that two different shtukas can have one picture

Fix $X=\mathbb P^1_{\mathbb F_5}$, $S=\operatorname{Spec}\mathbb F_5$, and the trivial line bundle $E$. Frobenius on $S$ is the identity. On the complement of its zeros and poles, multiplication by a nonzero rational function $f(t)$ gives a comparison between $E$ and its twist. The order at a zero is positive, the order at a pole is negative, and the degree of the principal divisor is zero.

The viewer uses $f=t(t-1)$ and $2f=2t(t-1)$. Their local orders at $0,1,\infty$ are $+1,+1,-2$, respectively. At infinity put $u=1/t$ and write $f=u^{-2}(1-u)$ to see the double pole. The physical twist control in the viewer affects the embedding and has no effect on this calculation. Every point of the curve sees the same order for these two functions. Yet the resulting shtukas are nonisomorphic **over this fixed base**, with legs and curve fixed. Any automorphism of the underlying line bundle is multiplication by a constant $u\in\mathbb F_5^\times$. An isomorphism intertwining the two comparisons would require $uf=(2f)u$, which is impossible. This statement concerns objects over $\mathbb F_5$. Changing the parameter field can change the isomorphism question. In a rank-one picture that records only local orders the two examples coincide. We have lost the unit in the comparison. [Definition underlying the calculation, §11.1](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf)

Even the determinant fails to capture local structure in higher rank. On the trivial rank-two bundle take $\Phi_m=\operatorname{diag}(t^m,t^{-m})$ for $m\ge1$. All these comparisons have determinant one and exactly two nontrivial places, $0$ and $\infty$. In a local basis the two exponents, in decreasing order, are $(m,-m)$ at either place. Thus the same support and global determinant accommodate arbitrarily different local modifications. These statements follow by directly substituting $1/t$ as a local parameter at infinity.

## An exact arithmetic reconstruction from one triple

For coprime positive integers $a+b=c$, reduce the section $[a:c]$ of $\mathbb P^1_{\mathbb Z}$ at each finite prime. A prime dividing $a$, $b$ or $c$ meets the boundary section $0$, $1$ or $\infty$, respectively. At each such prime, the corresponding factor's exponent is the intersection multiplicity. The three integers are pairwise coprime, so these cases are disjoint. The symbol $\infty$ here is a **point on the projective line**. A finite prime can reduce to that point. The real absolute value on $\mathbb Q$ is a separate archimedean place. [Arithmetic radical and height conventions, §II](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

With $3+125=128$ and $x=3/128$, the three contacts are as follows.

| Prime | Boundary met | Local coordinate and its order | Contribution to the logarithmic radical |
| --- | --- | --- | --- |
| 2 | $\infty$ | $v_2(1/x)=7$ | $\log 2$ |
| 3 | $0$ | $v_3(x)=1$ | $\log 3$ |
| 5 | $1$ | $v_5(x-1)=3$ | $\log 5$ |

The multiplicities are $7,1,3$. The reduced support contributes $\log 30$ and the logarithmic height is $\log 128$. These are reconstructible features of the arithmetic point. Calling the three primes the legs of an absolute shtuka would additionally require a definition connecting arithmetic sections to such objects.

## A candidate interface and a way to test it

A simple rational comparison makes several of the proposed ingredients explicit. This is a test object developed here. Write $V=\mathbb Q^2$, take the standard local lattice $L_p=\mathbb Z_p^2$ for each finite prime $p$, and choose the standard Euclidean metric on $V\otimes\mathbb R$. For a given $x\in\mathbb Q\setminus\{0,1\}$, define

$$T_x=\operatorname{diag}(x,1-x),\qquad L'_p=T_xL_p.$$

As an automorphism of $V$, $T_x$ comes from a single rational matrix. Locally, the two labeled directions change by $v_p(x)$ and $v_p(1-x)$. Both changes vanish away from the reduced boundary. Its determinant $x(1-x)$ satisfies the product formula with $|p|_p=p^{-1}$. For $x=3/128$, the determinant is $375/16384=3\cdot5^3/2^{14}$. Its local log absolute values add to zero after including the real place. Anyone can reproduce the test from these integers.

This construction retains the additive constraint $x+(1-x)=1$ in its two specified coordinates. It gives a baseline against which a proposed comparison can be tested. The coordinate choice supplied that constraint by hand. A candidate theory would have to explain what selects such data intrinsically and how they transform under an allowed change of frame or base.

Two pieces would particularly change the picture:

1. **A specified arithmetic pullback and comparison.** Give an ambient category or base, an operation $\sigma$, an object $E$, and a map between $\sigma^*E$ and $E$ away from marked places. Specify the equivalences of such data and any local constraints. Exhibit what happens after specialization to known examples. This would determine which strands in different local descriptions represent one and the same global object.
2. **A quantitative global theorem.** In the Diophantine interpretation, derive a bound of the shape $h(x)\le(1+\varepsilon)\log\operatorname{rad}(abc)+C_\varepsilon$ over $\mathbb Q$, with $C_\varepsilon$ independent of the triple. The product formula gives an equality for each scalar determinant. The height uses positive parts of local logarithms. Cancellation of their signed sum alone gives no bound of this form. Over general number fields the normalizations and discriminant terms require their own comparison. [Announced statements and normalization](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

A productive next test is to fix two comparisons with identical local orders, as above, and ask whether a proposed global invariant distinguishes them. On the arithmetic side, one can test whether finite and archimedean metrics arise from the same independently defined construction. A successful new comparison would change what the viewer can faithfully encode. More winding, more strands or a better geometric embedding would only change the sculpture.

## A global comparison we can recover on the Legendre family

**December 10, 2026.** Let $U=\mathbf P^1_{\mathbf Q}\setminus\{0,1,\infty\}$ and $E_x:y^2=z(z-1)(z-x)$. There is an actual rank-two integral local system on $U(\mathbf C)$ whose fiber is $H_1(E_x(\mathbf C),\mathbf Z)$. Transport identifies the cycles along any specified path. Frobenius descent over a number field is a further question. Brox’s dated reconstruction singles out this family and identifies a missing global operation even after constructing local comparisons. The Waterloo reconstruction describes constraints on norms and leaves the arithmetic comparison unspecified. [Brox, checkpoint CP-045, pinned December 10 snapshot](https://github.com/JoseBrox/Absolute-shtukas-reverse-engineering/blob/dadffaafa8543a4715dec9fd496d13d68b6ee19d/checkpoints/CP-045-collision-relative-comparison.md) · [Waterloo, December 9, §§9 and 14](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/forty-one-statements-detective.pdf)

**Why two local shears determine the third.** Use positively oriented based loops and column vectors. In a symplectic basis the Legendre monodromies at 0 and 1 are squared transvections $T_v(u)=u+2\det(v,u)v$ on primitive vanishing cycles $v,w$. The local monodromy at infinity has trace $-2$. Write $N_v(u)=\det(v,u)v$. Its trace is zero, and $N_vN_w(u)=\det(v,w)\det(w,u)v$, with trace $-\det(v,w)^2$. Consequently
$$
\operatorname{tr}(T_vT_w)=2-4\det(v,w)^2.
$$
The product and its inverse have the same trace in $\mathrm{SL}_2$. The trace at infinity therefore forces $|\det(v,w)|=1$. Reversing the sign of a vanishing cycle leaves its transvection unchanged, so an oriented pair is an integral basis. Within these hypotheses the ordered tuple is determined up to simultaneous change of integral symplectic basis. In the viewer’s loop convention the chronological word $0,1,\infty$ acts by
$$
M_\infty M_1 M_0=I,\qquad
M_0=\begin{pmatrix}1&2\\0&1\end{pmatrix},\quad
M_1=\begin{pmatrix}1&0\\-2&1\end{pmatrix},\quad
M_\infty=(M_1M_0)^{-1}=\begin{pmatrix}-3&-2\\2&1\end{pmatrix}.
$$
These are exact homology actions. A different choice of based loops can change the formulas. [Stix, §5.1, Lemma 16 and Remark 17](https://www.math.uni-frankfurt.de/~stix/research/preprints/STIX-birSCoverQthmAB20140227.pdf) · [Katz, Chapter 15, local classes](https://web.math.princeton.edu/~nmk/mellin398.pdf)

**One complex torus, two arithmetic forms.** For $0<x<1$, normalize the first period to 1. The other is $\tau=iK(\sqrt{1-x})/K(\sqrt{x})$, where $K$ uses the elliptic modulus. Gauss’s arithmetic-geometric mean gives $\operatorname{Im}\tau=\operatorname{AGM}(1,\sqrt{1-x})/\operatorname{AGM}(1,\sqrt{x})$. Opposite edges of the period rectangle are identified. Its torus embedding in three dimensions illustrates that identification. [NIST DLMF 19.8.5](https://dlmf.nist.gov/19.8.E5) · [NIST DLMF 23.15](https://dlmf.nist.gov/23.15)

Put $g(z)=z(z-1)(z-x)$. The families $y^2=g(z)$ and $y^2=-g(z)$ become isomorphic over $\mathbf Q(i)$ by $y\mapsto i y$. Their complex cycle transports and period ratios agree. At $x=3/128$, reduction gives $x=5$ at both primes in the table. Count solutions by testing every $y,z\in\mathbf F_p$ and adding the point at infinity. The Frobenius trace is $a_p=p+1-\#E(\mathbf F_p)$.

| Good prime | Points, original | Points, twisted | Frobenius traces |
| --- | ---: | ---: | --- |
| 7 | 12 | 4 | $-4,+4$ |
| 13 | 16 | 16 | $-2,-2$ |

Here $-1$ is a square modulo 13 and a nonsquare modulo 7. At good odd primes, the quadratic character sum for $a_p$ is multiplied by the character of $-1$ under this twist. Thus complete complex monodromy still leaves a detectable arithmetic ambiguity.

**An obstruction on the base.** Every nonconstant algebraic self-map of $U$ has degree one. Extend it to a rational map of degree $d$ on the projective line and base-change to $\mathbf C$. All preimages of the three punctures lie among those same three points. The ramification contribution over the punctures is at least $3d-3$, whereas Riemann–Hurwitz gives total ramification $2d-2$. Hence $d=1$. A characteristic-zero global self-map of this base cannot supply a degree-$p$ Frobenius lift. For example, $t^p=1$ gives $p$ distinct roots in characteristic zero which coalesce in characteristic $p$. Formal local lifts, correspondences and operations on another factor remain possible. [Stacks Project, 0C1B](https://stacks.math.columbia.edu/tag/0C1B)

**A test for a proposed comparison.** If a candidate specifies two pullbacks of a bundle with connection to a correspondence, require its comparison to intertwine their connections and identify the local monodromies there. A candidate for arithmetic descent must also predict which good-prime Frobenius data belong to each twist. An intrinsic rule selecting the correspondence and an independently established global height estimate remain missing. These calculations provide tests for a future definition, without identifying the Legendre system with Alpöge’s announced object.

**Conditional arithmetic descent.** Fix the geometric Legendre representation, its chosen identification, its determinant, and one existing rank-two $\ell$-adic extension to $\pi_1(U_{\mathbf Q})$. For any second extension, $\rho_2(g)\rho_1(g)^{-1}$ centralizes the geometric image because both induce the same conjugation there. Commuting with the two displayed shears forces a matrix to be scalar. Equal determinants force that scalar to be $\pm1$. The resulting scalars form a character trivial on geometric monodromy, hence a quadratic character of $G_{\mathbf Q}$ (including the trivial character). Conversely every such twist preserves these data. [Geometric fundamental-group exact sequence](https://stacks.math.columbia.edu/tag/0BTX)

Impose the additional hypothesis that this character is unramified outside $2,3,5$ at finite places. Its 16 possibilities have squareclasses generated by $-1,2,3,5$. For $x=3/128$ the computed traces at $7,13,17,31$ are $(-4,-2,6,8)$. The quadratic-character signs of those four generators, in that order, are $(-,+,-,-),(+,-,+,-),(+,+,-,-),(-,+,-,+)$ respectively at the four primes. Encoding minus by 1 gives a matrix of rank four over $\mathbf F_2$. These four simulated probes distinguish all 16 twists within the model. If ramification is restricted further to 2, only $1,-1,2,-2$ remain, and $7,13$ suffice. No such ramification restriction or trace measurements for an absolute shtuka have been supplied.

**Local transport test.** On a regular simply connected complex chart, write horizontal solutions as $Y'=A(t)Y$. For a specified holomorphic pullback $t\mapsto\sigma(t)$, an invertible comparison taking pulled-back solutions to solutions satisfies $F'=A(t)F-\sigma'(t)F A(\sigma(t))$. A prescribed invertible $F(t_0)$ fixes a unique local solution wherever the two connections are regular. Descent across loops requires compatible holonomies. This calculation neither selects the pullback nor supplies an integral arithmetic normalization.

### Recovering an ordinary Frobenius eigenvalue from the period series

This gives the candidate a numerical test independent of the complex winding picture. Write $F_N(z)=\sum_{k=0}^{N-1}\binom{2k}{k}^2(z/16)^k$. At a good ordinary odd prime let $s$ be the Teichmüller lift of the reduced parameter through precision $p^2$. The signed quotient $(-1)^{(p-1)/2}F_{p^2}(s)/F_p(s^p)$ computes the untwisted Frobenius unit eigenvalue modulo $p^2$; multiply by the quadratic character of $d$ for the constant twist. The denominator is a unit on the ordinary locus. Supersingular fibers have no unit root. [Beukers and Vlasenko, equation (1) and Remark 3.3](https://arxiv.org/pdf/1907.10390) · [Kedlaya, Theorems 0.3.5 and 0.3.8](https://assets.cambridge.org/97810091/23341/excerpt/9781009123341_excerpt.pdf)

At $x=3/128$ and $p=7$, the residue is 5 and $s=19\pmod{49}$. Direct sums give numerator 2 and denominator 39, hence the signed quotient is $-2/39=10\pmod{49}$. Independently, counting points gives $T^2+4T+7$, whose unique unit root modulo 49 is 10. The opposite quadratic twist gives 39 by both methods. This calculation recovers one local eigenvalue to stated precision, with the Legendre family and its normalization as inputs. It supplies neither a global arithmetic comparison matrix nor a bound on heights.

### Which local defect should deform the fabric?

For $x=a/c$ with coprime $a+b=c$, the classical Legendre formula reduces to $j=2^8(a^2+ab+b^2)^3/(abc)^2$. At a prime dividing $abc$, the factor $a^2+ab+b^2$ is a unit by coprimality. Writing $d=v_p(abc)$, the valuation of $j$ is therefore $-2d$ at odd contact primes and $8-2d$ at 2. The arithmetic view can switch between the contact depth and the pole order $\max(0,-v_p(j))$ of the global invariant. For $1+8=9$, the contact at 2 has depth 3, while $v_2(j)=2$ and its pole order is zero. This does not certify good reduction of the displayed Weierstrass model at 2. [Silverman, The Arithmetic of Elliptic Curves, Chapter III, Proposition 1.7](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/silverman.pdf)

### A global comparison on the cyclic isogeny correspondence

For each odd prime $p$, consider triples $(E,\eta,C)$ over $\mathbf C$, with $\eta$ an ordered basis of $E[2]$ and $C\subset E[p]$ a line. The two projections send a triple to $\alpha=(E,\eta)$ and $\beta=(E/C,q\eta)$, where $q:E\to E/C$ is the quotient. Its odd degree preserves the level-two marking. Work on the moduli stack, or add auxiliary fine level prime to $2p$, to retain the actual families. The coarse Legendre parameter alone forgets the automorphism $[-1]$. For the integral Betti local system $\mathcal H=H^1$, pullback gives a global map $q^*:\beta^*\mathcal H\to\alpha^*\mathcal H$ commuting with parallel transport. Composing with the dual isogeny's pullback in either order gives $pI$ because $[p]^*$ multiplies $H^1$ by $p$. [Parson, *Moduli of elliptic curves*, p. 9](https://math.stanford.edu/~conrad/vigregroup/vigre03/moduli.pdf#page=9) · [Sutherland, §7.3](https://math.mit.edu/classes/18.783/2013/LectureNotes7.pdf#page=3)

The $p+1$ lines in $E[p]\simeq\mathbf F_p^2$ give $p+1$ kernels per complex fiber. For $E_\tau=\mathbf C/(\mathbf Z+\tau\mathbf Z)$ with $\tau$ purely imaginary and positive imaginary part, quotienting by $\langle 1/p\rangle$ gives the rectangular torus with parameter $p\tau$, via $z\mapsto pz$. Quotienting by $\langle\tau/p\rangle$ gives $\tau/p$, via $z\mapsto z$. In the displayed period bases the maps on cycles are $\operatorname{diag}(p,1)$ and $\operatorname{diag}(1,p)$. The other $p-1$ kernels come from $\langle(\tau+k)/p\rangle$ for $1\le k<p$. [Hecke correspondences, §20.1](https://www.math.columbia.edu/~woodbury/research/ecnotes.pdf#page=40)

**Why a single quotient cannot be chosen globally on the Legendre base.** Modulo odd $p$, the two monodromies $M_0,M_1$ above have unique invariant lines $\langle(1,0)\rangle$ and $\langle(0,1)\rangle$, respectively. A global continuous choice would give a line fixed by both. Thus the correspondence has no section over $U(\mathbf C)$. For $p=3$, the viewer's four possible kernels are permuted as the parameter travels around the punctures. The whole correspondence carries the comparison. Identifying any such operation with the announced absolute construction would still require an independent selection principle, arithmetic local conditions and a global height theorem.

**Explicit four-sheeted example.** At $p=3$, the common abscissa $z$ of $P,-P$ specifies their cyclic kernel. The four abscissas solve $3z^4-4(1+x)z^3+6xz^2-x^2=0$. [Debry, §1, division polynomials](https://jtnb.centre-mersenne.org/item/10.5802/jtnb.881.pdf#page=4)
Substitution shows that $z=1/(1-t^2)$ and $\alpha(t)=x=(2t+1)/[(1-t)(1+t)^3]$ solve the quartic. This degree-four map has four sheets over $U(\mathbf C)$, after removing the six points $t=\infty,-2,-1,-1/2,0,1$ over the punctures.
For $g(z)=z(z-1)(z-x)$, Vélu's formula sends each marked root $r$ to $f(r)=2g(z)/(z-r)^2+2(1+x)-4z-r$. The target Legendre parameter is therefore $\beta(t)=(f(x)-f(0))/(f(1)-f(0))=(2t+1)^3/[(1-t)^3(1+t)]$. [Bostan, Morain, Salvy and Schost, Vélu’s formulas](https://www.ams.org/mcom/2008-77-263/S0025-5718-08-02066-8/S0025-5718-08-02066-8.pdf#page=9)
At $t=-5$, the source is $3/128$, its selected kernel has $z=-1/24$, and the target is $27/32$. The involution $t\mapsto -(t+2)/(2t+1)$ exchanges $\alpha,\beta$ and sends this example to $t=-1/3$, with the endpoints reversed.
The two shears modulo 3 act by three-cycles with different fixed kernels. They generate $A_4$, the rotation group of a tetrahedron, on the four sheets.

**Where arithmetic Frobenius appears in the formula.** Reduce the two rational functions on this chart modulo 3. Since $2t+1=1-t$ there, cancellation gives $\alpha(t)=(1+t)^{-3}$ and $\beta(t)=(1+t)^{-1}$. Thus $\alpha=\beta^3$ as functions in $\mathbf F_3(t)$. On the open set where both parameters give smooth fibers this is the transpose of the Frobenius graph in the parameter line. The reversed correspondence exchanges the two projections. This computation on one chart does not describe the full integral model. In particular, the displayed rational example $3/128\mapsto27/32$ specializes to the puncture 0 at 3. Its separate ordinary Frobenius experiment uses the good prime 7. [Milne, *Modular Functions and Modular Forms*, §10](https://www.jmilne.org/math/CourseNotes/MF.pdf#page=105)
