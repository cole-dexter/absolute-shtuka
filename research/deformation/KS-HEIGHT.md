# Which differential could bound the height?

On a complex curve, differentiating a nonconstant map to the three-punctured line proves a height inequality. The ordinary derivative along a number field vanishes. The [Legendre Kodaira–Spencer calculation](../RESEARCH.md#a-global-comparison-we-can-recover-on-the-legendre-family) survives as a deformation in the moduli parameter. To get an arithmetic height estimate from it one would still have to produce a direction on the arithmetic base and control its size. Here is a test of that step.

**A specific comparison ruled out.** [Primitive inertia residues](INERTIA-DIRECTION.md) supply a compatible direction on a finite quotient. Requiring a global lift with the positive radical as the common scale can force norm $\gg R^{1/2}$ on squarefree products, even after weighting each label separately.

## The function-field calculation

**Classical fact.** Let $x:C\to\mathbf P^1$ be a nonconstant map of smooth projective connected complex curves, with $C$ of genus $g$. Set $D=\{0,1,\infty\}$ and $S=(x^{-1}D)_{\rm red}$. The differential gives a nonzero map of lines
$$
x^*\Omega^1_{\mathbf P^1}(\log D)\longrightarrow \Omega^1_C(\log S).
$$
Its zero divisor is $Z_x=\sum_{P\notin S}(e_P(x)-1)P$. At a contact, choose local coordinates with the target parameter equal to $t^e$ on the source. Then $d\log(t^e)=e\,dt/t$ has nonzero residue even when the contact has depth greater than one. Off the contacts the ordinary differential has order $e-1$. Taking degrees gives the exact gap
$$
2g-2+\#S-\deg x=\deg Z_x\ge0.
$$
This is logarithmic Riemann–Hurwitz in characteristic zero. For a second finite map $f:C'\to C$, the chain rule gives $Z_{x\circ f}=f^*Z_x+\sum_{Q\notin f^{-1}S}(e_Q(f)-1)Q$. [Stacks Project, Riemann–Hurwitz](https://stacks.math.columbia.edu/tag/0C1B)

For example, $x_n(t)=(t^n+1)/3$ on the projective line has $2n+1$ distinct contacts and degree $n\ge1$. The missing ramification is visible at $t=0$, over the ordinary value $1/3$, where the zero divisor has multiplicity $n-1$. Composing with $t=u^m$ gives multiplicity $m(n-1)+(m-1)=mn-1$ at $u=0$. The other ramified place of this cover, infinity, already belongs to the boundary.

## Testing the arithmetic substitute

**Obstruction using established algebra.** For a number field $K$, every derivation over $\mathbf Z$ from $K$ to a $K$-vector space kills every $x\in K$. Indeed, if $P$ is its rational minimal polynomial then $P'(x)\,dx=0$, and separability makes $P'(x)$ invertible. Consequently $\Omega^1_{\mathcal O_K/\mathbf Z}$ has zero generic fiber. Adding logarithmic poles at finitely many finite places still gives zero on that fiber, where those divisors are empty. The ordinary base differential of the section therefore sends the Legendre parameter differential to zero generically. The nonzero Kodaira–Spencer map in the family evaluates on a chosen tangent in the parameter line, even at an algebraic parameter. These are different domains. This obstruction concerns ordinary derivations and leaves other notions of arithmetic differential open. [Scholze’s description of the proposed arithmetic base](https://mathoverflow.net/a/519575)

**Project calculation.** Take a positive primitive triple $a+b=c$, $x=[a:c]$ and $R=\operatorname{rad}(abc)$. Over $\operatorname{Spec}\mathbf Z$ use the cotangent line
$$
L=x^*\Omega^1_{\mathbf P^1_{\mathbf Z}/\mathbf Z}(\log D)\otimes R\mathbf Z .
$$
It is dual to the project's tangent lattice allowing one denominator per contact. Fix the isomorphism $\Omega^1(\log D)\simeq\mathcal O(1)$ taking $s=dz/[z(1-z)]$ to the second homogeneous coordinate. Indeed $s$ generates on the finite chart and has a simple zero as a logarithmic section at infinity. Use the sup metric on $\mathcal O(1)$, which assigns $s$ norm $|c|/\max(|a|,|c|)=1$ here. The section $x^*s$ is $c$ times an integral generator before the contact twist. A generator of $L$ is therefore $\ell=(R/c)x^*s$, of norm $R/c$.

Every nonzero integral homomorphism $\phi:L\to\mathbf Z$ sends $\ell$ to a nonzero integer $k$. With the usual absolute value on the target, its operator norm is exactly $|k|c/R$. For $3+125=128$ the least possible norm is $64/15$. In particular, the existence for every triple of such a map of norm at most $C_\varepsilon R^\varepsilon$ **is equivalent to rational abc** with that constant. The reverse implication uses a map sending $\ell$ to $1$. Merely specifying an integral nonzero arrow, or choosing the shortest one, supplies no independent bound.

## A tower test for a candidate comparison

Over a number field $K$ of degree $d$, use the integral section extending $x\in K\setminus\{0,1\}$ and let $J_K$ be the product of its finite contact primes. Define $L_K$ by the same logarithmic pullback twisted by $J_K$, with the metric above at each embedding. Take the target $A_K=\mathfrak D_{K/\mathbf Q}^{-1}$, the codifferent, with the usual absolute value at each embedding. This target is a **model choice** suggested by trace duality. No construction of a Kodaira–Spencer map into it is known here.

For any nonzero integral map $\phi:L_K\to A_K$, the normalized degree formula gives the identity
$$
\frac1d\sum_{\sigma:K\hookrightarrow\mathbf C}\log\|\phi_\sigma\|
=h(x)-\frac{\log\mathrm N J_K+\log |D_K|}{d}
+\frac1d\log\#(A_K/\phi L_K).
$$
Here $h$ uses the same sup metric, $D_K$ is the field discriminant and conjugate embeddings are counted separately. To verify the signs, in rational frames write the lattices as fractional ideals $I,A$ and the map as multiplication by $b$. The index is $|\mathrm N b|\,\mathrm N I/\mathrm N A$. Multiplying the archimedean norm ratios contributes $|\mathrm N b|$ times the product of the frame-norm ratios. The normalized degrees of source and target are $h(x)-(\log\mathrm N J_K)/d$ and $(\log |D_K|)/d$.

This identity has a local check at every intermediate field. Extend the generic map by scalars to $F/K$ and recompute $L_F,A_F$. If the old image had colength $k_v$ at $v$, then at $w\mid v$ its new colength is
$$
k_w=e_w k_v+\delta_w-\mathbf1_{v\mid J_K}(e_w-1).
$$
The codifferent acquires exponent $-\delta_w$ relative to its scalar extension. At a contact the source exponent changes from $e_w$ to $1$. Since $\delta_w\ge e_w-1$, the map stays integral. The formula composes in towers by transitivity of the different. The normalized archimedean mean for this particular map stays fixed. Its changing cokernel exactly accounts for the discriminant and radical corrections. [Discriminant and trace calculation](../descent/ISOGENIES.md#a-sharper-test-from-the-discriminant)

For $x=3/128$, take the rational map with $k=1$ in the archimedean calculation, so each finite colength downstairs is zero. In $K=\mathbf Q(\sqrt2)$ only 2 ramifies, with $e=2$ and $\delta=3$. The new colength is $2$ there. The cokernel has order $4$ and $\mathrm N J_K=2\cdot3^2\cdot5^2=450$. With $D_K=8$ the right side is $\log(128/60)+\frac12\log4=\log(64/15)$, exactly the original norm.

The [symmetric sixth differential](../foundations/SYMMETRY.md) gives one concrete test of these requirements, starting with the geometric Kodaira–Spencer map.

## Ordinary trace is onto, but a canonical choice can vanish

**Project derivation.** Let $H_K=\operatorname{Hom}_{\mathcal O_K}(L_K,A_K)$ be the entire lattice of candidate maps. Use the same rational frame of the logarithmic line after each extension. Coefficientwise **ordinary** trace gives
$$
H_K\mathcal O_F\subseteq H_F,\qquad
\operatorname{Tr}_{F/K} H_F=H_K.
$$
The first inclusion is the colength calculation above. Locally at $w\mid v$, relative to a generator of $H_{K,v}$, the lattice $H_{F,w}$ has exponent $-\delta_w+s_v(e_w-1)$, where $s_v$ is the contact indicator. Applying the [trace-ideal formula](../descent/RAMIFICATION.md#one-extra-condition-restores-the-minimum) gives exponent $\lfloor s_v(e_w-1)/e_w\rfloor=0$. This gives equality even before summing the local trace images over $v$. The tower laws compose by trace transitivity. Equivalently $H_K$ is the integral dual $\operatorname{Hom}_{\mathbf Z}(L_K,\mathbf Z)$ via trace, and the transition map is restriction of functionals.

Fix the field $k$ of the parameter and a nonzero $\phi_k\in H_k$. It is possible to choose $\phi_F\in H_F$ with $\operatorname{Tr}_{F/K}\phi_F=\phi_K$ for **every** $k\subseteq K\subseteq F$. Exhaust the algebraic closure of $k$ by a nested sequence of finite extensions starting with $k$ (the algebraic numbers are countable). Lift successively by surjectivity, then trace to every intermediate field. Transitivity gives independence of the stage used to define each value. This construction involves choices.

Now ask for equivariance under all $k$-embeddings as well. On a finite Galois extension $F/k$, equivariance forces the generic coefficient of $\phi_F$ to be fixed by the whole Galois group. The trace condition then gives $\phi_F=\phi_k/[F:k]$. Take $F$ to be the compositum of $k$ with $n$ independent quadratic fields of odd discriminant, for example generated by square roots of distinct primes $1\bmod4$ unramified in $k$. Independence over $k$ follows by looking at valuations at each new prime. These extensions have degree $2^n$ and are unramified over $k$ at every dyadic place by unramified base change. At such a place the lattice acquires no extra denominators, so $\phi_k$ must be divisible by $2^n$ in $H_{k,v}$ for every $n$. Thus $\phi_k=0$. The same equation kills the maps over Galois extensions, and tracing from a Galois closure kills the rest.

This rules out a nonzero, equivariant choice compatible with **unscaled** trace in this model. Scalar extension itself is equivariant, with trace back equal to the degree times the original map. The two conventions lead to different questions. [Compare the normalized traces on shifts](../descent/DESCENT.md)

## A tower of small maps with exactly computable cost

Choose a prime $p\mid R$ of the rational triple. For $n\ge0$ put $d=p^n$ and $F_n=\mathbf Q(p^{1/d})$ with compatible positive real roots. The polynomial $T^d-p$ is Eisenstein at $p$, and its discriminant has no other prime factors. The power basis is therefore integral and maximal everywhere. At the unique place above $p$, the different is generated by the derivative $d T^{d-1}$ evaluated at the root. Thus
$$
e=d,\qquad \delta=nd+d-1,\qquad
|D_{F_n}|=d^d p^{d-1},\qquad
\mathrm N J_{F_n}=p(R/p)^d .
$$
The pullback of a primitive rational map $\phi_0$ has colength $nd$ there and zero elsewhere. Since $v_w(d)=nd$, the map $\phi_n=\phi_0/d$ generates $H_{F_n}$, has zero cokernel, and traces to $\phi_m$ for every $m\le n$. At all embeddings we get the sharp values
$$
\|\phi_n\|=\frac{c}{Rd},\qquad
B_{F_n}(x)=\frac{\log|D_{F_n}|+\log\mathrm N J_{F_n}}{d}=\log R+\log d.
$$
This also works through **every** intermediate field $K$ of $F_n/\mathbf Q$. Only $p$ ramifies and it remains totally ramified in each step. For a totally ramified local step of index $e$, the different exponent is at most $v_{\rm top}(e)+e-1$. In the derivative of an Eisenstein equation for a uniformizer the nonzero terms have distinct valuations modulo $e$, so their sum has valuation at most that of the leading term. This upper bound composes exactly by the tower law for the different. Equality for $F_n/\mathbf Q$ therefore forces equality for both steps. Replacing $d$ by $[K:\mathbf Q]$ in the formulas for the generator, norm and $B$ works verbatim, and these generators trace to one another.

For $x=3/128$ and $p=2$, the first three norms are $64/15,32/15,16/15$. Scalar extension alone gave $64/15$ even in the quadratic field. Allowing a new integral generator buys a factor of two at that step. Every subsequent saving in log norm is paid for exactly in $B$. Existence of tiny maps somewhere in a tower, even primitive maps compatible along that tower, therefore gives no saving in the original height problem. [Lean checks of the exponent arithmetic](../../formal/TraceTower.lean) · [PARI/GP checks at 2 and 3](../../scripts/verify_symmetry.gp)

## What would constitute a new estimate?

**Proposed test for a reconstruction.** In the released `AbcInequalityRelative.lean`, `RelativeAt` uses slope $1+1/(n+1)$ on $B_F$ and a further term depending on the lower field, $n$ and the relative degree. The two all-degree assertions have different coefficients. The displayed constants there are part of the statements. [Statement archive](https://alpo.ge/statements_only.tar.gz) · [Waterloo catalogue, §6](https://www.math.uwaterloo.ca/~mrubinst/alpoge_41_statements/)

For a proposed nonzero map in this model put $a_F$ equal to the mean log operator norm and $i_F$ equal to the normalized log cokernel size. For $x$ defined over $K$ the exact target for returning a bound to $K$ is
$$
a_F-i_F+\big(B_F(x)-B_K(x)\big)
\ \le\ \varepsilon B_K(x)+C.
$$
The left side equals $h(x)-B_K(x)$ by the degree identity. This is a diagnostic for circular arguments. A sufficient independent theorem would bound $a_F$ by analytic or geometric data, supply a lower bound on $i_F$ if needed, and pay for any increase in $B$ with constants of the required uniformity. The radical tower makes the cost visible even with $i_F=0$. A construction of the arithmetic direction and such an independent upper estimate both remain open.
