# What can we reconstruct about an absolute shtuka?

**Evidence checked on December 10, 2026.** We can draw the local defects of an explicit shtuka, compute analogous data for rational numbers, and test whether those data determine a global comparison. They fail the uniqueness test even on a projective line. This sets a precise limit on a reconstruction from pictures of legs.

## Three meanings of the fabric

| View | What has a mathematical meaning | What the artist chooses |
| --- | --- | --- |
| Classical shtuka | A bundle, a comparison with its Frobenius pullback, the marked places and the orders of its local modifications | The embedding in three dimensions, strand count, lighting and physical twist |
| Arithmetic example | A rational point on the three-punctured line, the primes where it meets the boundary, its contact orders, its height and radical | The placement and scale of primes around the sculpture |
| Proposed absolute object | The question of whether a single arithmetic construction supplies such local and global data | The connected sculpture as a conjectural portrait. Its silhouette and number of apparent turns carry no confidence estimate |

The mathematical meaning of “twist” in the classical view is pullback of a bundle along a specific map. There is no measured angle for a Frobenius pullback. A leg is a marked location where the comparison may have a defect. The projection from that location is how the viewer makes the defect visible. An arithmetic example and a classical example may therefore share a silhouette while describing different objects. [Scholze and Weinstein, *Berkeley Lectures on p-adic Geometry*, Definition 11.1.1](https://www.math.uni-bonn.de/people/scholze/Berkeley.pdf)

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
